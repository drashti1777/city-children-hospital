import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ArrowRightIcon';
import { FacilitiesSection } from '@/components/FacilitiesSection';
import { MissionVisionShowcase } from '@/components/MissionVisionShowcase';
import { ScallopButton } from '@/components/ScallopButton';
import { StatsSection } from '@/components/StatsSection';
import { SubpageHero } from '@/components/SubpageHero';
import { ABOUT_TEAM_MEMBERS } from '@/data/doctors';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'About Us — City Children & Neonatal Hospital, Bhavnagar',
  description:
    "Established in October 2020 in Bhavnagar, learn about City Children & Neonatal Hospital's mission, vision, facilities, and medical team.",
};

export default function AboutPage() {
  return (
    <main className="subpage-v2">
      <SubpageHero
        breadcrumbLabel="About Us"
        title="About Us"
        description="Established in October 2020 — a truly newborn and child-friendly hospital providing care with Excellence, Expertise, and Empathy."
      />

      <section className="h-sec">
        <div className="container h-about">
          <div className="h-about-media h-about-single" data-animate="left">
            <img
              src="/assets/about/image08.webp"
              alt="City Children & Neonatal Hospital"
              loading="lazy"
            />
          </div>

          <div className="h-about-copy" data-animate="right">
            <img
              className="h-about-logo"
              src="/assets/original/logo-title1.webp"
              alt="City Children & Neonatal Hospital logo"
              width={80}
              height={80}
              loading="lazy"
            />
            <span className="nb-sub-pill">Welcome To Our</span>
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
            <ScallopButton
              href="/appointment"
              className="h-about-btn"
              label="Book Appointment"
            />
          </div>
        </div>
      </section>

      <FacilitiesSection />

      <section className="h-sec nb-mv-sec">
        <div className="container">
          <div className="h-head" data-animate="">
            <span className="nb-sub-pill">Our Purpose</span>
            <h2 className="h-title">
              Our Mission &amp; <em>Vision</em>
            </h2>
            <svg className="nb-squiggle" viewBox="0 0 220 18" aria-hidden="true">
              <path d="M3 11 C 23 1, 43 1, 58 9 S 93 17, 113 9 S 148 1, 168 9 S 203 17, 217 7" />
            </svg>
          </div>

          <MissionVisionShowcase />
        </div>
      </section>

      <StatsSection />

      <section className="h-sec">
        <div className="container">
          <div className="h-head" data-animate="">
            <span className="nb-sub-pill">Dynamic Team CCH</span>
            <h2 className="h-title">
              Meet Our <em>Amazing Team</em>
            </h2>
            <svg className="nb-squiggle" viewBox="0 0 220 18" aria-hidden="true">
              <path d="M3 11 C 23 1, 43 1, 58 9 S 93 17, 113 9 S 148 1, 168 9 S 203 17, 217 7" />
            </svg>
            <p className="h-lead">
              Meet our amazing team of dedicated specialists, doctors, and hospital leadership.
            </p>
          </div>

          <div className="nb-team-grid">
            {ABOUT_TEAM_MEMBERS.map((member, idx) => (
              <article
                key={member.name}
                className="nb-team-card"
                data-animate=""
                data-delay={String((idx % 4) * 60)}
              >
                <div className="nb-team-photo">
                  <img src={member.image} alt={member.alt} loading="lazy" />
                </div>
                <span className="nb-team-tag">{member.tag}</span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <Link href={member.href} className="nb-team-link">
                  {member.ctaLabel} <ArrowRightIcon size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
