export type Speciality = {
  slug: string;
  name: string;
  /** Short line. Only states what the hospital's site lists; no medical claims. */
  summary: string;
  icon: "baby" | "smile" | "sparkles" | "flask" | "leaf" | "eye" | "apple" | "ear" | "stethoscope" | "brain" | "bone" | "heart";
  /** True when the department is listed on the existing site but not in the requested page list. */
  extra?: boolean;
  /** Photo for departments without a rich content entry (shown in the departments list). */
  image?: { src: string; alt: string };
};

const img = (file: string, name: string) => ({ src: `/images/${file}`, alt: `${name} at City Children & Neonatal Hospital` });

const s = (
  slug: string,
  name: string,
  icon: Speciality["icon"],
  extra = false,
): Speciality => ({
  slug,
  name,
  icon,
  extra,
  summary: `We are having department to us`,
});

// All 12 departments are listed on the existing website.
export const specialities: Speciality[] = [
  s("pediatric-neonatology", "Pediatric Neonatology", "baby"),
  s("pediatric-dentistry", "Pediatric Dentistry", "smile"),
  s("pediatric-dermatology", "Pediatric Dermatology", "sparkles"),
  s("pediatric-laboratory", "Pediatric Clinical Laboratory", "flask"),
  s("pediatric-homeopathy", "Pediatric Homeopathy", "leaf", true),
  s("pediatric-ayurvedic", "Pediatric Ayurvedic", "leaf", true),
  s("pediatric-ophthalmology", "Pediatric Ophthalmology", "eye"),
  s("pediatric-nutrition", "Pediatric Nutrition", "apple"),
  { ...s("pediatric-ent", "Pediatric ENT", "ear", true), image: img("ent.webp", "Pediatric ENT") },
  { ...s("pediatric-surgeon", "Pediatric Surgeon", "stethoscope", true), image: img("surgeon.webp", "Pediatric Surgeon") },
  { ...s("pediatric-psychology", "Pediatric (Child) Psychology", "brain", true), image: img("psychology.webp", "Pediatric (Child) Psychology") },
  { ...s("pediatric-orthopedic", "Pediatric Orthopedic", "bone", true), image: img("orthopedic.webp", "Pediatric Orthopedic") },
];

export const getSpeciality = (slug: string) => specialities.find((x) => x.slug === slug);
