import type { Metadata } from 'next';
import { DepartmentsSlider } from '@/components/DepartmentsSlider';
import { FacilitiesSection } from '@/components/FacilitiesSection';
import { HomeHeroSection, HomeHeroTitle } from '@/components/HomeHeroAnimations';
import { ScallopButton } from '@/components/ScallopButton';
import { StatsSection } from '@/components/StatsSection';
import { BEST_SERVICES, HOSPITAL_INFO } from '@/data/hospital';
import type { BestServiceItem } from '@/types/hospital';

export const metadata: Metadata = {
  title: 'City Children & Neonatal Hospital — Bhavnagar',
  description:
    'City Children & Neonatal Hospital, Bhavnagar — One stop solution for newborn, pediatric and adolescent health with Excellence, Expertise, and Empathy.',
};

function BestServiceIcon({ id }: { id: BestServiceItem['id'] }) {
  switch (id) {
    case 'vaccination':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m18 2 4 4" />
          <path d="m17 7 3-3" />
          <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
          <path d="m9 11 4 4" />
          <path d="m5 19-3 3" />
          <path d="m14 4 6 6" />
        </svg>
      );
    case 'counseling':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'emergency':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'nicu':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'pediatrics':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
        </svg>
      );
  }
}

export default function HomePage() {
  return (
    <main>
      {/* 1. NURTURING HERO */}
      <HomeHeroSection>
        <div className="container h-hero-grid">
          <div className="h-hero-copy">
            <span className="h-hero-kicker">We Provide Total</span>
            <HomeHeroTitle />
            <p className="h-hero-text">
              Every day we bring hope to millions of children in the world&apos;s hardest places
              as a sign of God&apos;s unconditional love.
            </p>
            <div className="h-hero-actions">
              <ScallopButton href="/appointment" label="Appointment" />
              <a href={HOSPITAL_INFO.emergencyHref} className="btn btn-outline">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                24*7 Emergency Service
              </a>
            </div>
          </div>
        </div>

        <div className="nb-photos" aria-hidden="true">
          <span className="nb-dot nb-dot-1" />
          <span className="nb-dot nb-dot-2" />
          <span className="nb-dot nb-dot-3" />
          <span className="nb-dot nb-dot-4" />

          <div className="nb-photo nb-p1">
            <span className="nb-photo-bg">
              <img src="/assets/shapes/bg_p1.svg" alt="" />
            </span>
            <span className="nb-photo-clip">
              <img src="/assets/departments/Pediatric-Newborn.webp" alt="" />
            </span>
            <span className="nb-photo-badge nb-badge-blue">
              <img src="/assets/shapes/ico_p1.svg" alt="" />
            </span>
          </div>

          <div className="nb-photo nb-p2">
            <span className="nb-photo-bg">
              <img src="/assets/shapes/bg_p2.svg" alt="" />
            </span>
            <span className="nb-photo-clip">
              <img src="/assets/departments/Pediatric-ENT.webp" alt="" />
            </span>
            <span className="nb-photo-badge nb-badge-pink">
              <img src="/assets/shapes/ico_p2.svg" alt="" />
            </span>
          </div>

          <div className="nb-photo nb-p3">
            <span className="nb-photo-bg">
              <img src="/assets/shapes/bg_p3.svg" alt="" />
            </span>
            <span className="nb-photo-clip">
              <img src="/assets/departments/Pediatric-Dentistry.webp" alt="" />
            </span>
            <span className="nb-photo-badge nb-badge-yellow">
              <img src="/assets/shapes/ico_p3.svg" alt="" />
            </span>
          </div>

          <div className="nb-photo nb-p4">
            <span className="nb-photo-bg">
              <img src="/assets/shapes/bg_p4.svg" alt="" />
            </span>
            <span className="nb-photo-clip">
              <img src="/assets/departments/Pediatric-Dermatology.webp" alt="" className="nb-crop4" />
            </span>
          </div>
        </div>
      </HomeHeroSection>

      {/* 2. STATS */}
      <StatsSection />

      {/* 3. ABOUT */}
      <section className="h-sec">
        <div className="container h-about">
          <div className="h-about-media h-about-single" data-animate="left">
            <img
              src="/assets/gallery/image01.webp"
              alt="Child-friendly waiting lounge at City Children & Neonatal Hospital"
              loading="lazy"
            />
          </div>

          <div className="h-about-copy" data-animate="right">
            <img
              className="h-about-logo"
              src="/assets/original/logo-title1.webp"
              alt="City Children & Neonatal Hospital logo"
              width={96}
              height={96}
              loading="lazy"
            />
            <h2 className="h-about-name">{HOSPITAL_INFO.name}</h2>
            <div className="h-about-tagline">
              <span className="h-about-line" aria-hidden="true" />
              <em>{HOSPITAL_INFO.taglinePipe}</em>
              <span className="h-about-line" aria-hidden="true" />
            </div>
            <p className="h-lead">
              Established in October 2020, City Children And Neonatal Hospital&apos;s experienced
              and dedicated qualified team provides the best service to those in need. It is truly
              a newborn and child friendly hospital.
            </p>
            <ul className="nb-about-facts">
              <li className="nb-f-blue">
                <b>Since 2020</b>
                <span>Serving Bhavnagar</span>
              </li>
              <li className="nb-f-pink">
                <b>Level III NICU</b>
                <span>Newborn intensive care</span>
              </li>
              <li className="nb-f-yellow">
                <b>24*7</b>
                <span>Emergency care</span>
              </li>
            </ul>
            <ScallopButton href="/about" className="h-about-btn" label="Read More" />
          </div>
        </div>
      </section>

      {/* 4. FACILITIES */}
      <FacilitiesSection />

      {/* 5. DEPARTMENTS */}
      <DepartmentsSlider />

      {/* 6. WHAT WE DO BEST */}
      <section className="h-sec h-sec-tint">
        <div className="container h-best-wrap" id="svc">
          <div className="h-best-head" data-animate="">
            <img src="/assets/shapes/bunny.svg" className="nb-best-bunny" alt="" aria-hidden="true" />
            <h2 className="h-title">
              What We Do <span className="nb-best-hl">Best</span>
            </h2>
          </div>

          <ul className="h-best-list" data-stagger="">
            {BEST_SERVICES.map((svc) => (
              <li key={svc.id} className="h-best-row">
                <span className="h-best-ico">
                  <BestServiceIcon id={svc.id} />
                </span>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
