/**
 * Google Calendar Festival Provider — interface for variable-date festivals.
 *
 * This module defines the contract for fetching festival dates from Google Calendar.
 * The actual implementation would typically run on a backend/serverless function
 * to keep credentials secure. The frontend receives normalized FestivalOccurrence objects.
 *
 * SECURITY: Never put Google API keys, service account credentials, or private
 * calendar IDs in frontend code. This provider is designed to be called from a
 * secure backend endpoint (e.g., /api/festivals/calendar).
 */

import { FestivalOccurrence } from './recurrenceEngine';

/**
 * Raw Google Calendar event shape (subset we care about).
 */
export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: { dateTime?: string; date?: string; timeZone?: string };
  end: { dateTime?: string; date?: string; timeZone?: string };
  extendedProperties?: {
    private?: {
      festivalId?: string;
      enabled?: string;
      priority?: string;
      themeAccent?: string;
      themeSecondary?: string;
      themeDecoration?: string;
      posterAlt?: string;
      displayOncePerOccurrence?: string;
      ctaLabel?: string;
      ctaTo?: string;
    };
  };
}

/**
 * Configuration for the Google Calendar provider.
 * In production, these would be loaded from secure backend config.
 */
export interface GoogleCalendarProviderConfig {
  /** Calendar ID to fetch events from. */
  calendarId: string;
  /** API key for public calendars (or use backend proxy for private). */
  apiKey?: string;
  /** Base URL for backend proxy endpoint. */
  backendUrl?: string;
  /** How long to cache calendar data (ms). Default: 1 hour. */
  cacheDurationMs?: number;
  /** Festival ID allowlist — only these festival IDs are accepted. */
  allowedFestivalIds?: string[];
}

/**
 * Normalized calendar festival event with resolved artwork paths.
 */
export interface CalendarFestivalEvent extends FestivalOccurrence {
  source: 'calendar';
  /** Raw Google Calendar event ID. */
  calendarEventId: string;
}

/**
 * Provider interface for calendar-backed festivals.
 */
export interface CalendarFestivalProvider {
  /** Load all calendar festival events for the current/next year. */
  loadCalendarFestivals(): Promise<CalendarFestivalEvent[]>;
}

/**
 * Default implementation — returns empty array (no calendar configured).
 * Replace with backend fetch in production.
 */
export class NoOpCalendarProvider implements CalendarFestivalProvider {
  async loadCalendarFestivals(): Promise<CalendarFestivalEvent[]> {
    return [];
  }
}

/**
 * Backend proxy implementation — fetches from a secure /api/festivals endpoint.
 * This keeps Google credentials on the server.
 */
export class BackendCalendarProvider implements CalendarFestivalProvider {
  private backendUrl: string;
  private cache: { data: CalendarFestivalEvent[]; timestamp: number } | null = null;
  private cacheDurationMs: number;

  constructor(backendUrl: string, cacheDurationMs = 60 * 60 * 1000) {
    this.backendUrl = backendUrl;
    this.cacheDurationMs = cacheDurationMs;
  }

  async loadCalendarFestivals(): Promise<CalendarFestivalEvent[]> {
    // Check cache
    if (this.cache && Date.now() - this.cache.timestamp < this.cacheDurationMs) {
      return this.cache.data;
    }

    try {
      const response = await fetch(`${this.backendUrl}/festivals/calendar`);
      if (!response.ok) {
        console.warn('[Festival] Calendar fetch failed:', response.status);
        return [];
      }
      const data = await response.json();
      const festivals = this.normalizeCalendarResponse(data);
      this.cache = { data: festivals, timestamp: Date.now() };
      return festivals;
    } catch (error) {
      console.warn('[Festival] Calendar provider error:', error);
      return [];
    }
  }

  /**
   * Normalize backend response to FestivalOccurrence[].
   * Backend should return array of objects with festivalId, startDate, endDate, etc.
   */
  private normalizeCalendarResponse(data: unknown): CalendarFestivalEvent[] {
    if (!Array.isArray(data)) return [];

    const currentYear = new Date().getFullYear();
    const allowedIds = new Set([
      'ganesh-chaturthi',
      'diwali',
      'holi',
      'ugadi',
      'dussehra',
      'janmashtami',
      'ram-navami',
      'sankranti',
      'eid-al-fitr',
      'eid-al-adha',
    ]);

    return data
      .map((item, index) => {
        try {
          if (!item || typeof item !== 'object') return null;
          const obj = item as Record<string, unknown>;

          const festivalId = String(obj.festivalId || obj.id || `calendar-${index}`);
          if (!allowedIds.has(festivalId)) return null;

          const startDate = String(obj.startDate || obj.start);
          const endDate = String(obj.endDate || obj.end);
          if (!startDate || !endDate) return null;

          const year = Number(obj.year) || currentYear;

          return {
            id: `${festivalId}-${year}-${startDate.split('T')[0]}`,
            baseId: festivalId,
            name: String(obj.name || festivalId),
            title: String(obj.title || obj.greetingTitle || `Happy ${festivalId}`),
            startDate,
            endDate,
            enabled: obj.enabled !== false,
            poster: String(obj.poster || `/festival/${festivalId}/default/desktop.svg`),
            mobilePoster: String(obj.mobilePoster || `/festival/${festivalId}/default/mobile.svg`),
            greetingTitle: String(obj.greetingTitle || obj.title || `Happy ${festivalId}`),
            greetingMessage: String(obj.greetingMessage || obj.message || ''),
            subtitle: String(obj.subtitle || ''),
            supportingMessage: String(obj.supportingMessage || ''),
            priority: Number(obj.priority) || 80,
            theme: {
              accent: String(obj.themeAccent || '#f97316'),
              secondary: String(obj.themeSecondary || '#fbbf24'),
              decoration: (obj.themeDecoration as CalendarFestivalEvent['theme']['decoration']) || 'none',
            },
            posterAlt: String(obj.posterAlt || ''),
            displayOncePerFestival: obj.displayOncePerOccurrence !== false,
            cta: obj.ctaLabel && obj.ctaTo
              ? { label: String(obj.ctaLabel), to: String(obj.ctaTo) }
              : undefined,
            year,
            source: 'calendar',
            calendarEventId: String(obj.calendarEventId || obj.id || ''),
          } as CalendarFestivalEvent;
        } catch {
          return null;
        }
      })
      .filter((f): f is CalendarFestivalEvent => f !== null);
  }
}

/**
 * Factory to create the appropriate calendar provider based on config.
 * In development: NoOpCalendarProvider (no calendar).
 * In production: BackendCalendarProvider pointing to your API.
 */
let calendarProviderInstance: CalendarFestivalProvider = new NoOpCalendarProvider();

export function setCalendarProvider(provider: CalendarFestivalProvider): void {
  calendarProviderInstance = provider;
}

export function getCalendarProvider(): CalendarFestivalProvider {
  return calendarProviderInstance;
}

/**
 * Initialize calendar provider from environment/config.
 * Call this during app startup if you have a backend endpoint.
 */
export function initCalendarProvider(config?: GoogleCalendarProviderConfig): void {
  if (config?.backendUrl) {
    setCalendarProvider(new BackendCalendarProvider(config.backendUrl, config.cacheDurationMs));
  }
}