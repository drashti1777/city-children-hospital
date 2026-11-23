import { site } from "./site";

export type Img = { src: string; alt: string };
export type Block = { eyebrow: string; title: string; points: string[]; note?: string; image?: Img };

export type SpecialityContent = {
  /** Hero headline. The department name is shown above it and in the page title. */
  tagline?: string;
  /** Real hospital photo only. Without one, an illustrated panel is shown. */
  heroImage?: Img;
  /** External URL for a Read More button in the hero. */
  readMore?: string;
  intro: string[];
  /** Hides the separate "About" introduction section below the hero (the hero still shows intro[0]). */
  hideIntroSection?: boolean;
  /** Hides the "Our doctors" section. */
  hideTeam?: boolean;
  /** Hides the services section (use when the hospital has not published a services list). */
  hideServices?: boolean;
  /** General educational sections. Keep non-diagnostic and free of outcome claims. */
  blocks: Block[];
  /** Only services the hospital publishes. Empty list renders a marked placeholder. */
  services: {
    eyebrow: string;
    title: string;
    description?: string;
    items: { title: string; text?: string; href?: string }[];
    emptyLabel?: string;
  };
  /** Sections the brief asks for but the hospital has not published content for. */
  pending?: { eyebrow: string; title: string; label: string }[];
  facilities?: { title: string; description?: string; items: { title: string; href?: string }[] };
  environment?: { eyebrow: string; title: string; images: (Img & { title: string })[] };
  teamTitle?: string;
  guidance?: { eyebrow: string; title: string; points: string[] };
  emergencyCta?: boolean;
  /** Shows an enquiry form (contact API) with this subject pre-filled. */
  enquiry?: { title: string; subject: string };
  faqs: { q: string; a: string }[];
};

/**
 * Rich content per speciality/service slug. A slug without an entry falls back to the basic page.
 * Rule: every statement is either published on citychildrenhospital.org or general, non-clinical
 * awareness text. No outcomes, equipment, test lists or procedures are claimed.
 * TODO: the hospital's doctors must review all text on these pages before launch.
 */
const book = {
  q: "How do I book an appointment?",
  a: `Use the appointment form on this website, or call ${site.phone.display}.`,
};
const notAdvice = (dept: string) => ({
  q: "Is the information on this page medical advice?",
  a: `No. It is general information about ${dept}. It cannot diagnose your child or replace an examination by a doctor.`,
});
const ask = (what: string) =>
  `This website does not list ${what}. Please call ${site.phone.display} or use the appointment form to ask.`;

const indoor: Img = { src: "/images/g1.webp", alt: "Indoor care at City Children & Neonatal Hospital" };
const emergency: Img = { src: "/images/g2.webp", alt: "Emergency care at City Children & Neonatal Hospital" };

export const specialityContent: Record<string, SpecialityContent> = {
  "pediatric-neonatology": {
    heroImage: { src: "/images/neonatology.webp", alt: "Pediatric Neonatology at City Children & Neonatal Hospital" },
    intro: [
      `Pediatric Neonatology is one of the departments of ${site.name}. Neonatal care is care for newborn babies, and the hospital describes itself as a ${site.tagline.toLowerCase()}.`,
      `The hospital's stated mission is: ${site.mission}`,
    ],
    hideIntroSection: true,
    hideTeam: true,
    blocks: [],
    services: {
      eyebrow: "Services",
      title: "Neonatal care services",
      description: "Services listed by the hospital.",
      items: [
        // Service pages are hidden for now, so these items have no href (not clickable).
        { title: "NICU / PICU", text: "Newborn, pediatric and adolescent indoor critical care." /* , href: "/services/nicu-picu" */ },
        { title: "Neonatal emergency care", text: "Pediatric and neonatal emergency care with ambulance, available 24x7." /* , href: "/services/emergency-care" */ },
        { title: "Vaccination", text: "International quality vaccines for birth to 18 years." /* , href: "/services/vaccination" */ },
      ],
    },
    guidance: {
      eyebrow: "For parents",
      title: "Parent guidance and support",
      points: [
        "Your baby's doctor is the right person to advise on feeding, checkups and vaccination for your child.",
        "The hospital also lists counseling services: child psychological counselling, health guidance counselling and genetic disorder counselling.",
        "Keep the emergency number saved on your phone, and book routine visits through the appointment form.",
      ],
    },
    faqs: [
      { q: "Does the hospital have a NICU?", a: "Yes. The hospital lists NICU / PICU, which provides newborn, pediatric and adolescent indoor critical care." },
      { q: "Is emergency care available at night?", a: `The hospital lists a 24x7 emergency service for pediatric and neonatal emergencies, with ambulance. The emergency number is ${site.emergency.display}.` },
      { q: "Can my newborn be vaccinated here?", a: "The hospital lists vaccination with international quality vaccines for birth to 18 years. Your doctor will advise on the right schedule for your child." },
      book,
      { q: "Which doctor will see my baby?", a: "Please ask when you book. You can see the hospital's doctors on the Our Doctors page." },
      { q: "Where is the hospital?", a: site.address.full },
    ],
  },

  "pediatric-dentistry": {
    tagline: "Healthy Little Smiles",
    heroImage: { src: "/images/dentistry.webp", alt: "Pediatric Dentistry at City Children & Neonatal Hospital" },
    readMore: "https://www.citydentalhospital.org/",
    intro: [
      `Pediatric Dentistry is one of the departments of ${site.name}. Pediatric dental care is dental care for infants, children and adolescents.`,
      "Dental care for children starts early. A dentist can advise parents on when to schedule a first visit and how to look after their child's teeth.",
    ],
    blocks: [
      {
        eyebrow: "Children's dental care",
        title: "Looking after young teeth",
        points: [
          "Baby teeth matter. They help children chew and speak, and they hold space for the permanent teeth.",
          "A dentist can check your child's teeth, gums and bite, and advise on cleaning and feeding habits.",
          "Many children feel nervous about dental visits. Tell the team about any worries when you book.",
        ],
      },
      {
        eyebrow: "Oral hygiene",
        title: "The importance of oral hygiene",
        points: [
          "Brush twice a day with a toothpaste suited to your child's age, as your dentist advises.",
          "Help young children brush until they can do it well on their own.",
          "Limiting sugary snacks and drinks helps protect teeth.",
          "Ask your dentist how often your child should have a checkup.",
        ],
      },
    ],
    services: { eyebrow: "Services", title: "Dental services offered", items: [], emptyLabel: "Verified list of dental services" },
    teamTitle: "Doctor information",
    guidance: {
      eyebrow: "For parents",
      title: "Parent guidance",
      points: [
        "Tell the dentist about your child's health conditions and any medicines they take.",
        "Explain the visit to your child in simple, calm words before you come.",
        `If your child has severe pain or an injury, seek medical help straight away. The hospital lists a 24x7 emergency service on ${site.emergency.display}.`,
      ],
    },
    faqs: [
      { q: "Which dental services does the hospital offer?", a: ask("a list of dental services") },
      { q: "When should my child first see a dentist?", a: "Your dentist or pediatrician can advise on the right time for your child." },
      book,
      notAdvice("children's dental care"),
    ],
  },

  "pediatric-dermatology": {
    tagline: "Caring for Your Child's Skin",
    heroImage: { src: "/images/dermatology.webp", alt: "Pediatric Dermatology at City Children & Neonatal Hospital" },
    intro: [
      `Pediatric Dermatology is one of the departments of ${site.name}. It relates to the skin of infants, children and adolescents.`,
      "Children's skin can be more delicate than adult skin, so any concern is best examined by a doctor.",
    ],
    blocks: [
      {
        eyebrow: "Skin concerns",
        title: "Common pediatric skin concerns",
        points: [
          "Rashes and redness",
          "Dry or itchy skin",
          "Irritation in the diaper area",
          "Pimples in older children and teenagers",
          "Marks, moles or changes in the skin",
          "Hair and nail concerns",
        ],
        note: "This list is for awareness only. It does not mean the hospital treats every item, and it cannot diagnose your child. A doctor must examine your child.",
      },
    ],
    services: { eyebrow: "Services", title: "Dermatology services offered", items: [], emptyLabel: "Verified list of dermatology services" },
    guidance: {
      eyebrow: "Parent education",
      title: "What parents should know",
      points: [
        "Ask a doctor before using creams, ointments or leftover medicines on your child's skin.",
        "Ask your doctor which bathing and moisturising routine suits your child.",
        "Protect your child from strong sun with shade and clothing, and ask your doctor about sun protection suitable for your child's age.",
        "See a doctor promptly if a rash comes with fever, swelling, difficulty breathing, or if your child seems very unwell.",
      ],
    },
    faqs: [
      { q: "Which skin conditions does the hospital treat?", a: ask("a list of skin conditions treated") },
      { q: "Can I get a diagnosis from this website?", a: "No. Only a doctor who has examined your child can diagnose a skin condition." },
      book,
      notAdvice("children's skin health"),
    ],
  },

  "pediatric-laboratory": {
    tagline: "Supporting Better Care Through Testing",
    heroImage: { src: "/images/laboratory.webp", alt: "Pediatric Clinical Laboratory at City Children & Neonatal Hospital" },
    intro: [
      `Pediatric Clinical Laboratory is one of the departments of ${site.name}.`,
      "Laboratory tests are one of the tools doctors use to understand a child's health. A doctor decides which tests, if any, a child needs.",
    ],
    blocks: [],
    services: { eyebrow: "Services", title: "Laboratory services", items: [], emptyLabel: "Verified list of laboratory services" },
    pending: [
      { eyebrow: "Facilities", title: "Testing facilities", label: "Verified testing facilities" },
      { eyebrow: "Environment", title: "Child-friendly laboratory environment", label: "Description and photographs of the laboratory" },
      { eyebrow: "Process", title: "Testing process", label: "Steps for sample collection and reports" },
    ],
    guidance: {
      eyebrow: "For parents",
      title: "Preparing your child for a test",
      points: [
        "Tests are usually requested by your child's doctor. Ask the doctor whether your child needs any preparation.",
        "Explain to your child, in simple words, what will happen. Staying calm helps your child feel safe.",
        "Bring any test request or earlier reports your doctor has given you.",
      ],
    },
    faqs: [
      { q: "Which tests are available?", a: ask("a list of available tests") },
      { q: "How long do reports take?", a: ask("report turnaround times") },
      { q: "Do I need a doctor's request for a test?", a: `Please check when you call ${site.phone.display}.` },
      book,
    ],
  },

  "pediatric-homeopathy": {
    tagline: "Gentle Care for Your Child",
    heroImage: { src: "/images/homeopathy.webp", alt: "Pediatric Homeopathy at City Children & Neonatal Hospital" },
    readMore: "https://drneetahomeohealing.com/",
    intro: [
      `Pediatric Homeopathy is one of the departments of ${site.name}.`,
      "A doctor can advise parents on whether this care suits their child.",
    ],
    hideIntroSection: true,
    hideServices: true,
    blocks: [],
    services: { eyebrow: "Services", title: "Homeopathy services", items: [], emptyLabel: "Verified list of homeopathy services" },
    faqs: [
      { q: "Which conditions are treated in this department?", a: ask("a list of conditions treated") },
      book,
      notAdvice("pediatric homeopathy"),
    ],
  },

  "pediatric-ayurvedic": {
    tagline: "Traditional Care for Your Child",
    heroImage: { src: "/images/ayurvedic.webp", alt: "Pediatric Ayurvedic at City Children & Neonatal Hospital" },
    intro: [
      `Pediatric Ayurvedic is one of the departments of ${site.name}.`,
      "A doctor can advise parents on whether this care suits their child.",
    ],
    hideIntroSection: true,
    hideServices: true,
    blocks: [],
    services: { eyebrow: "Services", title: "Ayurvedic services", items: [], emptyLabel: "Verified list of ayurvedic services" },
    faqs: [
      { q: "Which conditions are treated in this department?", a: ask("a list of conditions treated") },
      book,
      notAdvice("pediatric ayurvedic care"),
    ],
  },

  "pediatric-ophthalmology": {
    tagline: "Caring for Your Child's Vision",
    heroImage: { src: "/images/ophthalmology.webp", alt: "Pediatric Ophthalmology at City Children & Neonatal Hospital" },
    intro: [
      `Pediatric Ophthalmology is one of the departments of ${site.name}. It relates to eye care for infants, children and adolescents.`,
      "Children cannot always tell parents when something is wrong with their eyes, so regular attention to vision matters.",
    ],
    blocks: [
      {
        eyebrow: "Eye health",
        title: "Children's eye health",
        points: [
          "A child's vision develops through early childhood.",
          "Signs worth mentioning to a doctor include frequent squinting, rubbing the eyes, sitting very close to books or screens, tilting the head, eyes that look misaligned, and complaints of headaches.",
        ],
        note: "These signs do not diagnose any condition. Only a doctor can examine your child's eyes.",
      },
      {
        eyebrow: "Awareness",
        title: "Eye care awareness",
        points: [
          "Encourage regular breaks from close-up activities such as reading and screens.",
          "Teach children not to rub their eyes or put fingers in them.",
          "Keep sharp objects and household chemicals out of children's reach.",
        ],
      },
    ],
    services: { eyebrow: "Services", title: "Ophthalmology services offered", items: [], emptyLabel: "Verified list of ophthalmology services" },
    guidance: {
      eyebrow: "For parents",
      title: "Parent guidance",
      points: [
        "Mention any eye or vision concern at your child's checkups.",
        `For an eye injury, sudden change in vision or severe pain, seek medical help immediately. The hospital lists a 24x7 emergency service on ${site.emergency.display}.`,
      ],
    },
    faqs: [
      { q: "Which eye services does the hospital offer?", a: ask("a list of eye services") },
      { q: "How will I know if my child has a vision problem?", a: "Some signs are listed on this page, but only a doctor can examine your child's eyes and tell you." },
      book,
      notAdvice("children's eye health"),
    ],
  },

  "pediatric-nutrition": {
    tagline: "Nourishing Healthy Little Futures",
    heroImage: { src: "/images/nutrition.webp", alt: "Pediatric Nutrition at City Children & Neonatal Hospital" },
    intro: [
      `Pediatric Nutrition is one of the departments of ${site.name}. It relates to the food and nutrition needs of infants, children and adolescents.`,
    ],
    blocks: [
      {
        eyebrow: "Why it matters",
        title: "Importance of balanced nutrition",
        points: [
          "Children grow quickly, and what they eat supports their growth and energy.",
          "A varied diet that includes fruits, vegetables, whole grains and protein foods helps provide the nutrients children need.",
          "Needs differ with age, health and activity, so a doctor should advise on what suits your child.",
        ],
      },
      {
        eyebrow: "Growth and guidance",
        title: "Child growth and nutrition guidance",
        points: [
          "Growth is usually reviewed at checkups. Ask your child's doctor how your child is growing.",
          "Do not start restrictive diets or supplements for a child unless a doctor advises.",
          "Talk to a doctor if you are concerned about how much or how little your child eats, or about your child's weight.",
        ],
      },
    ],
    services: { eyebrow: "Services", title: "Nutrition services offered", items: [], emptyLabel: "Verified list of nutrition services" },
    teamTitle: "Professional medical support",
    faqs: [
      { q: "Which nutrition services does the hospital offer?", a: ask("a list of nutrition services") },
      { q: "Can this page tell me what my child should eat?", a: "No. Needs differ for every child. Please ask your child's doctor." },
      book,
      notAdvice("children's nutrition"),
    ],
  },

  vaccination: {
    tagline: "Protecting Little Futures",
    intro: [
      "Vaccination is one of the hospital's listed services. The hospital describes it as best quality vaccination with international quality vaccine for birth to 18 years.",
      "Which vaccines your child needs, and when, is a decision for your child's doctor.",
    ],
    blocks: [
      {
        eyebrow: "Why it matters",
        title: "Importance of vaccination",
        points: [
          "Vaccines are a routine part of child healthcare and are given through childhood.",
          "Keeping to the schedule your doctor recommends helps protect your child. Ask the doctor any questions you have before your visit.",
        ],
      },
    ],
    services: {
      eyebrow: "Services",
      title: "Vaccination services offered",
      description: "Listed by the hospital.",
      items: [{ title: "Vaccination, birth to 18 years", text: "Best quality vaccination with international quality vaccine for birth to 18 years." }],
    },
    pending: [{ eyebrow: "By age", title: "Age-based vaccination information", label: "Vaccination schedule, to be supplied and approved by the hospital's doctors" }],
    guidance: {
      eyebrow: "For parents",
      title: "Parent guidance",
      points: [
        "Please consult the hospital's doctor about which vaccines your child needs and when. This website does not give a vaccination schedule.",
        "Keep your child's vaccination record safe and bring it to every visit.",
        "Tell the doctor about any illness or allergy your child has before vaccination.",
      ],
    },
    enquiry: { title: "Send a vaccination enquiry", subject: "Vaccination enquiry" },
    faqs: [
      { q: "Which ages does the hospital vaccinate?", a: "The hospital lists vaccination for birth to 18 years." },
      { q: "Which vaccines does my child need?", a: "Please consult the hospital's doctor. Your child's age, health and history decide the right vaccines." },
      { q: "Which vaccines are available?", a: ask("a list of vaccines") },
      { q: "What do vaccines cost?", a: ask("vaccine prices") },
      book,
    ],
  },

  "nicu-picu": {
    tagline: "Specialized Care When Little Ones Need It Most",
    heroImage: indoor,
    intro: [
      "NICU / PICU is one of the hospital's services. The hospital describes it as newborn, pediatric and adolescent indoor critical care.",
    ],
    blocks: [
      {
        eyebrow: "NICU",
        title: "NICU introduction",
        image: indoor,
        points: [
          "NICU stands for neonatal intensive care unit. Neonatal means relating to newborn babies.",
          "Which babies need NICU care is a decision made by the doctors treating them.",
        ],
      },
      {
        eyebrow: "PICU",
        title: "PICU introduction",
        points: [
          "PICU stands for pediatric intensive care unit, for children who need close medical care.",
          "The hospital lists this indoor critical care for newborns, children and adolescents.",
        ],
      },
    ],
    services: {
      eyebrow: "Facilities",
      title: "Available facilities",
      description: "Listed by the hospital.",
      items: [
        { title: "Indoor critical care", text: "Newborn, pediatric and adolescent indoor critical care." },
        { title: "Emergency care with ambulance", text: "Pediatric and neonatal emergency care with ambulance, available 24x7." /* , href: "/services/emergency-care" */ },
      ],
    },
    pending: [
      { eyebrow: "Equipment", title: "Available equipment", label: "Verified equipment list" },
      { eyebrow: "Support", title: "Visiting and parent facilities", label: "Visiting policy and parent facilities" },
    ],
    environment: {
      eyebrow: "Hospital environment",
      title: "Inside the hospital",
      images: [
        { ...indoor, title: "Indoor Checkup" },
        { ...emergency, title: "Emergency Care" },
      ],
    },
    teamTitle: "Specialized medical team",
    guidance: {
      eyebrow: "Parent support",
      title: "Patient and parent support",
      points: [
        "You can ask the treating doctor any question about your child's care.",
        "The hospital also lists counseling services: child psychological counselling, health guidance counselling and genetic disorder counselling.",
      ],
    },
    emergencyCta: true,
    faqs: [
      { q: "What do NICU and PICU mean?", a: "NICU is a neonatal intensive care unit, for newborn babies. PICU is a pediatric intensive care unit, for children." },
      { q: "Is emergency care available at all hours?", a: `The hospital lists a 24x7 emergency service with ambulance. The emergency number is ${site.emergency.display}.` },
      { q: "What equipment is available?", a: ask("an equipment list") },
      { q: "Can parents visit?", a: ask("visiting rules") },
      book,
    ],
  },
};
