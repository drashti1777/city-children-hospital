"use client";

import { useEffect, useRef } from "react";

/**
 * Playful floating objects (balloon, star, heart, cloud, stethoscope ring) around the hero.
 * Each object has a depth, so moving the mouse shifts them at different speeds (parallax).
 * Purely decorative: hidden from assistive tech and from small screens.
 */
const items = [
  { id: "balloon", depth: 34, pos: "right-[3%] top-[8%]", size: "h-24 w-16", float: "animate-float" },
  { id: "star", depth: 22, pos: "left-[44%] top-[5%]", size: "h-10 w-10", float: "animate-float-slow" },
  { id: "heart", depth: 28, pos: "right-[44%] bottom-[14%]", size: "h-12 w-12", float: "animate-float" },
  { id: "cloud", depth: 16, pos: "left-[3%] top-[10%]", size: "h-14 w-24", float: "animate-float-slow" },
  { id: "ring", depth: 40, pos: "right-[2%] bottom-[22%]", size: "h-16 w-16", float: "animate-float" },
] as const;

function Shape({ id }: { id: (typeof items)[number]["id"] }) {
  switch (id) {
    case "balloon":
      return (
        <svg viewBox="0 0 60 90" className="h-full w-full">
          <path d="M30 4C14 4 6 18 8 32c2 16 14 28 22 30 8-2 20-14 22-30C54 18 46 4 30 4z" fill="#e32b26" />
          <path d="M20 14c-6 4-8 12-6 18" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M30 62l-4 6h8z" fill="#b51f1b" />
          <path d="M30 68c-4 6 4 10 0 20" stroke="#6d655b" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full">
          <path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f28c1c" />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full">
          <path d="M20 35S4 25 4 14a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 11-16 21-16 21z" fill="#8a4bbd" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 90 56" className="h-full w-full">
          <path d="M22 50a16 16 0 0 1-2-32 22 22 0 0 1 42-4 18 18 0 0 1 8 36z" fill="#2f7fcf" fillOpacity=".85" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 60 60" className="h-full w-full">
          <circle cx="30" cy="30" r="22" fill="none" stroke="#1f9a52" strokeWidth="8" />
          <circle cx="30" cy="30" r="6" fill="#1f9a52" />
        </svg>
      );
  }
}

export function HeroPlayground() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        nodes.forEach((n) => {
          const d = Number(n.dataset.depth);
          n.style.transform = `translate(${-nx * d}px, ${-ny * d}px)`;
        });
      });
    };
    section.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 z-[2] hidden lg:block">
      {items.map((it) => (
        <div
          key={it.id}
          data-depth={it.depth}
          className={`absolute transition-transform duration-300 ease-out ${it.pos}`}
        >
          <div className={`${it.size} ${it.float} drop-shadow-lg`}>
            <Shape id={it.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
