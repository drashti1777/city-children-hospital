import type { Metadata } from 'next';
import { SubpageHero } from '@/components/SubpageHero';
import { TreatmentsCatalog } from '@/components/TreatmentsCatalog';

export const metadata: Metadata = {
  title: 'Treatments & 12 Departments — City Children & Neonatal Hospital',
  description:
    'All 12 specialized pediatric departments at City Children & Neonatal Hospital: Neonatology, Dentistry, Dermatology, Lab, Homeopathy, Ayurvedic, Ophthalmology, Nutrition, ENT, Surgery, Child Psychology, Orthopedics.',
};

export default function ServicesPage() {
  return (
    <main className="subpage-v2">
      <SubpageHero
        breadcrumbLabel="Treatments • 12 Departments"
        title="What We Provide"
        description="Search or filter across all 12 dedicated newborn, pediatric, surgical, holistic, and diagnostic departments."
      />

      <section className="h-sec">
        <div className="container">
          <TreatmentsCatalog />
        </div>
      </section>
    </main>
  );
}
