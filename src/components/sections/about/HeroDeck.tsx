"use client";

import Image from "next/image";
import { useRef } from "react";

const layers = [
  { src: "/images/image04.webp", alt: "Hospital interior", cls: "left-0 top-6 w-[58%] -rotate-6", z: 20 },
  { src: "/images/image02.webp", alt: "Hospital care area", cls: "right-0 top-0 w-[52%] rotate-6", z: 40 },
  { src: "/images/image08.webp", alt: "City Children & Neonatal Hospital", cls: "left-[14%] bottom-0 w-[72%]", z: 80 },
];

/** Three hospital photos stacked in 3D space. The stack follows the mouse; static for touch and reduced motion. */
export function HeroDeck({ established }: { established: string }) {
  const scene = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scene.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg)`;
  };
  const reset = () => {
    if (scene.current) scene.current.style.transform = "";
  };

  return (
    <div onPointerMove={move} onPointerLeave={reset} className="relative mx-auto w-full max-w-2xl" style={{ perspective: "1200px" }}>
      <div
        ref={scene}
        className="about-deck relative aspect-[5/4] transition-transform duration-300 ease-out"
        style={{ transformStyle: "preserve-3d" }}
      >
        {layers.map((l, i) => (
          <div
            key={l.src}
            className={`absolute aspect-[4/3] overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-white shadow-soft ${l.cls}`}
            style={{ transform: `translateZ(${l.z}px)` }}
          >
            <Image src={l.src} alt={l.alt} fill priority={i === 2} sizes="(min-width:1024px) 32vw, 70vw" className="object-cover" />
          </div>
        ))}

        <div className="absolute left-2 bottom-10 rounded-2xl bg-white px-4 py-3 shadow-card sm:-left-6" style={{ transform: "translateZ(130px)" }}>
          <p className="text-xs font-bold uppercase tracking-widest text-ink-500">Since</p>
          <p className="font-display text-xl font-extrabold text-brand-700">{established}</p>
        </div>
        <div className="absolute right-2 bottom-24 flex items-center gap-2 rounded-2xl bg-ink-900 px-4 py-3 text-white shadow-card sm:-right-4" style={{ transform: "translateZ(150px)" }}>
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-dot-red opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-dot-red" />
          </span>
          <span className="text-sm font-bold">24x7 Emergency</span>
        </div>
      </div>
    </div>
  );
}
