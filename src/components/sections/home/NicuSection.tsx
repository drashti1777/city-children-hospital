import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseMedical, Phone } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

/** Dark espresso-charcoal band (the logo's ring colour) featuring NICU/PICU and core services. */
export function NicuSection() {
  const others = services.filter((s) => s.slug !== "nicu-picu");
  return (
    <section className="relative overflow-hidden bg-ink-900 py-14 text-white lg:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl"
      />
      <div className="site-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Parallax className="aspect-[4/3] overflow-hidden rounded-[2rem] shadow-luxe">
              <Image
                src="/images/nicu-suite-hd.webp"
                alt="Modern NICU and PICU intensive care suite at City Children & Neonatal Hospital"
                width={1200}
                height={896}
                sizes="(min-width:1024px) 46vw, 100vw"
                className="h-full w-full object-cover"
              />
            </Parallax>
          </div>

          <Reveal className="lg:col-span-6">
            <SectionHeading align="left" tone="dark" eyebrow="Critical care" title="NICU & PICU Intensive Care" />
            <p className="mt-5 text-lg leading-relaxed text-cream-100">
              Dedicated Newborn, Pediatric, and Adolescent Indoor Critical Care — monitored around the clock by trained specialists.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-ink-900 transition hover:bg-brand-400"
              >
                Consult Critical Care
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${site.emergency.tel}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone aria-hidden className="h-4 w-4 text-brand-400" />
                {site.emergency.display}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/specialities"
            className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-400 hover:bg-white/10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-ink-900">
              <BriefcaseMedical aria-hidden className="h-6 w-6" />
            </span>
            <h3 className="mt-5 flex items-center justify-between text-lg font-bold !text-white">
              General Pediatrics Care
              <ArrowUpRight aria-hidden className="h-5 w-5 text-brand-300 transition group-hover:translate-x-0.5" />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-100">Overall Integrated Care</p>
          </Link>

          {others.map((s) => (
            <div
              key={s.slug}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition duration-300 hover:border-white/20 hover:bg-white/[0.08]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-ink-900">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold !text-white">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-100">{s.description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
