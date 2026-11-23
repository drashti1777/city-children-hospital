import { Quote } from "lucide-react";

type Props = { quote: string; author: string; placeholder?: boolean };

/** Reusable. No testimonials are published on the existing site, so none are rendered on pages yet. */
export function TestimonialCard({ quote, author, placeholder }: Props) {
  return (
    <figure className="rounded-3xl bg-white p-6 shadow-card">
      <Quote aria-hidden className="h-6 w-6 text-brand-500" />
      <blockquote className="mt-3 text-ink-700">{quote}</blockquote>
      <figcaption className="mt-4 text-sm font-semibold">
        {author}
        {placeholder && <span className="ml-2 rounded-full bg-sun-100 px-2 py-0.5 text-xs">Dummy</span>}
      </figcaption>
    </figure>
  );
}
