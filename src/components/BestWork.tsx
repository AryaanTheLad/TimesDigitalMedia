"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, X } from "lucide-react";
import type { BestWorkGroup, BestWorkReel } from "@/data/caseStudies";

export default function BestWork({ groups }: { groups: BestWorkGroup[] }) {
  const [active, setActive] = useState<BestWorkReel | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // A native modal dialog gives us Escape, focus trapping and focus return.
  useEffect(() => {
    if (active) dialogRef.current?.showModal();
  }, [active]);

  return (
    <>
      {groups.map((group) => (
        <section key={group.clientId} aria-labelledby={`best-${group.clientId}`} className="border-t border-zinc-300 pt-8 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-8">
            <div>
              <h2 id={`best-${group.clientId}`} className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                {group.clientName}
              </h2>
              <p className="text-sm font-medium text-zinc-600 mt-1">{group.clientCategory}</p>
            </div>
            <Link
              href={`/portfolio/${group.clientId}`}
              className="inline-flex items-center min-h-11 text-sm font-bold text-zinc-950 underline decoration-[#E8000E] underline-offset-4 hover:text-[#E8000E] transition-colors"
            >
              Read the case study
            </Link>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8">
            {group.reels.map((reel) => (
              <li key={reel.id}>
                <button
                  type="button"
                  aria-label={`Play video: ${reel.title}`}
                  onClick={() => setActive(reel)}
                  className="group block w-full text-left cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8000E] focus-visible:ring-offset-4"
                >
                  <span className="relative block aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-200">
                    <Image
                      src={reel.thumbnail}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 190px"
                      quality={80}
                      className="object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none"
                    />
                    <span className="absolute bottom-3 left-3 w-11 h-11 rounded-full bg-[#E8000E] text-white flex items-center justify-center">
                      <Play aria-hidden="true" className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </span>
                  <span className="block mt-3 text-sm font-bold text-zinc-900 leading-snug group-hover:text-[#E8000E] transition-colors">
                    {reel.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <dialog
        ref={dialogRef}
        aria-label={active?.title}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto bg-transparent p-0 overflow-visible backdrop:bg-black/90"
      >
        {active && (
          <div className="flex flex-col gap-3" style={{ width: "min(380px, 90vw, calc((100dvh - 140px) * 9 / 16))" }}>
            <div className="flex items-center justify-between text-white">
              <a
                href={`https://www.instagram.com/reel/${active.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 text-sm font-bold underline underline-offset-4"
              >
                Open on Instagram
              </a>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => dialogRef.current?.close()}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>
            <iframe
              title={active.title}
              src={`https://www.instagram.com/reel/${active.id}/embed/`}
              className="w-full aspect-[9/16] border-0 rounded-2xl bg-zinc-950"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </dialog>
    </>
  );
}
