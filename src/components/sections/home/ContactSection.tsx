import { Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows = [
  { icon: Siren, label: "24x7 Emergency", value: site.emergency.display, href: `tel:${site.emergency.tel}` },
  { icon: Phone, label: "Phone", value: site.phone.display, href: `tel:${site.phone.tel}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "OPD timings", value: "Please call to confirm" },
];

export function ContactSection() {
  return (
    <section className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-20">
      <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-card lg:grid-cols-2">
        <div className="p-8 md:p-12">
          <SectionHeading align="left" eyebrow="Visit us" title="Find the hospital" />
          <p className="mt-5 flex gap-3 text-ink-700">
            <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
            {site.address.full}
          </p>
          <ul className="mt-6 divide-y divide-cream-200">
            {rows.map(({ icon: I, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <I aria-hidden className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</span>
                  {href ? (
                    <a href={href} className="block break-all font-bold text-ink-900 hover:text-brand-700">{value}</a>
                  ) : (
                    <span className="block font-bold text-ink-900">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-bold text-brand-700 underline underline-offset-4">
            Get directions<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <iframe
          title={`Map showing ${site.name}`}
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border-0 lg:h-full"
        />
      </div>
    </section>
  );
}
