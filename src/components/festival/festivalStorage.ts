/**
 * Client-side dismissal tracking for festival greetings.
 *
 * Each festival OCCURRENCE has its own dismissal key so visitors can dismiss
 * one year's festival without suppressing future years.
 *
 * Key format: mtb_festival_seen_<occurrence-id>
 * Examples:
 *   - mtb_festival_seen_independence-day-2026
 *   - mtb_festival_seen_independence-day-2027
 *   - mtb_festival_seen_diwali-2026-2026-11-08
 *
 * This ensures:
 * - Dismissing Independence Day 2026 does NOT suppress Independence Day 2027
 * - Dismissing Diwali 2026 does NOT suppress Diwali 2027
 * - Each occurrence is tracked independently
 */

const STORAGE_PREFIX = 'mtb_festival_seen_';

/** Check if the visitor has dismissed this festival occurrence. */
export function isFestivalDismissed(occurrenceId: string): boolean {
  try {
    const key = `${STORAGE_PREFIX}${occurrenceId}`;
    return localStorage.getItem(key) === 'true';
  } catch {
    // localStorage unavailable (private mode, disabled, etc.) — treat as not dismissed.
    return false;
  }
}

/** Mark this festival occurrence as dismissed for this browser. */
export function markFestivalDismissed(occurrenceId: string): void {
  try {
    const key = `${STORAGE_PREFIX}${occurrenceId}`;
    localStorage.setItem(key, 'true');
  } catch {
    // Ignore storage errors — the feature remains functional, just not persistent.
  }
}

/** Clear dismissal for a festival occurrence (useful for testing). */
export function clearFestivalDismissal(occurrenceId: string): void {
  try {
    const key = `${STORAGE_PREFIX}${occurrenceId}`;
    localStorage.removeItem(key);
  } catch {
    // Ignore.
  }
}

/** Clear all festival dismissals (dev utility). */
export function clearAllFestivalDismissals(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(STORAGE_PREFIX)) keysToRemove.push(key);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Ignore.
  }
}

/**
 * Extract base festival ID from occurrence ID.
 * e.g., "independence-day-2027" -> "independence-day"
 * e.g., "ganesh-chaturthi-2026-2026-08-22" -> "ganesh-chaturthi"
 * e.g., "diwali-2026-2026-11-08" -> "diwali"
 */
export function getBaseFestivalId(occurrenceId: string): string {
  // For fixed festivals: baseId-year (e.g., independence-day-2027)
  // For calendar festivals: baseId-year-YYYY-MM-DD (e.g., diwali-2026-2026-11-08)
  // Strategy: find the trailing date pattern (YYYY-MM-DD or just YYYY) and strip it

  // First try to match calendar format: ...-YYYY-YYYY-MM-DD (last 4 parts)
  const calendarMatch = occurrenceId.match(/^(.+)-(\d{4})-(\d{4}-\d{2}-\d{2})$/);
  if (calendarMatch) {
    return calendarMatch[1]; // baseId (can contain hyphens)
  }

  // Then try fixed format: ...-YYYY (last part is year)
  const fixedMatch = occurrenceId.match(/^(.+)-(\d{4})$/);
  if (fixedMatch) {
    return fixedMatch[1]; // baseId (can contain hyphens)
  }

  // Fallback: return as-is
  return occurrenceId;
}

/**
 * Check if ANY occurrence of a base festival has been dismissed.
 * Useful for analytics or showing "you've seen X festival before".
 */
export function hasDismissedAnyOccurrence(baseFestivalId: string): boolean {
  try {
    const prefix = `${STORAGE_PREFIX}${baseFestivalId}-`;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) return true;
    }
    return false;
  } catch {
    return false;
  }
}