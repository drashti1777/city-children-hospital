import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "soft" | "outline";
  className?: string;
};

const styles = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-soft",
  soft: "bg-white text-brand-700 border border-cream-300 hover:bg-cream-100 hover:-translate-y-0.5 shadow-card",
  outline: "border-2 border-ink-900/80 text-ink-900 hover:bg-ink-900 hover:text-white hover:-translate-y-0.5",
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      data-magnetic
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition duration-200 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
