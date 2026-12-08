import type { Metadata } from "next";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { PageHero } from "@/components/ui/PageHero";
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
      <PageHero
        eyebrow="Our Medical Team"
        title="Meet Our Medical Experts"
        description={`The doctors of ${site.name}, caring for newborns, children and adolescents in Bhavnagar.`}
        crumbs={[{ label: "Our Doctors" }]}
        image="/images/hero-pediatric-hd.webp"
        imageAlt={`Pediatric specialist caring for a child at ${site.name}`}
        badge="Qualified Specialists"
        highlight="OPD & Critical Care"
        caption="Compassionate care from newborn to 18 years"
        cta={{ label: "Book Consultation", href: "/appointment" }}
      />
      <section aria-labelledby="directory" className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-10">
        <h2 id="directory" className="sr-only">Doctor directory</h2>
        <DoctorDirectory doctors={doctors} />
      </section>
      <AppointmentCTA />
    </>
  );
}
