import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone, Siren } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactCard } from "@/components/cards/ContactCard";
import { ContactForm } from "@/components/forms/ContactForm";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Address, phone numbers, email and map for ${site.name}, Bhavnagar. 24x7 emergency: ${site.emergency.display}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-surface">
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-12 pt-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <TextReveal as="h1" onLoad text="We Are Here to Help" className="mt-8 text-5xl font-extrabold leading-[1.05] md:text-6xl" />
        </div>
      </section>

      <section className="mx-auto grid max-w-none lg:px-16 2xl:px-24 gap-10 px-5 py-8 lg:grid-cols-2">
        <Reveal className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <ContactCard icon={<Phone aria-hidden />} title="Phone"><a className="font-semibold" href={`tel:${site.phone.tel}`}>{site.phone.display}</a></ContactCard>
            <ContactCard icon={<Siren aria-hidden />} title="24x7 Emergency"><a className="font-semibold" href={`tel:${site.emergency.tel}`}>{site.emergency.display}</a></ContactCard>
            <ContactCard icon={<Mail aria-hidden />} title="Email"><a className="break-all font-semibold" href={`mailto:${site.email}`}>{site.email}</a></ContactCard>
            <ContactCard icon={<Clock aria-hidden />} title="Working hours">
              <span className="text-sm">Emergency service is 24x7. For OPD timings, please call.</span>
            </ContactCard>
          </div>
          <ContactCard icon={<MapPin aria-hidden />} title="Hospital address">
            <p>{site.address.full}</p>
            <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 font-semibold text-brand-700">
              Open in Google Maps <ExternalLink aria-hidden className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
            </a>
          </ContactCard>
          <Placeholder label="OPD working hours" />
          <div>
            <h2 className="font-bold">Follow us</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-800 hover:bg-brand-200">
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="rounded-3xl bg-white p-6 shadow-card md:p-8">
          <h2 className="text-2xl font-extrabold">Send us a message</h2>
          <p className="mb-6 mt-1 text-sm text-ink-700">For emergencies, please call instead of using this form.</p>
          <ContactForm />
        </div>
      </section>

      <section className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-10">
        <iframe
          title={`Map showing ${site.name}`}
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-3xl border-0 shadow-card md:h-[28rem]"
        />
      </section>
    </>
  );
}
