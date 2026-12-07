import { Ambulance, ArrowRight, Baby, CalendarCheck, Stethoscope, Syringe } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { LogoDots } from "@/components/ui/LogoDots";
import { HeroSlider } from "./HeroSlider";
import { HeroPlayground } from "./HeroPlayground";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

const highlights = [
  {
    icon: Ambulance,
    title: "24x7 Emergency",
    subtitle: "Pediatric & neonatal ambulance",
    href: `tel:${site.emergency.tel}`,
    external: true,
  },
  {
    icon: Baby,
    title: "NICU & PICU",
    subtitle: "Newborn & child critical care",
    href: "/specialities#pediatric-neonatology",
  },
  {
    icon: Syringe,
    title: "Quality Vaccination",
    subtitle: "Birth to 18 years protection",
    href: "/services/vaccination",
  },
  {
    icon: Stethoscope,
    title: "12 Specialities",
    subtitle: "Complete care under one roof",
    href: "/specialities",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-cream-200 bg-gradient-to-b from-cream-50 via-white to-cream-100/70">
      {/* Soft warm crescent aura echoing the hospital logo arc */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-200/35 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl"
      />

      <HeroPlayground />

      <div className="site-container relative z-[3] py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-cream-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 shadow-card">
              <LogoDots />
              <span>{site.tagline}</span>
            </div>

            <TextReveal
              as="h1"
              onLoad
              text="Gentle, Expert Care for Every Child & Newborn"
              className="mt-6 text-[2.35rem] font-semibold leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]"
            />

            <Reveal delay={0.35}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
                Established in {site.established} in Bhavnagar, {site.name} is a dedicated one-stop sanctuary for newborn, pediatric, and adolescent health — guided by{" "}
                <span className="text-shimmer font-bold">Excellence, Expertise &amp; Empathy</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button href="/appointment">
                  <CalendarCheck aria-hidden className="h-4 w-4" />
                  Book Appointment
                </Button>
                <Button href="/specialities" variant="soft">
                  Explore Specialities
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.15}>
              <HeroSlider />
            </Reveal>
          </div>
        </div>

        {/* Clean 4-column quick-access trust strip */}
        <Reveal stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-4">
          {highlights.map((item) => {
            const IconComp = item.icon;
            const inner = (
              <div className="group flex h-full items-center gap-3.5 rounded-2xl border border-cream-200 bg-white/95 p-4 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <IconComp aria-hidden className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink-900">{item.title}</span>
                  <span className="block truncate text-xs text-ink-500">{item.subtitle}</span>
                </span>
              </div>
            );
            return item.external ? (
              <a key={item.title} href={item.href}>
                {inner}
              </a>
            ) : (
              <Link key={item.title} href={item.href}>
                {inner}
              </Link>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
