'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { HOME_DEPARTMENTS } from '@/data/hospital';

export function DepartmentsSlider() {
  const secRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  const [isScrolly, setIsScrolly] = useState(false);
  const [active, setActive] = useState(0);
  const [nudge, setNudge] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const dragState = useRef({ down: false, startX: 0, startLeft: 0, moved: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const checkInView = () => {
      const r = track.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
        setRevealed(true);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setRevealed(true);
          io.disconnect();
        });
      },
      { threshold: 0.01 }
    );
    io.observe(track);
    checkInView();
    window.addEventListener('scroll', checkInView, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', checkInView);
    };
  }, []);

  useEffect(() => {
    const sec = secRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!sec || !pin || !track) return;

    const mq = window.matchMedia('(min-width: 768px)');
    let distance = 0;

    const update = () => {
      if (!sec.classList.contains('nb-dept-scrolly')) return;
      const top = sec.getBoundingClientRect().top;
      const p = distance > 0 ? Math.min(Math.max(-top / distance, 0), 1) : 0;
      track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`;
      if (fill) fill.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const measure = () => {
      if (!mq.matches) {
        setIsScrolly(false);
        sec.classList.remove('nb-dept-scrolly');
        sec.style.height = '';
        track.style.transform = '';
        return;
      }
      setIsScrolly(true);
      sec.classList.add('nb-dept-scrolly');
      distance = Math.max(0, track.scrollWidth - pin.clientWidth);
      sec.style.height = `${distance + window.innerHeight}px`;
      update();
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    if (mq.addEventListener) mq.addEventListener('change', measure);
    measure();

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', measure);
      if (mq.removeEventListener) mq.removeEventListener('change', measure);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const checkInView = () => {
      const r = track.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
        setRevealed(true);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setRevealed(true);
          io.disconnect();
        });
      },
      { threshold: 0.01 }
    );
    io.observe(track);
    checkInView();
    window.addEventListener('scroll', checkInView, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', checkInView);
    };
  }, []);

  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    const navEl = navRef.current;
    if (!sec || !track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>('.nb-dcard'));
    const mobile = () => !sec.classList.contains('nb-dept-scrolly');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentActive = 0;

    const updateBar = () => {
      if (!fill || !mobile()) return;
      const max = track.scrollWidth - track.clientWidth;
      fill.style.transform = `scaleX(${max > 0 ? track.scrollLeft / max : 0})`;
    };

    const findActive = () => {
      if (!mobile() || !cards.length) return;
      const mid = track.getBoundingClientRect().left + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      currentActive = best;
      setActive(best);
    };

    const goTo = (idx: number) => {
      if (!cards.length) return;
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      const c = cards[clamped];
      const left = c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
      track.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !mobile()) return;
      dragState.current = {
        down: true,
        startX: e.clientX,
        startLeft: track.scrollLeft,
        moved: false,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragState.current.down) return;
      const dx = e.clientX - dragState.current.startX;
      if (!dragState.current.moved && Math.abs(dx) > 5) {
        dragState.current.moved = true;
        setDragging(true);
      }
      if (dragState.current.moved) {
        track.scrollLeft = dragState.current.startLeft - dx;
      }
    };

    const onPointerUp = () => {
      if (!dragState.current.down) return;
      dragState.current.down = false;
      setDragging(false);
    };

    const onTrackClickCapture = (e: MouseEvent) => {
      if (dragState.current.moved) {
        e.preventDefault();
        dragState.current.moved = false;
      }
    };

    const onTrackKeyDown = (e: KeyboardEvent) => {
      if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || !mobile()) return;
      e.preventDefault();
      const card = track.querySelector<HTMLElement>('.nb-dcard');
      const step = card ? card.offsetWidth + 22 : 320;
      track.scrollBy({ left: e.key === 'ArrowRight' ? step : -step, behavior: 'smooth' });
    };

    const AUTO_MS = 1500;
    const RESUME_MS = 3000;
    let timer: number | null = null;
    let paused = false;
    let inView = false;
    let resumeT: number | null = null;

    const stop = () => {
      if (timer !== null) clearInterval(timer);
      timer = null;
      track.dataset.auto = '0';
    };

    const start = () => {
      stop();
      if (reduced || paused || !inView || document.hidden || !mobile()) return;
      timer = window.setInterval(() => {
        goTo(currentActive >= cards.length - 1 ? 0 : currentActive + 1);
      }, AUTO_MS);
      track.dataset.auto = '1';
    };

    const pause = () => {
      paused = true;
      if (resumeT !== null) clearTimeout(resumeT);
      stop();
    };

    const resumeSoon = () => {
      paused = true;
      stop();
      if (resumeT !== null) clearTimeout(resumeT);
      resumeT = window.setTimeout(() => {
        paused = false;
        start();
      }, RESUME_MS);
    };

    const onScroll = () => {
      updateBar();
      findActive();
      if (!timer && paused) resumeSoon();
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('click', onTrackClickCapture, true);
    track.addEventListener('keydown', onTrackKeyDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', updateBar);
    window.addEventListener('resize', findActive);
    window.addEventListener('resize', start);
    document.addEventListener('visibilitychange', start);

    const interactiveEls = [track, navEl].filter((el): el is HTMLDivElement => Boolean(el));
    interactiveEls.forEach((el) => {
      el.addEventListener('pointerenter', pause);
      el.addEventListener('pointerleave', resumeSoon);
      el.addEventListener('touchstart', pause, { passive: true });
      el.addEventListener('touchend', resumeSoon, { passive: true });
      el.addEventListener('focusin', pause);
      el.addEventListener('focusout', resumeSoon);
    });

    let ioAuto: IntersectionObserver | null = null;
    let ioNudge: IntersectionObserver | null = null;
    let nudgeTimer: number | null = null;

    if ('IntersectionObserver' in window) {
      ioAuto = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            inView = e.isIntersecting;
            start();
          });
        },
        { threshold: 0.5 }
      );
      ioAuto.observe(track);

      if (!reduced) {
        ioNudge = new IntersectionObserver(
          (entries, o) => {
            entries.forEach((e) => {
              if (!e.isIntersecting || !mobile() || track.scrollLeft > 4) return;
              o.disconnect();
              setNudge(true);
              nudgeTimer = window.setTimeout(() => setNudge(false), 1400);
            });
          },
          { threshold: 0.6 }
        );
        ioNudge.observe(track);
      }
    }

    updateBar();
    findActive();

    return () => {
      stop();
      if (resumeT !== null) clearTimeout(resumeT);
      if (nudgeTimer !== null) clearTimeout(nudgeTimer);
      ioAuto?.disconnect();
      ioNudge?.disconnect();
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerdown', onPointerDown);
      track.removeEventListener('click', onTrackClickCapture, true);
      track.removeEventListener('keydown', onTrackKeyDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', updateBar);
      window.removeEventListener('resize', findActive);
      window.removeEventListener('resize', start);
      document.removeEventListener('visibilitychange', start);
      interactiveEls.forEach((el) => {
        el.removeEventListener('pointerenter', pause);
        el.removeEventListener('pointerleave', resumeSoon);
        el.removeEventListener('touchstart', pause);
        el.removeEventListener('touchend', resumeSoon);
        el.removeEventListener('focusin', pause);
        el.removeEventListener('focusout', resumeSoon);
      });
    };
  }, []);

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>('.nb-dcard'));
    if (!cards.length) return;
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const c = cards[clamped];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const left = c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
    track.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section ref={secRef} className={`h-sec nb-dept-sec${isScrolly ? ' nb-dept-scrolly' : ''}`}>
      <div ref={pinRef} className="nb-dept-pin">
        <div className="container">
          <div className="nb-dept-head" data-animate="">
            <h2 className="h-title">
              Our <em>Departments</em>
            </h2>
            <div className="nb-dept-hint" aria-hidden="true">
              Scroll sideways
              <span className="nb-dept-bar">
                <span ref={fillRef} className="nb-dept-bar-fill" />
              </span>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className={`nb-dept-track${dragging ? ' is-dragging' : ''}${nudge ? ' nb-nudge' : ''}`}
          data-stagger=""
          tabIndex={0}
          aria-label="Our departments"
        >
          {HOME_DEPARTMENTS.map((dept, i) => (
            <Link
              key={dept.name}
              href={dept.href}
              style={revealed ? undefined : { transitionDelay: `${i * 90}ms` }}
              className={`nb-dcard nb-t-${dept.accent}${revealed ? ' h-in' : ''}${!isScrolly && i === active ? ' is-active' : ''}`}
            >
              <span className="nb-dcard-img">
                <img src={dept.image} alt={dept.alt} loading="lazy" draggable={false} />
              </span>
              <span className="nb-dcard-tag">
                <b>{dept.name}</b>
                <small>{dept.subtitle}</small>
              </span>
            </Link>
          ))}
        </div>

        <div ref={navRef} className="nb-dept-nav">
          <button
            type="button"
            className="nb-dept-arrow nb-dept-prev"
            aria-label="Previous department"
            disabled={active <= 0}
            onClick={() => scrollToCard(active - 1)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="nb-dept-dots" aria-hidden="true">
            {HOME_DEPARTMENTS.map((dept, i) => (
              <span
                key={dept.name}
                className={`nb-dept-dot${i === active ? ' is-on' : ''}`}
                onClick={() => scrollToCard(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="nb-dept-arrow nb-dept-next"
            aria-label="Next department"
            disabled={active >= HOME_DEPARTMENTS.length - 1}
            onClick={() => scrollToCard(active + 1)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
