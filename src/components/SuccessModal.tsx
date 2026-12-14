'use client';

import { useEffect, useRef, useState } from 'react';

export interface SuccessModalPayload {
  pill?: string;
  title: string;
  message: string;
  ctaText?: string;
}

interface SuccessModalProps {
  modal: SuccessModalPayload | null;
  onClose: () => void;
}

export function SuccessModal({ modal, onClose }: SuccessModalProps) {
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (modal) {
      setRendered(true);
      const id = requestAnimationFrame(() => {
        setVisible(true);
        btnRef.current?.focus();
      });
      return () => cancelAnimationFrame(id);
    }

    setVisible(false);
    const timer = setTimeout(() => setRendered(false), 240);
    return () => clearTimeout(timer);
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!rendered && !modal) return null;

  return (
    <div
      id="nbSuccessModal"
      className={`nb-modal-backdrop${visible ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="nbModalTitle"
      hidden={!rendered}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="nb-modal-card">
        <button type="button" className="nb-modal-close" aria-label="Close popup" onClick={onClose}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="nb-modal-icon" aria-hidden="true">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className="nb-modal-pill" id="nbModalPill" hidden={!modal?.pill}>
          {modal?.pill ?? ''}
        </span>
        <h3 className="nb-modal-title" id="nbModalTitle">
          {modal?.title ?? 'Submitted'}
        </h3>
        <p className="nb-modal-text" id="nbModalText">
          {modal?.message ?? ''}
        </p>
        <div className="nb-modal-dots" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <button
          ref={btnRef}
          type="button"
          className="btn btn-primary nb-modal-btn"
          id="nbModalBtn"
          onClick={onClose}
        >
          {modal?.ctaText ?? 'Done'}
        </button>
      </div>
    </div>
  );
}
