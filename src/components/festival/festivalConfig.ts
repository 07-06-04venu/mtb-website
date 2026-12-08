/**
 * Festival greeting system — configuration & types.
 *
 * This module is the single source of truth for the festival greeting system.
 * It is fully configuration-driven and isolated from the rest of the website.
 *
 * Festival logic reads from here (or a future Google Calendar provider) and the
 * UI never hardcodes festival dates. The shape below is intentionally close to a
 * normalized Google Calendar event so the data layer can later swap a local
 * provider for a calendar-backed provider without touching the modal components.
 */

/** Default timezone for festival detection (Indian customers). */
export const FESTIVAL_TIMEZONE = 'Asia/Kolkata';

/**
 * Visual theme tokens used to give each festival its own treatment while
 * staying inside the MTB Lifts brand palette (navy / orange / white).
 */
export interface FestivalTheme {
  /** Accent color used for festive highlights (defaults to MTB orange). */
  accent?: string;
  /** Secondary festive color (e.g. green for national festivals). */
  secondary?: string;
  /** Optional festive decorative hint rendered by the poster. */
  decoration?: 'chakra' | 'diya' | 'lamp' | 'rangoli' | 'none';
}

/**
 * Normalized festival event — the contract between the data provider and the UI.
 * Optional fields are not required to display a greeting.
 */
export interface FestivalEvent {
  /** Stable, unique identifier (also used for the dismissal localStorage key). */
  id: string;
  /** Human-readable festival name, e.g. "Independence Day". */
  name?: string;
  /** Display title, e.g. "Happy Independence Day". */
  title: string;
  /** ISO 8601 start datetime (inclusive). */
  startDate: string;
  /** ISO 8601 end datetime (inclusive). */
  endDate: string;
  /** Whether this event is active in configuration. */
  enabled: boolean;
  /** Poster image path under /public (only the active poster is loaded). */
  poster: string;
  /** Short greeting headline. */
  greetingTitle: string;
  /** Greeting body message. */
  greetingMessage: string;
  /** Higher number wins when events overlap. */
  priority?: number;
  /** Festival date / subtitle label, e.g. "15 August". */
  subtitle?: string;
  /** Supporting line under the greeting message. */
  supportingMessage?: string;
  /** Optional call to action. */
  cta?: { label: string; to: string };
  /** Optional per-festival theme customization. */
  theme?: FestivalTheme;
  /** Optional alt text override for the poster (accessibility). */
  posterAlt?: string;
  /** Mobile-specific poster (optional). */
  mobilePoster?: string;
  /** If true, the greeting is shown once per browser for this festival. */
  displayOncePerFestival?: boolean;
}

/**
 * Legacy festival catalog (deprecated — kept for reference/testing only).
 *
 * The primary data source is now DynamicFestivalProvider which combines:
 * 1. Fixed-date festivals from recurrenceEngine.ts (auto-calculated for any year)
 * 2. Variable-date festivals from Google Calendar provider (via backend)
 *
 * This catalog is no longer used by default. To use it, explicitly set:
 *   setFestivalProvider(new LocalFestivalProvider())  // from festivalService
 *
 * Each festival has its own premium artwork, distinct visual composition,
 * and culturally appropriate design while maintaining MTB Lifts branding.
 *
 * @deprecated Use DynamicFestivalProvider instead (auto-calculates dates).
 */
export const festivalCatalog: FestivalEvent[] = [
  {
    id: 'independence-day-2026',
    name: 'Independence Day',
    title: 'Happy Independence Day',
    startDate: '2026-08-14T00:00:00+05:30',
    endDate: '2026-08-16T23:59:59+05:30',
    enabled: true,
    poster: '/festival/independence-day/desktop.svg',
    mobilePoster: '/festival/independence-day/mobile.svg',
    greetingTitle: 'Happy Independence Day',
    greetingMessage:
      'MTB Lifts Private Limited wishes you and your family a very Happy Independence Day.',
    subtitle: '15 August',
    supportingMessage: 'Celebrating the spirit of freedom, unity and progress.',
    priority: 100,
    theme: {
      accent: '#f97316',
      secondary: '#16a34a',
      decoration: 'chakra',
    },
    posterAlt: 'MTB Lifts Independence Day greeting — premium glass elevator with subtle tricolor accents and Ashoka Chakra',
    displayOncePerFestival: true,
  },
  {
    id: 'republic-day-2027',
    name: 'Republic Day',
    title: 'Happy Republic Day',
    startDate: '2027-01-25T00:00:00+05:30',
    endDate: '2027-01-27T23:59:59+05:30',
    enabled: true,
    poster: '/festival/republic-day/desktop.svg',
    mobilePoster: '/festival/republic-day/mobile.svg',
    greetingTitle: 'Happy Republic Day',
    greetingMessage:
      'MTB Lifts Private Limited salutes the spirit of our Constitution and the nation.',
    subtitle: '26 January',
    supportingMessage: 'Proudly celebrating the ideals of justice, liberty and unity.',
    priority: 100,
    theme: {
      accent: '#f97316',
      secondary: '#16a34a',
      decoration: 'chakra',
    },
    posterAlt: 'MTB Lifts Republic Day greeting — architectural elevator with Ashoka Chakra and tricolor motif',
    displayOncePerFestival: true,
  },
  {
    id: 'ganesh-chaturthi-2026',
    name: 'Ganesh Chaturthi',
    title: 'Happy Ganesh Chaturthi',
    startDate: '2026-09-19T00:00:00+05:30',
    endDate: '2026-09-29T23:59:59+05:30',
    enabled: true,
    poster: '/festival/ganesh-chaturthi/desktop.svg',
    mobilePoster: '/festival/ganesh-chaturthi/mobile.svg',
    greetingTitle: 'Happy Ganesh Chaturthi',
    greetingMessage:
      'MTB Lifts Private Limited wishes you prosperity, wisdom and new beginnings on this auspicious occasion.',
    subtitle: 'Ganesh Chaturthi',
    supportingMessage: 'May Lord Ganesha remove all obstacles and bless your journey upward.',
    priority: 90,
    theme: {
      accent: '#f97316',
      secondary: '#fbbf24',
      decoration: 'lamp',
    },
    posterAlt: 'MTB Lifts Ganesh Chaturthi greeting — elegant elevator with subtle Ganesh motif and warm golden glow',
    displayOncePerFestival: true,
  },
  {
    id: 'diwali-2026',
    name: 'Diwali',
    title: 'Happy Diwali',
    startDate: '2026-11-08T00:00:00+05:30',
    endDate: '2026-11-14T23:59:59+05:30',
    enabled: true,
    poster: '/festival/diwali/desktop.svg',
    mobilePoster: '/festival/diwali/mobile.svg',
    greetingTitle: 'Happy Diwali',
    greetingMessage:
      'MTB Lifts Private Limited wishes you a Diwali filled with light, safety and prosperity.',
    subtitle: 'Festival of Lights',
    supportingMessage: 'May this festival of lights bring joy to your home and workplace.',
    priority: 100,
    theme: {
      accent: '#f97316',
      secondary: '#fbbf24',
      decoration: 'diya',
    },
    posterAlt: 'MTB Lifts Diwali greeting — premium elevator with architectural lighting and subtle diyas',
    displayOncePerFestival: true,
  },
  {
    id: 'christmas-2026',
    name: 'Christmas',
    title: 'Merry Christmas',
    startDate: '2026-12-24T00:00:00+05:30',
    endDate: '2026-12-26T23:59:59+05:30',
    enabled: true,
    poster: '/festival/christmas/desktop.svg',
    mobilePoster: '/festival/christmas/mobile.svg',
    greetingTitle: 'Merry Christmas',
    greetingMessage:
      'MTB Lifts Private Limited wishes you and your loved ones a joyous Christmas and a blessed holiday season.',
    subtitle: '25 December',
    supportingMessage: 'Celebrating the season of warmth, togetherness and hope.',
    priority: 95,
    theme: {
      accent: '#f97316',
      secondary: '#dc2626',
      decoration: 'none',
    },
    posterAlt: 'MTB Lifts Christmas greeting — premium elevator with elegant festive lighting and restrained holiday accents',
    displayOncePerFestival: true,
  },
  {
    id: 'new-year-2027',
    name: 'New Year',
    title: 'Happy New Year 2027',
    startDate: '2026-12-31T18:00:00+05:30',
    endDate: '2027-01-02T23:59:59+05:30',
    enabled: true,
    poster: '/festival/new-year/desktop.svg',
    mobilePoster: '/festival/new-year/mobile.svg',
    greetingTitle: 'Happy New Year 2027',
    greetingMessage:
      'MTB Lifts Private Limited welcomes 2027 with optimism. Wishing you a year of progress, innovation and new heights.',
    subtitle: '1 January 2027',
    supportingMessage: 'Elevating aspirations. Building the future together.',
    priority: 95,
    theme: {
      accent: '#f97316',
      secondary: '#2563eb',
      decoration: 'rangoli',
    },
    posterAlt: 'MTB Lifts New Year greeting — modern elevator ascending with elegant light trails and year typography',
    displayOncePerFestival: true,
  },
  {
    id: 'sankranti-2027',
    name: 'Makar Sankranti',
    title: 'Happy Makar Sankranti',
    startDate: '2027-01-14T00:00:00+05:30',
    endDate: '2027-01-16T23:59:59+05:30',
    enabled: true,
    poster: '/festival/sankranti/desktop.svg',
    mobilePoster: '/festival/sankranti/mobile.svg',
    greetingTitle: 'Happy Makar Sankranti',
    greetingMessage:
      'MTB Lifts Private Limited wishes you a harvest festival filled with abundance, warmth and upward momentum.',
    subtitle: '14 January',
    supportingMessage: "Celebrating the sun's northward journey and new beginnings.",
    priority: 85,
    theme: {
      accent: '#f97316',
      secondary: '#fbbf24',
      decoration: 'rangoli',
    },
    posterAlt: 'MTB Lifts Makar Sankranti greeting — premium elevator with subtle traditional motifs and golden harvest tones',
    displayOncePerFestival: true,
  },
  {
    id: 'ugadi-2027',
    name: 'Ugadi',
    title: 'Happy Ugadi',
    startDate: '2027-03-27T00:00:00+05:30',
    endDate: '2027-03-29T23:59:59+05:30',
    enabled: true,
    poster: '/festival/ugadi/desktop.svg',
    mobilePoster: '/festival/ugadi/mobile.svg',
    greetingTitle: 'Happy Ugadi',
    greetingMessage:
      'MTB Lifts Private Limited wishes you a new year of growth, prosperity and fresh beginnings.',
    subtitle: 'Ugadi · New Year',
    supportingMessage: 'Celebrating new beginnings and the promise of a bright future.',
    priority: 85,
    theme: {
      accent: '#f97316',
      secondary: '#16a34a',
      decoration: 'rangoli',
    },
    posterAlt: 'MTB Lifts Ugadi greeting — premium elevator with subtle traditional motifs and fresh green-gold tones',
    displayOncePerFestival: true,
  },
  {
    id: 'holi-2027',
    name: 'Holi',
    title: 'Happy Holi',
    startDate: '2027-03-21T00:00:00+05:30',
    endDate: '2027-03-23T23:59:59+05:30',
    enabled: true,
    poster: '/festival/holi/desktop.svg',
    mobilePoster: '/festival/holi/mobile.svg',
    greetingTitle: 'Happy Holi',
    greetingMessage:
      'MTB Lifts Private Limited wishes you a colourful festival filled with joy, togetherness and new energy.',
    subtitle: 'Festival of Colours',
    supportingMessage: 'May this Holi add vibrant colour and happiness to your life.',
    priority: 80,
    theme: {
      accent: '#f97316',
      secondary: '#2563eb',
      decoration: 'none',
    },
    posterAlt: 'MTB Lifts Holi greeting — premium elevator with restrained festive colour accents',
    displayOncePerFestival: true,
  },
  {
    id: 'eid-2027',
    name: 'Eid al-Fitr',
    title: 'Eid Mubarak',
    startDate: '2027-04-08T00:00:00+05:30',
    endDate: '2027-04-11T23:59:59+05:30',
    enabled: true,
    poster: '/festival/eid/desktop.svg',
    mobilePoster: '/festival/eid/mobile.svg',
    greetingTitle: 'Eid Mubarak',
    greetingMessage:
      'MTB Lifts Private Limited wishes you and your family a peaceful and blessed Eid.',
    subtitle: 'Eid al-Fitr',
    supportingMessage: 'Wishing you warmth, togetherness and happiness this festive season.',
    priority: 80,
    theme: {
      accent: '#f97316',
      secondary: '#0d9488',
      decoration: 'none',
    },
    posterAlt: 'MTB Lifts Eid greeting — premium elevator with elegant crescent moon and star accents',
    displayOncePerFestival: true,
  },
];
