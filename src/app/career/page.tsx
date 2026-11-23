import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { JobCard, type Job } from "@/components/sections/career/JobCard";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Career",
  description: `Work with us at ${site.name}, Bhavnagar. Current opening: Day Nursing Staff.`,
  alternates: { canonical: "/career" },
};

// Openings as published on https://citychildrenhospital.org/career/ (checked Nov 2026).
const jobs: Job[] = [
  {
    title: "Day Nursing Staff",
    location: "Bhavnagar",
    summary: "In Bhavnagar for Newly Opening Hospital… for the Posts of",
  },
];

export default function CareerPage() {
  return (
    <>
      <section className="relative overflow-hidden hero-surface">
        <FloatingShapes className="pointer-events-none absolute -right-6 top-4 hidden h-64 w-80 md:block" />
        <div className="relative mx-auto grid max-w-none items-center gap-12 px-5 pb-16 pt-8 lg:grid-cols-2 lg:px-16 2xl:px-24">
          <div>
            <Breadcrumbs items={[{ label: "Career" }]} />
            <Reveal>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-700 shadow-card">
                <span className="relative flex h-2.5 w-2.5">
                  <span aria-hidden className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-600" />
                </span>
                We&apos;re hiring
              </p>
            </Reveal>
            <TextReveal as="h1" onLoad text="Work With Us" className="mt-5 text-5xl font-extrabold leading-[1.05] md:text-7xl" />
            <Reveal delay={0.3}>
              <p className="mt-5 max-w-xl text-lg text-ink-700">
                Join the team at {site.name}. See the current opening below and call us to apply.
              </p>
            </Reveal>
          </div>
          <ClipReveal onLoad from="right" className="aspect-[4/3] shadow-soft">
            <Image
              src="/images/career.webp"
              alt={`Out-patient department at ${site.name}`}
              width={620}
              height={420}
              priority
              sizes="(min-width:1024px) 45vw, 100vw"
              className="h-full w-full object-cover"
            />
          </ClipReveal>
        </div>
      </section>

      <section className="mx-auto max-w-none px-5 pb-24 pt-14 lg:px-16 2xl:px-24">
        <Reveal>
          <h2 className="text-sm font-bold uppercase tracking-widest text-leaf-600">Current openings</h2>
        </Reveal>
        <Reveal stagger className="mt-6 grid gap-5">
          {jobs.map((j) => (
            <JobCard key={j.title} job={j} phone={site.phone} />
          ))}
        </Reveal>
      </section>
    </>
  );
}
