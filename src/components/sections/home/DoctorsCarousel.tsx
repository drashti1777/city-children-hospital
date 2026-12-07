"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Doctor } from "@/data/doctors";

const PER_PAGE = 4;
const INTERVAL_MS = 4500;

/** Shows 4 people at a time and slides smoothly with prev/next controls and page indicators. */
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

  const go = (next: number) => setPage((next + pages.length) % pages.length);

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
              className="grid w-full shrink-0 grid-cols-1 gap-5 px-1 py-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {group.map((d, j) => (
                <li
                  key={d.slug}
                  className={`h-full transition duration-700 ease-out motion-reduce:transition-none ${
                    i === page ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: i === page ? `${j * 80}ms` : "0ms" }}
                >
                  <Link
                    href={`/doctors/${d.slug}`}
                    className="group flex h-full flex-col items-center rounded-[1.75rem] border border-cream-200 bg-cream-50/70 p-6 text-center transition duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:bg-white hover:shadow-soft"
                  >
                    <span className="relative block aspect-square w-28 sm:w-32">
                      <span className="absolute -inset-1.5 rounded-full border border-dashed border-brand-300/80 transition duration-500 group-hover:rotate-45 group-hover:border-brand-500" />
                      <span className="absolute inset-0 overflow-hidden rounded-full bg-cream-100 ring-4 ring-white shadow-card">
                        <Image
                          src={d.image}
                          alt=""
                          fill
                          sizes="128px"
                          className="object-cover object-top transition duration-700 group-hover:scale-105"
                        />
                      </span>
                    </span>

                    <span className="mt-5 line-clamp-2 min-h-[2.75rem] font-display text-lg font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                      {d.name}
                    </span>
                    <span className="mt-1 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-700 ring-1 ring-cream-200">
                      {d.qualifications}
                    </span>
                    {d.designation ? (
                      <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand-700">
                        {d.designation}
                      </span>
                    ) : (
                      <span className="mt-2 text-xs text-ink-500">
                        {d.staff ? "Hospital Administration" : "Medical Specialist"}
                      </span>
                    )}

                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold uppercase tracking-wider text-brand-700 opacity-85 transition group-hover:opacity-100">
                      View Profile
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {pages.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(page - 1)}
            aria-label="Previous specialists"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-300 bg-white text-ink-700 transition hover:border-brand-500 hover:text-brand-700"
          >
            <ChevronLeft aria-hidden className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {pages.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show doctors ${i * PER_PAGE + 1} to ${Math.min((i + 1) * PER_PAGE, doctors.length)}`}
                aria-current={i === page || undefined}
                onClick={() => setPage(i)}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  i === page ? "w-8 bg-brand-600" : "w-2.5 bg-cream-300 hover:bg-brand-300"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(page + 1)}
            aria-label="Next specialists"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-300 bg-white text-ink-700 transition hover:border-brand-500 hover:text-brand-700"
          >
            <ChevronRight aria-hidden className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
