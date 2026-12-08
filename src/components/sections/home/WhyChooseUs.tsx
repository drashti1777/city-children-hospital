import Image from "next/image";
import { HeartPulse, ShieldCheck, Smile, Clock4 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

const reasons = [
  {
    icon: HeartPulse,
    title: "Expert Pediatric & Neonatal Team",
    text: "Experienced specialists for newborns, children and adolescents, all under one roof.",
  },
  {
    icon: Clock4,
    title: "24x7 Emergency & Critical Care",
    text: "NICU, PICU and ambulance support ready at any hour, every day.",
  },
  {
    icon: Smile,
    title: "Child-Friendly Environment",
    text: "Colourful, calm spaces designed so children feel safe and parents feel at ease.",
  },
  {
    icon: ShieldCheck,
    title: "Safe, Hygienic & Trusted",
    text: "Strict infection control and transparent, family-centered care at every step.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-ink-900 pb-10 pt-14 text-white lg:pb-12 lg:pt-16">
      <div className="site-container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionHeading
            align="left"
            tone="dark"
            eyebrow="Why parents trust us"
            title="Care that feels as warm as home"
            description="From the first cry to the teenage years, we combine medical excellence with genuine empathy for your family."
          />

          <ul className="mt-8 space-y-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="group relative flex items-start gap-4 overflow-hidden rounded-xl border border-cream-200 bg-white px-5 py-4 transition-all duration-300 ease-out hover:translate-x-1.5 hover:border-brand-300 hover:bg-brand-100 hover:shadow-soft motion-reduce:hover:translate-x-0"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-3 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-brand-600 transition-transform duration-300 ease-out group-hover:scale-y-100"
                />
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold leading-snug text-ink-900 transition-colors duration-300 group-hover:text-brand-700">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-700">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href="/appointment">Book an Appointment</Button>
          </div>
        </Reveal>

        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-2xl shadow-luxe">
            <div className="aspect-[10/9] overflow-hidden">
              <Image
                src="/images/hero-family-hd.webp"
                alt="Happy family with their child at City Children & Neonatal Hospital"
                width={1200}
                height={1500}
                sizes="(min-width:1024px) 46vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute bottom-5 left-5 rounded-xl border border-white/15 bg-ink-900/90 px-5 py-3.5 text-white backdrop-blur-sm sm:bottom-6 sm:left-6">
            <p className="text-2xl font-bold leading-none text-brand-400">60,000+</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cream-100/80">Happy patients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
