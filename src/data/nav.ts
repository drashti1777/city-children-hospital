import { specialities } from "./specialities";
// import { services } from "./services"; // used by the hidden Services menu below

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  {
    label: "Specialities",
    href: "/specialities",
    children: specialities.map((s) => ({ label: s.name, href: `/specialities#${s.slug}` })),
  },
  // Services menu hidden for now. Uncomment to show it again in the header and mobile menu.
  // {
  //   label: "Services",
  //   href: "/services/nicu-picu",
  //   children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  // },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
