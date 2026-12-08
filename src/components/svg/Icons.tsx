import type { ReactNode, SVGProps } from 'react';

/**
 * Minimal stroke-based icon set (24×24, drawn for MTB Lifts).
 * All icons inherit currentColor so they adapt to any context.
 */

export type IconName =
  | 'phone'
  | 'mail'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-up'
  | 'chevron-down'
  | 'check'
  | 'shield'
  | 'shield-check'
  | 'activity'
  | 'bell'
  | 'calendar'
  | 'pulse'
  | 'download'
  | 'menu'
  | 'close'
  | 'quote'
  | 'home'
  | 'building'
  | 'medical'
  | 'sparkle'
  | 'factory'
  | 'sliders'
  | 'target'
  | 'layers'
  | 'badge-check'
  | 'life-buoy'
  | 'lightbulb'
  | 'award'
  | 'users'
  | 'refresh'
  | 'leaf'
  | 'scale'
  | 'grid'
  | 'eye'
  | 'gauge'
  | 'smartphone'
  | 'elevator'
  | 'wrench'
  | 'cog'
  | 'globe'
  | 'message-square'
  | 'clock';

const paths: Record<IconName, ReactNode> = {
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="3" />
      <path d="M10.5 5.5h3" />
      <path d="M10.8 17.5h2.4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </>
  ),
  'arrow-right': (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  'arrow-up': (
    <>
      <path d="M12 20V4.5" />
      <path d="m6 10 6-6 6 6" />
    </>
  ),
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  shield: (
    <>
      <path d="M12 2.5 5 5.3v6c0 4.6 3 7.9 7 9.4 4-1.5 7-4.8 7-9.4v-6l-7-2.8z" />
      <path d="M12 7v4" />
      <path d="M12 14.5h.01" />
    </>
  ),
  'shield-check': (
    <>
      <path d="M12 2.5 5 5.3v6c0 4.6 3 7.9 7 9.4 4-1.5 7-4.8 7-9.4v-6l-7-2.8z" />
      <path d="m9 11.5 2 2 4-4" />
    </>
  ),
  activity: <path d="M2.5 12h4l2-6 4 12 2-6 1.5-4h5.5" />,
  bell: (
    <>
      <path d="M6 9.5a6 6 0 0 1 12 0c0 4.6 2 5.5 2 5.5H4s2-.9 2-5.5z" />
      <path d="M10 18.5a2 2 0 0 0 4 0" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17" />
      <path d="M8 2.8v3.6M16 2.8v3.6" />
    </>
  ),
  pulse: <path d="M2.5 12h4l2-5 4.5 10 2-6 1.5-4h5" />,
  download: (
    <>
      <path d="M12 4v10" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 19.5h16" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  quote: (
    <path
      fill="currentColor"
      stroke="none"
      d="M5 11.5h3.5a3 3 0 0 1-3 3.2c.3 1.6 1.4 3.4 3 4.3V21C5 20.2 2.6 17.4 2.6 14V8.2C2.6 6.4 4 5 5.8 5H9v6.5H5zm9.4 0H18a3 3 0 0 1-3 3.2c.3 1.6 1.4 3.4 3 4.3V21c-3.4-.8-5.8-3.6-5.8-7V8.2C12.2 6.4 13.6 5 15.4 5h3.2v6.5h-4.2z"
    />
  ),
  home: (
    <>
      <path d="m4 11 8-7 8 7" />
      <path d="M6.5 9.5V20a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V9.5" />
      <path d="M10 21v-4.5a2 2 0 0 1 4 0V21" />
    </>
  ),
  building: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M9 7h1.5M13.5 7H15M9 11h1.5M13.5 11H15M9 15h1.5M13.5 15H15" />
      <path d="M10 21v-3h4v3" />
    </>
  ),
  medical: (
    <>
      <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
      <path d="M12 8.5v7M8.5 12h7" />
    </>
  ),
  sparkle: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2.8l2.1 5.4 5.4 2.1-5.4 2.1-2.1 5.4-2.1-5.4-5.4-2.1 5.4-2.1L12 2.8zm7 11l1 2.7 2.7 1-2.7 1-1 2.7-1-2.7-2.7-1 2.7-1 1-2.7z"
    />
  ),
  factory: (
    <>
      <path d="M3 21V10.5l5.5 3.5v-3.5L14 14v-3.5l7 4V21H3z" />
      <path d="M3 21h18" />
      <path d="M18.5 10.5V4.5" />
      <path d="M17 6.5h3l-1.5-2-1.5 2z" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <circle cx="9" cy="7" r="2" fill="var(--bg, #fff)" />
      <circle cx="15" cy="12" r="2" fill="var(--bg, #fff)" />
      <circle cx="7" cy="17" r="2" fill="var(--bg, #fff)" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8.5 5L12 13 3.5 8 12 3z" />
      <path d="m3.5 12.5 8.5 5 8.5-5" />
    </>
  ),
  'badge-check': (
    <>
      <path d="M12 2.5l2.6 2 3.4-.4.5 3.4 2.8 2-1.9 2.9 1.9 2.9-2.8 2-.5 3.4-3.4-.4-2.6 2-2.6-2-3.4.4-.5-3.4-2.8-2 1.9-2.9L2.7 9.5l.5-3.4 3.4.4 2.6-2z" />
      <path d="m9 12 2 2 4-4.5" />
    </>
  ),
  'life-buoy': (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="m5.6 5.6 4.2 4.2M18.4 5.6l-4.2 4.2M5.6 18.4l4.2-4.2M18.4 18.4l-4.2-4.2" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M9.5 18h5M10.5 21h3" />
      <path d="M12 3a6 6 0 0 1 3.4 10.9c-.7.5-1.4 1.3-1.4 2.1h-4c0-.8-.7-1.6-1.4-2.1A6 6 0 0 1 12 3z" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9 13.5 7.3 21l4.7-2.6L16.7 21 15 13.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4" />
      <path d="M17.5 14a6.5 6.5 0 0 1 4 6" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.9-3" />
      <path d="M4 13a8 8 0 0 0 14.9 3" />
      <path d="M20 4.5v4h-4" />
      <path d="M4 19.5v-4h4" />
    </>
  ),
  leaf: (
    <>
      <path d="M5.5 20C5.5 12 11 5.5 19.5 5.5c0 8-5.5 14.5-14 14.5z" />
      <path d="M5.5 20c2.5-6.5 7-9.5 11.5-11.5" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3.5v16" />
      <path d="M8 21h8" />
      <path d="M12 3.5 6.5 10h11L12 3.5z" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.5 18a8.5 8.5 0 1 1 15 0" />
      <path d="m13.5 13 3-3" />
      <path d="M12 14.5h.01" />
    </>
  ),
  smartphone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  elevator: (
    <>
      <rect x="7" y="3.5" width="10" height="17" rx="1.5" />
      <path d="M12 7v2.5M10.5 7h3" />
      <circle cx="12" cy="13" r="1.3" />
      <circle cx="12" cy="16.5" r="1.3" />
    </>
  ),
  wrench: (
    <>
      <path d="M20.5 7a4.5 4.5 0 0 1-6.1 4.2L8 17.6a2.2 2.2 0 1 1-3.1-3.1l6.4-6.4A4.5 4.5 0 0 1 15.7 2l-2.6 2.6 3.3 3.3 2.6-2.6A4.5 4.5 0 0 1 20.5 7z" />
    </>
  ),
  cog: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.5 3.8 5.7 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z" />
    </>
  ),
  'message-square': (
    <>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

/** Filled WhatsApp glyph, rendered in currentColor (buttons apply their own brand color). */
export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.7 13.2c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1a13.4 13.4 0 0 1-4.7-3 16.8 16.8 0 0 1-1.7-2.1 4.6 4.6 0 0 1-.7-2.4c0-.7.4-1.3.9-1.6.2-.1.4-.2.5-.2h.4c.2 0 .4 0 .6.4l.8 2c.1.2.1.4 0 .6l-.4.6-.5.5c-.1.1-.2.3-.1.5.4.7 1.1 1.5 1.9 2 .3.2.5.2.7 0l.6-.7c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.1.1.5 0 .9z" />
    </svg>
  );
}

/** Filled shield-check icon for verified certifications. */
export function ShieldCheckIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 2.5 5 5.3v6c0 4.6 3 7.9 7 9.4 4-1.5 7-4.8 7-9.4v-6l-7-2.8z" />
      <path d="m9 11.5 2 2 4-4" />
    </svg>
  );
}

