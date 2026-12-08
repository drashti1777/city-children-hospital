import type { Metadata } from "next";
import Image from "next/image";
import { Baby, HeartHandshake, Stethoscope, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/motion/Counter";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { facilityImages } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { GalleryGrid } from "@/components/sections/about/GalleryGrid";
import { HeroDeck } from "@/components/sections/about/HeroDeck";
import { FacilityShowcase } from "@/components/sections/about/FacilityShowcase";
import { Tilt } from "@/components/sections/about/Tilt";

export const metadata: Metadata = {
  title: "About Hospital",
  description: `About ${site.name}, Bhavnagar: established in ${site.established}, a newborn and child friendly hospital with OPD, indoor care, emergency care, operation theatre and pharmacy.`,
  alternates: { canonical: "/about" },
  openGraph: { images: [{ url: "/images/image08.webp" }] },
};

const approach = [
  { icon: Baby, color: "bg-dot-red", title: "Newborn care", text: "Neonatology, NICU and pediatric and neonatal emergency care with ambulance." },
  { icon: Stethoscope, color: "bg-dot-orange", title: "Child and adolescent care", text: "General pediatrics, vaccination from birth to 18 years, and indoor critical care." },
  { icon: Users, color: "bg-dot-green", title: "Specialist departments", text: "Twelve pediatric departments, from dentistry and dermatology to surgery and orthopedics." },
  { icon: HeartHandshake, color: "bg-dot-purple", title: "Counseling", text: "Child psychological, health guidance and genetic disorder counselling." },
];

const missionVision = [
  {
    key: "mission",
    label: "Mission",
    watermark: "MISSION",
    text: site.mission,
    src: "/images/hero-neonatal-hd.webp",
    alt: "Newborn care at City Children & Neonatal Hospital",
    imageSide: "left" as const,
  },
  {
    key: "vision",
    label: "Vision",
    watermark: "VISION",
    text: site.vision,
    src: "/images/hero-pediatric-hd.webp",
    alt: "Pediatrician caring for a child with mother",
    imageSide: "right" as const,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden hero-surface">
        <FloatingShapes className="pointer-events-none absolute -left-16 bottom-0 hidden w-80 opacity-70 lg:block" variant="dots" />
        <div className="relative mx-auto grid max-w-none items-center gap-8 px-5 pb-14 pt-6 lg:grid-cols-2 lg:gap-10 lg:px-16 2xl:px-24">
          <div className="lg:col-span-2"><Breadcrumbs items={[{ label: "About Hospital" }]} /></div>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-700 shadow-card">
              About us
            </p>
            <TextReveal as="h1" onLoad text={site.name} className="mt-4 text-4xl font-extrabold leading-[1.08] md:text-5xl" />
            <Reveal delay={0.4}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
                Established in {site.established} City Children And Neonatal Hospital ,Our Experience And Dedicated Qualified Team Provide A Best Service To Those In Need. It Is Truly Newborn And Child Friendly Hospital.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/appointment">Book Appointment</Button>
                <Button href="#mission-vision" variant="outline">Mission &amp; Vision</Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <HeroDeck established={site.established} />
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="relative z-10 mx-auto -mt-10 max-w-none px-5 lg:px-16 2xl:px-24">
        <Reveal stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-ink-700 shadow-soft lg:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className="bg-ink-900 px-6 py-8 text-center">
              <p className="font-display text-4xl font-extrabold text-brand-300 md:text-5xl">
                <Counter value={s.value} />+
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink-100">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* About the hospital */}
      <section className="mx-auto grid max-w-none items-center gap-10 overflow-x-clip px-5 py-14 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-16 2xl:px-24">
        <Reveal className="lg:col-span-5">
          <SectionHeading align="left" eyebrow="About the hospital" title="A hospital for newborns, children and adolescents" />
          <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
            {site.name} is located in Bhavnagar and has been serving families since {site.established}. Its facilities include {site.facilities.slice(0, -1).join(", ")} and {site.facilities.at(-1)}.
          </p>
        </Reveal>

        {/* Target of the hero "Mission & Vision" button. scroll-mt keeps it clear of the sticky header. */}
        <div id="mission-vision" className="scroll-mt-40 space-y-12 px-2 py-6 sm:space-y-14 sm:px-5 lg:col-span-7">
          {missionVision.map((item, idx) => {
            const isLeft = item.imageSide === "left";
            return (
              <Reveal key={item.key} direction={isLeft ? "left" : "right"} delay={idx * 0.12} className="group relative">
                <span
                  aria-hidden
                  className={`pointer-events-none absolute z-10 select-none font-display text-4xl font-extrabold uppercase tracking-wider text-ink-900/[0.08] transition-all duration-500 ease-out sm:text-5xl ${
                    isLeft
                      ? "-top-5 right-6 group-hover:-translate-y-1 group-hover:text-brand-600/15"
                      : "-bottom-5 left-6 group-hover:translate-y-1 group-hover:text-brand-600/15"
                  }`}
                >
                  {item.watermark}
                </span>

                <blockquote
                  className={`relative flex items-center gap-5 rounded-2xl border border-cream-200 bg-white px-5 py-6 shadow-luxe transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft motion-reduce:hover:translate-y-0 sm:gap-8 sm:px-8 sm:py-7 ${
                    isLeft ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border-4 border-white shadow-luxe transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-105 motion-reduce:group-hover:scale-100 sm:h-44 sm:w-44 ${
                      isLeft ? "-my-10 -ml-7 -rotate-6 sm:-ml-10" : "-my-10 -mr-7 rotate-6 sm:-mr-10"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 640px) 380px, 260px"
                      className="object-cover"
                    />
                  </div>

                  <div className={`min-w-0 flex-1 ${isLeft ? "text-right" : "text-left"}`}>
                    <h3 className="text-xl font-extrabold text-ink-900 transition-colors duration-300 group-hover:text-brand-700 sm:text-2xl">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-700 sm:text-base">{item.text}</p>
                  </div>
                </blockquote>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Facilities, 3D showcase */}
      <section className="overflow-hidden bg-cream-100 py-14 lg:py-16">
        <div className="mx-auto max-w-none px-5 lg:px-16 2xl:px-24">
          <SectionHeading eyebrow="Hospital environment and infrastructure" title="Facilities under one roof" />
          <div className="mt-10">
            <FacilityShowcase images={[...facilityImages]} />
          </div>
          <p className="mt-8 text-center text-sm text-ink-500">{site.address.full}</p>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-none px-5 py-24 lg:px-16 2xl:px-24">
        <SectionHeading eyebrow="Our approach to child healthcare" title="One stop solution for newborn, child and adolescent health" />
        <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <Tilt key={a.title} max={12} className="h-full">
              <div className="h-full rounded-[1.75rem] border border-cream-200 bg-white p-7 shadow-card">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-card ${a.color}`}>
                  <a.icon aria-hidden className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold">{a.title}</h3>
                <p className="mt-2 text-ink-700">{a.text}</p>
              </div>
            </Tilt>
          ))}
        </Reveal>
        <p className="mt-8 text-center text-sm text-ink-500">
          Services: {services.map((s) => s.name).join(", ")}.
        </p>
      </section>

      {/* Commitment */}
      {/* <section className="mx-auto max-w-none px-5 py-24 lg:px-16 2xl:px-24">
        <div className="grid items-center gap-8 rounded-[2rem] bg-ink-900 p-8 text-white md:grid-cols-[1.5fr_1fr] md:p-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-300">Our commitment to children and parents</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white md:text-4xl">Here for your family, day and night</h2>
            <p className="mt-4 max-w-xl text-lg text-ink-100">
              Our emergency service runs 24x7, with ambulance support for pediatric and neonatal emergencies.
            </p>
          </div>
          <a
            href={`tel:${site.emergency.tel}`}
            className="flex flex-col items-start gap-1 rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 transition hover:bg-white/15 md:items-center md:text-center"
          >
            <span className="text-sm font-semibold text-ink-100">Emergency number</span>
            <span className="font-display text-2xl font-extrabold text-brand-300 md:text-3xl">{site.emergency.display}</span>
          </a>
        </div>
      </section> */}

      {/* Gallery */}
      {/* <section className="mx-auto max-w-none px-5 pb-12 lg:px-16 2xl:px-24">
        <SectionHeading eyebrow="Hospital gallery" title="Inside our hospital" />
        <GalleryGrid images={[...facilityImages]} />
      </section> */}

      <AppointmentCTA />
    </>
  );
}
