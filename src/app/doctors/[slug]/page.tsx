import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpecialityCard } from "@/components/cards/SpecialityCard";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { doctors, getDoctor } from "@/data/doctors";
import { getSpeciality, specialities } from "@/data/specialities";
import { site } from "@/data/site";

/** Hospital's own profiles; the existing site shows these three icons under every team member. */
const socialStyle: Record<string, { short: string; bg: string }> = {
  Facebook: { short: "f", bg: "bg-[#3b5998]" },
  "X (Twitter)": { short: "X", bg: "bg-[#1da1f2]" },
  LinkedIn: { short: "in", bg: "bg-[#0a66c2]" },
};
const socials = site.social.filter((s) => s.label in socialStyle).map((s) => ({ ...s, ...socialStyle[s.label] }));

// Pages are prerendered from local data via generateStaticParams; awaiting `params` at the top is intended.
export const instant = false;

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoctor(slug);
  if (!d) return { title: "Doctor not found", robots: { index: false } };
  const title = `${d.name} (${d.qualifications})`;
  return {
    title,
    description: `${title}${d.designation ? `, ${d.designation}` : ""} at ${site.name}, Bhavnagar.`,
    alternates: { canonical: `/doctors/${slug}` },
    openGraph: { images: [{ url: d.image }] },
  };
}

export default async function DoctorPage({ params }: PageProps<"/doctors/[slug]">) {
  const { slug } = await params;
  const d = getDoctor(slug);
  if (!d) notFound();

  const related = (d.specialitySlugs ?? []).map(getSpeciality).filter((s) => !!s);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": d.staff ? "Person" : "Physician",
    name: d.name,
    image: `${site.url}${d.image}`,
    url: `${site.url}/doctors/${d.slug}`,
    ...(d.speciality ? { medicalSpecialty: d.speciality } : {}),
    worksFor: { "@type": "Hospital", name: site.name },
  };

  const facts: [string, string][] = [
    ["Qualifications", d.qualifications],
    ...(d.designation ? ([["Designation", d.designation]] as [string, string][]) : []),
    ...(d.speciality ? ([["Speciality", d.speciality]] as [string, string][]) : []),
    ...(d.experience ? ([["Experience", d.experience]] as [string, string][]) : []),
    ["Role", d.staff ? "Hospital Administration" : "Medical Specialist"],
    ["Hospital", site.name],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero-surface">
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-16 pt-8">
          <Breadcrumbs items={[{ label: "Our Doctors", href: "/doctors" }, { label: d.name }]} />
          <div className="mt-8 grid items-center gap-10 md:grid-cols-[20rem_1fr] lg:grid-cols-[24rem_1fr]">
            <ClipReveal onLoad from="left" className="relative aspect-square shadow-soft">
              {/* ClipReveal's inner wrapper is position:static; `fill` needs a positioned parent. */}
              <div className="relative h-full w-full">
                <Image
                  src={d.image}
                  alt={`Photograph of ${d.name}`}
                  fill
                  priority
                  sizes="(min-width:1024px) 384px, (min-width:768px) 320px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </ClipReveal>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-leaf-600">
                {d.speciality ?? "City Children & Neonatal Hospital"}
              </p>
              <TextReveal as="h1" onLoad text={d.name} className="mt-3 text-4xl font-extrabold leading-tight md:text-6xl" />
              <Reveal delay={0.4}>
                <p className="mt-3 text-xl font-semibold text-brand-700">
                  ({d.qualifications}){d.designation ? ` ${d.designation}` : ""}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href={`/appointment?doctor=${d.slug}`}>Book Appointment</Button>
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-300 px-6 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
                  >
                    <ArrowLeft aria-hidden className="h-4 w-4" /> Back to Doctors
                  </Link>
                </div>
                <ul aria-label="Follow us" className="mt-6 flex gap-3">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:opacity-90 ${s.bg}`}
                      >
                        {s.short}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-none gap-12 px-5 py-16 lg:grid-cols-[1.4fr_1fr] lg:px-16 2xl:px-24">
        {(d.bio || (d.expertise && d.expertise.length > 0)) ? (
          <div className="space-y-12">
            {d.bio && (
              <Reveal>
                <h2 className="text-2xl font-extrabold">Professional introduction</h2>
                <p className="mt-4 text-lg text-ink-700">{d.bio}</p>
              </Reveal>
            )}
            {d.expertise && d.expertise.length > 0 && (
              <Reveal>
                <h2 className="text-2xl font-extrabold">Areas of expertise</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {d.expertise.map((e) => (
                    <li key={e} className="rounded-full bg-leaf-100 px-4 py-2 text-sm font-semibold">{e}</li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        ) : (
          <Reveal>
            <h2 className="text-2xl font-extrabold">About {d.name}</h2>
            <p className="mt-4 text-lg text-ink-700">
              {d.name} ({d.qualifications}) is part of the team at {site.name}, {site.address.lines.at(-1)}.
              {!d.staff && ` To consult or check OPD timings, call ${site.phone.display} or book an appointment online.`}
            </p>
          </Reveal>
        )}
        <Reveal as="aside" className="h-fit rounded-3xl bg-brand-50 p-6 shadow-card">
          <h2 className="text-xl font-extrabold">Profile summary</h2>
          <dl className="mt-4 space-y-3">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white p-4">
                <dt className="text-sm text-ink-500">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="bg-cream-100 py-16">
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
          <SectionHeading
            eyebrow="Related specialities"
            title={related.length ? "Where this doctor practices" : "Explore our specialities"}
            description={related.length ? undefined : "Speciality links for this doctor will appear once the hospital confirms them."}
          />
          <Reveal stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(related.length ? related : specialities.slice(0, 3)).map((s) => (
              <SpecialityCard key={s.slug} item={s} />
            ))}
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
