import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { LogoDots } from "./LogoDots";

export function AppointmentCTA() {
  return (
    <section className="mx-auto mt-20 max-w-none lg:px-16 2xl:px-24 px-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-600 p-8 text-white md:p-12">
        <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 text-brand-500/60">
          <path d="M80 50a170 170 0 1 0 250 220a140 140 0 1 1-250-220z" fill="currentColor" />
        </svg>
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <LogoDots />
            <h2 className="mt-4 text-3xl font-extrabold !text-white md:text-4xl">Need to see a pediatric specialist?</h2>
            <p className="mt-2 max-w-xl text-brand-50">
              Book an appointment online or call our 24x7 emergency line at {site.emergency.display}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/appointment" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-brand-700 transition hover:bg-cream-100">
              <CalendarCheck aria-hidden className="h-5 w-5" /> Book Appointment
            </Link>
            <a href={`tel:${site.emergency.tel}`} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 font-bold text-white transition hover:bg-ink-800">
              <Phone aria-hidden className="h-5 w-5" /> Call Emergency
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
