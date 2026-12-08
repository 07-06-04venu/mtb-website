import type { ReactNode } from 'react';
import Button from './Button';
import Reveal from './Reveal';
import { whatsappLink } from '../../data/company';

interface Props {
  /** Eyebrow text */
  eyebrow?: string;
  /** Main heading */
  title: ReactNode;
  /** Description text */
  text?: ReactNode;
  /** Primary CTA button */
  primaryCta?: ReactNode;
  /** Secondary CTA button */
  secondaryCta?: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Reveal delay */
  delay?: number;
}

/**
 * Premium dark navy CTA section for end of inner pages.
 * Uses existing routes/actions - no fake functionality.
 */
export default function CorporateCTA({
  eyebrow = 'Ready to Move Forward?',
  title,
  text,
  primaryCta,
  secondaryCta,
  className = '',
  delay = 0,
}: Props) {
  return (
    <Reveal delay={delay} className={`corporate-cta${className ? ` ${className}` : ''}`}>
      <div className="container">
        <div className="corporate-cta-inner">
          <div className="corporate-cta-content">
            {eyebrow && <span className="corporate-cta-eyebrow">{eyebrow}</span>}
            <h2 className="corporate-cta-title">{title}</h2>
            {text && <p className="corporate-cta-text">{text}</p>}
          </div>
          <div className="corporate-cta-actions">
            {primaryCta && primaryCta}
            {secondaryCta && secondaryCta}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Default CTA buttons for most pages
 */
export const defaultPrimaryCta = (
  <Button to="/contact" variant="white" size="lg" icon="arrow-right">
    Get a Quote
  </Button>
);

export const defaultSecondaryCta = (
  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">
    <span className="btn-label">Chat on WhatsApp</span>
  </a>
);

export const defaultContactCta = (
  <Button to="/contact" variant="white" size="lg" icon="arrow-right">
    Contact Us
  </Button>
);

export const defaultSolutionsCta = (
  <Button to="/solutions" variant="white" size="lg" icon="arrow-right">
    View All Solutions
  </Button>
);