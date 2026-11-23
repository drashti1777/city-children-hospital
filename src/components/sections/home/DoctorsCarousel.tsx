"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Doctor } from "@/data/doctors";

const PER_PAGE = 4;
const INTERVAL_MS = 4000;

/** Shows 4 people at a time and slides to the next 4. Pauses on hover/focus; no auto-slide for reduced motion. */
export function DoctorsCarousel({ doctors }: { doctors: Doctor[] }) {
  const pages: Doctor[][] = [];
  for (let i = 0; i < doctors.length; i += PER_PAGE) pages.push(doctors.slice(i, i + PER_PAGE));

  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || pages.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPage((p) => (p + 1) % pages.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, pages.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {pages.map((group, i) => (
            <ul
              key={i}
              aria-hidden={i !== page || undefined}
              inert={i !== page}
              className="grid w-full shrink-0 grid-cols-2 gap-5 px-1 py-4 md:grid-cols-4"
            >
              {group.map((d, j) => (
                <li
                  key={d.slug}
                  className={`h-full transition duration-700 ease-out motion-reduce:transition-none ${
                    i === page ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: i === page ? `${j * 90}ms` : "0ms" }}
                >
                  <Link
                    href={`/doctors/${d.slug}`}
                    className="group flex h-full flex-col items-center rounded-3xl bg-cream-50 p-5 text-center ring-1 ring-cream-200 transition duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-soft hover:ring-brand-200"
                  >
                    <span className="relative block aspect-square w-28 sm:w-32">
                      <span className="absolute inset-0 overflow-hidden rounded-full bg-cream-100 ring-4 ring-white shadow-card">
                        <Image
                          src={d.image}
                          alt=""
                          fill
                          sizes="128px"
                          className="object-cover object-top transition duration-700 group-hover:scale-110"
                        />
                      </span>
                    </span>
                    {/* Fixed two-line name area keeps every card the same height */}
                    <span className="mt-4 line-clamp-2 h-[2.75rem] font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                      {d.name}
                    </span>
                    <span className="mt-1 line-clamp-2 h-10 text-sm leading-5 text-ink-700">{d.qualifications}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {pages.length > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show doctors ${i * PER_PAGE + 1} to ${Math.min((i + 1) * PER_PAGE, doctors.length)}`}
              aria-current={i === page || undefined}
              onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-all duration-500 ${i === page ? "w-8 bg-brand-600" : "w-2.5 bg-cream-300 hover:bg-brand-300"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
