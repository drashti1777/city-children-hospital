import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { LogoDots } from "@/components/ui/LogoDots";
import { HeroSlider } from "./HeroSlider";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      <HeroSlider />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/65 to-ink-900/10" />

      <div className="relative mx-auto flex min-h-[34rem] max-w-none lg:px-16 2xl:px-24 items-center px-5 py-20 lg:min-h-[40rem]">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-700 shadow-card">
            We Provide Total
          </p>
          <TextReveal
            as="h1"
            onLoad
            text="Health Care Solution"
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight !text-white sm:text-6xl lg:text-7xl"
          />
          <Reveal delay={0.5}>
            <LogoDots className="mt-6" />
            <p className="mt-5 max-w-xl text-lg text-white">
              Every day we bring hope to millions of children in the world's
hardest places as a sign of God's unconditional love.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/appointment">Book Appointment</Button>
              <Button href="/specialities" variant="soft">Explore Services</Button>
            </div>
            <a href={`tel:${site.emergency.tel}`} className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card transition hover:shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white">
                <Phone aria-hidden className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink-500">Emergency</span>
                <span className="block text-lg font-extrabold text-ink-900">{site.emergency.display}</span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
