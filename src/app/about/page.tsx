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

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden hero-surface">
        <FloatingShapes className="pointer-events-none absolute -left-16 bottom-0 hidden w-80 opacity-70 lg:block" variant="dots" />
        <div className="relative mx-auto grid max-w-none items-center gap-12 px-5 pb-20 pt-8 lg:grid-cols-2 lg:px-16 2xl:px-24">
          <div className="lg:col-span-2"><Breadcrumbs items={[{ label: "About Hospital" }]} /></div>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-700 shadow-card">
              About us
            </p>
            <TextReveal as="h1" onLoad text={site.name} className="mt-5 text-4xl font-extrabold leading-[1.1] md:text-6xl" />
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-lg text-ink-700">
                Established in {site.established} City Children And Neonatal Hospital ,Our Experience And Dedicated Qualified Team Provide A Best Service To Those In Need. It Is Truly Newborn And Child Friendly Hospital.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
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
      <section className="mx-auto grid max-w-none items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-16 2xl:px-24">
        <div className="grid grid-cols-2 gap-4">
          <Tilt className="col-span-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] shadow-soft">
              <Image src="/images/image10.webp" alt="Inside the hospital" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </Tilt>
          <Tilt>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem] shadow-card">
              <Image src="/images/g5.webp" alt="Out-patient department" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </Tilt>
          <Tilt>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem] shadow-card">
              <Image src="/images/g1.webp" alt="Indoor checkup" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </Tilt>
        </div>
        <Reveal>
          <SectionHeading align="left" eyebrow="About the hospital" title="A hospital for newborns, children and adolescents" />
          <p className="mt-5 text-lg text-ink-700">
            {site.name} is located in Bhavnagar and has been serving families since {site.established}. Its facilities include {site.facilities.slice(0, -1).join(", ")} and {site.facilities.at(-1)}.
          </p>
          {/* Target of the hero "Mission & Vision" button. scroll-mt keeps it clear of the sticky header. */}
          <div id="mission-vision" className="scroll-mt-40">
            <blockquote className="mt-8 rounded-2xl border-l-4 border-brand-500 bg-brand-50 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Our mission</p>
              <p className="mt-2 text-lg font-semibold text-ink-900">{site.mission}</p>
            </blockquote>
            <blockquote className="mt-4 rounded-2xl border-l-4 border-brand-500 bg-brand-50 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Our vision</p>
              <p className="mt-2 text-lg font-semibold text-ink-900">{site.vision}</p>
            </blockquote>
          </div>
        </Reveal>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden bg-brand-600 py-24 text-white">
        <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-400/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-brand-800/50 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-100">Our healthcare philosophy</p>
          <TextReveal
            as="p"
            text={site.vision}
            className="mt-6 font-display text-4xl font-extrabold leading-tight text-white md:text-6xl"
          />
          <Reveal>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-50">
              These words from our vision guide every department, from the newborn unit to the pediatric outpatient clinic.
            </p>
          </Reveal>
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

      {/* Facilities, 3D showcase */}
      <section className="overflow-hidden bg-cream-100 py-24">
        <div className="mx-auto max-w-none px-5 lg:px-16 2xl:px-24">
          <SectionHeading eyebrow="Hospital environment and infrastructure" title="Facilities under one roof" />
          <div className="mt-14">
            <FacilityShowcase images={[...facilityImages]} />
          </div>
          <p className="mt-10 text-center text-sm text-ink-500">{site.address.full}</p>
        </div>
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
