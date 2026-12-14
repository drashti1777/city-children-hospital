import type { Metadata } from 'next';
import { GalleryShowcase } from '@/components/GalleryShowcase';
import { SubpageHero } from '@/components/SubpageHero';

export const metadata: Metadata = {
  title: 'Gallery — City Children & Neonatal Hospital, Bhavnagar',
  description:
    "Explore City Children & Neonatal Hospital's real facilities: Waiting Lounge, Reception Desk, Entrance Lobby, Toy Gallery, NICU, PICU, and Special Rooms.",
};

export default function GalleryPage() {
  return (
    <main className="subpage-v2">
      <SubpageHero
        breadcrumbLabel="Child-Friendly Spaces"
        title="Our Hospital Gallery"
        description="Tour our actual Bhavnagar hospital — click any photo to view full screen."
      />

      <GalleryShowcase />
    </main>
  );
}
