/**
 * Festival data service — provider architecture ready for Google Calendar.
 *
 * The UI layer consumes `getActiveFestival()` which returns a normalized
 * `FestivalEvent` or `null`. This implementation combines:
 * 1. Fixed-date festivals from recurrence engine (auto-calculated for any year)
 * 2. Variable-date festivals from Google Calendar provider (via backend)
 *
 * Key guarantees:
 * - Never throws; failures fall back to `null` so the website cannot break.
 * - No Google API keys, secrets, or private calendar IDs in frontend code.
 * - Fixed-date festivals work forever without code changes.
 * - Calendar-backed festivals update automatically when backend data changes.
 */

import type { FestivalEvent } from './festivalConfig';
import { getFestivalNow, isWithinWindow } from './festivalDates';
import { FestivalOccurrence, getCurrentAndNextYearFixedOccurrences } from './recurrenceEngine';
import { getCalendarProvider, CalendarFestivalEvent } from './googleCalendarProvider';
import { festivalCatalog } from './festivalConfig';

/**
 * Provider contract — swap implementations without changing callers.
 */
export interface FestivalProvider {
  /** Load all configured festival events. */
  loadFestivals(): Promise<FestivalEvent[]>;
}

/**
 * Legacy provider: reads from the hardcoded festivalCatalog.
 * @deprecated Use DynamicFestivalProvider instead.
 */
export class LocalFestivalProvider implements FestivalProvider {
  async loadFestivals(): Promise<FestivalEvent[]> {
    return Promise.resolve(festivalCatalog);
  }
}

/**
 * Default provider: combines fixed-date recurrence engine + calendar provider.
 * No hardcoded festival catalog — everything is calculated or fetched dynamically.
 */
export class DynamicFestivalProvider implements FestivalProvider {
  async loadFestivals(): Promise<FestivalEvent[]> {
    // Get fixed festivals for current year and next year (handles New Year edge case)
    const fixedOccurrences = getCurrentAndNextYearFixedOccurrences();

    // Get calendar festivals (variable-date: Diwali, Ganesh Chaturthi, etc.)
    const calendarProvider = getCalendarProvider();
    const calendarFestivals = await calendarProvider.loadCalendarFestivals();

    // Combine and convert to FestivalEvent type (compatible with existing UI)
    const allFestivals = [...fixedOccurrences, ...calendarFestivals];

    return allFestivals.map(this.toFestivalEvent);
  }

  private toFestivalEvent(occurrence: FestivalOccurrence | CalendarFestivalEvent): FestivalEvent {
    return {
      id: occurrence.id,
      name: occurrence.name,
      title: occurrence.greetingTitle,
      startDate: occurrence.startDate,
      endDate: occurrence.endDate,
      enabled: occurrence.enabled,
      poster: occurrence.poster,
      mobilePoster: occurrence.mobilePoster,
      greetingTitle: occurrence.greetingTitle,
      greetingMessage: occurrence.greetingMessage,
      subtitle: occurrence.subtitle,
      supportingMessage: occurrence.supportingMessage,
      priority: occurrence.priority,
      theme: occurrence.theme,
      posterAlt: occurrence.posterAlt,
      displayOncePerFestival: occurrence.displayOncePerFestival,
      cta: occurrence.cta,
    };
  }
}

/**
 * Select the highest-priority active festival for the current moment.
 * Returns `null` if no festival is active or if all active festivals are disabled.
 */
export function selectActiveFestival(
  festivals: FestivalEvent[],
  now: number = getFestivalNow(),
): FestivalEvent | null {
  const active = festivals.filter(
    (f) =>
      f.enabled &&
      isWithinWindow(now, f.startDate, f.endDate) &&
      f.poster &&
      f.greetingTitle &&
      f.greetingMessage,
  );

  if (active.length === 0) return null;

  // Highest priority wins (default priority = 0).
  active.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  return active[0];
}

/**
 * High-level async function used by the UI. Handles loading, selection,
 * and graceful error suppression so the website never crashes.
 */
let providerInstance: FestivalProvider = new DynamicFestivalProvider();

export function setFestivalProvider(provider: FestivalProvider): void {
  providerInstance = provider;
}

export async function getActiveFestival(): Promise<FestivalEvent | null> {
  try {
    const festivals = await providerInstance.loadFestivals();
    return selectActiveFestival(festivals);
  } catch {
    // Never propagate errors — the festival feature is optional.
    return null;
  }
}