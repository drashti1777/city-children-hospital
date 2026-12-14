'use client';

import { useRef, useState } from 'react';
import { ScallopButton } from './ScallopButton';
import { SuccessModal, type SuccessModalPayload } from './SuccessModal';

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [modal, setModal] = useState<SuccessModalPayload | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const subjectRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const validateField = (key: keyof ContactValues, val: string): string => {
    switch (key) {
      case 'name':
        return val.trim() ? '' : 'Please enter your name.';
      case 'email': {
        const trimmed = val.trim();
        if (!trimmed) return 'Please enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
          ? ''
          : 'Please enter a valid email address.';
      }
      case 'phone': {
        const digits = val.replace(/\D/g, '');
        if (!digits) return 'Please enter your 10-digit mobile number.';
        if (digits.length !== 10) return 'Phone number must be exactly 10 digits.';
        return /^[6-9]\d{9}$/.test(digits)
          ? ''
          : 'Enter a valid Indian mobile number (starts with 6–9).';
      }
      case 'subject':
        return val.trim() ? '' : 'Please enter a subject.';
      case 'message':
        return val.trim() ? '' : 'Please enter your message.';
    }
  };

  const updateValue = (key: keyof ContactValues, nextVal: string) => {
    setValues((prev) => ({ ...prev, [key]: nextVal }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, nextVal) }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const ordered: { key: keyof ContactValues; el: HTMLElement | null }[] = [
      { key: 'name', el: nameRef.current },
      { key: 'email', el: emailRef.current },
      { key: 'phone', el: phoneRef.current },
      { key: 'subject', el: subjectRef.current },
      { key: 'message', el: messageRef.current },
    ];

    const nextErrors: ContactErrors = {};
    let firstInvalid: HTMLElement | null = null;
    let valid = true;

    for (const item of ordered) {
      const msg = validateField(item.key, values[item.key]);
      if (msg) {
        nextErrors[item.key] = msg;
        valid = false;
        if (!firstInvalid) firstInvalid = item.el;
      }
    }

    setErrors(nextErrors);
    if (!valid) {
      firstInvalid?.focus();
      return;
    }

    const name = values.name.trim() || 'Parent';
    setModal({
      pill: 'Inquiry Submitted',
      title: 'Message Sent!',
      message: `Thank you, ${name}! Your message has been received by City Children & Neonatal Hospital (cchbvn19@gmail.com).`,
      ctaText: 'Okay, Got It',
    });

    setValues({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setErrors({});
  };

  return (
    <>
      <form id="contactForm" className="nb-contact-form" noValidate onSubmit={handleSubmit}>
        <div className="nb-cf-grid">
          <div className={`nb-cf-group${errors.name ? ' is-invalid' : ''}`}>
            <label className="nb-cf-field">
              <span className="nb-cf-ico" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                ref={nameRef}
                type="text"
                id="contactName"
                name="name"
                placeholder="Name *"
                aria-label="Name"
                required
                value={values.name}
                aria-invalid={errors.name ? 'true' : 'false'}
                onChange={(e) => updateValue('name', e.target.value)}
                onBlur={() =>
                  setErrors((p) => ({ ...p, name: validateField('name', values.name) }))
                }
              />
            </label>
            <span className="nb-cf-err" id="errContactName" role="alert">
              {errors.name ?? ''}
            </span>
          </div>

          <div className={`nb-cf-group${errors.email ? ' is-invalid' : ''}`}>
            <label className="nb-cf-field">
              <span className="nb-cf-ico" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
              </span>
              <input
                ref={emailRef}
                type="email"
                id="contactEmail"
                name="email"
                placeholder="Email *"
                aria-label="Email"
                required
                value={values.email}
                aria-invalid={errors.email ? 'true' : 'false'}
                onChange={(e) => updateValue('email', e.target.value)}
                onBlur={() =>
                  setErrors((p) => ({ ...p, email: validateField('email', values.email) }))
                }
              />
            </label>
            <span className="nb-cf-err" id="errContactEmail" role="alert">
              {errors.email ?? ''}
            </span>
          </div>

          <div className={`nb-cf-group${errors.phone ? ' is-invalid' : ''}`}>
            <label className="nb-cf-field">
              <span className="nb-cf-ico" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="nb-cf-prefix" aria-hidden="true">
                +91
              </span>
              <input
                ref={phoneRef}
                type="tel"
                id="contactPhone"
                name="phone"
                inputMode="numeric"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                placeholder="10-digit Phone *"
                aria-label="10-digit Indian Phone Number"
                required
                value={values.phone}
                aria-invalid={errors.phone ? 'true' : 'false'}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                  updateValue('phone', digits);
                }}
                onBlur={() =>
                  setErrors((p) => ({ ...p, phone: validateField('phone', values.phone) }))
                }
              />
            </label>
            <span className="nb-cf-err" id="errContactPhone" role="alert">
              {errors.phone ?? ''}
            </span>
          </div>

          <div className={`nb-cf-group${errors.subject ? ' is-invalid' : ''}`}>
            <label className="nb-cf-field">
              <span className="nb-cf-ico" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <circle cx="4" cy="6" r="1" />
                  <circle cx="4" cy="12" r="1" />
                  <circle cx="4" cy="18" r="1" />
                </svg>
              </span>
              <input
                ref={subjectRef}
                type="text"
                id="contactSubject"
                name="subject"
                placeholder="Subject *"
                aria-label="Subject"
                required
                value={values.subject}
                aria-invalid={errors.subject ? 'true' : 'false'}
                onChange={(e) => updateValue('subject', e.target.value)}
                onBlur={() =>
                  setErrors((p) => ({ ...p, subject: validateField('subject', values.subject) }))
                }
              />
            </label>
            <span className="nb-cf-err" id="errContactSubject" role="alert">
              {errors.subject ?? ''}
            </span>
          </div>

          <div className={`nb-cf-group nb-cf-span-2${errors.message ? ' is-invalid' : ''}`}>
            <label className="nb-cf-field nb-cf-textarea">
              <span className="nb-cf-ico" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </span>
              <textarea
                ref={messageRef}
                id="contactMessage"
                name="message"
                rows={4}
                placeholder="Message *"
                aria-label="Message"
                required
                value={values.message}
                aria-invalid={errors.message ? 'true' : 'false'}
                onChange={(e) => updateValue('message', e.target.value)}
                onBlur={() =>
                  setErrors((p) => ({ ...p, message: validateField('message', values.message) }))
                }
              />
            </label>
            <span className="nb-cf-err" id="errContactMessage" role="alert">
              {errors.message ?? ''}
            </span>
          </div>
        </div>

        <div className="nb-cf-actions">
          <ScallopButton type="submit" label="Send a message" />
        </div>
      </form>

      <SuccessModal modal={modal} onClose={() => setModal(null)} />
    </>
  );
}
