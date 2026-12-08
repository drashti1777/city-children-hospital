import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseMedical, CheckCircle2, Phone } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

const serviceTags: Record<string, string> = {
  vaccination: "Birth – 18 Yrs",
  "emergency-care": "24×7 Support",
  counseling: "Child & Family",
};

/** Dark espresso-charcoal band (the logo's ring colour) featuring NICU/PICU and core services. */
export function NicuSection() {
  const others = services.filter((s) => s.slug !== "nicu-picu");
  const cards = [
    {
      key: "general-pediatrics",
      href: "/specialities",
      tag: "OPD & IPD",
      title: "General Pediatrics Care",
      description: "Overall Integrated Care",
      icon: <BriefcaseMedical aria-hidden className="h-5 w-5" />,
    },
    ...others.map((s) => ({
      key: s.slug,
      href: undefined,
      tag: serviceTags[s.slug] ?? "Pediatric Care",
      title: s.name,
      description: s.description,
      icon: <Icon name={s.icon} className="h-5 w-5" />,
    })),
  ];

  return (
    <section className="relative overflow-hidden bg-ink-900 pb-14 pt-8 text-white lg:pb-16 lg:pt-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl"
      />
      <div className="site-container relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Parallax className="aspect-[16/10] overflow-hidden rounded-[2rem] shadow-luxe">
              <Image
                src="/images/nicu-suite-hd.webp"
                alt="Modern NICU and PICU intensive care suite at City Children & Neonatal Hospital"
                width={1200}
                height={896}
                sizes="(min-width:1024px) 40vw, 100vw"
                className="h-full w-full object-cover"
              />
            </Parallax>
          </div>

          <Reveal className="lg:col-span-7">
            <SectionHeading align="left" tone="dark" eyebrow="Critical care" title="NICU & PICU Intensive Care" />
            <p className="mt-4 text-base leading-relaxed text-cream-100 sm:text-lg">
              Dedicated Newborn, Pediatric, and Adolescent Indoor Critical Care — monitored around the clock by trained specialists.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-sm text-cream-100/85">
              {["Newborn & Pediatric ICU", "Adolescent Critical Care", "24x7 Specialist Monitoring"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 aria-hidden className="h-4 w-4 text-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-ink-900 transition hover:bg-brand-400"
              >
                Consult Critical Care
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${site.emergency.tel}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone aria-hidden className="h-4 w-4 text-brand-400" />
                {site.emergency.display}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal stagger className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const cardClass =
              "group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/12 bg-ink-800/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:bg-ink-800 motion-reduce:hover:translate-y-0";
            const body = (
              <>
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-400 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-400">
                    {card.tag}
                  </span>
                  <span className="text-cream-100/70 transition-colors duration-200 group-hover:text-brand-400">
                    {card.icon}
                  </span>
                </div>

                <h3 className="mt-5 flex items-center justify-between gap-2 text-lg font-bold leading-snug !text-white">
                  {card.title}
                  {card.href && (
                    <ArrowUpRight
                      aria-hidden
                      className="h-4.5 w-4.5 shrink-0 text-brand-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  )}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-100/80">{card.description}</p>
              </>
            );

            return card.href ? (
              <Link key={card.key} href={card.href} className={cardClass}>
                {body}
              </Link>
            ) : (
              <div key={card.key} className={cardClass}>
                {body}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
