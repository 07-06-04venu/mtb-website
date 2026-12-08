import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface Props {
  /** Eyebrow/category label */
  eyebrow: string;
  /** Main heading */
  title: ReactNode;
  /** Descriptive text content */
  children: ReactNode;
  /** Image URL for the visual side */
  image: string;
  /** Alt text for the image */
  imageAlt: string;
  /** Whether to alternate layout (content left, image right) */
  alternate?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Reveal delay for scroll animation */
  delay?: number;
}

/**
 * Corporate image + content alternating section.
 * Used for main detail content on inner pages.
 */
export default function ImageContentSection({
  eyebrow,
  title,
  children,
  image,
  imageAlt,
  alternate = false,
  className = '',
  delay = 0,
}: Props) {
  return (
    <Reveal delay={delay} className={`image-content-section${alternate ? ' image-content-section--alt' : ''}${className ? ` ${className}` : ''}`}>
      <div className="container">
        <div className="image-content-section-inner">
          <div className="image-content-section-image">
            <img src={image} alt={imageAlt} loading="lazy" />
          </div>
          <div className="image-content-section-content">
            <span className="image-content-section-eyebrow">{eyebrow}</span>
            <h2 className="image-content-section-title">{title}</h2>
            <div className="image-content-section-text">{children}</div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}