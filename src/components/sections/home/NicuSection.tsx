import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseMedical } from "lucide-react";
import { services } from "@/data/services";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

/** Dark grey band (the logo's ring colour) featuring NICU/PICU and the other listed services. */
export function NicuSection() {
  const others = services.filter((s) => s.slug !== "nicu-picu");
  return (
    <section className="bg-ink-900 py-20 text-white">
      <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Parallax className="aspect-[4/3] rounded-[2rem]">
            <Image
              src="/images/g1.webp"
              alt="Indoor care at City Children & Neonatal Hospital"
              width={620}
              height={420}
              sizes="(min-width:1024px) 45vw, 100vw"
              className="h-full w-full object-cover"
            />
          </Parallax>
          <Reveal>
            <div className="[&_h2]:!text-white [&_p]:!text-brand-300">
              <SectionHeading align="left" eyebrow="Critical care" title="NICU / PICU" />
            </div>
            <p className="mt-5 text-lg text-ink-100">
              Newborn, Pediatric And Adolescent Indoor Critical Care
            </p>
            {/* Service pages are hidden for now. Uncomment to link to the NICU / PICU page again. */}
            {/* <div className="mt-7"><Button href="/services/nicu-picu">Learn More</Button></div> */}
          </Reveal>
        </div>

        <Reveal stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/specialities"
            className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-brand-400 hover:bg-white/10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-ink-900">
              <BriefcaseMedical aria-hidden className="h-6 w-6" />
            </span>
            <h3 className="mt-4 flex items-center justify-between text-lg font-bold !text-white">
              General Pediatrics Care
              <ArrowUpRight aria-hidden className="h-5 w-5 text-brand-300 transition group-hover:translate-x-0.5" />
            </h3>
            <p className="mt-2 text-sm text-ink-100">Overall Integrated Care</p>
          </Link>
          {/* Service pages are hidden for now, so these cards are not links. */}
          {others.map((s) => (
            <div key={s.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-ink-900">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold !text-white">{s.name}</h3>
              <p className="mt-2 text-sm text-ink-100">{s.description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
