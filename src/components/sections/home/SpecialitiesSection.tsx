import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { specialities } from "@/data/specialities";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SpecialitiesSection() {
  return (
    <section className="bg-cream-100 py-12 lg:py-16">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="12 Pediatric Departments"
            title="Caring for your child, every step of the way"
            description="Explore our specialized pediatric, surgical, and supportive departments tailored for newborns, children, and adolescents."
          />

          <Reveal stagger className="mt-7 grid gap-3 sm:grid-cols-2">
            {specialities.map((s) => (
              <Link
                key={s.slug}
                href={`/specialities#${s.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-cream-300 bg-white px-4 py-3.5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600 hover:text-white hover:shadow-soft"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-white/15 group-hover:text-white">
                    <Icon name={s.icon} className="h-4.5 w-4.5" />
                  </span>
                  <span className="truncate text-sm font-semibold text-ink-900 transition-colors group-hover:text-white">
                    {s.name}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-ink-500 transition-all group-hover:translate-x-0.5 group-hover:text-white"
                />
              </Link>
            ))}
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-luxe">
            <div className="relative aspect-[2/1] overflow-hidden">
              <Image
                src="/images/hero-family-hd.webp"
                alt="Bright, welcoming child-friendly hospital lobby and family care environment"
                fill
                sizes="(min-width:1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900/75 to-transparent"
              />
              <p className="absolute bottom-4 left-5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 shadow-card">
                Under One Roof
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-bold text-ink-900">Our Core Facilities</h3>
              <p className="mt-1 text-sm text-ink-500">{site.tagline} — complete clinical support on site.</p>

              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {site.facilities.map((f, i) => (
                  <li
                    key={f}
                    className={`flex items-center gap-2.5 rounded-xl bg-cream-50 px-3.5 py-2.5 text-sm font-medium text-ink-800 ${
                      i === site.facilities.length - 1 && site.facilities.length % 2 === 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <CheckCircle2 aria-hidden className="h-4.5 w-4.5 shrink-0 text-brand-600" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/appointment"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                <CalendarCheck aria-hidden className="h-4 w-4" />
                Book a Specialist Consultation
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
