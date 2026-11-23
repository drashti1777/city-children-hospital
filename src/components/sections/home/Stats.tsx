import { CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import { strengths } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";

export function Stats() {
  return (
    <section className="bg-cream-100 py-20">
      <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
        <dl className="-mt-32 grid grid-cols-2 gap-4 rounded-[2rem] bg-white p-6 shadow-soft md:grid-cols-4 md:p-8">
          {site.stats.map((s, i) => (
            <div key={s.label} className={`text-center ${i ? "md:border-l md:border-cream-200" : ""}`}>
              <dd className="text-3xl font-extrabold text-brand-600 md:text-4xl"><Counter value={s.value} />+</dd>
              <dt className="mt-1 text-sm font-semibold text-ink-700">{s.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-20">
          <SectionHeading eyebrow="Why choose us" title="Care built around children" />
          <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s) => (
              <div key={s.title} className="flex gap-4 rounded-3xl bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <CheckCircle2 aria-hidden className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-700">{s.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
