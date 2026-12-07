import { ArrowUpRight, Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows = [
  { icon: Siren, label: "24x7 Emergency", value: site.emergency.display, href: `tel:${site.emergency.tel}` },
  { icon: Phone, label: "Appointment Desk", value: site.phone.display, href: `tel:${site.phone.tel}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "OPD Timings", value: "Please call to confirm" },
];

export function ContactSection() {
  return (
    <section className="site-container py-14 lg:py-16">
      <div className="grid overflow-hidden rounded-[2.25rem] border border-cream-300 bg-white shadow-luxe lg:grid-cols-12">
        <div className="p-8 sm:p-10 lg:col-span-6 lg:p-12">
          <SectionHeading align="left" eyebrow="Visit us" title="Find the hospital" />
          <p className="mt-5 flex gap-3 text-sm leading-relaxed text-ink-700 sm:text-base">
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
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink-500">{label}</span>
                  {href ? (
                    <a href={href} className="block break-all font-bold text-ink-900 transition-colors hover:text-brand-700">
                      {value}
                    </a>
                  ) : (
                    <span className="block font-bold text-ink-900">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={site.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream-100 px-5 py-2.5 text-sm font-bold text-brand-700 transition hover:bg-brand-600 hover:text-white"
          >
            Get Directions on Google Maps
            <ArrowUpRight aria-hidden className="h-4 w-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <iframe
          title={`Map showing ${site.name}`}
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border-0 lg:col-span-6 lg:h-full lg:min-h-[30rem]"
        />
      </div>
    </section>
  );
}
