import { NextResponse, type NextRequest } from "next/server";
import { doctors } from "@/data/doctors";
import { specialities } from "@/data/specialities";
import { services } from "@/data/services";

/**
 * With Cache Components, pages stream a 200 before notFound() can run, so unknown slugs would
 * return 200 + noindex. Checking slugs here returns a real 404 before rendering starts.
 * The not-found page is still rendered (rewrite target), so visitors see the same UI.
 */
const known: Record<string, Set<string>> = {
  doctors: new Set(doctors.map((d) => d.slug)),
  specialities: new Set(specialities.map((s) => s.slug)),
  services: new Set(services.map((s) => s.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug, ...rest] = request.nextUrl.pathname.split("/");
  const set = known[section];
  if (set && slug && (rest.length > 0 || !set.has(slug))) {
    const url = request.nextUrl.clone();
    url.pathname = "/404-not-found";
    return NextResponse.rewrite(url, { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/doctors/:path+", "/specialities/:path+", "/services/:path+"],
};
