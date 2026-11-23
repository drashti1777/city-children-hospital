import { MapPin, Phone, Siren } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { site } from "@/data/site";

/** Static, fast and high contrast on purpose: no reveal animations, no 3D. */
export function EmergencyPage() {
  return (
    <>
      <section className="bg-brand-50">
        <div className="mx-auto max-w-5xl px-5 pb-12 pt-8">
          <Breadcrumbs items={[{ label: "Services" }, { label: "Emergency Care" }]} />
          <h1 className="mt-8 text-4xl font-extrabold md:text-6xl">Emergency Care for Children</h1>
          <p className="mt-4 max-w-2xl text-xl text-ink-900">
            Pediatric and neonatal emergency care with ambulance. 24x7 Emergency Service.
          </p>

          <div className="mt-8 rounded-3xl border-4 border-brand-700 bg-white p-6 md:p-8">
            <p className="flex items-center gap-2 text-lg font-bold text-ink-900">
              <Siren aria-hidden className="h-6 w-6 text-red-700" /> 24x7 Emergency number
            </p>
            <a href={`tel:${site.emergency.tel}`} className="mt-2 block text-4xl font-extrabold text-brand-800 md:text-6xl">
              {site.emergency.display}
            </a>
            <a
              href={`tel:${site.emergency.tel}`}
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-red-700 px-6 py-5 text-xl font-extrabold text-white hover:bg-red-800 sm:w-auto sm:inline-flex"
            >
              <Phone aria-hidden className="h-6 w-6" /> Call emergency now
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold">Emergency care introduction</h2>
          <p className="mt-3 text-lg text-ink-900">
            {site.name} lists emergency care as one of its services. The hospital describes it as pediatric and neonatal emergency care with ambulance.
          </p>
          <h2 className="mt-10 text-2xl font-extrabold">Hospital emergency services</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-lg text-ink-900">
            <li>24x7 Emergency Service</li>
            <li>Pediatric and neonatal emergency care</li>
            <li>Ambulance</li>
          </ul>
          <p className="mt-3 text-sm text-ink-700">
            This page does not list the ambulance coverage area, response time or equipment, because the hospital has not published them. Please ask when you call.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold">Hospital location</h2>
          <p className="mt-3 flex gap-2 text-lg text-ink-900">
            <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0" />
            {site.address.full}
          </p>
          <a
            href={site.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-2xl border-2 border-brand-700 px-5 py-3 font-bold text-brand-800 hover:bg-brand-50"
          >
            Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <h2 className="mt-10 text-2xl font-extrabold">Parent information</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-lg text-ink-900">
            <li>In an emergency, call the number above first.</li>
            <li>Keep your phone nearby and be ready to give your child&apos;s age and what is wrong.</li>
            <li>For non-urgent visits, request an appointment instead.</li>
          </ul>
          <p className="mt-3 text-sm text-ink-700">This page is general information and does not replace a doctor&apos;s advice.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-6">
        <h2 className="text-2xl font-extrabold">Other contact details</h2>
        <p className="mt-3 text-lg text-ink-900">
          Phone: <a className="font-bold text-brand-800 underline" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          {" · "}
          Email: <a className="font-bold text-brand-800 underline" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>

      <AppointmentCTA />
    </>
  );
}
