import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

export function Intro() {
  return (
    <section className="mx-auto grid max-w-none lg:px-16 2xl:px-24 items-center gap-12 px-5 py-20 lg:grid-cols-2">
      <div className="relative">
        <Parallax className="aspect-[4/3] rounded-[2rem] shadow-soft">
          <Image
            src="/images/image08.webp"
            alt="City Children & Neonatal Hospital"
            width={1600}
            height={1200}
            sizes="(min-width:1024px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        </Parallax>
        <div className="absolute -bottom-6 right-4 rounded-2xl bg-brand-600 px-5 py-4 text-white shadow-soft sm:right-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-white">Established</p>
          <p className="text-2xl font-extrabold">{site.established}</p>
        </div>
      </div>
      <Reveal>
        <SectionHeading align="left" eyebrow="About hospital" title={`Welcome to ${site.name}`} />
        <p className="mt-5 text-lg text-ink-700">
          Established in {site.established}, our experienced and dedicated qualified team provides the best service to those in need. It is truly a newborn and child friendly hospital.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream-300 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Mission</p>
            <p className="mt-1 text-sm text-ink-700">{site.mission}</p>
          </div>
          <div className="rounded-2xl border border-cream-300 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Vision</p>
            <p className="mt-1 text-sm text-ink-700">{site.vision}</p>
          </div>
        </div>
        <div className="mt-7"><Button href="/about">Read More</Button></div>
      </Reveal>
    </section>
  );
}
