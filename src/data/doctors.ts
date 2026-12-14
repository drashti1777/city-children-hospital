import type { AboutTeamMember, DoctorProfile, DoctorSelectOption } from '@/types/hospital';

export const DOCTORS: DoctorProfile[] = [
  {
    name: 'Dr. Pratik Vora',
    degree: 'M.B.B.S, M.D.',
    badge: 'Pediatrics & NICU',
    description:
      'Pediatrician & Neonatologist leading newborn NICU/PICU intensive care and pediatric wellness.',
    image: '/assets/doctors/t2.webp',
    alt: 'Dr. Pratik Vora — Pediatrician & Neonatologist',
    department: 'pediatrics',
    chips: ['Ratna Plaza Campus', 'OPD & NICU'],
    appointmentHref: '/appointment?doctor=Dr.%20Pratik%20Vora&dept=Pediatric%20Neonatology',
  },
  {
    name: 'Dr. Hinal Patel',
    degree: '(M.B.B.S) D.C.H',
    badge: 'Pediatrics',
    description:
      'General Pediatrics, painless vaccinations (Birth to 18 yrs), fever care, and child development.',
    image: '/assets/doctors/t33.webp',
    alt: 'Dr. Hinal Patel — Pediatrician',
    department: 'pediatrics',
    chips: ['Ratna Plaza Campus', 'OPD Daily'],
    appointmentHref: '/appointment?doctor=Dr.%20Hinal%20Patel&dept=General%20Pediatrics',
  },
  {
    name: 'Dr. Prahlad Vaghasia',
    degree: '(M.B.B.S, D.D.V)',
    badge: 'Dermatology',
    description:
      'Pediatric Dermatology specialist for newborn rashes, allergies, eczema, and gentle skin care.',
    image: '/assets/doctors/t5.webp',
    alt: 'Dr. Prahlad Vaghasia — Pediatric Dermatology',
    department: 'subspecialty',
    chips: ['Specialty OPD', 'By Appointment'],
    appointmentHref: '/appointment?doctor=Dr.%20Prahlad%20Vaghasia&dept=Pediatric%20Dermatology',
  },
  {
    name: 'Dr. Krupa Vora',
    degree: '(M.S.) ENT Surgeon',
    badge: 'ENT Surgery',
    description:
      'Pediatric ENT specialist & surgeon treating ear infections, tonsils, sinus, and airway issues.',
    image: '/assets/doctors/t1.webp',
    alt: 'Dr. Krupa Vora — ENT Surgeon',
    department: 'subspecialty',
    chips: ['Specialty Wing', 'By Appointment'],
    appointmentHref: '/appointment?doctor=Dr.%20Krupa%20Vora&dept=Pediatric%20ENT',
  },
  {
    name: 'Dr. Taukir Kasmani',
    degree: '(B.H.M.S) • Homeopathy',
    badge: 'Homeopathy',
    description:
      'Child-safe pediatric homeopathy for immunity, recurring respiratory allergies, and gentle healing.',
    image: '/assets/doctors/t3.webp',
    alt: 'Dr. Taukir Kasmani — Homeopathy Specialist',
    department: 'holistic',
    chips: ['Holistic Wing', 'Mon–Sat'],
    appointmentHref: '/appointment?doctor=Dr.%20Taukir%20Kasmani&dept=Pediatric%20Homeopathy',
  },
  {
    name: 'Dr. Ruddip Hirpara',
    degree: '(B.H.M.S) • Homeopathy',
    badge: 'Homeopathy',
    description:
      'Gentle constitutional homeopathic care for pediatric skin allergies, tonsils, and chronic wellness.',
    image: '/assets/doctors/t4.webp',
    alt: 'Dr. Ruddip Hirpara — Homeopathy Specialist',
    department: 'holistic',
    chips: ['Holistic Wing', 'Mon–Sat'],
    appointmentHref: '/appointment?doctor=Dr.%20Ruddip%20Hirpara&dept=Pediatric%20Homeopathy',
  },
];

export const ABOUT_TEAM_MEMBERS: AboutTeamMember[] = [
  {
    tag: 'Pediatrics',
    name: 'Dr. Hinal Patel',
    role: '(M.B.B.S) D.C.H',
    image: '/assets/doctors/t33.webp',
    alt: 'Dr. Hinal Patel',
    href: '/appointment?doctor=Dr.%20Hinal%20Patel',
    ctaLabel: 'Book Visit →',
  },
  {
    tag: 'Homeopathy',
    name: 'Dr. Taukir Kasmani',
    role: '(B.H.M.S)',
    image: '/assets/doctors/t3.webp',
    alt: 'Dr. Taukir Kasmani',
    href: '/appointment?doctor=Dr.%20Taukir%20Kasmani',
    ctaLabel: 'Book Visit →',
  },
  {
    tag: 'Homeopathy',
    name: 'Dr. Ruddip Hirpara',
    role: '(B.H.M.S)',
    image: '/assets/doctors/t4.webp',
    alt: 'Dr. Ruddip Hirpara',
    href: '/appointment?doctor=Dr.%20Ruddip%20Hirpara',
    ctaLabel: 'Book Visit →',
  },
  {
    tag: 'ENT Surgeon',
    name: 'Dr. Krupa Vora',
    role: '(M.S.) ENT Surgeon',
    image: '/assets/doctors/t1.webp',
    alt: 'Dr. Krupa Vora',
    href: '/appointment?doctor=Dr.%20Krupa%20Vora',
    ctaLabel: 'Book Visit →',
  },
  {
    tag: 'Pediatrics & NICU',
    name: 'Dr. Pratik Vora',
    role: '(M.B.B.S, M.D.)',
    image: '/assets/doctors/t2.webp',
    alt: 'Dr. Pratik Vora',
    href: '/appointment?doctor=Dr.%20Pratik%20Vora',
    ctaLabel: 'Book Visit →',
  },
  {
    tag: 'Dermatology',
    name: 'Dr. Prahlad Vaghasia',
    role: '(M.B.B.S, D.D.V)',
    image: '/assets/doctors/t5.webp',
    alt: 'Dr. Prahlad Vaghasia',
    href: '/appointment?doctor=Dr.%20Prahlad%20Vaghasia',
    ctaLabel: 'Book Visit →',
  },
  {
    tag: 'Administration',
    name: 'Mr. Shaileshbhai Gauswami',
    role: 'Hospital Administrator',
    image: '/assets/doctors/t6.webp',
    alt: 'Mr. Shaileshbhai Gauswami',
    href: '/contact',
    ctaLabel: 'Contact Desk →',
  },
];

export const APPOINTMENT_DOCTORS: DoctorSelectOption[] = [
  { value: '', label: 'Select Doctor Name' },
  {
    value: 'Dr. Pratik Vora (M.B.B.S, M.D.)',
    label: 'Dr. Pratik Vora (M.B.B.S, M.D.) — Pediatrician & Neonatologist',
  },
  {
    value: 'Dr. Hinal Patel (M.B.B.S, D.C.H)',
    label: 'Dr. Hinal Patel (M.B.B.S, D.C.H) — Pediatrician',
  },
  {
    value: 'Dr. Prahlad Vaghasia (M.B.B.S, D.D.V)',
    label: 'Dr. Prahlad Vaghasia (M.B.B.S, D.D.V) — Pediatric Dermatologist',
  },
  {
    value: 'Dr. Krupa Vora (M.S. ENT Surgeon)',
    label: 'Dr. Krupa Vora (M.S. ENT Surgeon) — Pediatric ENT',
  },
  {
    value: 'Dr. Taukir Kasmani (B.H.M.S)',
    label: 'Dr. Taukir Kasmani (B.H.M.S) — Pediatric Homeopathy',
  },
  {
    value: 'Dr. Ruddip Hirpara (B.H.M.S)',
    label: 'Dr. Ruddip Hirpara (B.H.M.S) — Pediatric Homeopathy',
  },
  { value: 'DR. UNNATI SHAH', label: 'DR. UNNATI SHAH (CONSULTUNT)' },
  { value: 'DR. HARDIK GOSAI(CMO)', label: 'DR. HARDIK GOSAI (CMO)' },
  { value: 'DR. JALPA MARU(MO)', label: 'DR. JALPA MARU (MO)' },
];

export const APPOINTMENT_TIME_SLOTS = [
  '12:00 PM TO 3:00 PM',
  '6:00 PM TO 9:00 PM',
  '9:00 AM TO 9:00 PM',
  '2:00 PM TO 9:00 PM',
] as const;

export const DOCTOR_TIMES: Record<string, string[]> = {
  'DR. UNNATI SHAH': ['12:00 PM TO 3:00 PM', '6:00 PM TO 9:00 PM'],
  'DR. HARDIK GOSAI(CMO)': ['9:00 AM TO 9:00 PM'],
  'DR. JALPA MARU(MO)': ['2:00 PM TO 9:00 PM'],
};

export const DEPT_DOCTOR_MAP: Record<string, string> = {
  'pediatric neonatology': 'Dr. Pratik Vora',
  'general pediatrics': 'Dr. Hinal Patel',
  'pediatric dermatology': 'Dr. Prahlad Vaghasia',
  'pediatric ent': 'Dr. Krupa Vora',
  'pediatric homeopathy': 'Dr. Taukir Kasmani',
};
