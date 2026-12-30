"use client";

import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

type Lenis = { stop(): void; start(): void };
const lenis = () => (window as unknown as { lenis?: Lenis }).lenis;

/**
 * Wraps a screenshot so it opens full size when tapped. Wide Ads Manager
 * tables are unreadable at phone width, so the open view scrolls sideways
 * instead of shrinking.
 */
export default function ZoomImage({
  src,
  alt,
  title,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => {
    dialog.current?.showModal();
    lenis()?.stop(); // the page behind stays still
  };
  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Enlarge screenshot: ${title}`}
        className={`cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#E8000E] ${className}`}
      >
        {children}
        <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-[#09090b] text-white">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => lenis()?.start()}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="m-auto w-[min(1400px,94vw)] max-w-none rounded-2xl bg-white p-0 backdrop:bg-black/80"
      >
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 py-2 pl-4 pr-2">
          <p className="text-sm font-bold text-[#09090b]">{title}</p>
          <button type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#09090b] hover:bg-stone-100 cursor-pointer">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div data-lenis-prevent className="max-h-[80dvh] overflow-auto overscroll-contain">
          {/* eslint-disable-next-line @next/next/no-img-element -- the original file, so small figures stay sharp */}
          <img src={src} alt={alt} loading="lazy" className="block h-auto w-full min-w-[900px]" />
        </div>
      </dialog>
    </>
  );
}
