import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctors } from "@/data/doctors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { DoctorsCarousel } from "./DoctorsCarousel";

export function DoctorsSection() {
  return (
    <section className="bg-white pb-16 pt-14 lg:pb-20 lg:pt-16">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Our specialist team"
            title="Experienced doctors dedicated to young lives"
            description="Qualified pediatricians, surgeons, and specialized care professionals committed to compassionate, evidence-based treatment."
          />
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-5 py-2.5 text-sm font-semibold text-ink-900 transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
          >
            Meet Full Team
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>

        <Reveal className="mt-10">
          <DoctorsCarousel doctors={doctors} />
        </Reveal>
      </div>
    </section>
  );
}
