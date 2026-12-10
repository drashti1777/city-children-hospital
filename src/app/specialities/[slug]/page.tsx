import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { Button } from "@/components/ui/Button";
import { SpecialityDetail } from "@/components/sections/speciality/SpecialityDetail";
import { doctors } from "@/data/doctors";
import { specialities, getSpeciality } from "@/data/specialities";
import { specialityContent } from "@/data/speciality-content";
import { site } from "@/data/site";

// Pages are prerendered from local data via generateStaticParams; awaiting `params` at the top is intended.
export const instant = false;

export function generateStaticParams() {
  return specialities.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/specialities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSpeciality(slug);
  if (!s) return {};
  const rich = specialityContent[slug];
  return {
    title: s.name,
    description: rich
      ? `${s.name} at ${site.name}, Bhavnagar: services, facilities, parent guidance and frequently asked questions.`
      : s.summary,
    alternates: { canonical: `/specialities/${slug}` },
  };
}

export default async function SpecialityPage({ params }: PageProps<"/specialities/[slug]">) {
  const { slug } = await params;
  const s = getSpeciality(slug);
  if (!s) notFound();

  const content = specialityContent[slug];
  if (content) {
    const team = doctors.filter((d) => d.specialitySlugs?.includes(slug));
    return (
      <SpecialityDetail
        name={s.name}
        icon={s.icon}
        crumbs={[{ label: "Our Specialities", href: "/specialities" }, { label: s.name }]}
        content={content}
        doctors={team}
      />
    );
  }

  const team = doctors.filter((d) => d.specialitySlugs?.includes(slug));

  return (
    <>
      <PageHero
        title={s.name}
        description={s.summary}
        crumbs={[{ label: "Our Specialities", href: "/specialities" }, { label: s.name }]}
        image={s.image?.src}
        imageAlt={s.image?.alt ?? s.name}
        cta={{ label: "Book Appointment", href: `/appointment?speciality=${encodeURIComponent(s.name)}` }}
      />
      {team.length > 0 && (
        <section className="mx-auto max-w-none px-5 py-14 lg:px-16 2xl:px-24">
          <h2 className="text-2xl font-extrabold text-ink-900">Department Specialists</h2>
          <div className="mt-6 flex flex-wrap gap-6">
            {team.map((d) => (
              <div key={d.slug} className="w-full max-w-[17rem]">
                <DoctorCard doctor={d} />
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="mx-auto max-w-4xl space-y-4 px-5 py-12">
        <p className="text-lg text-ink-700">
          {s.name} is part of {site.name}, {site.address.full}. For consultation details or OPD timings, please call {site.phone.display}.
        </p>
        <Button href="/doctors" variant="outline">Meet Our Doctors</Button>
      </section>
      <AppointmentCTA />
    </>
  );
}
