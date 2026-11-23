import Link from "next/link";
import Image from "next/image";
import { Phone, Siren } from "lucide-react";
import { site } from "@/data/site";
import { navItems } from "@/data/nav";
import { MobileNav } from "./MobileNav";
import { NavDropdown } from "./NavDropdown";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-200 bg-white/90 shadow-card backdrop-blur-md">
      <div className="bg-ink-900 text-xs text-white">
        <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-1.5 lg:px-16 2xl:px-24">
          <a href={`tel:${site.emergency.tel}`} className="flex items-center gap-1.5 font-semibold">
            <Siren aria-hidden className="h-3.5 w-3.5" /> 24x7 Emergency: {site.emergency.display}
          </a>
          <a href={`tel:${site.phone.tel}`} className="hidden items-center gap-1.5 sm:flex">
            <Phone aria-hidden className="h-3.5 w-3.5" /> {site.phone.display}
          </a>
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-6 px-5 py-4 lg:px-16 lg:py-5 2xl:px-24">
        <Link href="/" aria-label={`${site.name} home`} className="flex min-w-0 items-center gap-2.5">
          <Image
            src="/images/logo-title1.webp"
            alt=""
            width={144}
            height={144}
            unoptimized
            priority
            className="h-14 w-14 shrink-0 sm:h-16 sm:w-16 lg:h-[4.5rem] lg:w-[4.5rem]"
          />
          <Image
            src="/images/logo-title.webp"
            alt={site.name}
            width={1280}
            height={154}
            unoptimized
            priority
            className="hidden h-9 w-auto min-w-0 sm:block lg:hidden xl:block xl:h-11"
          />
          <span className="font-display text-sm font-extrabold leading-tight text-ink-900 sm:hidden lg:block lg:text-base xl:hidden">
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
        <div className="flex items-center gap-2">
          <Link href="/appointment" className="hidden rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 sm:block">
            Book Appointment
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
