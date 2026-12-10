import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { SpecialityDetail } from "@/components/sections/speciality/SpecialityDetail";
import { EmergencyPage } from "@/components/sections/services/EmergencyPage";
import { specialityContent } from "@/data/speciality-content";
import { services, getService } from "@/data/services";
import { site } from "@/data/site";

// Pages are prerendered from local data via generateStaticParams; awaiting `params` at the top is intended.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.name,
    description:
      slug === "emergency-care"
        ? `Emergency care for children at ${site.name}, Bhavnagar. 24x7 emergency number ${site.emergency.display}.`
        : specialityContent[slug]
          ? `${s.name} at ${site.name}, Bhavnagar. ${s.description}`
          : s.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  if (slug === "emergency-care") return <EmergencyPage />;

  const content = specialityContent[slug];
  if (content) {
    return (
      <SpecialityDetail
        name={s.name}
        icon={s.icon}
        crumbs={[{ label: "Services" }, { label: s.name }]}
        content={content}
        doctors={[]}
      />
    );
  }

  return (
    <>
      <PageHero
        title={s.name}
        description={s.description}
        crumbs={[{ label: "Services" }, { label: s.name }]}
        cta={{ label: "Book Appointment", href: "/appointment" }}
      />
      <section className="mx-auto max-w-4xl space-y-4 px-5 py-12">
        <p className="text-lg text-ink-700">
          Available at {site.name}, {site.address.full}. For appointments call {site.phone.display}, or for 24x7 emergency care call {site.emergency.display}.
        </p>
      </section>
      <AppointmentCTA />
    </>
  );
}
