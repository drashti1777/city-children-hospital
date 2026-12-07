import Image from "next/image";
import { facilityImages } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function FacilitiesSection() {
  const [first, ...rest] = facilityImages;
  return (
    <section className="bg-white py-14 lg:py-16">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Our facilities"
            title="Everything under one roof"
            description="Thoughtfully equipped pediatric and neonatal spaces designed for clinical precision and family comfort."
          />
          <Button href="/gallery" variant="outline">View Hospital Gallery</Button>
        </div>

        <Reveal stagger className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[26rem]">
            <Image
              src={first.src}
              alt={first.title}
              fill
              sizes="(min-width:768px) 48vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-900/85 via-ink-900/35 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
              <div>
                <span className="inline-block rounded-full bg-brand-500 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink-900">
                  Facility
                </span>
                <p className="mt-1.5 font-display text-2xl font-bold">{first.title}</p>
              </div>
            </figcaption>
          </figure>

          {rest.map((f) => (
            <figure key={f.title} className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-card">
              <Image
                src={f.src}
                alt={f.title}
                fill
                sizes="(min-width:768px) 24vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-900/85 via-ink-900/30 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 font-display text-base font-bold text-white">
                {f.title}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
