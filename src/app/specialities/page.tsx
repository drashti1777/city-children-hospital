import type { Metadata } from "next";
import Image from "next/image";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpecialityShowcase } from "@/components/sections/speciality/SpecialityShowcase";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { Reveal } from "@/components/motion/Reveal";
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
      <PageHero
        eyebrow={`${specialities.length} Pediatric Departments`}
        title="Specialized Care for Every Little Need"
        description="Comprehensive pediatric, surgical, and supportive departments tailored for newborns, children, and adolescents."
        crumbs={[{ label: "Our Specialities" }]}
        image="/images/nicu-suite-hd.webp"
        imageAlt={`Modern NICU and PICU suite at ${site.name}`}
        badge={`${specialities.length} Departments`}
        highlight="NICU · PICU · OPD"
        caption="Complete pediatric care under one roof"
        cta={{ label: "Book Appointment", href: "/appointment" }}
      />

      <section className="mx-auto grid max-w-none items-center gap-8 px-5 py-10 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-12 2xl:px-24">
        <Reveal className="lg:col-span-7">
          <SectionHeading align="left" eyebrow="Introduction" title="One hospital, many pediatric departments" />
          <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">
            {site.name} offers {specialities.length} pediatric departments for newborns, children and adolescents, along with NICU/PICU, vaccination, emergency care and counseling. Select any card to open its page.
          </p>
        </Reveal>
        <ClipReveal from="right" className="aspect-[16/9] shadow-soft lg:col-span-5">
          <Image
            src="/images/g5.webp"
            alt="Out-patient department at City Children & Neonatal Hospital"
            width={620}
            height={420}
            sizes="(min-width:1024px) 38vw, 100vw"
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
