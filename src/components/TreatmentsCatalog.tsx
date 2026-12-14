'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { TREATMENT_DEPARTMENTS } from '@/data/services';
import type { TreatmentCategory, TreatmentDepartment } from '@/types/hospital';
import { ArrowRightIcon } from './ArrowRightIcon';

type FilterCat = 'all' | TreatmentCategory;

const TABS: { key: FilterCat; label: string }[] = [
  { key: 'all', label: 'All 12 Departments' },
  { key: 'medical', label: 'Medical & NICU' },
  { key: 'surgical', label: 'Surgical & Specialties' },
  { key: 'holistic', label: 'Holistic & Diagnostics' },
];

function TreatmentIcon({ iconKey }: { iconKey: TreatmentDepartment['iconKey'] }) {
  switch (iconKey) {
    case 'neonatology':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
        </svg>
      );
    case 'dentistry':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4c2-1 4 0 5 1 1-1 3-2 5-1 2 1 3 4 2 8-1 4-2 8-4 8-1.5 0-2-3-3-3s-1.5 3-3 3c-2 0-3-4-4-8-1-4 0-7 2-8z" />
        </svg>
      );
    case 'dermatology':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z" />
          <line x1="12" y1="8" x2="12" y2="14" />
          <line x1="9" y1="11" x2="15" y2="11" />
        </svg>
      );
    case 'lab':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="9" y1="3" x2="15" y2="3" />
          <path d="M10 3v5l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
          <line x1="8" y1="15" x2="16" y2="15" />
        </svg>
      );
    case 'homeopathy':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c3 4 5 6.8 5 10a5 5 0 0 1-10 0c0-3.2 2-6 5-10z" />
        </svg>
      );
    case 'ayurvedic':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 5c-6 0-11 3-13 9 2 4 6 5 10 3 3-1.5 5-6 3-12z" />
          <line x1="6" y1="18" x2="14" y2="10" />
        </svg>
      );
    case 'ophthalmology':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="14" r="6" />
          <path d="M12 8V4" />
          <path d="M12 5c2-1 3.5-1 4.5 0" />
        </svg>
      );
    case 'ent':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 10a5 5 0 0 1 10 0c0 3-2 4.5-2 7a2.5 2.5 0 0 1-5 0" />
          <path d="M11 10a2 2 0 0 1 4 0c0 1.5-1.5 2-1.5 3.5" />
        </svg>
      );
    case 'surgeon':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
    case 'psychology':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <path d="M9 14c1 1.3 2 1.8 3 1.8s2-.5 3-1.8" />
          <circle cx="9.5" cy="10" r="0.8" />
          <circle cx="14.5" cy="10" r="0.8" />
        </svg>
      );
    case 'orthopedic':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 4a2.5 2.5 0 0 0-3.5 3.5l-7 7A2.5 2.5 0 1 0 11 18l7-7A2.5 2.5 0 0 0 18 4z" />
        </svg>
      );
  }
}

export function TreatmentsCatalog() {
  const [activeCat, setActiveCat] = useState<FilterCat>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TREATMENT_DEPARTMENTS.filter((dept) => {
      const matchesCat = activeCat === 'all' || dept.category === activeCat;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${dept.number} ${dept.badge} ${dept.title} ${dept.description} ${dept.ctaLabel}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCat, searchQuery]);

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
            id="treatmentSearch"
            placeholder="Search department (Neonatology, Dentistry, ENT, Psychology, Lab, Orthopedic)..."
            aria-label="Search treatments"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="pill-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`pill-tab${activeCat === tab.key ? ' active' : ''}`}
              data-treatment-cat={tab.key}
              onClick={() => setActiveCat(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="nb-treat-grid">
        {visibleDepartments.map((dept, idx) => (
          <article
            key={dept.title}
            id={dept.id}
            className="nb-treat-card is-visible"
            data-treatment-card={dept.category}
            data-animate=""
            data-delay={String((idx % 3) * 60)}
          >
            <div className="nb-treat-media">
              <img src={dept.image} alt={dept.alt} loading="lazy" />
              <span className="nb-treat-num">
                {dept.number} &bull; {dept.badge}
              </span>
              <span className="nb-treat-ico" aria-hidden="true">
                <TreatmentIcon iconKey={dept.iconKey} />
              </span>
            </div>
            <div className="nb-treat-body">
              <h2>{dept.title}</h2>
              <p>{dept.description}</p>
              <Link href={dept.href} className="nb-treat-cta">
                <span>{dept.ctaLabel}</span>
                <span className="nb-treat-arrow" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
