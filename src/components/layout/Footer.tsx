import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Siren } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Specialities", href: "/specialities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Career", href: "/career" },
  { label: "Book Appointment", href: "/appointment" },
  { label: "Contact Us", href: "/contact" },
];

const socialStyle: Record<string, { short: string; bg: string }> = {
  Facebook: { short: "f", bg: "bg-[#3b5998]" },
  "X (Twitter)": { short: "X", bg: "bg-[#1da1f2]" },
  Instagram: { short: "ig", bg: "bg-[#e1306c]" },
  LinkedIn: { short: "in", bg: "bg-[#0a66c2]" },
  YouTube: { short: "▶", bg: "bg-[#cc0000]" },
  WhatsApp: { short: "wa", bg: "bg-[#25d366]" },
};

const socials = [...site.social, { label: "WhatsApp", href: site.whatsapp.href }];

export function Footer() {
  return (
    <footer className="mt-24 bg-ink-900 text-ink-100 [&_h2]:!text-white">
      <div className="mx-auto grid max-w-none gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12 lg:px-16 2xl:px-24">
        <div className="lg:col-span-2">
          <Image src="/images/logo-title3.webp" alt={site.name} width={144} height={144} unoptimized className="h-28 w-28 max-w-none rounded-md" />
        </div>
        <address className="not-italic text-sm text-ink-100 lg:col-span-4">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest">Contact info</h2>
          <ul className="space-y-4">
            <li className="flex gap-3"><MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /><span className="leading-relaxed">{site.address.full}</span></li>
            <li className="flex gap-3"><Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /><a href={`mailto:${site.email}`} className="hover:text-brand-300">{site.email}</a></li>
            <li className="flex gap-3"><Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /><a href={`tel:${site.phone.tel}`} className="hover:text-brand-300">{site.phone.display}</a></li>
            <li className="flex gap-3"><Siren aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /><span>24x7 Emergency: <a href={`tel:${site.emergency.tel}`} className="font-semibold text-white hover:text-brand-300">{site.emergency.display}</a></span></li>
          </ul>
        </address>
        <nav aria-label="Footer" className="text-sm lg:col-span-4">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest">Important links</h2>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-4 text-ink-100">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex items-center gap-2 hover:text-brand-300">
                  <span aria-hidden className="text-brand-400">→</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-2 lg:justify-self-end">
          <h2 className="sr-only">Scan to visit our website</h2>
          <Image src="/images/qr-code.svg" alt={`QR code for ${site.url}`} width={120} height={120} unoptimized className="h-auto w-32 rounded-lg bg-white p-2" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-none lg:px-16 2xl:px-24 flex-wrap items-center justify-between gap-4 px-5 py-5 text-sm text-ink-300">
          <p>
            © All Rights Reserved By City Children And Neonatal Hospital, 2026 |{" "}
            <a
              href="https://themidnight.in/?utm_source=city-children-and-neonatal-hospital"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-400 hover:text-white transition-colors"
            >
              Midnight Digital Pvt. Ltd.
            </a>
          </p>
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white hover:opacity-80 ${socialStyle[s.label]?.bg ?? "bg-brand-600"}`}
                >
                  {socialStyle[s.label]?.short ?? s.label[0]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div aria-hidden className="flex h-1.5">
        <span className="flex-1 bg-dot-red" />
        <span className="flex-1 bg-dot-orange" />
        <span className="flex-1 bg-dot-green" />
        <span className="flex-1 bg-dot-purple" />
        <span className="flex-1 bg-dot-blue" />
      </div>
    </footer>
  );
}
