import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { specialities } from "@/data/specialities";
import { services } from "@/data/services";
import { doctors } from "@/data/doctors";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/mission-vision", "/doctors", "/specialities", "/gallery", "/career", "/contact", "/appointment",
    ...doctors.map((d) => `/doctors/${d.slug}`),
    ...specialities.map((s) => `/specialities/${s.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
