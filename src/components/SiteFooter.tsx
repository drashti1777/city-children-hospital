import Link from 'next/link';
import { FOOTER_LINKS, HOSPITAL_INFO } from '@/data/hospital';

export function SiteFooter() {
  return (
    <footer className="site-footer nbf">
      <div className="nbf-cloud" aria-hidden="true" />
      <img className="nbf-doodle nbf-bunny" src="/assets/shapes/bunny.svg" alt="" aria-hidden="true" />
      <img
        className="nbf-doodle nbf-flower"
        src="/assets/shapes/flower-yellow.webp"
        alt=""
        aria-hidden="true"
      />
      <span className="nbf-dot nbf-dot-1" aria-hidden="true" />
      <span className="nbf-dot nbf-dot-2" aria-hidden="true" />
      <span className="nbf-dot nbf-dot-3" aria-hidden="true" />

      <div className="container">
        <div className="nbf-main">
          <div className="nbf-brand">
            <Link href="/" className="nbf-logo-card" aria-label="City Children & Neonatal Hospital Home">
              <img
                src="/assets/original/logo-title3.webp"
                alt="City Children & Neonatal Hospital Logo"
                loading="lazy"
              />
            </Link>
            <p>{HOSPITAL_INFO.establishedText}</p>
            <ul className="nbf-badges">
              <li className="nbf-b-blue">Newborn care</li>
              <li className="nbf-b-pink">Kids &amp; teens</li>
              <li className="nbf-b-yellow">Vaccination</li>
            </ul>
          </div>

          <div className="nbf-col nbf-contact">
            <h4 className="nbf-title">Contact Info</h4>
            <ul>
              <li>
                <span className="nbf-ico" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <a href={HOSPITAL_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {HOSPITAL_INFO.address}
                </a>
              </li>
              <li>
                <span className="nbf-ico" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <polyline points="3 7 12 13 21 7" />
                  </svg>
                </span>
                <a href={`mailto:${HOSPITAL_INFO.email}`}>{HOSPITAL_INFO.email}</a>
              </li>
              <li>
                <span className="nbf-ico" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <a href={HOSPITAL_INFO.phoneHref}>{HOSPITAL_INFO.phoneDisplay}</a>
              </li>
              <li>
                <span className="nbf-ico" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </span>
                <a href={HOSPITAL_INFO.emergencyHref}>
                  <strong>24*7 Emergency :</strong> {HOSPITAL_INFO.emergencyDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="nbf-col">
            <h4 className="nbf-title">Important Links</h4>
            <ul className="nbf-list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="nbf-col nbf-qr-col">
            <div className="nbf-qr">
              <img
                src="/assets/original/frame.webp?v=9"
                alt="Scan QR Code for City Children & Neonatal Hospital"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="nbf-bottom">
          <span>
            &copy; All Rights Reserved By {HOSPITAL_INFO.legalName}, 2026 |{' '}
            <a
              href="https://themidnight.in/?utm_source=city-children-and-neonatal-hospital"
              target="_blank"
              rel="noopener noreferrer"
            >
              Midnight Digital Pvt. Ltd.
            </a>
          </span>
          <ul className="nbf-social" aria-label="Social Media Links">
            <li>
              <a
                className="nbf-s-fb"
                href={HOSPITAL_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="nbf-s-tw"
                href={HOSPITAL_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.15 12.15 0 0 1 3.1 4.79a4.28 4.28 0 0 0 1.32 5.71 4.25 4.25 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="nbf-s-ig"
                href={HOSPITAL_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="nbf-s-li"
                href={HOSPITAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="nbf-s-yt"
                href={HOSPITAL_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="nbf-s-wa"
                href={HOSPITAL_INFO.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5-1.5a9.94 9.94 0 1 0 5.04-18.5zm5.81 14.08c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.84 2.07.91 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
