import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AppointmentForm } from '@/components/AppointmentForm';
import { ArrowRightIcon } from '@/components/ArrowRightIcon';
import { SubpageHero } from '@/components/SubpageHero';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Appointment — City Children & Neonatal Hospital, Bhavnagar',
  description:
    'Book an online pediatric or neonatal appointment at City Children & Neonatal Hospital, Bhavnagar.',
};

export default function AppointmentPage() {
  return (
    <main className="subpage-v2">
      <SubpageHero
        breadcrumbLabel="Appointment"
        title="Appointment"
        description="Schedule your child's consultation online. For 24*7 pediatric emergencies, call (+91) 84692 92929 directly."
      />

      <section className="h-sec h-sec-tint">
        <div className="container">
          <div className="nb-appt-card" data-animate="">
            <div className="nb-appt-head">
              <span className="nb-sub-pill">Online Booking</span>
              <h2>Book Your Child&apos;s Appointment</h2>
              <p>
                All fields marked with <span>*</span> are required.
              </p>
            </div>

            <Suspense fallback={null}>
              <AppointmentForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="h-sec">
        <div className="container">
          <div className="nb-appt-info-grid">
            <article className="nb-cinfo-card" data-animate="" data-delay="0">
              <div className="nb-cinfo-top">
                <span className="nb-cinfo-ico" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </span>
                <span className="nb-cinfo-badge">Open 24*7</span>
              </div>
              <h2>24*7 Emergency Care</h2>
              <p>Pediatric &amp; Neonatal Emergency Care with Ambulance Support.</p>
              <a href={HOSPITAL_INFO.emergencyHref} className="nb-cinfo-link">
                Call {HOSPITAL_INFO.emergencyShort} <ArrowRightIcon size={15} />
              </a>
            </article>

            <article className="nb-cinfo-card" data-animate="" data-delay="80">
              <div className="nb-cinfo-top">
                <span className="nb-cinfo-ico" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="nb-cinfo-badge">Bhavnagar</span>
              </div>
              <h2>Hospital Address</h2>
              <p>
                {HOSPITAL_INFO.address}. Inquiry: {HOSPITAL_INFO.phoneDisplay}
              </p>
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-cinfo-link"
              >
                Open Google Maps <ArrowRightIcon size={15} />
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
