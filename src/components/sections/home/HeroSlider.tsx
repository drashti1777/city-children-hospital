"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/images/hero-pediatric-hd.webp",
    alt: "Indian pediatrician gently examining a smiling toddler with mother at City Children & Neonatal Hospital",
    tag: "Child-Friendly OPD",
    caption: "Warm, gentle pediatric consultations",
  },
  {
    src: "/images/hero-neonatal-hd.webp",
    alt: "Neonatal specialist tending to a peaceful newborn in modern warm-lit NICU incubator",
    tag: "24x7 NICU & PICU",
    caption: "Dedicated newborn & critical care",
  },
  {
    src: "/images/hero-family-hd.webp",
    alt: "Young family walking through a bright sunlit modern pediatric hospital lounge",
    tag: "Family Sanctuary",
    caption: "Calm, comforting spaces for families",
  },
];

const INTERVAL = 4500;

/** Framed HD showcase slider for the hero. Auto-advances and supports keyboard, click, and pause on focus/hover. */
export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  const go = (n: number) => setIndex((n + slides.length) % slides.length);
  const current = slides[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Floating badges */}
      <div className="animate-float absolute -left-4 top-8 z-20 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-luxe sm:flex">
        <span className="relative flex h-3 w-3">
          <span className="animate-ring absolute inline-flex h-full w-full rounded-full bg-dot-green" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-dot-green" />
        </span>
        <span className="text-xs font-bold text-ink-900">Doctors available now</span>
      </div>
      <div className="animate-float-slow absolute -right-3 bottom-24 z-20 hidden rounded-2xl bg-brand-500 px-4 py-3 text-ink-900 shadow-soft sm:block">
        <p className="text-xl font-extrabold leading-none">12+</p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-widest">Specialities</p>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-cream-100 shadow-luxe lg:aspect-[5/5] xl:aspect-[6/5]">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 48vw, 100vw"
            aria-hidden={i !== index}
            className={`object-cover transition-opacity duration-1000 ease-out ${
              i === index ? "animate-kenburns opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Bottom gradient scrim for crisp caption & dot legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-900/80 via-ink-900/35 to-transparent"
        />

        <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-5">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-900">
              {current.tag}
            </span>
            <p className="mt-1.5 truncate text-sm font-semibold text-white sm:text-base">
              {current.caption}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex" role="group" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Go to slide ${i + 1}: ${slide.tag}`}
                  aria-current={i === index || undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-white" : "w-2 bg-white/55 hover:bg-white/85"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-ink-900"
              >
                <ChevronLeft aria-hidden className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-ink-900"
              >
                <ChevronRight aria-hidden className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
