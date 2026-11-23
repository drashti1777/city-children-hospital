import Link from "next/link";
import type { Service } from "@/data/services";
import { Icon } from "@/components/ui/Icon";

export function ServiceCard({ item }: { item: Service }) {
  return (
    <Link
      href={`/services/${item.slug}`}
      className="group flex h-full flex-col rounded-3xl bg-gradient-to-br from-brand-50 to-leaf-50 p-6 transition hover:-translate-y-1 hover:shadow-soft"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card">
        <Icon name={item.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-bold">{item.name}</h3>
      <p className="mt-2 text-sm text-ink-700">{item.description}</p>
    </Link>
  );
}
