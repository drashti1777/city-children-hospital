import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { BackToTop } from "@/components/layout/BackToTop";
import { PageLoader } from "@/components/layout/PageLoader";
import { Blobs } from "@/components/ui/Blobs";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";

const editorial = Barlow_Semi_Condensed({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
const jakarta = Barlow({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Bhavnagar`, template: `%s | ${site.name}` },
  description:
    "City Children & Neonatal Hospital in Bhavnagar: pediatric and neonatal care, NICU/PICU, vaccination and 24x7 emergency service.",
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/image08.webp", alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f28c1c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalOrganization"],
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/logo-title1.webp`,
    image: `${site.url}/images/image08.webp`,
    email: site.email,
    telephone: [site.phone.tel, site.emergency.tel],
    foundingDate: "2020-10",
    sameAs: site.social.map((x) => x.href),
    hasMap: site.mapLink,
    address: {
      "@type": "PostalAddress",
      streetAddress: "2nd floor, Ratna Plaza Complex, Vishwakarma Circle, RTO-Vithalwadi Road",
      addressLocality: "Bhavnagar",
      postalCode: "364001",
      addressCountry: "IN",
    },
  };
  return (
    <html lang="en" className={`${editorial.variable} ${jakarta.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <PageLoader />
        <SmoothScroll />
        <ScrollProgress />
        <Blobs />
        <CustomCursor />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
