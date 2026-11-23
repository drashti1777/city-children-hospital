"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  "/images/image04.webp",
  "/images/image02.webp",
  "/images/image08.webp",
  "/images/image10.webp",
];

const INTERVAL = 3000;

/** Background image slider for the hero. Auto-advances, pauses while its dots are focused, and has dot controls. */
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

  return (
    <div
      className="absolute inset-0"
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          aria-hidden={i !== index}
          className={`object-cover object-[70%_center] transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-4 px-5">
        <div className="flex gap-2" role="group" aria-label="Choose slide">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
