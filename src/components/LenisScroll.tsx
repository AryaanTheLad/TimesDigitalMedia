"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { DEBUG_TOGGLES } from "../app/debug-toggles";

/** Layout effects only exist in the browser. */
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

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

  // Back and forward return to the exact spot the visitor left. Without this the
  // browser restores the spot, the glide pulls away from it, and the page looks frozen.
  const path = useRef<string | null>(null);
  const spots = useRef(new Map<string, number>());
  const goingBack = useRef(false);

  useEffect(() => {
    const remember = () => {
      if (path.current && !goingBack.current) spots.current.set(path.current, window.scrollY);
    };
    const onPop = () => {
      if (window.location.pathname === path.current) return; // only a # change
      goingBack.current = true;
      // The page being returned to is already known: show it without replaying entrances.
      document.documentElement.classList.add("no-entrance");
    };
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("scroll", remember);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  useBrowserLayoutEffect(() => {
    const first = path.current === null;
    if (path.current === pathname) return;
    path.current = pathname;
    if (first) return; // a fresh load keeps the browser's own position

    const back = goingBack.current;
    if (!back) document.documentElement.classList.remove("no-entrance");
    if (!back && window.location.hash) return;
    const y = back ? (spots.current.get(pathname) ?? 0) : 0;
    const place = () => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.start();
        lenis.resize();
        lenis.scrollTo(y, { immediate: true, force: true });
      } else window.scrollTo(0, y);
    };
    place();
    // Once more after the router and the browser have finished their own restoring.
    const frame = requestAnimationFrame(() => {
      place();
      goingBack.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
