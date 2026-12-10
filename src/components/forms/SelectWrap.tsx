import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Wraps a <select> and draws our own chevron, inset from the right edge. */
export function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700"
      />
    </div>
  );
}
