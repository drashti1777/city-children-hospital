"use client";

import Image from "next/image";
import { useState } from "react";

type Img = { title: string; src: string };

/** Facility tabs on one side; the chosen photo flips forward in 3D on the other. Photos keep their 3:2 shape. */
export function FacilityShowcase({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <ul role="tablist" aria-label="Facilities" className="grid gap-3 lg:col-span-5">
        {images.map((img, i) => (
          <li key={img.src} role="presentation">
            <button
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`group flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition ${
                active === i ? "bg-white shadow-soft" : "hover:bg-white/60"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display font-extrabold transition ${
                  active === i ? "bg-brand-600 text-white" : "bg-cream-200 text-ink-700"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`text-lg font-bold ${active === i ? "text-ink-900" : "text-ink-700"}`}>{img.title}</span>
              <span aria-hidden className={`ml-auto h-1 rounded-full bg-brand-500 transition-all ${active === i ? "w-10" : "w-0"}`} />
            </button>
          </li>
        ))}
      </ul>

      <div className="relative w-full lg:col-span-7" style={{ perspective: "1600px" }}>
        <div aria-hidden className="absolute -inset-3 rotate-2 rounded-[2rem] bg-brand-200/60" />
        <div className="relative aspect-[3/2]" style={{ transformStyle: "preserve-3d" }}>
          {images.map((img, i) => (
            <figure
              key={img.src}
              role="tabpanel"
              aria-hidden={active !== i}
              className="absolute inset-0 overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-white shadow-soft transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                opacity: active === i ? 1 : 0,
                transform: active === i ? "rotateY(0deg) translateZ(0)" : `rotateY(${i < active ? -35 : 35}deg) translateZ(-160px)`,
              }}
            >
              <Image src={img.src} alt={img.title} fill sizes="(min-width:1024px) 52vw, 100vw" className="object-cover" />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-sm font-bold text-ink-900 backdrop-blur">
                {img.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
