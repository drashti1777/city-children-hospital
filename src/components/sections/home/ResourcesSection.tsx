import Link from "next/link";
import type { Article } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResourcesSection({ items }: { items: Article[] }) {
  return (
    <section className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5 py-20">
      <SectionHeading eyebrow="Health resources" title="Child healthcare articles and tips" />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((a) => (
          <li key={a.slug} className="rounded-3xl bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
            {a.dummy && <span className="rounded-full bg-sun-100 px-2 py-0.5 text-xs font-semibold">Dummy</span>}
            <h3 className="mt-2 font-bold">{a.title}</h3>
            <p className="mt-2 text-sm text-ink-700">{a.excerpt}</p>
            {a.dummy ? (
              <span className="mt-4 inline-block font-semibold text-ink-500">Read More (coming soon)</span>
            ) : (
              <Link href={`/resources/${a.slug}`} className="mt-4 inline-block font-semibold text-brand-700">Read More</Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
