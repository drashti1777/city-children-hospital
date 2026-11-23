"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, ChevronDown, ExternalLink } from "lucide-react";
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

/** FAQ-style accordion. One department open at a time; height animates via grid-template-rows. */
export function SpecialityShowcase({ items }: { items: ShowcaseItem[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(items[0]?.slug ?? null);

  // Header menu links to /specialities#<slug>: open that department and scroll to it.
  useEffect(() => {
    const openSlugFromHash = (hash: string) => {
      const slug = decodeURIComponent(hash.replace(/^#/, ""));
      if (!items.some((i) => i.slug === slug)) return;
      setOpenSlug(slug);
      // Wait a frame so the row is laid out, then bring it below the sticky header.
      requestAnimationFrame(() => {
        document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    const fromLocation = () => openSlugFromHash(window.location.hash);

    // Next.js <Link> updates the URL after the click handlers run (and without "hashchange"),
    // so read the target department straight from the clicked link instead of the URL.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash) openSlugFromHash(url.hash);
    };

    fromLocation();
    // Arriving from another page: the hash can land a moment after this component mounts.
    const retry = setTimeout(fromLocation, 100);
    window.addEventListener("hashchange", fromLocation);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(retry);
      window.removeEventListener("hashchange", fromLocation);
      document.removeEventListener("click", onClick);
    };
  }, [items]);

  return (
    <Reveal stagger className="space-y-3">
      {items.map((s) => {
        const open = s.slug === openSlug;
        return (
          <div
            key={s.slug}
            id={s.slug}
            className={`scroll-mt-32 rounded-2xl bg-white transition-shadow duration-300 ${open ? "shadow-soft" : "shadow-card"}`}
          >
            <h3>
              <button
                type="button"
                id={`dept-${s.slug}`}
                aria-expanded={open}
                aria-controls={`dept-panel-${s.slug}`}
                onClick={() => setOpenSlug(open ? null : s.slug)}
                className="flex w-full items-center gap-4 rounded-2xl p-5 text-left font-bold"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                    open ? "bg-brand-600 text-white" : "bg-leaf-100 text-leaf-600"
                  }`}
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="flex-1">{s.name}</span>
                <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              </button>
            </h3>

            <div
              id={`dept-panel-${s.slug}`}
              role="region"
              aria-labelledby={`dept-${s.slug}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden" inert={!open}>
                <div
                  className={`grid gap-5 px-5 pb-5 transition duration-500 ease-out motion-reduce:transition-none sm:grid-cols-[16rem_1fr] ${
                    open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                  }`}
                >
                  {/* Image: wipes in from the left and settles from a slight zoom */}
                  <div
                    className={`group/img relative aspect-[4/3] overflow-hidden rounded-xl transition-[clip-path] delay-150 duration-700 ease-out motion-reduce:transition-none ${
                      open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"
                    }`}
                  >
                    {s.image ? (
                      <Image
                        src={s.image.src}
                        alt={s.image.alt}
                        fill
                        sizes="(min-width:640px) 256px, 100vw"
                        className={`object-cover transition-transform duration-1000 ease-out group-hover/img:scale-105 motion-reduce:transition-none ${
                          open ? "scale-100" : "scale-110"
                        }`}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-100 to-cream-100 text-brand-600">
                        <Icon
                          name={s.icon}
                          className={`h-14 w-14 transition-transform delay-300 duration-700 ease-out motion-reduce:transition-none ${
                            open ? "rotate-0 scale-100" : "-rotate-12 scale-50"
                          }`}
                        />
                      </div>
                    )}
                  </div>

                  {/* Text, doctors and buttons rise in one after another */}
                  <div>
                    <p
                      className={`text-ink-700 transition delay-200 duration-500 ease-out motion-reduce:transition-none ${
                        open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                      }`}
                    >
                      {s.summary}
                    </p>

                    {s.doctors.length > 0 && (
                      <ul
                        className={`mt-4 flex flex-wrap gap-2 transition delay-300 duration-500 ease-out motion-reduce:transition-none ${
                          open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}
                      >
                        {s.doctors.map((d) => (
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

                    <div
                      className={`mt-4 flex flex-wrap items-center gap-2 transition delay-[400ms] duration-500 ease-out motion-reduce:transition-none ${
                        open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                      }`}
                    >
                      <Link
                        href={`/appointment?speciality=${encodeURIComponent(s.name)}`}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-soft"
                      >
                        <CalendarCheck aria-hidden className="h-4 w-4 transition-transform group-hover/btn:rotate-12" /> Book Appointment
                      </Link>
                      {s.readMore && (
                        <a
                          href={s.readMore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-brand-300 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
                        >
                          Read More <ExternalLink aria-hidden className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </Reveal>
  );
}
