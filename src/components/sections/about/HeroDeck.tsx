"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const photos = [
  { src: "/images/image08.webp", alt: "Consultation chamber at City Children & Neonatal Hospital", label: "Consultation Suite" },
  { src: "/images/image04.webp", alt: "Hospital entrance and pediatric corridor", label: "Hospital Entrance" },
  { src: "/images/image02.webp", alt: "Comfortable waiting lounge for families", label: "Waiting Lounge" },
];

const INTERVAL = 2500;

/** Clean single-frame hospital photo showcase with auto-advance and thumbnail switcher for the About hero. */
export function HeroDeck({ established }: { established: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = photos[active];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % photos.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      className="mx-auto w-full max-w-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.75rem] border border-cream-200 bg-cream-100 shadow-luxe">
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            priority={i === 0}
            sizes="(min-width:1024px) 46vw, 100vw"
            aria-hidden={i !== active}
            className={`object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-900/85 via-ink-900/35 to-transparent"
        />

        <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-4 sm:inset-x-6 sm:bottom-5">
          <div className="text-white">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <span>Since {established}</span>
              <span aria-hidden className="text-white/40">•</span>
              <span className="inline-flex items-center gap-1.5 text-white">
                <span className="h-2 w-2 rounded-full bg-dot-red" />
                24x7 Emergency
              </span>
            </div>
            <p className="mt-1 text-base font-bold sm:text-lg">{current.label}</p>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Hospital photos">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View ${photo.label}`}
                aria-pressed={i === active}
                className={`relative h-10 w-14 overflow-hidden rounded-lg transition-all duration-200 ${
                  i === active
                    ? "ring-2 ring-brand-400 ring-offset-2 ring-offset-ink-900"
                    : "opacity-70 ring-1 ring-white/40 hover:opacity-100"
                }`}
              >
                <Image src={photo.src} alt="" fill sizes="56px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
