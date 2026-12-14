'use client';

import { useEffect, useRef, useState } from 'react';
import { HOSPITAL_STATS } from '@/data/hospital';

function StatNumber({ target, suffix, index, started }: { target: number; suffix: string; index: number; started: boolean }) {
  const [display, setDisplay] = useState(() => target.toLocaleString('en-IN') + suffix);
  const elRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!started || hasAnimatedRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target.toLocaleString('en-IN') + suffix);
      hasAnimatedRef.current = true;
      return;
    }

    hasAnimatedRef.current = true;
    const el = elRef.current;
    if (el) {
      el.style.display = 'inline-block';
      el.style.minWidth = `${el.offsetWidth}px`;
    }
    setDisplay('0' + suffix);

    let rafId = 0;
    const startTimer = window.setTimeout(() => {
      const duration = 2000;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        setDisplay(Math.round(eased * target).toLocaleString('en-IN') + suffix);
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    }, index * 120);

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
    };
  }, [started, target, suffix, index]);

  return (
    <strong ref={elRef} data-suffix={suffix}>
      {display}
    </strong>
  );
}

export function StatsSection() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const checkVisible = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
        setVisible(true);
      }
    };

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      setStarted(true);
      return;
    }

    const visIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setVisible(true);
          visIo.disconnect();
        });
      },
      { threshold: 0.02 }
    );
    visIo.observe(el);
    checkVisible();
    window.addEventListener('scroll', checkVisible, { passive: true });

    let io: IntersectionObserver | null = null;
    const delayTimer = window.setTimeout(() => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            setVisible(true);
            setStarted(true);
            io?.disconnect();
          });
        },
        { threshold: 0.25 }
      );
      io.observe(el);
    }, 300);

    return () => {
      clearTimeout(delayTimer);
      visIo.disconnect();
      io?.disconnect();
      window.removeEventListener('scroll', checkVisible);
    };
  }, []);

  return (
    <section className="nb-stats-sec">
      <div className="nb-stats-cloud-lav" aria-hidden="true" />
      <div className="container">
        <div className={`nb-stats${visible ? ' is-visible' : ''}`} data-animate="" ref={wrapRef}>
          <div className="nb-stats-intro">
            <h2>Numbers That Tell Our Story</h2>
            <p>
              Behind every number is a child&apos;s smile, a parent&apos;s peace of mind, and a team
              that truly cares every single day.
            </p>
          </div>
          <div className="nb-stats-nums">
            {HOSPITAL_STATS.map((stat, idx) => (
              <div key={stat.label} className="nb-stat">
                <StatNumber
                  target={stat.count}
                  suffix={stat.suffix}
                  index={idx}
                  started={started}
                />
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="nb-stats-cloud-white" aria-hidden="true" />
    </section>
  );
}
