/** Facility photos for Home, About, and Facilities showcase (all crisp HD assets). */
export const facilityImages = [
  { title: "O.P.D", src: "/images/hero-pediatric-hd.webp" },
  { title: "Indoor Checkup", src: "/images/gallery-special-room.webp" },
  { title: "Emergency Care", src: "/images/hero-neonatal-hd.webp" },
  { title: "Operation Theatre", src: "/images/facility-ot-hd.webp" },
  { title: "Pharmacy", src: "/images/facility-pharmacy-hd.webp" },
] as const;

/** Age-wise pediatric care journey grounded in the hospital's verified mission and services. */
export const careStages = [
  {
    age: "0 – 28 Days",
    title: "Newborn & NICU Care",
    description: "Dedicated neonatology, NICU support, newborn screening, and gentle guidance for new parents.",
    href: "/specialities#pediatric-neonatology",
    dot: "bg-dot-orange",
    tint: "bg-brand-50 text-brand-700",
    icon: "baby" as const,
  },
  {
    age: "1 Month – 3 Years",
    title: "Infant & Toddler Wellness",
    description: "International-quality vaccination schedule, milestone tracking, nutrition, and prompt OPD visits.",
    href: "/services/vaccination",
    dot: "bg-dot-green",
    tint: "bg-[#edf7f1] text-[#17743d]",
    icon: "syringe" as const,
  },
  {
    age: "3 – 12 Years",
    title: "Growing Child Care",
    description: "12 pediatric specialities under one roof including dentistry, ENT, eye care, skin, and orthopedics.",
    href: "/specialities",
    dot: "bg-dot-blue",
    tint: "bg-cream-100 text-ink-900",
    icon: "stethoscope" as const,
  },
  {
    age: "12 – 18 Years",
    title: "Adolescent Health & Guidance",
    description: "Complete adolescent care, psychological counseling, health guidance, and preventive vaccination.",
    href: "/services/counseling",
    dot: "bg-dot-purple",
    tint: "bg-cream-100 text-ink-900",
    icon: "heart" as const,
  },
] as const;

/** Practical parent FAQs grounded strictly in verified hospital details. */
export const parentFaqs = [
  {
    q: "How can I book an OPD appointment or consult a specialist?",
    a: "You can book online anytime through our Appointment page, or call our appointment desk directly at (+91) 99047 11711 to confirm OPD timings and specialist availability.",
  },
  {
    q: "Is 24x7 emergency and ambulance service available?",
    a: "Yes. Our Pediatric and Neonatal Emergency Care operates 24x7 with ambulance support. For urgent situations, call our emergency helpline immediately at (+91) 84692 92929.",
  },
  {
    q: "Which age groups are cared for at City Children & Neonatal Hospital?",
    a: "We serve as a one-stop pediatric center from birth (newborn and premature babies in NICU) through infancy, childhood, and adolescence up to 18 years of age.",
  },
  {
    q: "What facilities are available inside the hospital?",
    a: "Everything is coordinated under one roof: O.P.D consultations, Indoor Checkup & Special Rooms, NICU / PICU critical care, Emergency Care, Operation Theatre, Clinical Laboratory, and an in-house Pharmacy.",
  },
  {
    q: "Where is the hospital located in Bhavnagar?",
    a: "We are located at 2nd floor, Ratna Plaza Complex, Vishwakarma Circle, Opp. Shashtrinagar Jain Derasar, RTO-Vithalwadi Road, Bhavnagar - 364001.",
  },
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
