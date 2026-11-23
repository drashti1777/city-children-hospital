/** Facility photos downloaded from the existing site (order matches the site's headings). */
export const facilityImages = [
  { title: "O.P.D", src: "/images/g5.webp" },
  { title: "Indoor Checkup", src: "/images/g1.webp" },
  { title: "Emergency Care", src: "/images/g2.webp" },
  { title: "Operation Theatre", src: "/images/g3.webp" },
  { title: "Pharmacy", src: "/images/g4.webp" },
] as const;

/** Only verified strengths, each taken from wording on the existing site. */
export const strengths = [
  { title: "Newborn and child friendly", text: "A hospital built around newborns, children and adolescents." },
  { title: "24x7 emergency with ambulance", text: "Pediatric and neonatal emergency care around the clock." },
  { title: "NICU / PICU", text: "Indoor critical care for newborns, children and adolescents." },
  { title: "Quality vaccination", text: "International quality vaccines for birth to 18 years." },
  { title: "12 pediatric departments", text: "From neonatology to nutrition, dentistry and surgery." },
  { title: "Counseling", text: "Child psychological, health guidance and genetic disorder counselling." },
] as const;

export type Testimonial = { quote: string; author: string; dummy?: boolean };
/** Add only real, permission-granted parent reviews here. Empty until supplied by the hospital. */
export const testimonials: Testimonial[] = [];

export type Article = { slug: string; title: string; excerpt: string; dummy?: boolean };
/** Add only hospital-approved health articles here. Empty until supplied. */
export const articles: Article[] = [];
