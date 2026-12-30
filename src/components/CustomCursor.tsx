"use client";

import { useEffect, useRef } from "react";

type Look = "default" | "hover" | "view";
const SIZE: Record<Look, number> = { default: 20, hover: 44, view: 64 };
/** Physics step in seconds. Small, because the trailing spring is stiff. */
const STEP = 0.002;

/**
 * Red dot plus a trailing ring that grows over links and turns into "View"
 * over work. Written straight to the DOM: React never re-renders, and the
 * animation loop stops as soon as the ring has caught up with the mouse.
 */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = dot.current;
    const r = ring.current;
    if (!d || !r || window.matchMedia("(pointer: coarse)").matches) return;

    let look: Look = "default";
    let shown = false;
    let tx = 0, ty = 0; // mouse
    let x = 0, y = 0, vx = 0, vy = 0; // ring position
    let size = SIZE.default, vs = 0; // ring size
    let frame = 0, last = 0;

    const draw = (now: number) => {
      const time = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (let t = 0; t < time; t += STEP) {
        // Trail: stiffness 260, damping 26, mass 0.2
        vx += ((260 * (tx - x) - 26 * vx) / 0.2) * STEP;
        vy += ((260 * (ty - y) - 26 * vy) / 0.2) * STEP;
        x += vx * STEP;
        y += vy * STEP;
        // Size: stiffness 300, damping 24, mass 1
        vs += (300 * (SIZE[look] - size) - 24 * vs) * STEP;
        size += vs * STEP;
      }
      const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 || Math.abs(vx) + Math.abs(vy) > 1;
      const growing = Math.abs(SIZE[look] - size) > 0.1 || Math.abs(vs) > 1;
      if (!moving) { x = tx; y = ty; vx = vy = 0; }
      if (!growing) { size = SIZE[look]; vs = 0; }
      d.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      r.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const px = `${size.toFixed(1)}px`;
      if (r.style.width !== px) r.style.width = r.style.height = px;
      frame = moving || growing ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const show = (on: boolean) => {
      if (on === shown) return;
      shown = on;
      d.style.opacity = r.style.opacity = on ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      show(true);
      wake();
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const next: Look =
        target.closest("[data-cursor]")?.getAttribute("data-cursor") === "view"
          ? "view"
          : target.closest("a, button, input, [role='button'], .clickable-hover")
            ? "hover"
            : "default";
      if (next === look) return;
      look = next;
      r.dataset.look = next;
      wake();
    };
    const onLeave = () => show(false);
    const onEnter = () => show(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none pointer-coarse:hidden">
      {/* 1. Precise Inner Dot */}
      <div
        ref={dot}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-red-600 rounded-full z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
      />
      {/* 2. Trailing Outer Ring / Morphing Capsule */}
      <div
        ref={ring}
        data-look="default"
        style={{ opacity: 0, width: SIZE.default, height: SIZE.default }}
        className="group/ring fixed top-0 left-0 rounded-full z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden border border-[rgba(9,9,11,0.18)] transition-[opacity,background-color,border-color] duration-200 data-[look=hover]:border-[1.5px] data-[look=hover]:border-[rgba(232,0,14,0.5)] data-[look=hover]:bg-[rgba(232,0,14,0.05)] data-[look=view]:border-[1.5px] data-[look=view]:border-[#E8000E] data-[look=view]:bg-[#E8000E]"
      >
        <span className="font-mono text-white text-[9px] tracking-widest font-extrabold uppercase whitespace-nowrap opacity-0 scale-[0.8] transition duration-200 group-data-[look=view]/ring:opacity-100 group-data-[look=view]/ring:scale-100">
          View
        </span>
      </div>
    </div>
  );
}
