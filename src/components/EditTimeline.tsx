"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";

/**
 * "One clip, two ads": the same footage in two real, published edits for
 * Nail Art by Afsana. Caption times were read from the finished videos, so
 * the red line always matches what is on screen.
 */
const LENGTH = 10.8;
const EDITS = [
  {
    id: "a",
    label: "Version A",
    note: "opens with the service",
    src: "/videos/afsana/red-chrome-swirl-v1.mp4",
    poster: "/thumbnails/afsana/red-chrome-swirl-v1.jpg",
    captions: [
      { text: "Almond extensions", from: 0, to: 2.8 },
      { text: "Chrome red, hand-painted swirl", from: 2.8, to: 5.5 },
      { text: "PKR 13,000", from: 5.5, to: 8.2 },
      { text: "DM to Book · Lahore", from: 8.2, to: LENGTH },
    ],
  },
  {
    id: "b",
    label: "Version B",
    note: "opens with the price",
    src: "/videos/afsana/red-chrome-swirl-v2.mp4",
    poster: "/thumbnails/afsana/red-chrome-swirl-v2.jpg",
    captions: [
      { text: "PKR 13,000–14,000", from: 0, to: 1.9 },
      { text: "Lahore", from: 1.9, to: 3.65 },
      { text: "DM to book", from: 3.65, to: 5.5 },
      { text: "PKR 13,000–14,000", from: 5.5, to: 7.3 },
      { text: "Lahore", from: 7.3, to: 9.1 },
      { text: "DM to book", from: 9.1, to: LENGTH },
    ],
  },
];

export default function EditTimeline({ reelsHref }: { reelsHref: string }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState(0);
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const tracks = useRef<HTMLDivElement>(null);
  /** Where to start once a newly chosen version has loaded. */
  const startAt = useRef(0);
  /** Set when the visitor presses pause, so scrolling back does not restart it. */
  const stopped = useRef(false);

  // Load and play only while the section is on screen.
  useEffect(() => {
    const v = video.current;
    if (!section.current || !v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.5 },
    );
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  // The red line follows the video itself.
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const v = video.current;
      if (v) {
        tracks.current?.style.setProperty("--at", String(Math.min(v.currentTime / LENGTH, 1)));
        const i = EDITS[current].captions.findIndex((c) => v.currentTime < c.to);
        if (i >= 0) setCaption(i);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, current]);

  const jump = (edit: number, index: number) => {
    const v = video.current;
    if (!v) return;
    const at = EDITS[edit].captions[index].from + 0.15;
    stopped.current = false;
    setCaption(index);
    tracks.current?.style.setProperty("--at", String(at / LENGTH));
    if (edit !== current) {
      startAt.current = at;
      setCurrent(edit); // the new source starts playing in onLoadedMetadata
      return;
    }
    if (v.readyState === 0) startAt.current = at;
    else v.currentTime = at;
    v.play().catch(() => {});
  };

  // A new source has to be asked for: preload is "none".
  useEffect(() => {
    if (startAt.current > 0) video.current?.load();
    if (startAt.current > 0) video.current?.play().catch(() => {});
  }, [current]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const edit = EDITS[current];

  return (
    <section ref={section} aria-labelledby="edit-timeline" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <h2 id="edit-timeline" className="text-2xl sm:text-3xl font-black font-display tracking-tight text-[#09090b]">
            One clip, two ads
          </h2>
          <p className="mt-4 text-base text-[#57534E] font-medium leading-relaxed">
            This nail set was filmed once and edited two ways for Nail Art by Afsana. Running both shows which opening
            line brings in more leads. Tap a caption to jump to it.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 md:gap-10 items-center rounded-[32px] bg-[#09090b] p-5 sm:p-8 text-white">
          <div className="relative mx-auto w-[200px] md:w-full aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-900">
            <video
              ref={video}
              src={edit.src}
              poster={edit.poster}
              preload="none"
              muted
              loop
              playsInline
              aria-label={`Red chrome nail set, ${edit.label.toLowerCase()}: ${edit.note}`}
              onLoadedMetadata={(e) => {
                if (startAt.current) e.currentTarget.currentTime = startAt.current;
                startAt.current = 0;
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause video" : "Play video"}
              className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E8000E] text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {playing ? <Pause className="h-4 w-4 fill-current" aria-hidden="true" /> : <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />}
            </button>
          </div>

          <div className="min-w-0">
            <div ref={tracks} className="relative flex flex-col gap-5">
              <div>
                <p className="relative z-10 mb-2 w-fit bg-[#09090b] pr-2 text-sm font-bold text-white">The footage</p>
                <Image
                  src="/edit/red-chrome-footage.webp"
                  alt=""
                  width={1380}
                  height={120}
                  unoptimized
                  className="block h-auto w-full rounded-lg"
                />
              </div>
              {EDITS.map((e, i) => (
                <div key={e.id}>
                  <p className="relative z-10 mb-2 w-fit bg-[#09090b] pr-2 text-sm font-bold text-white">
                    {e.label} <span className="font-medium text-zinc-400">{e.note}</span>
                  </p>
                  <ol className="flex gap-0.5">
                    {e.captions.map((c, j) => {
                      const on = i === current && j === caption;
                      return (
                        <li key={c.from} style={{ width: `${((c.to - c.from) / LENGTH) * 100}%` }}>
                          <button
                            type="button"
                            onClick={() => jump(i, j)}
                            aria-current={on ? "true" : undefined}
                            aria-label={`${e.label}: jump to "${c.text}"`}
                            className={`flex h-20 w-full items-center justify-center rounded-lg px-1 text-center text-xs sm:h-14 sm:px-2 sm:text-sm font-bold leading-tight cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                              on ? "bg-[#E8000E] text-white" : i === current ? "bg-zinc-700 text-white hover:bg-zinc-600" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                            }`}
                          >
                            {c.text}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-full" style={{ transform: "translateX(calc(var(--at, 0) * 100%))" }}>
                <span className="absolute inset-y-0 left-0 w-0.5 bg-[#E8000E] shadow-[0_0_0_1px_rgba(9,9,11,0.6)]" />
              </div>
            </div>
            <Link
              href={reelsHref}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-[#E8000E] decoration-2 underline-offset-4 hover:text-zinc-300 transition-colors"
            >
              Watch our best reels <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
