"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { DEBUG_TOGGLES } from "../app/debug-toggles";

export default function LenisScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  if (DEBUG_TOGGLES.disableLenis) return null;

  useEffect(() => {
    // Respect user prefers-reduced-motion media queries
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard expo out
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    if (typeof window !== "undefined") {
      (window as any).lenis = lenis;
    }

    lenis.on("scroll", () => {
      document.documentElement.classList.toggle("is-scrolling", lenis.isScrolling !== false);
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      document.documentElement.classList.remove("is-scrolling");
      lenisRef.current = null;
      if (typeof window !== "undefined") {
        delete (window as any).lenis;
      }
    };
  }, []);

  useEffect(() => {
    // Scroll to top immediately on route change
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return null;
}
