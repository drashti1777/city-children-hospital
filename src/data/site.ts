/**
 * Single source of truth for hospital details.
 * Values marked `verified` come from https://citychildrenhospital.org/ (checked Nov 2026).
 * Values marked `TODO` must be confirmed by the hospital before launch.
 */
export const site = {
  name: "City Children & Neonatal Hospital",
  shortName: "City Children Hospital",
  url: "https://citychildrenhospital.org",
  established: "October 2020", // verified
  tagline: "Newborn and child friendly hospital", // verified wording on existing site
  mission: "One stop solution for the health issues of newborn, pediatrics and adolescent.", // verified
  vision: "Provide care with excellence, expertise and empathy.", // verified
  administrator: "Mr. Shaileshbhai Gauswami", // verified, listed as Hospital Administrator
  address: {
    // verified
    lines: [
      "2nd floor, Ratna Plaza Complex",
      "Vishwakarma Circle, Opp. Shashtrinagar Jain Derasar",
      "RTO-Vithalwadi Road",
      "Bhavnagar - 364001",
    ],
    full: "2nd floor, Ratna Plaza Complex, Vishwakarma Circle, Opp. Shashtrinagar Jain Derasar, RTO-Vithalwadi Road, Bhavnagar - 364001",
  },
  email: "cchbvn19@gmail.com", // verified
  phone: {
    // TODO: header shows 9904 711 711, footer shows 99047 11711. Confirm.
    display: "(+91) 99047 11711",
    tel: "+919904711711",
  },
  // verified: the embed used on the existing contact page
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14821.56376383222!2d72.1282334!3d21.7651256!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x556e12d716891bc!2sCity%20Children%20%26%20Neonatal%20Hospital!5e0!3m2!1sen!2sin!4v1662461109398!5m2!1sen!2sin",
  mapLink: "https://www.google.com/maps/search/?api=1&query=City+Children+%26+Neonatal+Hospital+Bhavnagar",
  emergency: {
    // verified
    display: "(+91) 84692 92929",
    tel: "+918469292929",
  },
  whatsapp: {
    // verified (link on existing site)
    href: "https://api.whatsapp.com/send?phone=919904711711",
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/citychildrenhospital/" },
    { label: "X (Twitter)", href: "https://twitter.com/cchbvn19" },
    { label: "Instagram", href: "https://instagram.com/citychildrenhospitalbvn" },
    { label: "LinkedIn", href: "http://www.linkedin.com/in/city-hospital-ab34b5267" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCyRuyldYzejBnNCQ7ZsfP2g" },
  ],
  // Stats are the existing site's own claims. TODO: confirm before launch.
  stats: [
    { label: "Happy patients", value: 60000 },
    { label: "Qualified doctors", value: 6 },
    { label: "Supportive staff", value: 20 },
    { label: "Vaccinations", value: 3000 },
  ],
  facilities: ["O.P.D", "Indoor Checkup", "Emergency Care", "Operation Theatre", "Pharmacy"], // verified
} as const;

export const PLACEHOLDER = "[Editable placeholder - to be provided by hospital]";
