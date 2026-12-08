interface LogoProps {
  /** 'dark' = navy text on light backgrounds (header), 'light' = white text on navy (footer). */
  variant?: 'dark' | 'light';
}

export default function Logo({ variant = 'dark' }: LogoProps) {
  const nameColor = variant === 'light' ? '#FFFFFF' : '#0B1B3D';
  const subColor = variant === 'light' ? 'rgba(255,255,255,0.65)' : '#5B6B84';

  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <rect width="48" height="48" rx="10" fill="#0B1B3D" />
        <rect x="11" y="9" width="4" height="30" rx="2" fill="#27406E" />
        <rect x="33" y="9" width="4" height="30" rx="2" fill="#27406E" />
        <rect x="18" y="22" width="12" height="19" rx="2" fill="#FFFFFF" />
        <rect x="18" y="22" width="12" height="5" rx="2" fill="#F97316" />
        <rect x="21" y="33" width="6" height="2" rx="1" fill="#0B1B3D" opacity="0.3" />
        <rect x="21" y="28.5" width="6" height="2" rx="1" fill="#0B1B3D" opacity="0.18" />
        <path
          d="M24 2.5v5"
          stroke="#F97316"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0"
        />
      </svg>
      <span className="logo-text">
        <span className="logo-name" style={{ color: nameColor }}>
          MTB <em>LIFTS</em>
        </span>
        <span className="logo-sub" style={{ color: subColor }}>
          Private Limited
        </span>
      </span>
    </span>
  );
}
