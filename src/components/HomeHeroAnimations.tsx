'use client';

import { useEffect, useState } from 'react';

export function HomeHeroTitle() {
  const [go, setGo] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setGo(true);
      return;
    }
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <h1 className={`h-hero-title${go ? ' h-go' : ''}`}>
      <span className="h-word">
        <span className="h-word-in" style={{ transitionDelay: '0ms' }}>
          Health
        </span>
      </span>{' '}
      <span className="h-word">
        <span className="h-word-in" style={{ transitionDelay: '110ms' }}>
          Care
        </span>
      </span>{' '}
      <em>
        <span className="h-word">
          <span className="h-word-in" style={{ transitionDelay: '220ms' }}>
            S
            <span className="nb-o-wrap">
              o
              <img src="/assets/shapes/bunny-ears.svg" className="nb-bunny-ears" alt="" aria-hidden="true" />
            </span>
            lution
          </span>
        </span>
      </em>
    </h1>
  );
}

export function HomeHeroSection({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setEntered(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  return <section className={`h-hero${entered ? ' nb-in' : ''}`}>{children}</section>;
}
