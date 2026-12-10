"use client";

import { useMemo, useRef, useState } from "react";
import { SelectWrap } from "@/components/forms/SelectWrap";
import { Search, SearchX } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { getGsap } from "@/lib/gsap";
import type { Doctor } from "@/data/doctors";

const ALL = "all";
const UNSPECIFIED = "unspecified";

export function DoctorDirectory({ doctors }: { doctors: Doctor[] }) {
  const [query, setQuery] = useState("");
  const [speciality, setSpeciality] = useState(ALL);
  const grid = useRef<HTMLUListElement>(null);

  // Filter options come from the data, so they update automatically when specialities are added.
  const options = useMemo(() => {
    const named = [...new Set(doctors.map((d) => d.speciality).filter((s): s is string => !!s))].sort();
    const hasUnspecified = doctors.some((d) => !d.speciality);
    return { named, hasUnspecified };
  }, [doctors]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((d) => {
      const matchesName = !q || d.name.toLowerCase().includes(q);
      const matchesSpec =
        speciality === ALL || (speciality === UNSPECIFIED ? !d.speciality : d.speciality === speciality);
      return matchesName && matchesSpec;
    });
  }, [doctors, query, speciality]);

  const key = results.map((d) => d.slug).join("|");

  useGSAP(
    () => {
      const el = grid.current;
      if (!el || !el.children.length) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = Array.from(el.children) as HTMLElement[];
        const directions = [
          { x: -56, y: 16 },
          { x: 0, y: 52 },
          { x: 0, y: -44 },
          { x: 56, y: 16 },
        ];
        cards.forEach((card, i) => {
          const dir = directions[i % directions.length];
          gsap.set(card, { transition: "none" });
          gsap.from(card, {
            opacity: 0,
            x: dir.x,
            y: dir.y,
            scale: 0.94,
            duration: 0.75,
            delay: (i % 4) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
            onComplete: () => {
              gsap.set(card, { clearProps: "transition,opacity,transform" });
            },
          });
        });
      });
    },
    { scope: grid, dependencies: [key], revertOnUpdate: true },
  );

  return (
    <div className="overflow-x-clip">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-4 rounded-3xl bg-brand-50 p-5 md:grid-cols-[1fr_16rem]">
        <div>
          <label htmlFor="doctor-search" className="mb-1 block text-sm font-semibold">Search by name</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" />
            <input
              id="doctor-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Dr. Patel"
              className="w-full rounded-2xl border border-brand-200 bg-white py-3 pl-12 pr-4 outline-none focus:border-brand-500"
            />
          </div>
        </div>
        <div>
          <label htmlFor="doctor-speciality" className="mb-1 block text-sm font-semibold">Speciality</label>
          <SelectWrap>
          <select
            id="doctor-speciality"
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
            className="w-full appearance-none rounded-2xl border border-brand-200 bg-white bg-none py-3 pl-4 pr-11 outline-none focus:border-brand-500"
          >
            <option value={ALL}>All specialities</option>
            {options.named.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
            {options.hasUnspecified && <option value={UNSPECIFIED}>Not yet listed</option>}
          </select>
          </SelectWrap>
        </div>
      </form>

      <p role="status" aria-live="polite" className="mt-5 text-sm text-ink-500">
        Showing {results.length} of {doctors.length} doctors
      </p>

      {results.length > 0 ? (
        <ul ref={grid} className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((d) => (
            <li key={d.slug}><DoctorCard doctor={d} showActions /></li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-3xl bg-leaf-50 p-10 text-center">
          <SearchX aria-hidden className="mx-auto h-10 w-10 text-leaf-600" />
          <p className="mt-3 font-semibold">No doctors match your search.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setSpeciality(ALL); }}
            className="mt-4 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
