import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpecialityShowcase } from "@/components/sections/speciality/SpecialityShowcase";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { specialities } from "@/data/specialities";
import { specialityContent } from "@/data/speciality-content";
import { doctors } from "@/data/doctors";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Specialities",
  description: `Pediatric and neonatal departments and services at ${site.name}, Bhavnagar: ${specialities.length} departments plus NICU/PICU, vaccination, emergency care and counseling.`,
  alternates: { canonical: "/specialities" },
};

export default function SpecialitiesPage() {
  return (
    <>
      <section className="relative overflow-hidden hero-surface">
        <FloatingShapes className="pointer-events-none absolute -right-6 top-4 hidden h-64 w-80 md:block" />
        <div className="relative mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-16 pt-8">
          <Breadcrumbs items={[{ label: "Our Specialities" }]} />
          <TextReveal
            as="h1"
            onLoad
            text="Specialized Care for Every Little Need"
            className="mt-8 max-w-4xl text-5xl font-extrabold leading-[1.05] md:text-7xl"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-none lg:px-16 2xl:px-24 items-center gap-10 px-5 py-14 lg:grid-cols-2">
        <Reveal>
          <SectionHeading align="left" eyebrow="Introduction" title="One hospital, many pediatric departments" />
          <p className="mt-5 text-lg text-ink-700">
            {site.name} offers {specialities.length} pediatric departments for newborns, children and adolescents, along with NICU/PICU, vaccination, emergency care and counseling. Select any card to open its page.
          </p>
        </Reveal>
        <ClipReveal from="right" className="aspect-[4/3] shadow-soft">
          <Image
            src="/images/g5.webp"
            alt="Out-patient department at City Children & Neonatal Hospital"
            width={620}
            height={420}
            sizes="(min-width:1024px) 45vw, 100vw"
            className="h-full w-full object-cover"
          />
        </ClipReveal>
      </section>

      <section className="bg-cream-100 py-16">
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
          <SectionHeading eyebrow="Departments" title="Pediatric departments" />
          <div className="mt-10">
            <SpecialityShowcase
              items={specialities.map((s) => ({
                slug: s.slug,
                name: s.name,
                icon: s.icon,
                summary: s.summary,
                image: specialityContent[s.slug]?.heroImage ?? s.image,
                readMore: specialityContent[s.slug]?.readMore,
                doctors: doctors
                  .filter((d) => !d.staff && d.specialitySlugs?.includes(s.slug))
                  .map((d) => ({ slug: d.slug, name: d.name, qualifications: d.qualifications, image: d.image })),
              }))}
            />
          </div>
        </div>
      </section>


      <AppointmentCTA />
    </>
  );
}
