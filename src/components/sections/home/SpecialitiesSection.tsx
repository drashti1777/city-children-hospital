import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { specialities } from "@/data/specialities";
import { site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LogoDots } from "@/components/ui/LogoDots";

export function SpecialitiesSection() {
  return (
    <section className="bg-cream-100 py-20">
      <div className="mx-auto grid max-w-none lg:px-16 2xl:px-24 items-start gap-10 px-5 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <LogoDots />
          <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight md:text-5xl">
            Caring For Your Child, Every Step Of The Way
          </h2>
          <Reveal stagger className="mt-8 grid gap-3 sm:grid-cols-2">
            {specialities.map((s) => (
              <Link
                key={s.slug}
                href={`/specialities#${s.slug}`}
                className="group flex items-center justify-between gap-3 rounded-full border border-cream-300 bg-white px-5 py-3.5 font-semibold text-ink-900 transition hover:bg-brand-600 hover:text-white"
              >
                {s.name}
                <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
              </Link>
            ))}
          </Reveal>
        </div>
        <div className="flex gap-5 rounded-3xl bg-white p-4 shadow-card sm:p-5">
          <div className="relative hidden w-2/5 shrink-0 overflow-hidden rounded-2xl sm:block">
            <Image src="/images/g2.webp" alt="" fill sizes="25vw" className="object-cover" />
          </div>
          <div className="flex-1 py-2">
            <h3 className="text-xl font-extrabold">Our Facilities</h3>
            <ul className="mt-4 space-y-3">
              {site.facilities.map((f) => (
                <li key={f} className="flex items-center gap-2 text-ink-700">
                  <CheckCircle2 aria-hidden className="h-5 w-5 shrink-0 text-brand-600" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-700">{site.tagline}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
