import type { ReactNode } from "react";

type Props = { icon: ReactNode; title: string; children: ReactNode };

export function ContactCard({ icon, title, children }: Props) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">{icon}</span>
      <h3 className="mt-4 font-bold">{title}</h3>
      <div className="mt-1 text-ink-700">{children}</div>
    </div>
  );
}
