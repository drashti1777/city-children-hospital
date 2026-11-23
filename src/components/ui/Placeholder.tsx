import { PLACEHOLDER } from "@/data/site";

/** Visible, clearly marked editable placeholder. Search the codebase for <Placeholder to find all. */
export function Placeholder({ label }: { label?: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-sun-100 bg-sun-100/60 p-4 text-sm text-ink-700">
      {label ? `${label}: ` : ""}
      {PLACEHOLDER}
    </p>
  );
}
