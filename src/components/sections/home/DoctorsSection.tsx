import { doctors } from "@/data/doctors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { DoctorsCarousel } from "./DoctorsCarousel";

export function DoctorsSection() {
  return (
    <section className="bg-white pb-24 pt-20">
      <div className="mx-auto max-w-none lg:px-16 2xl:px-24 px-5">
        <SectionHeading eyebrow="Our team" title="We Employ Only Specialists" />
        <Reveal className="mt-10">
          <DoctorsCarousel doctors={doctors} />
        </Reveal>
      </div>
    </section>
  );
}
