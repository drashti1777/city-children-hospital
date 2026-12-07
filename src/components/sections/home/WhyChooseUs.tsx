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
    <section className="relative overflow-hidden bg-ink-900 py-20 text-white lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl"
      />
      <div className="site-container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionHeading
            align="left"
            tone="dark"
            eyebrow="Why parents trust us"
            title="Care that feels as warm as home"
            description="From the first cry to the teenage years, we combine medical excellence with genuine empathy for your family."
          />

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1.5 hover:border-brand-400/60 hover:bg-white/10"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-ink-900 transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold !text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream-200">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button href="/appointment">Book an Appointment</Button>
          </div>
        </Reveal>

        <div className="relative lg:col-span-6">
          <div className="rounded-[2rem] shadow-luxe">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/hero-family-hd.webp"
                alt="Happy family with their child at City Children & Neonatal Hospital"
                width={1200}
                height={1500}
                sizes="(min-width:1024px) 46vw, 100vw"
                className="animate-kenburns h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="animate-float absolute -bottom-5 left-4 rounded-2xl bg-brand-500 px-5 py-4 text-ink-900 shadow-soft sm:left-8">
            <p className="text-2xl font-extrabold leading-none">60,000+</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest">Happy patients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
