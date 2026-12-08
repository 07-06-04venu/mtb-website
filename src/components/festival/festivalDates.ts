/**
 * Timezone-aware date helpers for the festival engine.
 *
 * The website targets Indian customers, so festival windows are evaluated in
 * Asia/Kolkata. We avoid fragile string comparisons and instead compute
 * absolute instants (epoch ms) for the current moment and each event boundary.
 *
 * Note: `Intl.DateTimeFormat` with `timeZone` is used to anchor "now" to the
 * festival timezone without mutating the global environment. This correctly
 * handles midnight transitions and year changes.
 */

import { FESTIVAL_TIMEZONE } from './festivalConfig';

/** Get the current instant expressed in the festival timezone, as epoch ms. */
function nowInTimezone(timeZone: string): number {
  // Build a timestamp shifted by the timezone's offset from UTC for "now".
  const now = new Date();
  const offsetMs = getTimeZoneOffset(now, timeZone);
  return now.getTime() + offsetMs;
}

/**
 * Compute the offset (in ms) between UTC and the given timezone at a reference
 * instant. Positive means the timezone is ahead of UTC.
 */
function getTimeZoneOffset(reference: Date, timeZone: string): number {
  // Format the reference instant in the target zone and re-parse it as UTC.
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = dtf.formatToParts(reference);
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  // hour '24' can appear in some environments; normalize to '00' next day-safe.
  const hour = map.hour === '24' ? '00' : map.hour;
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(hour),
    Number(map.minute),
    Number(map.second),
  );
  return asUtc - reference.getTime();
}

/**
 * Convert an ISO datetime string to epoch ms anchored in the festival timezone.
 * This ensures a date like "2026-08-15T00:00:00+05:30" and a wall-clock
 * boundary comparison both live on the same timezone clock.
 */
export function toTimezoneInstant(iso: string, timeZone: string = FESTIVAL_TIMEZONE): number {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return NaN;
  const offsetMs = getTimeZoneOffset(date, timeZone);
  return date.getTime() + offsetMs;
}

/** Returns true if `iso` is a valid, parseable datetime string. */
export function isValidIso(iso: string): boolean {
  const d = new Date(iso);
  return !Number.isNaN(d.getTime());
}

/**
 * Determine whether the given instant falls within [start, end] (inclusive).
 */
export function isWithinWindow(
  instant: number,
  startIso: string,
  endIso: string,
  timeZone: string = FESTIVAL_TIMEZONE,
): boolean {
  const start = toTimezoneInstant(startIso, timeZone);
  const end = toTimezoneInstant(endIso, timeZone);
  if (Number.isNaN(start) || Number.isNaN(end)) return false;
  return instant >= start && instant <= end;
}

/**
 * Get the current instant expressed in the festival timezone (epoch ms).
 */
export function getFestivalNow(timeZone: string = FESTIVAL_TIMEZONE): number {
  return nowInTimezone(timeZone);
}
