'use client';

import { useEffect, useRef, useState } from 'react';

type MvTabKey = 'mission' | 'vision';

const CAPTIONS: Record<MvTabKey, string> = {
  mission: 'Newborn • Pediatrics • Adolescent',
  vision: 'Excellence • Expertise • Empathy',
};

export function MissionVisionShowcase() {
  const [activeTab, setActiveTab] = useState<MvTabKey>('mission');
  const [visible, setVisible] = useState(false);
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = showcaseRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setVisible(true);
          io.disconnect();
        });
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={showcaseRef} className={`nb-mv-showcase${visible ? ' is-visible' : ''}`} data-animate="zoom">
      <div className="nb-mv-left">
        <div className="nb-mv-tabs" role="tablist" aria-label="Mission and Vision">
          <button
            type="button"
            className={`nb-mv-tab${activeTab === 'mission' ? ' is-active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'mission'}
            aria-controls="mvPanelMission"
            id="mvTabMission"
            data-mv-tab="mission"
            onClick={() => setActiveTab('mission')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="4" />
            </svg>
            <span>Our Mission</span>
          </button>

          <button
            type="button"
            className={`nb-mv-tab${activeTab === 'vision' ? ' is-active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'vision'}
            aria-controls="mvPanelVision"
            id="mvTabVision"
            data-mv-tab="vision"
            onClick={() => setActiveTab('vision')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>Our Vision</span>
          </button>
        </div>

        <div className="nb-mv-panels">
          <article
            className={`nb-mv-panel${activeTab === 'mission' ? ' is-active' : ''}`}
            id="mvPanelMission"
            role="tabpanel"
            aria-labelledby="mvTabMission"
            data-mv-panel="mission"
            hidden={activeTab !== 'mission'}
          >
            <span className="nb-mv-kicker">01 &bull; Purpose</span>
            <h3>Mission</h3>
            <p>One stop solution for the health issue of newborn, pediatrics and adolescent.</p>
            <ul className="nb-mv-tags">
              <li className="nb-t-b">Newborn Care</li>
              <li className="nb-t-p">Pediatrics</li>
              <li className="nb-t-y">Adolescent Health</li>
            </ul>
          </article>

          <article
            className={`nb-mv-panel${activeTab === 'vision' ? ' is-active' : ''}`}
            id="mvPanelVision"
            role="tabpanel"
            aria-labelledby="mvTabVision"
            data-mv-panel="vision"
            hidden={activeTab !== 'vision'}
          >
            <span className="nb-mv-kicker">02 &bull; Commitment</span>
            <h3>Vision</h3>
            <p>Provide care with Excellence, Expertise and Empathy.</p>
            <ul className="nb-mv-tags">
              <li className="nb-t-b">Excellence</li>
              <li className="nb-t-p">Expertise</li>
              <li className="nb-t-y">Empathy</li>
            </ul>
          </article>
        </div>
      </div>

      <div className="nb-mv-right" data-mv-stage={activeTab}>
        <img className="nb-mv-flower" src="/assets/shapes/flower-yellow.webp" alt="" aria-hidden="true" />
        <div className="nb-mv-frame">
          <img
            className={`nb-mv-img${activeTab === 'mission' ? ' is-active' : ''}`}
            src="/assets/about/our-mission.webp"
            alt="Our Mission — City Children & Neonatal Hospital"
            data-mv-img="mission"
            loading="lazy"
          />
          <img
            className={`nb-mv-img${activeTab === 'vision' ? ' is-active' : ''}`}
            src="/assets/about/our-vision.webp"
            alt="Our Vision — City Children & Neonatal Hospital"
            data-mv-img="vision"
            loading="lazy"
          />
        </div>
        <span className="nb-mv-float-pill" data-mv-pill="">
          {CAPTIONS[activeTab]}
        </span>
      </div>
    </div>
  );
}
