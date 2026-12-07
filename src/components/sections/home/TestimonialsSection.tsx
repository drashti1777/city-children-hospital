import type { Testimonial } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCarousel } from "./TestimonialCarousel";

export function TestimonialsSection({ items }: { items: Testimonial[] }) {
  return (
    <section className="bg-cream-100 py-14 lg:py-16">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading eyebrow="Parent testimonials" title="What parents say" />
        <div className="mt-10">
          <TestimonialCarousel items={items} />
        </div>
      </div>
    </section>
  );
}
