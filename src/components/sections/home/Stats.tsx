import { CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import { strengths } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";

export function Stats() {
  return (
    <section className="bg-cream-100 pb-14 pt-8 lg:pb-16">
      <div className="site-container">
        <dl className="-mt-24 grid grid-cols-2 gap-4 rounded-[2.25rem] border border-cream-300 bg-white p-6 shadow-luxe md:grid-cols-4 md:gap-0 md:p-8">
          {site.stats.map((s, i) => (
            <div key={s.label} className={`px-3 text-center ${i ? "md:border-l md:border-cream-200" : ""}`}>
              <dd className="font-display text-3xl font-extrabold tabular-nums text-brand-600 md:text-4xl">
                <Counter value={s.value} />+
              </dd>
              <dt className="mt-1.5 text-xs font-bold uppercase tracking-wider text-ink-700 sm:text-sm">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Why parents trust us"
            title="Care built around children & families"
            description="Every clinical protocol, room design, and support service is crafted to keep young patients calm and parents informed."
          />
          <Reveal stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 rounded-[1.75rem] border border-cream-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <CheckCircle2 aria-hidden className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{s.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
