"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, ExternalLink } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

export type ShowcaseItem = {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  image?: { src: string; alt: string };
  readMore?: string;
  doctors: { slug: string; name: string; qualifications: string; image: string }[];
};

/** Split department showcase: 12 department tabs alongside the active department detail card. */
export function SpecialityShowcase({ items }: { items: ShowcaseItem[] }) {
  const [openSlug, setOpenSlug] = useState<string>(items[0]?.slug ?? "");

  // Header menu links to /specialities#<slug>: select that department and scroll smoothly to it.
  useEffect(() => {
    const openSlugFromHash = (hash: string) => {
      const slug = decodeURIComponent(hash.replace(/^#/, ""));
      if (!items.some((i) => i.slug === slug)) return;
      setOpenSlug(slug);
      requestAnimationFrame(() => {
        document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    };
    const fromLocation = () => openSlugFromHash(window.location.hash);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash) openSlugFromHash(url.hash);
    };

    fromLocation();
    const retry = setTimeout(fromLocation, 100);
    window.addEventListener("hashchange", fromLocation);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(retry);
      window.removeEventListener("hashchange", fromLocation);
      document.removeEventListener("click", onClick);
    };
  }, [items]);

  const current = items.find((i) => i.slug === openSlug) ?? items[0];
  if (!current) return null;

  return (
    <Reveal className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
      <div
        role="tablist"
        aria-label="Pediatric departments"
        className="order-2 grid gap-3 sm:grid-cols-2 lg:order-1 lg:col-span-6"
      >
        {items.map((s) => {
          const active = s.slug === current.slug;
          return (
            <button
              key={s.slug}
              type="button"
              id={s.slug}
              role="tab"
              aria-selected={active}
              aria-controls="dept-detail-panel"
              onClick={() => setOpenSlug(s.slug)}
              className={`group scroll-mt-32 flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                active
                  ? "border-brand-400 bg-white shadow-soft"
                  : "border-cream-200 bg-white/80 hover:border-brand-300 hover:bg-white hover:shadow-card"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                  active
                    ? "bg-brand-600 text-white"
                    : "bg-leaf-100 text-leaf-600 group-hover:bg-brand-50 group-hover:text-brand-700"
                }`}
              >
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <span
                className={`min-w-0 flex-1 truncate text-sm font-bold sm:text-[15px] ${
                  active ? "text-brand-700" : "text-ink-900"
                }`}
              >
                {s.name}
              </span>
              <ArrowRight
                aria-hidden
                className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                  active
                    ? "translate-x-0.5 text-brand-600"
                    : "text-ink-400 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div
        id="dept-detail-panel"
        role="tabpanel"
        aria-labelledby={current.slug}
        className="order-1 lg:order-2 lg:col-span-6"
      >
        <article
          key={current.slug}
          className="story-in overflow-hidden rounded-[1.75rem] border border-cream-200 bg-white p-5 shadow-luxe sm:p-6"
        >
          <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-cream-100">
            {current.image ? (
              <Image
                src={current.image.src}
                alt={current.image.alt}
                fill
                sizes="(min-width:1024px) 44vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-100 to-cream-100 text-brand-600">
                <Icon name={current.icon} className="h-16 w-16" />
              </div>
            )}
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-brand-700 shadow-card backdrop-blur-sm">
              <Icon name={current.icon} className="h-3.5 w-3.5" />
              Department
            </span>
          </div>

          <div className="mt-5">
            <h3 className="font-display text-2xl font-bold text-ink-900">{current.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-base">{current.summary}</p>

            {current.doctors.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {current.doctors.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/doctors/${d.slug}`}
                      className="flex items-center gap-3 rounded-xl bg-cream-100 p-1.5 pr-4 transition hover:bg-brand-50"
                    >
                      <Image src={d.image} alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-cover object-top" />
                      <span className="text-sm">
                        <span className="block font-bold">{d.name}</span>
                        <span className="block text-ink-700">({d.qualifications})</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-cream-200 pt-4">
              <Link
                href={`/appointment?speciality=${encodeURIComponent(current.name)}`}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-soft"
              >
                <CalendarCheck aria-hidden className="h-4 w-4 transition-transform group-hover/btn:rotate-12" />
                Book Appointment
              </Link>
              {current.readMore && (
                <a
                  href={current.readMore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-300 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
                >
                  Read More
                  <ExternalLink aria-hidden className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </Reveal>
  );
}
