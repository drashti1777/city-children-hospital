import Image from "next/image";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

const faqs = [
  {
    q: "What services does the hospital offer?",
    a: "Newborn (NICU), pediatric (PICU, OPD, IPD), vaccination, emergency care and more than 12 child specialities under one roof.",
  },
  {
    q: "How can I book an appointment?",
    a: "Use the Book Appointment button on this site, or call our appointment desk. We confirm your slot quickly.",
  },
  {
    q: "Is emergency care available at night?",
    a: `Yes. Emergency and ambulance services run 24x7. Call ${site.emergency.display} at any hour.`,
  },
  {
    q: "Which vaccines do you provide?",
    a: "The full schedule from birth to 18 years, given by trained staff in a child-friendly vaccination room.",
  },
];

export function FaqSection() {
  return (
    <section className="bg-cream-50 py-14 lg:py-20">
      <div className="site-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="rounded-[2rem] shadow-luxe">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/hero-pediatric-hd.webp"
                alt="Pediatrician talking with a child and mother"
                width={1000}
                height={1250}
                sizes="(min-width:1024px) 40vw, 100vw"
                className="animate-kenburns h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers for parents about care, appointments and emergencies."
          />
          <Reveal stagger className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-cream-300 bg-white px-5 py-4 shadow-card transition open:border-brand-300 open:shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition duration-300 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                    <Plus aria-hidden className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
