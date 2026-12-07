import Image from "next/image";
import { Award, Compass, HeartHandshake } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

export function Intro() {
  return (
    <section className="bg-cream-50 py-14 lg:py-16">
      <div className="site-container grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="relative lg:col-span-6">
          <div className="relative rounded-[2rem] shadow-luxe">
            <Parallax className="aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/image08.webp"
                alt="Pediatric consultation chamber inside City Children & Neonatal Hospital, Bhavnagar"
                width={1600}
                height={1200}
                sizes="(min-width:1024px) 48vw, 100vw"
                className="h-full w-full object-cover"
              />
            </Parallax>
          </div>
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-brand-600 px-5 py-4 text-white shadow-soft sm:right-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <Award aria-hidden className="h-5 w-5 text-brand-100" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/95">Established</p>
              <p className="text-xl font-extrabold leading-tight">{site.established}</p>
            </div>
          </div>
        </div>

        <Reveal className="lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow="About hospital"
            title={`Welcome to ${site.name}`}
          />
          <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
            Established in {site.established}, our experienced and dedicated medical team provides attentive, family-centered pediatric care to Bhavnagar and nearby communities — creating a genuinely newborn and child friendly hospital.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-cream-300 bg-white p-5 shadow-card">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Compass aria-hidden className="h-5 w-5" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-brand-700">Our Mission</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{site.mission}</p>
            </div>

            <div className="rounded-2xl border border-cream-300 bg-white p-5 shadow-card">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <HeartHandshake aria-hidden className="h-5 w-5" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-brand-700">Our Vision</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{site.vision}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/about">Read Our Story</Button>
            <Button href="/mission-vision" variant="soft">Mission &amp; Vision</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
