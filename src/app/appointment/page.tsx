import { Suspense } from "react";
import type { Metadata } from "next";
import { Info, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { site } from "@/data/site";


export const metadata: Metadata = {
  title: "Book Appointment",
  description: `Request an appointment at ${site.name}, Bhavnagar. Requests are confirmed by the hospital.`,
  alternates: { canonical: "/appointment" },
};

export default function AppointmentPage() {
  return (
    <>
      <section className="hero-surface">
        <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 pb-10 pt-8">
          <Breadcrumbs items={[{ label: "Book Appointment" }]} />
          <TextReveal as="h1" onLoad text="Book Your Child's Appointment" className="mt-8 max-w-3xl text-5xl font-extrabold leading-[1.05] md:text-6xl" />
        </div>
      </section>

      <section className="mx-auto grid max-w-none lg:px-16 2xl:px-24 gap-10 px-5 py-8 lg:grid-cols-[1fr_22rem]">
        <Suspense fallback={null}>
          <AppointmentForm />
        </Suspense>
        <Reveal as="aside" className="h-fit space-y-5 rounded-3xl bg-brand-50 p-6">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold"><Info aria-hidden className="h-5 w-5 text-brand-700" /> Appointment information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-900">
              <li>This form sends a request. It is not a confirmed booking.</li>
              <li>The hospital will contact you to confirm the date, time and doctor.</li>
              <li>Please do not share detailed medical history in the form.</li>
              <li>For an emergency, call {site.emergency.display}.</li>
            </ul>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold"><Phone aria-hidden className="h-5 w-5 text-brand-700" /> Contact</h2>
            <p className="mt-2"><a className="font-bold text-brand-800" href={`tel:${site.phone.tel}`}>{site.phone.display}</a></p>
            <p><a className="font-bold text-brand-800" href={`tel:${site.emergency.tel}`}>Emergency: {site.emergency.display}</a></p>
            <p className="mt-1 break-all"><a className="text-brand-800 underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <p className="flex gap-2 text-sm text-ink-900"><MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{site.address.full}</p>
        </Reveal>
      </section>
    </>
  );
}
