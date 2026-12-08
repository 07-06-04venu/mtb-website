import { useState } from 'react';
import type { FestivalEvent } from './festivalConfig';
import { getBaseFestivalId } from './festivalStorage';

interface Props {
  festival: FestivalEvent;
  /** Compact mode for mobile where poster is shown above content. */
  variant?: 'card' | 'mobile';
}

/**
 * Festival poster visual.
 *
 * Deliberately does NOT depend on a single heavy image for all festivals.
 * It renders:
 *  - the supplied festival WebP poster (lazy-loaded, only for the active festival)
 *  - a tasteful, brand-consistent SVG decorative layer (Ashoka Chakra / diya /
 *    lamp) drawn inline so we never ship generic clipart or break when an image
 *    is missing.
 *
 * The MTB logo is NOT re-created here — we reuse /images/logo.png from the
 * public folder exactly as the rest of the site does, preserving branding.
 */
export default function FestivalPoster({ festival, variant = 'card' }: Props) {
  const [imgFailed, setImgFailed] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  
  // Get the appropriate poster URL with fallback handling
  const posterSrc = variant === 'mobile' && festival.mobilePoster
    ? festival.mobilePoster
    : festival.poster;
    
  // Build fallback path using the recurrence engine structure:
  // Year-specific: /festival/{baseId}-{year}.svg
  // Default: /festival/{baseId}.svg
  // The FestivalEvent.id is the occurrenceId (e.g., "independence-day-2027")
  const getFallbackPoster = (src: string): string => {
    // If already a year-specific path (e.g., /festival/independence-day-2027.svg), try default
    const yearSpecificMatch = src.match(/^\/festival\/([^/]+)-\d{4}\.svg$/);
    if (yearSpecificMatch) {
      const baseId = yearSpecificMatch[1];
      return `/festival/${baseId}.svg`;
    }
    // If already a default path (e.g., /festival/independence-day.svg), no further fallback
    const defaultMatch = src.match(/^\/festival\/([^/]+)\.svg$/);
    if (defaultMatch) {
      return src;
    }
    // For other paths (e.g., calendar provider paths), try to extract baseId from festival.id
    const baseId = getBaseFestivalId(festival.id);
    return `/festival/${baseId}.svg`;
  };
  
  const alt = festival.posterAlt ?? `${festival.title} — MTB Lifts greeting`;
  const accent = festival.theme?.accent ?? '#f97316';
  const secondary = festival.theme?.secondary ?? '#16a34a';
  const decoration = festival.theme?.decoration ?? 'none';

  return (
    <div className="festival-poster" data-decoration={decoration} aria-hidden={false}>
      {/* Decorative festive SVG backdrop — brand consistent, no external assets. */}
      <svg
        className="festival-poster__art"
        viewBox="0 0 400 360"
        role="img"
        aria-label={alt}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="fpBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f6f8fb" />
          </linearGradient>
          <radialGradient id="fpGlow" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fff4e8" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="360" fill="url(#fpBg)" />
        <rect width="400" height="360" fill="url(#fpGlow)" />

        {/* Elevator / engineering silhouette — the MTB core product. */}
        <g opacity="0.9">
          <rect x="150" y="70" width="100" height="220" rx="10" fill="#0b1b3d" />
          <rect x="166" y="92" width="68" height="176" rx="6" fill="#10264f" />
          <line x1="200" y1="92" x2="200" y2="268" stroke={accent} strokeWidth="2" opacity="0.8" />
          <rect x="172" y="120" width="20" height="14" rx="2" fill="#ffffff" opacity="0.85" />
          <rect x="208" y="120" width="20" height="14" rx="2" fill="#ffffff" opacity="0.5" />
          <rect x="172" y="180" width="20" height="14" rx="2" fill="#ffffff" opacity="0.5" />
          <rect x="208" y="180" width="20" height="14" rx="2" fill="#ffffff" opacity="0.85" />
          <circle cx="200" cy="58" r="5" fill={accent} />
        </g>

        {decoration === 'chakra' && <Chakra accent={accent} secondary={secondary} />}
        {decoration === 'diya' && <Diyas accent={accent} secondary={secondary} />}
        {decoration === 'lamp' && <Lamp accent={accent} secondary={secondary} />}
        {decoration === 'rangoli' && <Rangoli accent={accent} secondary={secondary} />}
      </svg>

      {/* The actual festival poster image, lazy-loaded and only for active festival. */}
      {!imgFailed && !useFallback && (
        <img
          className="festival-poster__img"
          src={posterSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => {
            setImgFailed(true);
            // Try fallback path
            const fallback = getFallbackPoster(posterSrc);
            if (fallback !== posterSrc) {
              setUseFallback(true);
            }
          }}
        />
      )}
      
      {/* Fallback image attempt */}
      {useFallback && !imgFailed && (
        <img
          className="festival-poster__img"
          src={getFallbackPoster(posterSrc)}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      )}
    </div>
  );
}

/** Ashoka Chakra — 24 spokes, tasteful national accent. */
function Chakra({ accent, secondary }: { accent: string; secondary: string }) {
  const spokes = Array.from({ length: 24 });
  return (
    <g transform="translate(200 58)" opacity="0.9">
      <circle r="26" fill="none" stroke={secondary} strokeWidth="2.5" />
      <circle r="5" fill={secondary} />
      {spokes.map((_, i) => (
        <line
          key={i}
          x1="0"
          y1="0"
          x2={26 * Math.sin((i * Math.PI) / 12)}
          y2={-26 * Math.cos((i * Math.PI) / 12)}
          stroke={secondary}
          strokeWidth="1.2"
          opacity="0.7"
        />
      ))}
      <circle r="26" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.6" />
    </g>
  );
}

/** Diyas — warm festive lighting for Diwali. */
function Diyas({ accent }: { accent: string; secondary: string }) {
  return (
    <g transform="translate(200 300)" opacity="0.95">
      {[-90, 0, 90].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-16 8 Q0 24 16 8 Z" fill={accent} />
          <ellipse cx="0" cy="8" rx="16" ry="4" fill="#ea580c" />
          <path d="M0 -6 Q6 4 0 10 Q-6 4 0 -6 Z" fill="#ffd9a0" />
          <circle cx="0" cy="-2" r="3" fill="#fff3d6" />
        </g>
      ))}
    </g>
  );
}

/** Lamp / glow motif. */
function Lamp({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <g transform="translate(200 60)" opacity="0.9">
      <circle r="30" fill={accent} opacity="0.12" />
      <circle r="18" fill={accent} opacity="0.18" />
      <path d="M-14 6 Q0 22 14 6 Z" fill={secondary} />
      <path d="M0 -10 Q7 2 0 8 Q-7 2 0 -10 Z" fill="#fff3d6" />
    </g>
  );
}

/** Rangoli — subtle geometric festive accent. */
function Rangoli({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <g transform="translate(200 60)" opacity="0.85">
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-22"
          rx="5"
          ry="11"
          fill={i % 2 ? accent : secondary}
          opacity="0.7"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r="8" fill="none" stroke={accent} strokeWidth="2" />
    </g>
  );
}