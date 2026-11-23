import type { Metadata } from "next";
import { Eye, HeartHandshake, Sparkles, Stethoscope, Target, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description: `${site.mission} ${site.vision}`,
  alternates: { canonical: "/mission-vision" },
};

// The three words come straight from the published vision statement. Not presented as an official values list.
const visionWords = [
  { word: "Excellence", icon: Sparkles, tone: "bg-brand-50" },
  { word: "Expertise", icon: Stethoscope, tone: "bg-leaf-50" },
  { word: "Empathy", icon: HeartHandshake, tone: "bg-peach-100/60" },
];

export default function MissionVisionPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden hero-surface">
        <FloatingShapes className="pointer-events-none absolute -right-6 top-4 hidden h-64 w-80 md:block" />
        <div className="relative mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-20 pt-8">
          <Breadcrumbs items={[{ label: "Mission & Vision" }]} />
          <TextReveal
            as="h1"
            onLoad
            text="Our Purpose, Their Brighter Future"
            className="mt-8 max-w-4xl text-5xl font-extrabold leading-[1.05] md:text-7xl"
          />
          <Reveal delay={0.5}>
            <p className="mt-6 max-w-2xl text-xl text-ink-700">
              What {site.name} stands for, in the hospital&apos;s own words.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-16">
        <Reveal stagger className="grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-100 to-brand-50 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-soft md:p-12">
            <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand-200/60 transition duration-500 group-hover:scale-125" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card">
              <Target aria-hidden className="h-7 w-7" />
            </span>
            <h2 className="relative mt-6 text-3xl font-extrabold">Our Mission</h2>
            <p className="relative mt-4 text-2xl font-bold leading-snug text-brand-700 md:text-3xl">{site.mission}</p>
          </article>
          <article className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-leaf-100 to-leaf-50 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-soft md:p-12">
            <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-leaf-200/70 transition duration-500 group-hover:scale-125" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-leaf-600 shadow-card">
              <Eye aria-hidden className="h-7 w-7" />
            </span>
            <h2 className="relative mt-6 text-3xl font-extrabold">Our Vision</h2>
            <p className="relative mt-4 text-2xl font-bold leading-snug text-leaf-600 md:text-3xl">{site.vision}</p>
          </article>
        </Reveal>
      </section>

      {/* Core values */}
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
          <SectionHeading
            eyebrow="Core values"
            title="Three words at the heart of our vision"
            description="Taken directly from the hospital's vision statement."
          />
          <Reveal stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {visionWords.map(({ word, icon: I, tone }) => (
              <div key={word} className={`rounded-3xl ${tone} p-8 text-center shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft`}>
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-card">
                  <I aria-hidden className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">{word}</h3>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Compassionate care */}
      <section className="mx-auto grid max-w-none lg:px-16 2xl:px-24 items-center gap-10 px-5 py-20 lg:grid-cols-2">
        <Reveal>
          <SectionHeading align="left" eyebrow="Compassionate child healthcare" title="A newborn and child friendly hospital" />
          <p className="mt-5 text-lg text-ink-700">
            Since {site.established}, our dedicated qualified team has provided care to newborns, children and adolescents, from OPD and indoor checkups to NICU/PICU and emergency care.
          </p>
        </Reveal>
        <FloatingShapes variant="dots" className="mx-auto h-64 w-full max-w-md" />
      </section>

      {/* Parents and families */}
      <section className="bg-gradient-to-br from-leaf-50 to-brand-50 py-20">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-card">
            <Users aria-hidden className="h-7 w-7" />
          </span>
          <div className="mt-5">
            <SectionHeading eyebrow="Commitment to parents and families" title="Support for the whole family" />
          </div>
          <Reveal>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-700">
              Our emergency service runs 24x7 with ambulance support. Counseling covers child psychological, health guidance and genetic disorder needs. Call us any time on{" "}
              <a className="font-bold text-brand-700" href={`tel:${site.emergency.tel}`}>{site.emergency.display}</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
