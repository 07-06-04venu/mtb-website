import { useEffect, useRef, useState } from 'react';
import type { FestivalEvent } from './festivalConfig';
import FestivalPoster from './FestivalPoster';
import { Icon } from '../svg/Icons';

interface Props {
  festival: FestivalEvent;
  onClose: () => void;
}

/**
 * Premium festival greeting modal.
 *
 * Design: centered card with a festive poster panel + greeting panel.
 * - Dimmed backdrop with subtle blur, website preserved underneath.
 * - Keyboard accessible: ESC closes, focus is trapped while open.
 * - Accessible: role="dialog", aria-modal, labelled by the greeting title.
 * - Body scroll is locked while open and restored on close (position preserved).
 * - Explicit close control only (no accidental click-outside dismissal).
 * - Respects prefers-reduced-motion via CSS.
 */
export default function FestivalModal({ festival, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Trigger entrance animation after first paint.
  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Body scroll lock with position preservation.
  useEffect(() => {
    const scrollY = window.scrollY;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    return () => {
      document.body.style.overflow = original;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollY);
    };
  }, []);

  // ESC to close + focus management.
  useEffect(() => {
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'Tab') {
        trapFocus(e);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function trapFocus(e: KeyboardEvent) {
    const root = dialogRef.current;
    if (!root) return;
    const focusable = root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function handleClose() {
    if (closing) return;
    setClosing(true);
    // Allow exit animation to play, then unmount via onClose.
    window.setTimeout(() => onClose(), 220);
  }

  const cta = festival.cta;

  return (
    <div
      className={`festival-overlay${mounted ? ' is-open' : ''}${closing ? ' is-closing' : ''}`}
      role="presentation"
    >
      <div
        ref={dialogRef}
        className="festival-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="festival-title"
        aria-describedby="festival-message"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="festival-close"
          aria-label="Close festival greeting"
          onClick={handleClose}
        >
          <Icon name="close" size={22} />
        </button>

        {/* Desktop: two-column. Mobile: stacked via CSS. */}
        <div className="festival-modal__grid">
          <div className="festival-modal__visual">
            <FestivalPoster festival={festival} variant="card" />
          </div>

          <div className="festival-modal__content">
            <p className="festival-eyebrow">
              <span className="festival-eyebrow__dot" /> Festival Greetings
            </p>
            <h2 id="festival-title" className="festival-title">
              {festival.greetingTitle}
            </h2>
            {festival.subtitle && (
              <p className="festival-subtitle">{festival.subtitle}</p>
            )}
            <p id="festival-message" className="festival-message">
              {festival.greetingMessage}
            </p>
            {festival.supportingMessage && (
              <p className="festival-supporting">{festival.supportingMessage}</p>
            )}

            <div className="festival-brand">
              <img
                src="/images/logo.png"
                alt="MTB Lifts Private Limited"
                className="festival-brand__logo"
              />
              <span className="festival-brand__text">
                MTB <em>LIFTS</em>
                <small>Private Limited</small>
              </span>
            </div>

            <p className="festival-tagline">Safe • Reliable • Innovative • 24×7 Support</p>

            {cta && (
              <a className="btn btn--primary btn--md festival-cta" href={cta.to}>
                <span className="btn-label">{cta.label}</span>
                <Icon name="arrow-right" size={18} className="btn-icon" />
              </a>
            )}
          </div>
        </div>

        <img
          src="/images/logo.png"
          alt=""
          aria-hidden="true"
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
}