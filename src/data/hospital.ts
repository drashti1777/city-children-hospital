import type {
  BestServiceItem,
  FacilityItem,
  HomeDepartmentSlide,
  StatItem,
} from '@/types/hospital';

export const HOSPITAL_INFO = {
  name: 'City Children & Neonatal Hospital',
  legalName: 'City Children And Neonatal Hospital',
  tagline: 'Excellence • Expertise • Empathy',
  taglinePipe: 'Excellence | Expertise | Empathy',
  address:
    '2nd floor, Ratna Plaza Complex, Vishwakarma circle, Opp. Shashtrinagar Jain Derasar, RTO-Vithalwadi road, Bhavnagar-364001',
  mapsUrl: 'https://maps.google.com/?q=Ratna+Plaza+Complex+Vishwakarma+Circle+Bhavnagar',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14821.56376383222!2d72.1282334!3d21.7651256!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x556e12d716891bc!2sCity%20Children%20%26%20Neonatal%20Hospital!5e0!3m2!1sen!2sin!4v1662461109398!5m2!1sen!2sin',
  email: 'cchbvn19@gmail.com',
  phoneHref: 'tel:+919904711711',
  phoneDisplay: '(+91) 99047 11711',
  phoneSpaced: '(+91) 9904 711 711',
  emergencyHref: 'tel:+918469292929',
  emergencyDisplay: '(+91) 84692 92929',
  emergencySpaced: '(+91) 8469 292 929',
  emergencyShort: '+91 84692 92929',
  establishedText:
    'Established in October 2020, City Children And Neonatal Hospital is truly a newborn and child friendly hospital in Bhavnagar.',
  social: {
    facebook: 'https://www.facebook.com/citychildrenhospital/',
    twitter: 'https://twitter.com/cchbvn19?t=b3HRuW0QlQMywJIVj-_6WA&s=09',
    instagram: 'https://instagram.com/citychildrenhospitalbvn?igshid=YmMyMTA2M2Y=',
    linkedin: 'http://www.linkedin.com/in/city-hospital-ab34b5267',
    youtube: 'https://www.youtube.com/channel/UCyRuyldYzejBnNCQ7ZsfP2g',
    whatsapp: 'https://api.whatsapp.com/send?phone=919904711711',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Treatments' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
] as const;

export const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/appointment', label: 'Appointment' },
  { href: '/services', label: 'Treatments' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact Us' },
] as const;

export const HOSPITAL_STATS: StatItem[] = [
  { count: 60000, suffix: '', label: 'Happy Patients' },
  { count: 6, suffix: '', label: 'Qualified Doctors' },
  { count: 20, suffix: '', label: 'Supportive Staff' },
  { count: 3000, suffix: '', label: 'Vaccination' },
];

export const FACILITIES: FacilityItem[] = [
  { title: 'O.P.D', image: '/assets/facilities/g5.webp', alt: 'O.P.D' },
  { title: 'Indoor Checkup', image: '/assets/facilities/g1.webp', alt: 'Indoor checkup' },
  { title: 'Emergency Care', image: '/assets/facilities/g2.webp', alt: 'Emergency care' },
  { title: 'Operation Theatre', image: '/assets/facilities/g3.webp', alt: 'Operation theatre' },
  { title: 'Pharmacy', image: '/assets/facilities/g4.webp', alt: 'Pharmacy' },
];

export const HOME_DEPARTMENTS: HomeDepartmentSlide[] = [
  {
    name: 'Neonatology',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Newborn.webp',
    alt: 'Pediatric Neonatology',
    href: '/services#neonatology',
    accent: 'blue',
  },
  {
    name: 'Dentistry',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Dentistry.webp',
    alt: 'Pediatric Dentistry',
    href: '/services',
    accent: 'pink',
  },
  {
    name: 'Dermatology',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Dermatology.webp',
    alt: 'Pediatric Dermatology',
    href: '/services',
    accent: 'yellow',
  },
  {
    name: 'ENT',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-ENT.webp',
    alt: 'Pediatric ENT',
    href: '/services#ent',
    accent: 'lav',
  },
  {
    name: 'Ophthalmology',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Ophthalmology.webp',
    alt: 'Pediatric Ophthalmology',
    href: '/services',
    accent: 'blue',
  },
  {
    name: 'Orthopedic',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Orthopedic.webp',
    alt: 'Pediatric Orthopedic',
    href: '/services',
    accent: 'pink',
  },
  {
    name: 'Surgeon',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Surgeon.webp',
    alt: 'Pediatric Surgeon',
    href: '/services#surgery',
    accent: 'yellow',
  },
  {
    name: 'Psychology',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Psychology.webp',
    alt: 'Pediatric (Child) Psychology',
    href: '/services#psychology',
    accent: 'lav',
  },
  {
    name: 'Nutrition',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Nutrition.webp',
    alt: 'Pediatric Nutrition',
    href: '/services',
    accent: 'blue',
  },
  {
    name: 'Clinical Laboratory',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Laboratory.webp',
    alt: 'Pediatric Clinical Laboratory',
    href: '/services',
    accent: 'pink',
  },
  {
    name: 'Homeopathy',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Homeopathy.webp',
    alt: 'Pediatric Homeopathy',
    href: '/services',
    accent: 'yellow',
  },
  {
    name: 'Ayurvedic',
    subtitle: 'Pediatric care',
    image: '/assets/departments/Pediatric-Ayurvedic.webp',
    alt: 'Pediatric Ayurvedic',
    href: '/services',
    accent: 'lav',
  },
];

export const BEST_SERVICES: BestServiceItem[] = [
  {
    id: 'vaccination',
    title: 'Vaccination',
    description:
      'Best quality vaccination with international quality vaccines for birth to 18 years.',
  },
  {
    id: 'counseling',
    title: 'Counseling',
    description:
      'Child psychological counselling, health guidance counselling and genetic disorder counselling.',
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: 'Pediatric and neonatal emergency care with ambulance.',
  },
  {
    id: 'nicu',
    title: 'NICU / PICU',
    description: 'Newborn, pediatric and adolescent indoor critical care.',
  },
  {
    id: 'pediatrics',
    title: 'General Pediatrics Care',
    description: 'Overall integrated care.',
  },
];
