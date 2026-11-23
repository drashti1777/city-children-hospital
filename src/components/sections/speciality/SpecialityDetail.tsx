import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronDown, LifeBuoy, Siren } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { IllustratedPanel } from "./IllustratedPanel";
import { ContactForm } from "@/components/forms/ContactForm";
import type { Doctor } from "@/data/doctors";
import type { SpecialityContent } from "@/data/speciality-content";
import { site } from "@/data/site";

type Props = {
  name: string;
  icon: string;
  crumbs: Crumb[];
  content: SpecialityContent;
  doctors: Doctor[];
};

export function SpecialityDetail({ name, icon, crumbs, content: c, doctors }: Props) {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const sv = c.services;
  // Pages with no services/intro sections (Ayurvedic, Homeopathy) use tighter vertical spacing.
  const compact = !!c.hideServices;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden hero-surface">
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
        <div className={`relative mx-auto max-w-none lg:px-16 2xl:px-24 px-5 ${compact ? "pb-8" : "pb-16"} pt-8`}>
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-leaf-600">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card">
                  <Icon name={icon} className="h-6 w-6" />
                </span>
                {name}
              </p>
              <TextReveal as="h1" onLoad text={c.tagline ?? name} className="mt-5 text-5xl font-extrabold leading-[1.05] md:text-6xl" />
              <Reveal delay={0.4}>
                <p className="mt-5 max-w-xl text-lg text-ink-700">{c.intro[0]}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href={`/appointment?speciality=${encodeURIComponent(name)}`}>Book Appointment</Button>
                  {c.readMore && (
                    <a
                      href={c.readMore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full border border-brand-300 px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-white"
                    >
                      Read More
                    </a>
                  )}
                  <a
                    href={`tel:${site.emergency.tel}`}
                    className="inline-flex items-center rounded-full border border-brand-300 px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-white"
                  >
                    Emergency: {site.emergency.display}
                  </a>
                </div>
                {compact && doctors.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-4">
                    {doctors.map((d) => (
                      <li key={d.slug}>
                        <Link href={`/doctors/${d.slug}`} className="flex items-center gap-3 rounded-2xl bg-white p-2 pr-5 shadow-card transition hover:shadow-soft">
                          <Image src={d.image} alt="" width={64} height={64} className="h-16 w-16 rounded-xl object-cover object-top" />
                          <span>
                            <span className="block font-bold">{d.name}</span>
                            <span className="block text-sm text-ink-700">({d.qualifications})</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
            {c.heroImage ? (
              <ClipReveal onLoad from="right" className="aspect-[4/3] shadow-soft">
                <Image
                  src={c.heroImage.src}
                  alt={c.heroImage.alt}
                  width={620}
                  height={420}
                  priority
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </ClipReveal>
            ) : (
              <IllustratedPanel icon={icon} />
            )}
          </div>
        </div>
      </section>

      {/* Introduction */}
      {!c.hideIntroSection && (
        <section id="introduction" className="mx-auto max-w-4xl px-5 py-16">
          <Reveal>
            <SectionHeading align="left" eyebrow="Introduction" title={`About ${name}`} />
            <div className="mt-5 space-y-4 text-lg text-ink-700">
              {c.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Educational blocks */}
      {c.blocks.map((b, i) => (
        <section key={b.title} className={i % 2 === 0 ? "bg-cream-100 py-16" : "py-16"}>
          <div className={`mx-auto grid max-w-none lg:px-16 2xl:px-24 items-center gap-10 px-5 ${b.image ? "lg:grid-cols-2" : "max-w-4xl"}`}>
            {b.image && (
              <ClipReveal from={i % 2 ? "right" : "left"} className={`aspect-[4/3] shadow-soft ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={b.image.src} alt={b.image.alt} width={620} height={420} sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full object-cover" />
              </ClipReveal>
            )}
            <Reveal>
              <SectionHeading align="left" eyebrow={b.eyebrow} title={b.title} />
              <ul className="mt-6 space-y-4">
                {b.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink-700">
                    <CheckCircle2 aria-hidden className="mt-1 h-5 w-5 shrink-0 text-brand-500" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {b.note && <p className="mt-5 rounded-2xl bg-sun-100/70 p-4 text-sm text-ink-700">{b.note}</p>}
            </Reveal>
          </div>
        </section>
      ))}

      {/* Services */}
      {!c.hideServices && (
      <section className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-16">
        <SectionHeading eyebrow={sv.eyebrow} title={sv.title} description={sv.description} />
        {sv.items.length > 0 ? (
          <Reveal stagger className="mt-10 grid gap-5 md:grid-cols-3">
            {sv.items.map((x) => {
              const body = (
                <>
                  <h3 className="text-lg font-bold">{x.title}</h3>
                  {x.text && <p className="mt-2 flex-1 text-ink-700">{x.text}</p>}
                  {x.href && (
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                      Learn more <ArrowUpRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  )}
                </>
              );
              const cls = "group flex flex-col rounded-3xl bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft";
              return x.href ? (
                <Link key={x.title} href={x.href} className={cls}>{body}</Link>
              ) : (
                <div key={x.title} className={cls}>{body}</div>
              );
            })}
          </Reveal>
        ) : (
          <div className="mx-auto mt-8 max-w-2xl">
            <Placeholder label={sv.emptyLabel ?? sv.title} />
          </div>
        )}
      </section>
      )}

      {/* Sections without published content */}
      {c.pending?.map((p) => (
        <section key={p.title} className="mx-auto max-w-4xl px-5 py-10">
          <SectionHeading eyebrow={p.eyebrow} title={p.title} />
          <div className="mt-6"><Placeholder label={p.label} /></div>
        </section>
      ))}

      {/* Facilities */}
      {c.facilities && (
        <section className="bg-cream-100 py-16">
          <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
            <SectionHeading eyebrow="Facilities" title={c.facilities.title} description={c.facilities.description} />
            <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.facilities.items.map((f) =>
                f.href ? (
                  <Link key={f.title} href={f.href} className="rounded-2xl bg-white px-5 py-4 font-semibold shadow-card transition hover:-translate-y-0.5 hover:bg-brand-100">
                    {f.title}
                  </Link>
                ) : (
                  <p key={f.title} className="rounded-2xl bg-white px-5 py-4 font-semibold shadow-card">{f.title}</p>
                ),
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Environment photos */}
      {c.environment && (
        <section className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-16">
          <SectionHeading eyebrow={c.environment.eyebrow} title={c.environment.title} />
          <Reveal stagger className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.environment.images.map((im) => (
              <figure key={im.src} className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                <Image src={im.src} alt={im.alt} fill sizes="(min-width:640px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/80 to-transparent p-4 font-bold text-white">{im.title}</figcaption>
              </figure>
            ))}
          </Reveal>
        </section>
      )}

      {/* Team */}
      {!c.hideTeam && !(compact && doctors.length > 0) && (
      <section className={`bg-gradient-to-br from-brand-50 to-leaf-50 ${compact ? "py-10" : "py-16"}`}>
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
          <SectionHeading eyebrow="Medical team" title={c.teamTitle ?? "Our doctors"} />
          {doctors.length > 0 ? (
            <Reveal stagger className="mt-10 flex flex-wrap justify-center gap-6">
              {doctors.map((d) => (
                <div key={d.slug} className="w-full max-w-[17rem]">
                  <DoctorCard doctor={d} />
                </div>
              ))}
            </Reveal>
          ) : (
            <div className="mx-auto mt-8 max-w-2xl space-y-4 text-center">
              <Placeholder label={`Doctors for ${name}`} />
              <Button href="/doctors" variant="outline">See all doctors</Button>
            </div>
          )}
        </div>
      </section>
      )}

      {/* Guidance */}
      {c.guidance && (
        <section className="mx-auto max-w-4xl px-5 py-16">
          <SectionHeading eyebrow={c.guidance.eyebrow} title={c.guidance.title} />
          <Reveal stagger className="mt-10 space-y-4">
            {c.guidance.points.map((g) => (
              <div key={g} className="flex gap-3 rounded-3xl bg-white p-5 shadow-card">
                <LifeBuoy aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-leaf-600" />
                <p className="text-ink-700">{g}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-6 text-center text-sm text-ink-500">
            This page is general information and does not replace a doctor&apos;s advice.
          </p>
        </section>
      )}

      {c.enquiry && (
        <section className="mx-auto max-w-2xl px-5 pb-16">
          <SectionHeading eyebrow="Enquiry" title={c.enquiry.title} />
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-card">
            <ContactForm defaultSubject={c.enquiry.subject} submitLabel="Send Enquiry" />
            <p className="mt-4 text-sm text-ink-700">
              Prefer to call? <a className="font-bold text-brand-700" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`bg-cream-100 ${compact ? "py-10" : "py-16"}`}>
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <Reveal stagger className="mt-10 space-y-3">
            {c.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white shadow-card open:shadow-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-bold">
                  {f.q}
                  <ChevronDown aria-hidden className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-ink-700">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {c.emergencyCta && (
        <section className="mx-auto mt-16 max-w-none lg:px-16 2xl:px-24 px-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-brand-50 p-8">
            <div className="flex items-center gap-4">
              <Siren aria-hidden className="h-8 w-8 text-brand-600" />
              <div>
                <h2 className="text-xl font-extrabold">24x7 Emergency</h2>
                <p className="text-ink-700">Pediatric and neonatal emergency care with ambulance.</p>
              </div>
            </div>
            <a href={`tel:${site.emergency.tel}`} className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">
              Call {site.emergency.display}
            </a>
          </div>
        </section>
      )}

      <AppointmentCTA />
    </>
  );
}
