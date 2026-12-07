"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const stages = [
  {
    age: "0 – 28 days",
    title: "Newborn",
    text: "Gentle NICU care, feeding support and early screening, so the very first days are safe.",
    src: "/images/hero-neonatal-hd.webp",
    alt: "Newborn baby cared for in the NICU",
    dot: "bg-dot-red",
    href: "/specialities#pediatric-neonatology",
  },
  {
    age: "0 – 5 years",
    title: "Infant & Toddler",
    text: "Timely vaccination, growth checks and fast help for fevers, coughs and tummy troubles.",
    src: "/images/hero-pediatric-hd.webp",
    alt: "Pediatrician examining a toddler with mother",
    dot: "bg-dot-orange",
    href: "/services/vaccination",
  },
  {
    age: "5 – 12 years",
    title: "School Age",
    text: "Allergy, nutrition, dental and skin care in a space where children feel like playing, not waiting.",
    src: "/images/gallery-toy-gallery.webp",
    alt: "Colourful toy gallery for children at the hospital",
    dot: "bg-dot-green",
    href: "/specialities",
  },
  {
    age: "12 – 18 years",
    title: "Teen Years",
    text: "Respectful, private guidance for growth, mental wellbeing and the changes of adolescence.",
    src: "/images/hero-family-hd.webp",
    alt: "Family walking through the hospital lounge",
    dot: "bg-dot-purple",
    href: "/appointment",
  },
];

/**
 * Pinned scroll story. The section is tall; the inner panel is sticky, and scroll progress through
 * the section picks the active life stage. Without JS or with reduced motion it still reads as
 * a normal list of four stages.
 */
export function GrowingUpStory() {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
      setProgress(p);
      setActive(Math.min(stages.length - 1, Math.floor(p * stages.length)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const s = stages[active];

  return (
    <section aria-label="Care at every age" className="bg-cream-50">
      <div ref={box} className="relative h-[320vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="site-container grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-cream-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-card">
                <span className={`h-2.5 w-2.5 rounded-full transition-colors duration-500 ${s.dot}`} />
                Growing up with us
              </p>

              <div key={s.title} className="story-in mt-5">
                <p className="text-sm font-bold uppercase tracking-widest text-ink-500">{s.age}</p>
                <h2 className="mt-2 text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
                  {s.title}
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-700 sm:text-lg">{s.text}</p>
                <Link
                  href={s.href}
                  data-magnetic
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700"
                >
                  Explore care
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>

              {/* Progress rail with the four stages */}
              <ol className="mt-10 flex max-w-lg items-center gap-3" aria-label="Life stages">
                {stages.map((st, i) => (
                  <li key={st.title} className="flex-1">
                    <span
                      className={`block h-1.5 rounded-full transition-colors duration-500 ${
                        i <= active ? st.dot : "bg-cream-300"
                      }`}
                    />
                    <span
                      className={`mt-2 block text-xs font-bold transition-colors ${
                        i === active ? "text-ink-900" : "text-ink-300"
                      }`}
                    >
                      {st.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div
                className="relative mx-auto aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-[2rem] shadow-luxe lg:aspect-[5/5]"
                style={{ clipPath: `inset(0 round 2rem)` }}
              >
                {stages.map((st, i) => (
                  <Image
                    key={st.src}
                    src={st.src}
                    alt={st.alt}
                    fill
                    sizes="(min-width:1024px) 46vw, 100vw"
                    aria-hidden={i !== active}
                    className="object-cover transition-opacity duration-700 ease-out"
                    style={{
                      opacity: i === active ? 1 : 0,
                      transform: `scale(${1 + (i === active ? progress * 0.06 : 0)})`,
                    }}
                  />
                ))}
                <span
                  aria-hidden
                  className={`absolute left-5 top-5 h-4 w-4 rounded-full ring-4 ring-white/80 transition-colors duration-500 ${s.dot}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
