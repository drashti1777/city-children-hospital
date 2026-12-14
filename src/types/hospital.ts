export type DepartmentAccent = 'blue' | 'pink' | 'yellow' | 'lav';

export interface StatItem {
  count: number;
  suffix: string;
  label: string;
}

export interface FacilityItem {
  title: string;
  image: string;
  alt: string;
}

export interface HomeDepartmentSlide {
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  href: string;
  accent: DepartmentAccent;
}

export interface BestServiceItem {
  id: 'vaccination' | 'counseling' | 'emergency' | 'nicu' | 'pediatrics';
  title: string;
  description: string;
}

export type TreatmentCategory = 'medical' | 'surgical' | 'holistic';

export interface TreatmentDepartment {
  id?: string;
  number: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  category: TreatmentCategory;
  ctaLabel: string;
  href: string;
  iconKey:
    | 'neonatology'
    | 'dentistry'
    | 'dermatology'
    | 'lab'
    | 'homeopathy'
    | 'ayurvedic'
    | 'ophthalmology'
    | 'nutrition'
    | 'ent'
    | 'surgeon'
    | 'psychology'
    | 'orthopedic';
}

export type DoctorDepartmentFilter = 'pediatrics' | 'subspecialty' | 'holistic';

export interface DoctorProfile {
  name: string;
  degree: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
  department: DoctorDepartmentFilter;
  chips: [string, string];
  appointmentHref: string;
}

export interface AboutTeamMember {
  tag: string;
  name: string;
  role: string;
  image: string;
  alt: string;
  href: string;
  ctaLabel: string;
}

export type GalleryCategory = 'lobby' | 'icu' | 'rooms';

export interface GalleryItem {
  title: string;
  subtitle?: string;
  tag: string;
  image: string;
  alt: string;
  category: GalleryCategory;
  variant?: 'hero' | 'wide';
}

export interface DoctorSelectOption {
  value: string;
  label: string;
}
