'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { DOCTORS } from '@/data/doctors';
import type { DoctorDepartmentFilter } from '@/types/hospital';
import { ArrowRightIcon } from './ArrowRightIcon';
import { ScallopButton } from './ScallopButton';

type DoctorFilter = 'all' | DoctorDepartmentFilter;

const FILTER_TABS: { key: DoctorFilter; label: string }[] = [
  { key: 'all', label: 'All Team' },
  { key: 'pediatrics', label: 'Pediatrics & NICU' },
  { key: 'subspecialty', label: 'Dermatology & ENT' },
  { key: 'holistic', label: 'Homeopathy' },
];

export function DoctorsDirectory() {
  const [activeFilter, setActiveFilter] = useState<DoctorFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();

  const visibleDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchesCat = activeFilter === 'all' || doc.department === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${doc.name} ${doc.degree} ${doc.badge} ${doc.description} ${doc.chips.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, q]);

  const adminText =
    'Hospital Administration Mr. Shaileshbhai Gauswami Hospital Administrator overseeing patient support, admissions, and 24*7 care operations at City Children & Neonatal Hospital. Contact Desk'.toLowerCase();
  const showAdminCard =
    (activeFilter === 'all' || activeFilter === 'pediatrics') && (!q || adminText.includes(q));

  return (
    <>
      <div className="nb-treat-controls is-visible" data-animate="">
        <div className="care-search-bar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            id="doctorSearch"
            placeholder="Search doctor (Pratik Vora, Hinal Patel, Prahlad Vaghasia, Krupa Vora, ENT, B.H.M.S)..."
            aria-label="Filter doctors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="pill-tabs">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`pill-tab${activeFilter === tab.key ? ' active' : ''}`}
              data-filter={tab.key}
              onClick={() => setActiveFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="nb-doc-grid">
        {visibleDoctors.map((doc, idx) => (
          <article
            key={doc.name}
            className="nb-doc-card is-visible"
            data-department={doc.department}
            data-animate=""
            data-delay={String((idx % 3) * 60)}
          >
            <div className="nb-doc-media">
              <img src={doc.image} alt={doc.alt} loading="lazy" />
              <span className="nb-doc-badge">{doc.badge}</span>
            </div>
            <div className="nb-doc-body">
              <span className="nb-doc-deg">{doc.degree}</span>
              <h2>{doc.name}</h2>
              <p>{doc.description}</p>
              <div className="nb-doc-chips">
                <span>{doc.chips[0]}</span>
                <span>{doc.chips[1]}</span>
              </div>
              <Link href={doc.appointmentHref} className="nb-doc-cta">
                <span>Book Appointment</span>
                <span className="nb-doc-arrow" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {showAdminCard && (
        <article className="nb-admin-card is-visible" data-department="pediatrics" data-animate="">
          <div className="nb-admin-photo">
            <img
              src="/assets/doctors/t6.webp"
              alt="Mr. Shaileshbhai Gauswami — Hospital Administrator"
              loading="lazy"
            />
          </div>
          <div className="nb-admin-body">
            <span className="nb-sub-pill">Hospital Administration</span>
            <h2>Mr. Shaileshbhai Gauswami</h2>
            <p>
              Hospital Administrator overseeing patient support, admissions, and 24*7 care operations
              at City Children &amp; Neonatal Hospital.
            </p>
          </div>
          <ScallopButton
            href="/contact"
            className="nb-admin-btn"
            label={
              <>
                Contact Desk <ArrowRightIcon size={16} />
              </>
            }
          />
        </article>
      )}
    </>
  );
}
