import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid, type GalleryPhoto } from "@/components/sections/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo gallery of City Children & Neonatal Hospital.",
  alternates: { canonical: "/gallery" },
};

const photos: GalleryPhoto[] = [
  { src: "/images/gallery-waiting-lounge.webp", title: "Waiting Lounge" },
  { src: "/images/gallery-reception-desk.webp", title: "Reception Desk" },
  { src: "/images/gallery-entrance-lobby-1.webp", title: "Entrance Lobby" },
  { src: "/images/gallery-entrance-lobby-2.webp", title: "Entrance Lobby" },
  { src: "/images/gallery-special-room.webp", title: "Special Room" },
  { src: "/images/gallery-picu.webp", title: "PICU" },
  { src: "/images/gallery-nicu.webp", title: "NICU" },
  { src: "/images/gallery-lobby.webp", title: "Lobby" },
  { src: "/images/gallery-nicu-room.webp", title: "NICU Room" },
  { src: "/images/gallery-toy-gallery.webp", title: "Toy Gallery" },
  { src: "/images/gallery-general-room.webp", title: "General Room" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Inside Our Hospital"
        title="Gallery"
        description="Explore our child-friendly rooms, waiting lounges, NICU, PICU, and dedicated pediatric care spaces."
        crumbs={[{ label: "Gallery" }]}
        image="/images/gallery-reception-desk.webp"
        imageAlt="Hospital reception desk at City Children & Neonatal Hospital"
        secondaryImage="/images/gallery-toy-gallery.webp"
        badge={`${photos.length} Hospital Spaces`}
        highlight="Bhavnagar Campus"
        caption="Warm, hygienic & child-friendly spaces"
      />
      <section className="mx-auto max-w-none px-5 pb-20 pt-4 lg:px-16 2xl:px-24">
        <GalleryGrid photos={photos} />
      </section>
    </>
  );
}
