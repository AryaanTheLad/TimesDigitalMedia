"use client";

import { memo, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { HERO_CLIPS } from "@/data/heroClips";

/**
 * The edit timeline under the hero. Two copies of the same strip sit on top of each
 * other: ungraded footage below, finished ads above, clipped at the playhead.
 * Clips drift through the red line and come out finished; the pointer (or a
 * sideways finger) moves the line.
 */
const DRIFT = 34; // px per second

const Track = memo(function Track({ live }: { live: boolean }) {
  // The list is rendered twice so the strip can loop without a seam.
  return [0, 1].map((copy) => (
    <ul key={copy} aria-hidden={!live || copy === 1 ? true : undefined} className="flex h-full shrink-0 gap-1.5 pr-1.5">
      {HERO_CLIPS.map((clip, i) => {
        const src = `/strip/${clip.file}${live ? "" : "-raw"}.webp`;
        const media = (
          // Pre-sized WebP drawn at one height; next/image would only add a second transform.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" draggable={false} loading={copy === 0 && i < 8 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
        );
        return (
          <li key={clip.file} className="relative h-full overflow-hidden rounded-[3px] bg-zinc-800" style={{ aspectRatio: clip.ratio }}>
            {live ? (
              <Link href={`/portfolio/${clip.caseStudy}`} prefetch={false} tabIndex={copy === 1 ? -1 : undefined} className="block h-full focus-visible:outline-offset-[-4px]">
                {media}
                {clip.video && (
                  <video src={clip.video} poster={src} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
                )}
                <span className="absolute inset-x-1.5 bottom-1.5 rounded-[2px] bg-white px-2.5 py-2 text-[#09090b]">
                  <span className="block truncate text-[15px] font-bold leading-tight">{clip.client}</span>
                  <span className="block truncate text-[13px] leading-snug text-zinc-600">{clip.line}</span>
                </span>
              </Link>
            ) : (
              media
            )}
          </li>
        );
      })}
    </ul>
  ));
});

export default function CutStrip() {
  const root = useRef<HTMLDivElement>(null);
  const rawTrack = useRef<HTMLDivElement>(null);
  const liveTrack = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = root.current;
    const raw = rawTrack.current;
    const live = liveTrack.current;
    if (!el || !raw || !live) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausedRef.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the preference is only known in the browser
      setPaused(true);
    }

    let width = el.clientWidth;
    let loop = (live.firstElementChild as HTMLElement).offsetWidth;
    const rest = () => width * (width < 768 ? 0.6 : 0.62);
    let x = 0;
    let head = rest();
    let target: number | null = null;
    let last = 0;
    let lastScroll = window.scrollY;
    let raf = 0;
    let drawn = "";

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const scrolled = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      if (!pausedRef.current && loop > 0) x = (x + DRIFT * dt + scrolled * 0.4) % loop;
      head += ((target ?? rest()) - head) * (1 - Math.exp(-dt * 9));
      const move = `translate3d(${-x}px,0,0)`;
      raw.style.transform = move;
      live.style.transform = move;
      const p = `${head.toFixed(1)}px`;
      if (p !== drawn) el.style.setProperty("--p", (drawn = p));
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const px = e.clientX - el.getBoundingClientRect().left + (e.pointerType === "mouse" ? 90 : 0);
      target = Math.max(24, Math.min(width - 24, px));
    };
    const onLeave = () => { target = null; };

    const resize = new ResizeObserver(() => {
      width = el.clientWidth;
      loop = (live.firstElementChild as HTMLElement).offsetWidth;
    });
    resize.observe(el);

    // Nothing runs, and no video plays, while the strip is off screen.
    const onScreen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        lastScroll = window.scrollY;
        raf = requestAnimationFrame(frame);
      }
    });
    onScreen.observe(el);

    const videos = new IntersectionObserver((entries) => {
      entries.forEach(({ target: t, isIntersecting }) => {
        const v = t as HTMLVideoElement;
        v.dataset.on = String(isIntersecting);
        if (isIntersecting && !pausedRef.current) v.play().catch(() => {});
        else v.pause();
      });
    });
    live.querySelectorAll("video").forEach((v) => videos.observe(v));

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointercancel", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      onScreen.disconnect();
      videos.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  const toggle = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    liveTrack.current?.querySelectorAll("video").forEach((v) => {
      if (next) v.pause();
      else if (v.dataset.on === "true") v.play().catch(() => {});
    });
  };

  return (
    <section aria-label="Client work: raw footage and the finished ad" className="relative pb-12 md:pb-16">
      <div className="xl:max-w-7xl xl:mx-auto xl:px-12">
        <div ref={root} className="relative flex h-[360px] md:h-[440px] touch-pan-y flex-col select-none overflow-hidden bg-[#09090b] pt-3 xl:rounded-[32px] [contain:paint] [--p:62%]">
      {/* Ruler, with what sits either side of the playhead */}
      <div className="relative h-11 shrink-0 text-white/25">
        <div className="ruler absolute inset-x-0 bottom-0" aria-hidden="true" />
        <p className="absolute top-0 right-[calc(100%-var(--p)+16px)] whitespace-nowrap text-[15px] font-bold text-white">Finished ad</p>
        <p className="absolute top-0 left-[calc(var(--p)+16px)] whitespace-nowrap text-[15px] font-medium text-white/65">Raw footage</p>
      </div>

      <div className="relative flex-1">
        <div aria-hidden="true" className="absolute inset-0">
          <div ref={rawTrack} className="absolute inset-y-0 left-0 flex w-max will-change-transform"><Track live={false} /></div>
        </div>
        <div className="absolute inset-0 bg-[#09090b] [clip-path:inset(0_calc(100%-var(--p))_0_0)]">
          <div ref={liveTrack} className="absolute inset-y-0 left-0 flex w-max will-change-transform"><Track live /></div>
        </div>
      </div>

      <span className="playhead left-[var(--p)] !top-1" aria-hidden="true" />

      <button
        type="button"
        onClick={toggle}
        className="absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded bg-[#09090b] px-4 text-sm font-bold text-white hover:bg-[#E8000E]"
      >
        {paused ? <Play className="h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4 fill-current" aria-hidden="true" />}
        {paused ? "Play" : "Pause"}
      </button>
    </div>
      </div>
    </section>
  );
}
