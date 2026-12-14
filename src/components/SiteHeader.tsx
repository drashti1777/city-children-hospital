'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HOSPITAL_INFO, NAV_LINKS } from '@/data/hospital';

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const isHome = pathname === '/';
    document.body.className = isHome ? 'home-v2' : 'home-v2 subpage-v2';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      document.documentElement.classList.add('js-anim');
    } else {
      document.documentElement.classList.remove('js-anim');
    }
  }, [pathname]);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 14);
      setCompact(y > 60);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPercent(h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animateEls = Array.from(document.querySelectorAll<HTMLElement>('[data-animate]')).filter(
      (el) => !el.classList.contains('nb-stats') && !el.classList.contains('nb-mv-showcase')
    );
    const staggerGroups = Array.from(document.querySelectorAll<HTMLElement>('[data-stagger]')).filter(
      (el) => !el.classList.contains('nb-dept-track')
    );
    const revealImgs = Array.from(document.querySelectorAll<HTMLElement>('[data-img-reveal]'));
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-speed]'));

    const timers: number[] = [];

    if (reduced || !('IntersectionObserver' in window)) {
      animateEls.forEach((el) => el.classList.add('is-visible'));
      staggerGroups.forEach((g) => {
        Array.from(g.children).forEach((child) => child.classList.add('h-in'));
      });
      revealImgs.forEach((el) => el.classList.add('h-revealed'));
      return;
    }

    let animObserver: IntersectionObserver | null = null;
    const revealAnimateEl = (el: HTMLElement, immediate = false) => {
      if (el.classList.contains('is-visible')) return;
      const delay = immediate ? 0 : Number(el.dataset.delay || 0);
      if (delay > 0) {
        const t = window.setTimeout(() => el.classList.add('is-visible'), delay);
        timers.push(t);
      } else {
        el.classList.add('is-visible');
      }
      animObserver?.unobserve(el);
    };

    const revealVisibleAnimate = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      animateEls.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        if (el.offsetParent === null && getComputedStyle(el).display === 'none') return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 1.02) {
          revealAnimateEl(el, r.bottom <= 0);
        }
      });
    };

    if (animateEls.length) {
      animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealAnimateEl(entry.target as HTMLElement);
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 20px 0px' }
      );
      animateEls.forEach((el) => animObserver?.observe(el));
      requestAnimationFrame(() => requestAnimationFrame(revealVisibleAnimate));
    }

    const revealGroup = (g: HTMLElement) => {
      if (g.dataset.nbShown) return;
      g.dataset.nbShown = '1';
      Array.from(g.children).forEach((child, idx) => {
        const htmlChild = child as HTMLElement;
        htmlChild.style.transitionDelay = `${idx * 130}ms`;
        htmlChild.classList.add('h-in');
        const t = window.setTimeout(() => {
          htmlChild.style.transitionDelay = '';
        }, idx * 130 + 1000);
        timers.push(t);
      });
    };

    const checkGroups = () => {
      const vh = window.innerHeight;
      staggerGroups.forEach((g) => {
        if (g.dataset.nbShown) return;
        if (g.firstElementChild?.classList.contains('h-in')) {
          g.dataset.nbShown = '1';
          return;
        }
        const r = g.getBoundingClientRect();
        if (r.top < vh * 0.95 && r.bottom > 0) revealGroup(g);
      });
    };

    let staggerObserver: IntersectionObserver | null = null;
    if (staggerGroups.length) {
      staggerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealGroup(entry.target as HTMLElement);
            staggerObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.02 }
      );
      staggerGroups.forEach((g) => staggerObserver?.observe(g));
      requestAnimationFrame(() => requestAnimationFrame(checkGroups));
    }

    const revealImg = (el: HTMLElement) => {
      el.style.transitionDelay = `${el.dataset.delay || 0}ms`;
      el.classList.add('h-revealed');
    };

    let imgObserver: IntersectionObserver | null = null;
    const checkReveals = () => {
      revealImgs.forEach((el) => {
        const r = el.parentElement?.getBoundingClientRect();
        if (r && r.top < window.innerHeight && r.bottom > 0) revealImg(el);
      });
    };

    if (revealImgs.length) {
      const parents = new Map<HTMLElement, HTMLElement[]>();
      revealImgs.forEach((el) => {
        const p = el.parentElement;
        if (!p) return;
        const list = parents.get(p) || [];
        list.push(el);
        parents.set(p, list);
      });
      imgObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (parents.get(entry.target as HTMLElement) || []).forEach(revealImg);
            imgObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.15 }
      );
      parents.forEach((_, p) => imgObserver?.observe(p));
      requestAnimationFrame(() => requestAnimationFrame(checkReveals));
    }

    let parallaxTicking = false;
    const updateParallax = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.scrollSpeed || 0);
        el.style.setProperty('--sy', `${offset.toFixed(1)}px`);
      });
      parallaxTicking = false;
    };

    const onScrollOrResize = () => {
      revealVisibleAnimate();
      checkGroups();
      checkReveals();
      if (parallaxEls.length && !parallaxTicking) {
        parallaxTicking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('pageshow', onScrollOrResize);
    if (parallaxEls.length) updateParallax();

    return () => {
      timers.forEach((t) => clearTimeout(t));
      animObserver?.disconnect();
      staggerObserver?.disconnect();
      imgObserver?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('pageshow', onScrollOrResize);
    };
  }, [pathname]);

  const headerClassName = `site-header${scrolled ? ' scrolled' : ''}${compact ? ' h-compact' : ''}${menuOpen ? ' is-menu-open' : ''}`;

  return (
    <>
      <div
        className="scroll-progress"
        id="scrollProgress"
        aria-hidden="true"
        style={{ width: `${scrollPercent}%` }}
      />

      <header className={headerClassName}>
        <div className="container navbar">
          <Link href="/" className="brand" aria-label="City Children & Neonatal Hospital Home">
            <img
              src="/assets/logo.webp"
              alt="City Children & Neonatal Hospital Logo"
              className="brand-logo-img"
            />
            <span className="brand-meta">
              <span className="brand-title">{HOSPITAL_INFO.name}</span>
              <span className="brand-sub">{HOSPITAL_INFO.tagline}</span>
            </span>
          </Link>

          <ul className={`nav-menu${menuOpen ? ' open' : ''}`} id="primaryNav">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-item-link${isActive ? ' active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-cta">
            <Link href="/appointment" className="btn btn-primary">
              Book Visit
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              aria-controls="primaryNav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
        <div className="nb-cloud-top" aria-hidden="true" />
      </header>
    </>
  );
}
