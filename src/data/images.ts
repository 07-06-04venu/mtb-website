/**
 * Centralized image configuration for all pages.
 * Makes future image replacement easy.
 * Paths are relative to public/ folder.
 */

export interface SolutionImageConfig {
  id: string;
  heroImage: string;
  contentImage: string;
  fallbackImage: string;
  /** Indicates if the image is a placeholder and needs a proper product-specific replacement */
  needsReplacement?: boolean;
}

export interface ServiceImageConfig {
  id: string;
  heroImage: string;
  contentImage: string;
}

export interface IndustryImageConfig {
  id: string;
  heroImage: string;
  contentImage: string;
}

export interface ProjectImageConfig {
  id: string;
  heroImage: string;
  contentImage: string;
}

// Base fallback image
const FALLBACK_HERO = '/images/hero-elevator-lobby.png';
const FALLBACK_CONTENT = '/images/hero-elevator-lobby.png';

/**
 * Solution images mapping.
 * Each solution has a hero image (for page hero) and content image (for detail sections).
 * Uses real photos where available, falls back to hero-elevator-lobby.png.
 * 
 * IMAGE AUDIT STATUS (as of 2026-08-19):
 * 
 * ✓ EXISTING IMAGES (in public/images/solutions/):
 * - home-lifts.png (2.1MB) - residential home lift ✓
 * - mrl-elevators.png (2.4MB) - MRL elevator lobby ✓
 * - hospital-lifts.png (1.9MB) - healthcare environment ✓
 * - goods-lifts.png (2.3MB) - industrial goods lift ✓
 * 
 * ⚠ MISSING IMAGES (need dedicated photography):
 * - belt-driven-home-lifts: Currently uses home-lifts.png (closest residential visual)
 * - hydraulic-lifts: Currently uses mrl-elevators.png (closest architectural visual)
 * - capsule-lifts: Currently uses home-lifts.png (closest residential visual) - PRIORITY: needs panoramic/glass/architectural capsule lift photo
 * 
 * CRITICAL FIX APPLIED:
 * - capsule-lifts was previously mapped to hospital-lifts.png (WRONG - hospital environment forbidden by spec)
 * - Now correctly mapped to home-lifts.png as temporary placeholder
 * 
 * HOSPITALITY INDUSTRY FIX:
 * - hospitality was referencing non-existent capsule-lifts.png
 * - Now correctly mapped to home-lifts.png
 */
export const solutionImages: Record<string, SolutionImageConfig> = {
  'home-lifts': {
    id: 'home-lifts',
    heroImage: '/images/solutions/home-lifts.png',
    contentImage: '/images/solutions/home-lifts.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
  'belt-driven-home-lifts': {
    id: 'belt-driven-home-lifts',
    heroImage: '/images/solutions/belt-driven-home-lifts.png',
    contentImage: '/images/solutions/belt-driven-home-lifts.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
  'mrl-elevators': {
    id: 'mrl-elevators',
    heroImage: '/images/solutions/mrl-elevators.png',
    contentImage: '/images/solutions/mrl-elevators.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
  'hospital-lifts': {
    id: 'hospital-lifts',
    heroImage: '/images/solutions/hospital-lifts.png',
    contentImage: '/images/solutions/hospital-lifts.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
  'goods-lifts': {
    id: 'goods-lifts',
    heroImage: '/images/solutions/goods-lifts.png',
    contentImage: '/images/solutions/goods-lifts.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
  'hydraulic-lifts': {
    id: 'hydraulic-lifts',
    heroImage: '/images/solutions/mrl-elevators.png', // Use MRL as closest visual match until dedicated image available
    contentImage: '/images/solutions/mrl-elevators.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: true, // Needs dedicated hydraulic lift photo
  },
  'capsule-lifts': {
    id: 'capsule-lifts',
    heroImage: '/images/Capsule.png',
    contentImage: '/images/Capsule.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
  'commercial-lifts': {
    id: 'commercial-lifts',
    heroImage: '/images/solutions/commercial-lifts.png',
    contentImage: '/images/solutions/commercial-lifts.png',
    fallbackImage: FALLBACK_HERO,
    needsReplacement: false,
  },
};

/**
 * Service images - using hero-elevator-lobby.png as base
 * Can be replaced with real service photography later
 */
export const serviceImages: Record<string, ServiceImageConfig> = {
  'new-installation': {
    id: 'new-installation',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'design-customization': {
    id: 'design-customization',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'testing-commissioning': {
    id: 'testing-commissioning',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'amc': {
    id: 'amc',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'preventive-maintenance': {
    id: 'preventive-maintenance',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'modernization': {
    id: 'modernization',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'spare-parts-support': {
    id: 'spare-parts-support',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'breakdown-support': {
    id: 'breakdown-support',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
  'iot-monitoring': {
    id: 'iot-monitoring',
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  },
};

/**
 * Industry images
 */
export const industryImages: Record<string, IndustryImageConfig> = {
  'residential': {
    id: 'residential',
    heroImage: '/images/solutions/home-lifts.png',
    contentImage: '/images/solutions/home-lifts.png',
  },
  'commercial': {
    id: 'commercial',
    heroImage: '/images/solutions/mrl-elevators.png',
    contentImage: '/images/solutions/mrl-elevators.png',
  },
  'healthcare': {
    id: 'healthcare',
    heroImage: '/images/solutions/hospital-lifts.png',
    contentImage: '/images/solutions/hospital-lifts.png',
  },
  'hospitality': {
    id: 'hospitality',
    heroImage: '/images/solutions/home-lifts.png',
    contentImage: '/images/solutions/home-lifts.png',
  },
  'industrial': {
    id: 'industrial',
    heroImage: '/images/solutions/goods-lifts.png',
    contentImage: '/images/solutions/goods-lifts.png',
  },
};

/**
 * Technology page images
 */
export const technologyImages = {
  heroImage: FALLBACK_HERO,
  contentImage: FALLBACK_CONTENT,
  iotDashboard: FALLBACK_CONTENT,
};

/**
 * Projects page images
 */
export const projectImages = {
  featured: FALLBACK_HERO,
  fallback: FALLBACK_CONTENT,
};

/**
 * About page images
 */
export const aboutImages = {
  heroImage: FALLBACK_HERO,
  contentImage: FALLBACK_CONTENT,
  ceoImage: FALLBACK_CONTENT,
};

/**
 * Contact page images
 */
export const contactImages = {
  heroImage: FALLBACK_HERO,
  contentImage: FALLBACK_CONTENT,
};

/**
 * Helper to get solution image config with fallback
 */
export function getSolutionImage(id: string): SolutionImageConfig {
  return solutionImages[id] || {
    id,
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
    fallbackImage: FALLBACK_HERO,
  };
}

/**
 * Helper to get service image config
 */
export function getServiceImage(id: string): ServiceImageConfig {
  return serviceImages[id] || {
    id,
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  };
}

/**
 * Helper to get industry image config
 */
export function getIndustryImage(id: string): IndustryImageConfig {
  return industryImages[id] || {
    id,
    heroImage: FALLBACK_HERO,
    contentImage: FALLBACK_CONTENT,
  };
}