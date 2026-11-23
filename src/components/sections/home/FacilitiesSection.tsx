import Image from "next/image";
import { facilityImages } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function FacilitiesSection() {
  const [first, ...rest] = facilityImages;
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading align="left" eyebrow="Our facilities" title="Everything under one roof" />
          <Button href="/gallery" variant="outline">View gallery</Button>
        </div>
        <Reveal stagger className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:aspect-auto">
            <Image src={first.src} alt={first.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/85 to-transparent p-5 text-lg font-bold text-white">{first.title}</figcaption>
          </figure>
          {rest.map((f) => (
            <figure key={f.title} className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={f.src} alt={f.title} fill sizes="(min-width:768px) 25vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/85 to-transparent p-4 font-bold text-white">{f.title}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
