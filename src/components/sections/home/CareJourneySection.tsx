import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { careStages } from "@/data/content";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function CareJourneySection() {
  return (
    <section className="bg-white py-14 lg:py-16">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Age-wise care"
            title="Care from their very first breath to young adulthood"
            description="Every stage of childhood brings distinct health needs. Our specialists coordinate seamless care across newborn, infant, school-age, and adolescent milestones."
          />
          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-5 py-2.5 text-sm font-semibold text-ink-900 transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
          >
            Schedule a Visit
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>

        <Reveal stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careStages.map((stage, idx) => (
            <Link
              key={stage.title}
              href={stage.href}
              className="group relative flex h-full flex-col rounded-[1.75rem] border border-cream-200 bg-cream-50/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-white hover:shadow-soft"
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stage.tint}`}>
                  <Icon name={stage.icon} className="h-6 w-6" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink-700 ring-1 ring-cream-200">
                  <span aria-hidden className={`h-2 w-2 rounded-full ${stage.dot}`} />
                  {stage.age}
                </span>
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-ink-500">
                Stage 0{idx + 1}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-ink-900 transition-colors group-hover:text-brand-700">
                {stage.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-700">
                {stage.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Explore care
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
