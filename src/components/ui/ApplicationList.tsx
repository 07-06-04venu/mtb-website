import type { ReactNode } from 'react';
import { Icon, type IconName } from '../svg/Icons';
import Reveal from './Reveal';

interface Props {
  /** Section eyebrow */
  eyebrow?: string;
  /** Section heading */
  title?: string;
  /** Lead text */
  lead?: ReactNode;
  /** Array of application strings */
  applications: string[];
  /** Icon name for all items (or array of icons) */
  icon?: IconName | IconName[];
  /** Additional CSS classes */
  className?: string;
  /** Reveal delay */
  delay?: number;
}

/**
 * Professional application list with icon + text rows.
 * Clean, scannable layout for industry applications.
 */
export default function ApplicationList({
  eyebrow,
  title,
  lead,
  applications,
  icon = 'building',
  className = '',
  delay = 0,
}: Props) {
  const icons = Array.isArray(icon) ? icon : Array(applications.length).fill(icon);

  return (
    <Reveal delay={delay} className={`application-list-section${className ? ` ${className}` : ''}`}>
      {(eyebrow || title) && (
        <div className="section-header section-header--center">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h2 className="h2">{title}</h2>}
          {lead && <p className="lead">{lead}</p>}
        </div>
      )}
      <ul className="application-list">
        {applications.map((app, index) => (
          <Reveal key={index} delay={index * 50}>
            <li className="application-item">
              <span className="application-icon" aria-hidden="true">
                <Icon name={icons[index]} size={18} />
              </span>
              <span className="application-text">{app}</span>
            </li>
          </Reveal>
        ))}
      </ul>
    </Reveal>
  );
}