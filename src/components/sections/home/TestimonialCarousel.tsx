"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/data/content";
import { TestimonialCard } from "@/components/cards/TestimonialCard";

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.9, behavior: "smooth" });

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Parent testimonials">
      <ul ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
        {items.map((t) => (
          <li key={t.author} className="w-full shrink-0 snap-center md:w-[calc(50%-0.625rem)]">
            <TestimonialCard quote={t.quote} author={t.author} placeholder={t.dummy} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-center gap-3">
        <button onClick={() => scroll(-1)} aria-label="Previous testimonials" className="rounded-full bg-white p-3 shadow-card hover:bg-brand-100">
          <ChevronLeft aria-hidden />
        </button>
        <button onClick={() => scroll(1)} aria-label="Next testimonials" className="rounded-full bg-white p-3 shadow-card hover:bg-brand-100">
          <ChevronRight aria-hidden />
        </button>
      </div>
    </div>
  );
}
