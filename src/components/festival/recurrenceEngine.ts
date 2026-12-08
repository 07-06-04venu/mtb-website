/**
 * Festival recurrence engine — calculates festival occurrences for any year.
 *
 * This module replaces hardcoded yearly festival entries with declarative
 * recurrence rules. Fixed-date festivals (Independence Day, Republic Day,
 * Christmas, New Year) are defined once and expand automatically for every year.
 *
 * Variable-date festivals (Diwali, Ganesh Chaturthi, Holi, etc.) are NOT
 * defined here — they are expected to come from a calendar provider
 * (Google Calendar, API, admin panel).
 */

import { FESTIVAL_TIMEZONE } from './festivalConfig';
import { getFestivalNow, isWithinWindow } from './festivalDates';

/**
 * Recurrence rule for a fixed-date festival.
 * Uses month/day (1-indexed) like calendar recurrence rules.
 */
export interface FixedFestivalRule {
  /** Base festival ID (e.g., "independence-day"). */
  id: string;
  /** Human-readable name. */
  name: string;
  /** Display title template (can include {year}). */
  titleTemplate: string;
  /** Greeting message template (can include {year}). */
  messageTemplate: string;
  /** Subtitle/date label template (can include {year}). */
  subtitleTemplate: string;
  /** Supporting message. */
  supportingMessage: string;
  /** Month (1-12). */
  month: number;
  /** Day of month (1-31). */
  day: number;
  /** Start time on the day (HH:mm, 24h). Default: 00:00. */
  startTime?: string;
  /** End time on the day (HH:mm, 24h). Default: 23:59. */
  endTime?: string;
  /** Window extension in days before/after (e.g., 1 day before, 1 day after). */
  windowDays?: number;
  /** Priority for overlap resolution. */
  priority: number;
  /** Theme configuration. */
  theme: {
    accent: string;
    secondary: string;
    decoration: 'chakra' | 'diya' | 'lamp' | 'rangoli' | 'none';
  };
  /** Poster alt text template. */
  posterAltTemplate: string;
  /** Whether to show once per occurrence. */
  displayOncePerOccurrence: boolean;
  /** Optional CTA. */
  cta?: { label: string; to: string };
}

/**
 * A calculated festival occurrence for a specific year.
 */
export interface FestivalOccurrence {
  /** Unique occurrence ID: baseId-year (e.g., "independence-day-2027"). */
  id: string;
  /** Base festival ID (e.g., "independence-day"). */
  baseId: string;
  /** Festival name. */
  name: string;
  /** Display title with year resolved. */
  title: string;
  /** ISO start datetime in festival timezone. */
  startDate: string;
  /** ISO end datetime in festival timezone. */
  endDate: string;
  /** Whether enabled. */
  enabled: boolean;
  /** Poster path (year-specific or default). */
  poster: string;
  /** Mobile poster path. */
  mobilePoster: string;
  /** Greeting title. */
  greetingTitle: string;
  /** Greeting message. */
  greetingMessage: string;
  /** Subtitle. */
  subtitle: string;
  /** Supporting message. */
  supportingMessage: string;
  /** Priority. */
  priority: number;
  /** Theme. */
  theme: {
    accent: string;
    secondary: string;
    decoration: 'chakra' | 'diya' | 'lamp' | 'rangoli' | 'none';
  };
  /** Poster alt text. */
  posterAlt: string;
  /** Display once per occurrence. */
  displayOncePerFestival: boolean;
  /** CTA. */
  cta?: { label: string; to: string };
  /** The year this occurrence belongs to. */
  year: number;
  /** Source type. */
  source: 'fixed' | 'calendar';
}

/**
 * Artwork path resolver — supports year-specific and default fallback.
 */
export interface ArtworkPaths {
  desktop: string;
  mobile: string;
}

/**
 * Resolve artwork paths for a festival occurrence.
 * Priority: year-specific > default > none (handled by caller).
 */
export function resolveArtworkPaths(baseId: string, year: number): ArtworkPaths {
  const yearSpecificDesktop = `/festival/${baseId}-${year}.svg`;
  const yearSpecificMobile = `/festival/${baseId}-${year}.svg`;

  return {
    desktop: yearSpecificDesktop,
    mobile: yearSpecificMobile,
  };
}

/**
 * Default artwork paths (fallback when year-specific doesn't exist).
 * The FestivalPoster component handles img onError to fall back to default.
 */
export function getDefaultArtworkPaths(baseId: string): ArtworkPaths {
  return {
    desktop: `/festival/${baseId}.svg`,
    mobile: `/festival/${baseId}.svg`,
  };
}

/**
 * Fixed festival definitions — DECLARATIVE, YEAR-AGNOSTIC.
 * Add new fixed-date festivals here. They automatically work for all years.
 */
export const FIXED_FESTIVAL_RULES: FixedFestivalRule[] = [
  {
    id: 'independence-day',
    name: 'Independence Day',
    titleTemplate: 'Happy Independence Day',
    messageTemplate:
      'MTB Lifts Private Limited wishes you and your family a very Happy Independence Day.',
    subtitleTemplate: '15 August',
    supportingMessage: 'Celebrating the spirit of freedom, unity and progress.',
    month: 8,
    day: 15,
    startTime: '00:00',
    endTime: '23:59',
    windowDays: 1,
    priority: 100,
    theme: { accent: '#f97316', secondary: '#16a34a', decoration: 'chakra' },
    posterAltTemplate:
      'MTB Lifts Independence Day greeting — premium glass elevator with subtle tricolor accents and Ashoka Chakra',
    displayOncePerOccurrence: true,
  },
  {
    id: 'republic-day',
    name: 'Republic Day',
    titleTemplate: 'Happy Republic Day',
    messageTemplate:
      'MTB Lifts Private Limited salutes the spirit of our Constitution and the nation.',
    subtitleTemplate: '26 January',
    supportingMessage: 'Proudly celebrating the ideals of justice, liberty and unity.',
    month: 1,
    day: 26,
    startTime: '00:00',
    endTime: '23:59',
    windowDays: 1,
    priority: 100,
    theme: { accent: '#f97316', secondary: '#16a34a', decoration: 'chakra' },
    posterAltTemplate:
      'MTB Lifts Republic Day greeting — architectural elevator with Ashoka Chakra and tricolor motif',
    displayOncePerOccurrence: true,
  },
  {
    id: 'christmas',
    name: 'Christmas',
    titleTemplate: 'Merry Christmas',
    messageTemplate:
      'MTB Lifts Private Limited wishes you and your loved ones a joyous Christmas and a blessed holiday season.',
    subtitleTemplate: '25 December',
    supportingMessage: 'Celebrating the season of warmth, togetherness and hope.',
    month: 12,
    day: 25,
    startTime: '00:00',
    endTime: '23:59',
    windowDays: 1,
    priority: 95,
    theme: { accent: '#f97316', secondary: '#dc2626', decoration: 'none' },
    posterAltTemplate:
      'MTB Lifts Christmas greeting — premium elevator with elegant festive lighting and restrained holiday accents',
    displayOncePerOccurrence: true,
  },
  {
    id: 'new-year',
    name: 'New Year',
    titleTemplate: 'Happy New Year {year}',
    messageTemplate:
      'MTB Lifts Private Limited welcomes {year} with optimism. Wishing you a year of progress, innovation and new heights.',
    subtitleTemplate: '1 January {year}',
    supportingMessage: 'Elevating aspirations. Building the future together.',
    month: 1,
    day: 1,
    startTime: '18:00',
    endTime: '23:59',
    windowDays: 1,
    priority: 95,
    theme: { accent: '#f97316', secondary: '#2563eb', decoration: 'rangoli' },
    posterAltTemplate:
      'MTB Lifts New Year greeting — modern elevator ascending with elegant light trails and year typography',
    displayOncePerOccurrence: true,
  },
];

/**
 * Calculate the occurrence for a fixed festival rule for a given year.
 */
export function calculateFixedOccurrence(
  rule: FixedFestivalRule,
  year: number,
): FestivalOccurrence {
  const { month, day, startTime = '00:00', endTime = '23:59', windowDays = 0 } = rule;

  // Build start date (with windowDays before)
  const startDate = new Date(Date.UTC(year, month - 1, day - windowDays));
  const [startHour, startMinute] = startTime.split(':').map(Number);
  startDate.setUTCHours(startHour, startMinute, 0, 0);

  // Build end date (with windowDays after)
  const endDate = new Date(Date.UTC(year, month - 1, day + windowDays));
  const [endHour, endMinute] = endTime.split(':').map(Number);
  endDate.setUTCHours(endHour, endMinute, 59, 999);

  // Format as ISO with timezone offset
  const offset = '+05:30';
  const startIso = formatToISOWithOffset(startDate, offset);
  const endIso = formatToISOWithOffset(endDate, offset);

  // Resolve templates
  const title = rule.titleTemplate.replace('{year}', String(year));
  const greetingMessage = rule.messageTemplate.replace('{year}', String(year));
  const subtitle = rule.subtitleTemplate.replace('{year}', String(year));

  // Artwork paths
  const artwork = resolveArtworkPaths(rule.id, year);

  return {
    id: `${rule.id}-${year}`,
    baseId: rule.id,
    name: rule.name,
    title,
    startDate: startIso,
    endDate: endIso,
    enabled: true,
    poster: artwork.desktop,
    mobilePoster: artwork.mobile,
    greetingTitle: title,
    greetingMessage,
    subtitle,
    supportingMessage: rule.supportingMessage,
    priority: rule.priority,
    theme: rule.theme,
    posterAlt: rule.posterAltTemplate,
    displayOncePerFestival: rule.displayOncePerOccurrence,
    cta: rule.cta,
    year,
    source: 'fixed',
  };
}

/**
 * Format a Date as ISO string with explicit timezone offset.
 */
function formatToISOWithOffset(date: Date, offset: string): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offset}`;
}

/**
 * Get all fixed festival occurrences for a given year.
 */
export function getFixedFestivalOccurrences(year: number): FestivalOccurrence[] {
  return FIXED_FESTIVAL_RULES.map((rule) => calculateFixedOccurrence(rule, year));
}

/**
 * Get the current year in the festival timezone (Asia/Kolkata).
 * This is the authoritative year for festival calculations.
 */
export function getCurrentFestivalYear(): number {
  const now = getFestivalNow(FESTIVAL_TIMEZONE);
  const date = new Date(now);
  // Use Intl to get the year in the target timezone
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: FESTIVAL_TIMEZONE,
    year: 'numeric',
  });
  return Number(dtf.format(date));
}

/**
 * Get all fixed festival occurrences for the current year.
 */
export function getCurrentYearFixedOccurrences(): FestivalOccurrence[] {
  const year = getCurrentFestivalYear();
  return getFixedFestivalOccurrences(year);
}

/**
 * Get fixed festival occurrences for current year AND next year.
 * This handles the New Year edge case where Dec 31 (current year) has
 * New Year festival that extends into next year.
 */
export function getCurrentAndNextYearFixedOccurrences(): FestivalOccurrence[] {
  const currentYear = getCurrentFestivalYear();
  const current = getFixedFestivalOccurrences(currentYear);
  const next = getFixedFestivalOccurrences(currentYear + 1);
  return [...current, ...next];
}

/**
 * Check if a festival occurrence is active right now.
 */
export function isOccurrenceActive(occurrence: FestivalOccurrence, now?: number): boolean {
  const instant = now ?? getFestivalNow(FESTIVAL_TIMEZONE);
  return isWithinWindow(instant, occurrence.startDate, occurrence.endDate, FESTIVAL_TIMEZONE);
}