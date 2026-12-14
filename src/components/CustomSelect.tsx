'use client';

import { useEffect, useRef, useState } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface CustomSelectProps {
  id: string;
  name: string;
  value: string;
  options: SelectOption[];
  required?: boolean;
  invalid?: boolean;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
  onChange: (value: string) => void;
}

export function CustomSelect({
  id,
  name,
  value,
  options,
  required,
  invalid,
  triggerRef,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const internalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const activeTriggerRef = triggerRef ?? internalTriggerRef;

  const visibleOptions = options.filter((o) => !o.disabled);
  const selectedOption = options.find((o) => o.value === value) || visibleOptions[0] || options[0];

  useEffect(() => {
    const group = wrapRef.current?.closest('.nb-cf-group');
    if (group) {
      group.classList.toggle('has-open-dd', open);
    }
    return () => {
      group?.classList.remove('has-open-dd');
    };
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(true);
      requestAnimationFrame(() => {
        const opts = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('.nb-dd-opt') || []);
        if (!opts.length) return;
        const cur = opts.findIndex((o) => o.classList.contains('is-selected'));
        const next = e.key === 'ArrowDown' ? Math.min(opts.length - 1, cur + 1) : Math.max(0, cur - 1);
        opts[next]?.focus();
      });
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const opts = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('.nb-dd-opt') || []);
    const cur = opts.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      opts[Math.min(opts.length - 1, cur + 1)]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cur <= 0) activeTriggerRef.current?.focus();
      else opts[cur - 1]?.focus();
    } else if (e.key === 'Escape') {
      setOpen(false);
      activeTriggerRef.current?.focus();
    }
  };

  return (
    <div ref={wrapRef} className={`nb-cf-field nb-cf-select${open ? ' is-open' : ''}`}>
      <button
        ref={activeTriggerRef}
        type="button"
        className={`nb-dd-trigger${!value ? ' is-placeholder' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="nb-dd-label">{selectedOption?.label ?? ''}</span>
      </button>

      <select
        id={id}
        name={name}
        value={value}
        required={required}
        className="nb-native-select"
        tabIndex={-1}
        aria-hidden="true"
        aria-invalid={invalid ? 'true' : 'false'}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value + opt.label} value={opt.value} disabled={opt.disabled} hidden={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>

      <span className="nb-cf-caret" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>

      <div
        ref={menuRef}
        className="nb-dd-menu"
        role="listbox"
        hidden={!open}
        onKeyDown={handleMenuKeyDown}
      >
        {visibleOptions.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value + opt.label}
              type="button"
              role="option"
              aria-selected={isSelected}
              className={`nb-dd-opt${isSelected ? ' is-selected' : ''}${!opt.value ? ' is-placeholder-opt' : ''}`}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
                activeTriggerRef.current?.focus();
              }}
            >
              <span>{opt.label}</span>
              {isSelected && (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
