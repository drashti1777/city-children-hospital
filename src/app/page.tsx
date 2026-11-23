import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { Intro } from "@/components/sections/home/Intro";
import { SpecialitiesSection } from "@/components/sections/home/SpecialitiesSection";
import { DoctorsSection } from "@/components/sections/home/DoctorsSection";
import { Stats } from "@/components/sections/home/Stats";
import { NicuSection } from "@/components/sections/home/NicuSection";
import { FacilitiesSection } from "@/components/sections/home/FacilitiesSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { ResourcesSection } from "@/components/sections/home/ResourcesSection";
import { ContactSection } from "@/components/sections/home/ContactSection";
import { AppointmentCTA } from "@/components/ui/AppointmentCTA";
import { articles, testimonials } from "@/data/content";

export const metadata: Metadata = {
  title: { absolute: "City Children & Neonatal Hospital | Pediatric Care in Bhavnagar" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <SpecialitiesSection />
      <DoctorsSection />
      <Stats />
      <NicuSection />
      <FacilitiesSection />
      {/* Shown only once real content is added in src/data/content.ts */}
      {testimonials.length > 0 && <TestimonialsSection items={testimonials} />}
      {articles.length > 0 && <ResourcesSection items={articles} />}
      <AppointmentCTA />
      <ContactSection />
    </>
  );
}
