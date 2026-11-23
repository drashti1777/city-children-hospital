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
  soft: "bg-white text-brand-700 hover:bg-cream-100",
  outline: "border-2 border-ink-900/80 text-ink-900 hover:bg-ink-900 hover:text-white",
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
