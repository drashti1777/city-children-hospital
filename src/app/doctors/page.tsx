import type { Metadata } from 'next';
import { DoctorsDirectory } from '@/components/DoctorsDirectory';
import { SubpageHero } from '@/components/SubpageHero';

export const metadata: Metadata = {
  title: 'Our Doctors — City Children & Neonatal Hospital',
  description:
    'Dynamic Team CCH: Meet Dr. Pratik Vora, Dr. Hinal Patel, Dr. Prahlad Vaghasia, Dr. Krupa Vora, Dr. Jalpa Maru, Dr. Taukir Kasmani, and Dr. Ruddip Hirpara.',
};

export default function DoctorsPage() {
  return (
    <main className="subpage-v2">
      <SubpageHero
        breadcrumbLabel="Dynamic Team CCH"
        title="Our Qualified Doctors"
        description="Search by doctor name, qualification, or pediatric specialty."
      />

      <section className="h-sec">
        <div className="container">
          <DoctorsDirectory />
        </div>
      </section>
    </main>
  );
}
