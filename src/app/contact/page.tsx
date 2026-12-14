import type { Metadata } from 'next';
import { ArrowRightIcon } from '@/components/ArrowRightIcon';
import { ContactForm } from '@/components/ContactForm';
import { SubpageHero } from '@/components/SubpageHero';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Contact Us — City Children & Neonatal Hospital, Bhavnagar',
  description:
    'Contact City Children & Neonatal Hospital in Bhavnagar: (+91) 9904 711 711, 24*7 Emergency (+91) 8469 292 929, cchbvn19@gmail.com, Ratna Plaza Complex.',
};

export default function ContactPage() {
  return (
    <main className="subpage-v2">
      <SubpageHero
        breadcrumbLabel="Contact Us"
        title="Contact Us"
        description="Get in touch with us for appointments, 24*7 pediatric emergency support, or hospital inquiries in Bhavnagar."
      />

      <section className="h-sec">
        <div className="container">
          <div className="nb-contact-cards nb-contact-cards-4">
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
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="nb-cinfo-badge">Address</span>
              </div>
              <h2>Address</h2>
              <p>{HOSPITAL_INFO.address}</p>
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-cinfo-link"
              >
                Open Google Maps <ArrowRightIcon size={15} />
              </a>
            </article>

            <article className="nb-cinfo-card" data-animate="" data-delay="60">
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
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="nb-cinfo-badge">Inquiry</span>
              </div>
              <h2>Call Us</h2>
              <p className="nb-cinfo-highlight">
                <a href={HOSPITAL_INFO.phoneHref}>{HOSPITAL_INFO.phoneSpaced}</a>
              </p>
              <p className="nb-cinfo-note">
                OPD &amp; appointment desk
                <br />
                Mon&ndash;Sat support
              </p>
              <a href={HOSPITAL_INFO.phoneHref} className="nb-cinfo-link">
                Call Now <ArrowRightIcon size={15} />
              </a>
            </article>

            <article className="nb-cinfo-card" data-animate="" data-delay="120">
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
                <span className="nb-cinfo-badge">Open 24/7</span>
              </div>
              <h2>24*7 Emergency</h2>
              <p className="nb-cinfo-highlight">
                <a href={HOSPITAL_INFO.emergencyHref}>{HOSPITAL_INFO.emergencySpaced}</a>
              </p>
              <p className="nb-cinfo-note">
                NICU, PICU &amp; ambulance
                <br />
                Round-the-clock care
              </p>
              <a href={HOSPITAL_INFO.emergencyHref} className="nb-cinfo-link">
                Call Emergency <ArrowRightIcon size={15} />
              </a>
            </article>

            <article className="nb-cinfo-card" data-animate="" data-delay="180">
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
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <polyline points="3 7 12 13 21 7" />
                  </svg>
                </span>
                <span className="nb-cinfo-badge">Email</span>
              </div>
              <h2>Email</h2>
              <p className="nb-cinfo-highlight">
                <a href={`mailto:${HOSPITAL_INFO.email}`}>{HOSPITAL_INFO.email}</a>
              </p>
              <p className="nb-cinfo-note">
                General &amp; career inquiries
                <br />
                Quick desk response
              </p>
              <a href={`mailto:${HOSPITAL_INFO.email}`} className="nb-cinfo-link">
                Send Email <ArrowRightIcon size={15} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="h-sec h-sec-tint">
        <div className="container">
          <div className="nb-contact-card nb-contact-card-map" data-animate="">
            <div className="nb-contact-form-side">
              <span className="nb-sub-pill">Get In Touch</span>
              <h2 className="nb-contact-title">We’re Here To Help You</h2>
              <p className="nb-contact-sub">Have some suggestions or just want to say hi? Contact us :</p>

              <ContactForm />
            </div>

            <div className="nb-contact-map-side">
              <div className="nb-contact-map-head">
                <span className="nb-sub-pill">Visit Us</span>
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-cinfo-link"
                >
                  Open Google Maps <ArrowRightIcon size={15} />
                </a>
              </div>
              <div className="nb-contact-map-frame">
                <iframe
                  src={HOSPITAL_INFO.mapsEmbedUrl}
                  title="City Children & Neonatal Hospital Location Map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="nb-contact-map-addr">{HOSPITAL_INFO.address}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
