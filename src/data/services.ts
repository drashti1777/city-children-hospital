export type Service = {
  slug: string;
  name: string;
  /** Wording taken from the existing website. */
  description: string;
  icon: "syringe" | "message" | "ambulance" | "baby" | "heart";
};

export const services: Service[] = [
  {
    slug: "nicu-picu",
    name: "NICU / PICU",
    description: "Newborn, pediatric and adolescent indoor critical care.",
    icon: "baby",
  },
  {
    slug: "vaccination",
    name: "Vaccination",
    description: "Best quality vaccination with international quality vaccine for birth to 18 years.",
    icon: "syringe",
  },
  {
    slug: "emergency-care",
    name: "Emergency Care",
    description: "Pediatric and neonatal emergency care with ambulance.",
    icon: "ambulance",
  },
  {
    slug: "counseling",
    name: "Counseling",
    description:
      "Child psychological counselling, health guidance counselling and genetic disorder counselling.",
    icon: "message",
  },
];

export const getService = (slug: string) => services.find((x) => x.slug === slug);
