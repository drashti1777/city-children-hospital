import Link from "next/link";
import Image from "next/image";
import { CalendarCheck, MapPin, Phone, Siren } from "lucide-react";
import { site } from "@/data/site";
import { navItems } from "@/data/nav";
import { MobileNav } from "./MobileNav";
import { NavDropdown } from "./NavDropdown";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/90 bg-white/95 shadow-card backdrop-blur-md">
      <div className="bg-ink-900 text-xs text-cream-100">
        <div className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href={`tel:${site.emergency.tel}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-brand-300"
            >
              <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden />
              <Siren aria-hidden className="h-3.5 w-3.5 text-brand-400" />
              24x7 Emergency: {site.emergency.display}
            </a>
            <span className="hidden items-center gap-1.5 text-ink-300 md:inline-flex">
              <MapPin aria-hidden className="h-3.5 w-3.5 text-brand-400" />
              Vishwakarma Circle, Bhavnagar
            </span>
          </div>
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden items-center gap-1.5 font-medium text-cream-100 transition-colors hover:text-brand-300 sm:inline-flex"
          >
            <Phone aria-hidden className="h-3.5 w-3.5 text-brand-400" />
            Appointment Desk: {site.phone.display}
          </a>
        </div>
      </div>

      <div className="site-container flex items-center justify-between gap-6 py-3.5 lg:py-4">
        <Link href="/" aria-label={`${site.name} home`} className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/logo-title1.webp"
            alt=""
            width={144}
            height={144}
            unoptimized
            priority
            className="h-12 w-12 shrink-0 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
          />
          <Image
            src="/images/logo-title.webp"
            alt={site.name}
            width={1280}
            height={154}
            unoptimized
            priority
            className="h-6 w-auto min-w-0 max-w-[58vw] object-contain object-left min-[400px]:h-7 sm:h-9 lg:hidden xl:block xl:h-10"
          />
          <span className="hidden font-display text-base font-extrabold leading-tight text-ink-900 lg:block xl:hidden">
            City Children &amp;<br />Neonatal Hospital
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavDropdown key={item.href} item={item} />
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5">
          <Link
            href="/appointment"
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700 sm:inline-flex"
          >
            <CalendarCheck aria-hidden className="h-4 w-4" />
            Book Appointment
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
