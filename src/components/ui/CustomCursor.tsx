"use client";

import { useEffect, useRef } from "react";

/**
 * Soft ring cursor that follows the pointer, grows over links and buttons, and shows a label when an
 * element has data-cursor="Label". Elements with data-magnetic gently pull towards the pointer.
 * Only runs on devices with a fine pointer and when reduced motion is not requested.
 */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ring.current;
    const text = label.current;
    if (!fine || reduce || !el || !text) return;

    el.style.opacity = "0";
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const releaseMagnet = () => {
      if (magnet) {
        magnet.style.transform = "";
        magnet = null;
      }
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      const hit = target?.closest<HTMLElement>("a, button, summary, [data-cursor]");
      const cursorLabel = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      text.textContent = cursorLabel;
      el.dataset.state = cursorLabel ? "label" : hit ? "hover" : "idle";

      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) releaseMagnet();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate(${dx * 0.22}px, ${dy * 0.28}px)`;
      }
    };
    const onLeave = () => {
      el.style.opacity = "0";
      releaseMagnet();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      releaseMagnet();
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      data-state="idle"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[300] hidden h-9 w-9 items-center justify-center rounded-full border-2 border-brand-500 text-[11px] font-bold text-white transition-[width,height,background-color,border-color] duration-200 md:flex"
    >
      <span ref={label} />
    </div>
  );
}
