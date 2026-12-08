import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, Siren } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";

const brandWordmark = "CITY CHILDREN".split("");
const letterHoverColors = [
  "hover:text-brand-400",
  "hover:text-dot-red",
  "hover:text-dot-green",
  "hover:text-dot-blue",
  "hover:text-dot-purple",
];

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
  Instagram: { short: "ig", bg: "bg-[#c1275b]" },
  LinkedIn: { short: "in", bg: "bg-[#0a66c2]" },
  YouTube: { short: "▶", bg: "bg-[#cc0000]" },
  WhatsApp: { short: "wa", bg: "bg-[#15803d]" },
};

const socials = [...site.social, { label: "WhatsApp", href: site.whatsapp.href }];

export function Footer() {
  return (
    <footer className="relative mt-24 bg-ink-900 text-ink-100 [&_h2]:!text-white">
      {/* Animated wave edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[39px] h-10 overflow-hidden leading-[0]">
        <svg viewBox="0 0 2880 40" preserveAspectRatio="none" className="footer-wave h-full w-[200%]">
          <path fill="#1f1c18" d="M0 40V20C120 0 240 0 360 14s240 24 360 10 240-24 360-10 240 24 360 10V40zM1440 40V20c120-20 240-20 360-6s240 24 360 10 240-24 360-10 240 24 360 10V40z" />
        </svg>
      </div>
      {/* Floating logo dots and glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="blob-a absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <span className="blob-b absolute -right-20 bottom-24 h-80 w-80 rounded-full bg-dot-purple/15 blur-3xl" />
        <span className="animate-float absolute left-[8%] top-[18%] h-3 w-3 rounded-full bg-dot-red" />
        <span className="animate-float-slow absolute left-[46%] top-[10%] h-2.5 w-2.5 rounded-full bg-dot-green" />
        <span className="animate-float absolute right-[12%] top-[22%] h-3.5 w-3.5 rounded-full bg-dot-blue" />
        <span className="animate-float-slow absolute right-[34%] top-[60%] h-2.5 w-2.5 rounded-full bg-dot-orange" />
      </div>
      {/* Call-to-action strip */}
      <div className="site-container relative pt-14">
        <Reveal className="footer-cta relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[2rem] px-7 py-8 sm:px-10">
          <span aria-hidden className="footer-cta-shine" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-900/70">Your child, our care</p>
            <p className="mt-1.5 font-[family-name:var(--font-editorial)] text-2xl font-semibold text-ink-900 sm:text-3xl">
              Book a visit in under a minute
            </p>
          </div>
          <Link
            href="/appointment"
            data-magnetic
            className="relative inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white shadow-luxe transition hover:bg-ink-800"
          >
            Book Appointment
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>

      <Reveal stagger className="site-container relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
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
                <Link href={l.href} className="footer-link group inline-flex items-center gap-2 hover:text-brand-300">
                  <span aria-hidden className="text-brand-400 transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  <span className="footer-link-text">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-2 lg:justify-self-end">
          <h2 className="sr-only">Scan to visit our website</h2>
          <Image src="/images/qr-code.svg" alt={`QR code for ${site.url}`} width={120} height={120} unoptimized className="h-auto w-32 rounded-lg bg-white p-2" />
        </div>
      </Reveal>
      <div className="site-container relative overflow-hidden pb-8 pt-2 text-center">
        <p
          aria-label="City Children"
          className="flex select-none flex-wrap justify-center font-display text-[clamp(2.75rem,11.5vw,10rem)] font-extrabold leading-[0.95] tracking-tight text-white/15"
        >
          {brandWordmark.map((char, i) =>
            char === " " ? (
              <span key={i} className="w-[0.28em]" aria-hidden />
            ) : (
              <span
                key={i}
                aria-hidden
                className={`inline-block transition-all duration-300 ease-out hover:-translate-y-2 motion-reduce:hover:translate-y-0 ${letterHoverColors[i % letterHoverColors.length]
                  }`}
              >
                {char}
              </span>
            ),
          )}
        </p>
        <div className="mt-4 flex items-center justify-center gap-4">
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-300 sm:text-xs">
            &amp; Neonatal Hospital · Bhavnagar · Est. {site.established}
          </p>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-ink-300">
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
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white transition duration-300 hover:-translate-y-1 hover:scale-125 hover:rotate-6 ${socialStyle[s.label]?.bg ?? "bg-brand-600"}`}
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
