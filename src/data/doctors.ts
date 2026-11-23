/**
 * Source: https://citychildrenhospital.org/about ("Dynamic Team CCH"), checked Nov 2026.
 * Only names, qualifications and designations published there are used.
 * Experience, speciality and biography are not published, so they stay undefined (shown as placeholders).
 */
export type Doctor = {
  slug: string;
  name: string;
  qualifications: string;
  designation?: string;
  speciality?: string;
  experience?: string;
  bio?: string;
  /** Verified areas of expertise. Leave undefined until the hospital confirms them. */
  expertise?: string[];
  /** Slugs from data/specialities.ts, only when the doctor's speciality is verified. */
  specialitySlugs?: string[];
  image: string;
  /** Non-medical team member: listed with the team, but not offered as a doctor in the booking form. */
  staff?: boolean;
};

export const doctors: Doctor[] = [
  { slug: "dr-hinal-patel", name: "Dr. Hinal Patel", qualifications: "M.B.B.S, D.C.H", image: "/images/t33.webp" },
  { slug: "dr-taukir-kasmani", name: "Dr. Taukir Kasmani", qualifications: "B.H.M.S", image: "/images/t3.webp" },
  { slug: "dr-ruddip-hirpara", name: "Dr. Ruddip Hirpara", qualifications: "B.H.M.S", image: "/images/t4.webp" },
  {
    slug: "dr-krupa-vora",
    name: "Dr. Krupa Vora",
    qualifications: "M.S.",
    designation: "ENT Surgeon",
    speciality: "ENT",
    specialitySlugs: ["pediatric-ent"],
    image: "/images/t1.webp",
  },
  { slug: "dr-pratik-vora", name: "Dr. Pratik Vora", qualifications: "M.B.B.S, M.D.", image: "/images/t2.webp" },
  {
    slug: "dr-prahlad-vaghasia",
    name: "Dr. Prahlad Vaghasia",
    qualifications: "M.B.B.S, D.D.V",
    specialitySlugs: ["pediatric-dermatology"],
    image: "/images/t5.webp",
  },
  {
    slug: "dr-jalpa-maru",
    name: "Dr. Jalpa Maru",
    qualifications: "MO",
    specialitySlugs: ["pediatric-ayurvedic"],
    image: "/images/t33.webp",
  },
  {
    slug: "mr-shaileshbhai-gauswami",
    name: "Mr. Shaileshbhai Gauswami",
    qualifications: "Hospital Administrator",
    image: "/images/t6.webp",
    staff: true,
  },
];

export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);

/**
 * Doctors named in the existing site's appointment form (https://citychildrenhospital.org/appointment).
 * They have no profile or photo there, so they appear in the booking dropdown only.
 */
const fromBookingForm = ["Dr. Unnati Shah (Consultant)", "Dr. Hardik Gosai (CMO)"];

/** Names offered in the booking form. A preference only; the hospital confirms the doctor. */
export const bookableDoctors: string[] = [
  ...fromBookingForm,
  ...doctors.filter((d) => !d.staff).map((d) => `${d.name} (${d.qualifications})`),
];
