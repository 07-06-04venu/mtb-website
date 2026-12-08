import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface Benefit {
  heading: string;
  description: string;
  icon?: ReactNode; // Optional custom icon
}

interface Props {
  /** Section eyebrow */
  eyebrow?: string;
  /** Section heading */
  title?: string;
  /** Lead text */
  lead?: ReactNode;
  /** Array of benefits */
  benefits: Benefit[];
  /** Additional CSS classes */
  className?: string;
  /** Reveal delay */
  delay?: number;
}

/**
 * Premium corporate benefit list with icon + heading + description rows.
 * No card styling - clean rows with subtle backgrounds.
 */
export default function BenefitList({
  eyebrow,
  title,
  lead,
  benefits,
  className = '',
  delay = 0,
}: Props) {
  return (
    <Reveal delay={delay} className={`benefit-list-section${className ? ` ${className}` : ''}`}>
      {(eyebrow || title) && (
        <div className="section-header section-header--center">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h2 className="h2">{title}</h2>}
          {lead && <p className="lead">{lead}</p>}
        </div>
      )}
      <ul className="benefit-list">
        {benefits.map((benefit, index) => (
          <Reveal key={index} delay={index * 60}>
            <li className="benefit-item">
              <span className="benefit-icon" aria-hidden="true">✓</span>
              <div className="benefit-content">
                <span className="benefit-heading">{benefit.heading}</span>
                <span className="benefit-description">{benefit.description}</span>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </Reveal>
  );
}