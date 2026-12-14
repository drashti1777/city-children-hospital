'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { GALLERY_ITEMS } from '@/data/gallery';
import type { GalleryCategory } from '@/types/hospital';

type GalleryFilter = 'all' | GalleryCategory;

const FILTER_TABS: { key: GalleryFilter; label: string }[] = [
  { key: 'all', label: 'All Photos' },
  { key: 'lobby', label: 'Lobby & Lounge' },
  { key: 'icu', label: 'NICU & PICU' },
  { key: 'rooms', label: 'Rooms & Toy Zone' },
];

export function GalleryShowcase() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    return GALLERY_ITEMS.filter(
      (item) => activeFilter === 'all' || item.category === activeFilter
    );
  }, [activeFilter]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showAt = useCallback(
    (idx: number) => {
      if (!visibleItems.length) return;
      setLightboxIndex((idx + visibleItems.length) % visibleItems.length);
    },
    [visibleItems.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showAt(lightboxIndex - 1);
      else if (e.key === 'ArrowRight') showAt(lightboxIndex + 1);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showAt]);

  const activePhoto =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  return (
    <>
      <section className="h-sec nb-gal-sec">
        <div className="container">
          <div className="nb-gal-controls is-visible" data-animate="">
            <div className="pill-tabs">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`pill-tab${activeFilter === tab.key ? ' active' : ''}`}
                  data-gallery-filter={tab.key}
                  onClick={() => {
                    setActiveFilter(tab.key);
                    setLightboxIndex(null);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="nb-gal-grid">
            {visibleItems.map((item, idx) => {
              const variantClass =
                item.variant === 'hero'
                  ? ' nb-gal-hero'
                  : item.variant === 'wide'
                  ? ' nb-gal-wide'
                  : '';
              return (
                <article
                  key={item.image}
                  className={`gallery-card nb-gal-card${variantClass} is-visible`}
                  data-gallery-cat={item.category}
                  data-animate=""
                  data-delay={String((idx % 3) * 60)}
                  onClick={() => setLightboxIndex(idx)}
                >
                  <div className="nb-gal-stage">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <span className="nb-gal-tag">{item.tag}</span>
                    <span className="nb-gal-zoom" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="15 3 21 3 21 9" />
                        <polyline points="9 21 3 21 3 15" />
                        <line x1="21" y1="3" x2="14" y2="10" />
                        <line x1="3" y1="21" x2="10" y2="14" />
                      </svg>
                    </span>
                    <div className="nb-gal-cap">
                      <h3>{item.title}</h3>
                      {item.subtitle && <span>{item.subtitle}</span>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div
        className={`lightbox${activePhoto ? ' open' : ''}`}
        id="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Image Preview"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <div className="lightbox-inner">
          <button
            type="button"
            className="lightbox-close"
            id="lightboxClose"
            aria-label="Close"
            onClick={closeLightbox}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox-nav prev"
            id="lightboxPrev"
            aria-label="Previous image"
            onClick={() => lightboxIndex !== null && showAt(lightboxIndex - 1)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <img
            id="lightboxImg"
            src={activePhoto ? activePhoto.image : undefined}
            alt={activePhoto ? activePhoto.alt : 'Preview'}
          />

          <button
            type="button"
            className="lightbox-nav next"
            id="lightboxNext"
            aria-label="Next image"
            onClick={() => lightboxIndex !== null && showAt(lightboxIndex + 1)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div className="lightbox-footer">
            <p id="lightboxTitle">{activePhoto?.title ?? ''}</p>
            <span id="lightboxCounter" className="lightbox-counter">
              {lightboxIndex !== null ? `${lightboxIndex + 1} / ${visibleItems.length}` : '1 / 8'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
