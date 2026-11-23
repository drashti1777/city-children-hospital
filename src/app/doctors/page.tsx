import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { DoctorDirectory } from "@/components/sections/doctors/DoctorDirectory";
import { doctors } from "@/data/doctors";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: `Meet the doctors of ${site.name}, Bhavnagar. Search by name and view qualifications.`,
  alternates: { canonical: "/doctors" },
};

export default function DoctorsPage() {
  return (
    <>
      <section className="relative overflow-hidden hero-surface">
        <FloatingShapes className="pointer-events-none absolute -right-6 top-4 hidden h-60 w-72 md:block" />
        <div className="relative mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-14 pt-8">
          <Breadcrumbs items={[{ label: "Our Doctors" }]} />
          <TextReveal as="h1" onLoad text="Meet Our Medical Experts" className="mt-8 max-w-3xl text-5xl font-extrabold leading-[1.05] md:text-6xl" />
          <Reveal delay={0.4}>
            <p className="mt-5 max-w-2xl text-lg text-ink-700">
              The doctors of {site.name}, caring for newborns, children and adolescents in Bhavnagar.
            </p>
          </Reveal>
        </div>
      </section>
      <section aria-labelledby="directory" className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-10">
        <h2 id="directory" className="sr-only">Doctor directory</h2>
        <DoctorDirectory doctors={doctors} />
      </section>
      <AppointmentCTA />
    </>
  );
}
