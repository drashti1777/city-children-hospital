import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Placeholder } from "@/components/ui/Placeholder";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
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

  return (
    <>
      <PageHero
        title={s.name}
        description={s.summary}
        crumbs={[{ label: "Our Specialities", href: "/specialities" }, { label: s.name }]}
      />
      <section className="mx-auto max-w-4xl space-y-4 px-5">
        <Placeholder label="Department overview, conditions treated and doctors" />
      </section>
      <AppointmentCTA />
    </>
  );
}
