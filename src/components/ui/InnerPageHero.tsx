import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { getSolutionImage } from '../../data/images';

interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrent?: boolean;
}

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  heroImage?: string;
  ctaButtons?: ReactNode;
  variant?: 'solutions' | 'services' | 'industries' | 'technology' | 'projects' | 'about' | 'contact';
  className?: string;
}

/**
 * Premium corporate inner page hero with:
 * - Full-width background image with navy gradient overlay
 * - Left-aligned content with eyebrow, title, lead
 * - Breadcrumbs
 * - Optional CTA buttons
 * - Responsive height (360-480px desktop)
 * 
 * For solutions variant, pass the solution ID via heroImage prop to use the correct product image.
 * Example: <InnerPageHero variant="solutions" heroImage="home-lifts" />
 */
export default function InnerPageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  heroImage,
  ctaButtons,
  variant,
  className = '',
}: Props) {
  // Default hero image per page variant
  const defaultImages: Record<string, string> = {
    solutions: '/images/solutions/home-lifts.png',
    services: '/images/hero-elevator-lobby.png',
    industries: '/images/solutions/mrl-elevators.png',
    technology: '/images/hero-elevator-lobby.png',
    projects: '/images/hero-elevator-lobby.png',
    about: '/images/hero-elevator-lobby.png',
    contact: '/images/hero-elevator-lobby.png',
  };

  // If heroImage looks like a solution ID (contains hyphen, no extension), use getSolutionImage
  let imageSrc: string;
  if (heroImage && !heroImage.includes('.') && heroImage.includes('-')) {
    // Treat as solution ID
    const solutionConfig = getSolutionImage(heroImage);
    imageSrc = solutionConfig.heroImage;
  } else {
    imageSrc = heroImage || defaultImages[variant || 'solutions'] || '/images/hero-elevator-lobby.png';
  }

  return (
    <section
      className={`inner-page-hero inner-page-hero--${variant || 'default'}${className ? ` ${className}` : ''}`}
      aria-labelledby="page-hero-title"
    >
      {/* Background image layer */}
      <div className="inner-page-hero-media" aria-hidden="true">
        <img
          src={imageSrc}
          alt=""
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Dark navy gradient overlay */}
      <div className="inner-page-hero-overlay" aria-hidden="true" />

      {/* Content layer */}
      <div className="container inner-page-hero-inner">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol className="breadcrumbs-list">
              {breadcrumbs.map((item, index) => (
                <li key={item.label} className="breadcrumbs-item">
                  {index > 0 && (
                    <span className="breadcrumbs-separator" aria-hidden="true">/</span>
                  )}
                  {item.href && !item.isCurrent ? (
                    <Link to={item.href} className="breadcrumbs-link">
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className="breadcrumbs-current"
                      aria-current={item.isCurrent ? 'page' : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Main hero content */}
        <div className="inner-page-hero-content">
          <span className="eyebrow" id="page-hero-eyebrow">
            {eyebrow}
          </span>
          <h1 className="inner-page-hero-title" id="page-hero-title">
            {title}
          </h1>
          {lead && <p className="inner-page-hero-lead">{lead}</p>}
          {ctaButtons && (
            <div className="inner-page-hero-cta">
              {ctaButtons}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}