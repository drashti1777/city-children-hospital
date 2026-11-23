import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Speciality } from "@/data/specialities";
import { Icon } from "@/components/ui/Icon";

export function SpecialityCard({ item }: { item: Speciality }) {
  return (
    <Link
      href={`/specialities/${item.slug}`}
      className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-600">
        <Icon name={item.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-bold">{item.name}</h3>
      <p className="mt-2 flex-1 text-sm text-ink-500">{item.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
        Learn more <ArrowUpRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
