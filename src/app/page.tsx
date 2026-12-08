import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
// import { CareJourneySection } from "@/components/sections/home/CareJourneySection";
import { Intro } from "@/components/sections/home/Intro";
import { SpecialitiesSection } from "@/components/sections/home/SpecialitiesSection";
import { DoctorsSection } from "@/components/sections/home/DoctorsSection";
import { Stats } from "@/components/sections/home/Stats";
import { CareMarquee } from "@/components/sections/home/CareMarquee";
import { GrowingUpStory } from "@/components/sections/home/GrowingUpStory";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { NicuSection } from "@/components/sections/home/NicuSection";
import { FacilitiesSection } from "@/components/sections/home/FacilitiesSection";
import { ParentGuideSection } from "@/components/sections/home/ParentGuideSection";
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
      <CareMarquee />
      {/* <CareJourneySection /> */}
      <WaveDivider bg="#ffffff" fill="#fffcf7" />
      <Intro />
      <WaveDivider bg="#fffcf7" fill="#faf4ea" />
      <GrowingUpStory />
      <SpecialitiesSection />
      <DoctorsSection />
      <Stats />
      <WhyChooseUs />
      <NicuSection />
      <WaveDivider bg="#1f1c18" fill="#ffffff" />
      <FacilitiesSection />
      <ParentGuideSection />
      {/* Shown only once real content is added in src/data/content.ts */}
      {testimonials.length > 0 && <TestimonialsSection items={testimonials} />}
      {articles.length > 0 && <ResourcesSection items={articles} />}
      <FaqSection />
      <AppointmentCTA />
      <ContactSection />
    </>
  );
}
