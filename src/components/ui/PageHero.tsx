import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { LogoDots } from "@/components/ui/LogoDots";

type Props = {
  title: string;
  description?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  secondaryImage?: string;
  badge?: string;
  caption?: string;
  highlight?: string;
  cta?: { label: string; href: string; external?: boolean };
};

export function PageHero({
  title,
  description,
  crumbs,
  eyebrow,
  image,
  imageAlt = "",
  secondaryImage,
  badge,
  caption,
  highlight,
  cta,
}: Props) {
  return (
    <section className="relative overflow-hidden hero-surface">
      <FloatingShapes className="pointer-events-none absolute -right-8 top-4 hidden h-64 w-80 opacity-60 md:block" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="animate-float absolute left-[6%] bottom-10 hidden h-3 w-3 rounded-full bg-dot-orange/45 lg:block" />
        <span className="animate-float-slow absolute left-[46%] top-12 hidden h-2.5 w-2.5 rounded-full bg-dot-green/45 lg:block" />
        <span className="animate-float absolute right-[42%] bottom-12 hidden h-2.5 w-2.5 rounded-full bg-dot-blue/45 lg:block" />
      </div>

      <div className="relative mx-auto grid max-w-none items-center gap-8 px-5 pb-14 pt-6 lg:min-h-[25.75rem] lg:grid-cols-12 lg:gap-10 lg:px-16 xl:min-h-[30.75rem] 2xl:px-24">
        <div className="lg:col-span-12">
          <Breadcrumbs items={crumbs} />
        </div>

        <div className={image ? "lg:col-span-6" : "lg:col-span-9"}>
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-cream-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-card">
              <LogoDots />
              <span>{eyebrow}</span>
            </p>
          )}

          <TextReveal
            as="h1"
            onLoad
            text={title}
            className="max-w-3xl text-4xl font-extrabold leading-[1.08] md:text-5xl"
          />

          {(description || cta) && (
            <Reveal delay={0.3}>
              {description && (
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
                  {description}
                </p>
              )}
              {cta && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {cta.external ? (
                    <a
                      href={cta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
                    >
                      {cta.label}
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href={cta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
                    >
                      {cta.label}
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              )}
            </Reveal>
          )}
        </div>

        {image && (
          <Reveal direction="right" delay={0.15} className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-xl">
              <div
                aria-hidden
                className="absolute -inset-2 rounded-[2rem] bg-brand-200/45 rotate-2 transition-transform duration-500"
              />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] border-4 border-white bg-cream-100 shadow-luxe">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="animate-kenburns object-cover"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-900/80 via-ink-900/30 to-transparent"
                />

                {(highlight || caption) && (
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 text-white">
                    <div className="min-w-0">
                      {highlight && (
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-300">
                          {highlight}
                        </p>
                      )}
                      {caption && (
                        <p className="mt-0.5 truncate text-sm font-semibold sm:text-base">{caption}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {badge && (
                <div className="animate-float absolute -left-3 top-5 z-10 hidden items-center gap-2 rounded-2xl border border-cream-200 bg-white px-4 py-2.5 shadow-card sm:flex">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ring absolute inline-flex h-full w-full rounded-full bg-brand-500" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-600" />
                  </span>
                  <span className="text-xs font-bold text-ink-900">{badge}</span>
                </div>
              )}

              {secondaryImage && (
                <div className="animate-float-slow absolute -bottom-4 -right-3 z-10 hidden h-24 w-32 -rotate-3 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-luxe sm:block">
                  <Image src={secondaryImage} alt="" fill sizes="128px" className="object-cover" />
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
