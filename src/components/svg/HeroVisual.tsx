/**
 * Original dark-navy hero illustration: a high-rise elevator scene with a
 * gently travelling car. Motion is CSS-driven and disabled for
 * prefers-reduced-motion.
 */

const NAVY = '#0B1B3D';
const NAVY_SOFT = '#13264D';
const LINE = 'rgba(255,255,255,0.16)';
const ORANGE = '#F97316';

export default function HeroVisual() {
  return (
    <svg
      viewBox="0 0 480 560"
      role="img"
      aria-label="Illustration of an MTB Lifts elevator travelling inside a modern building"
      className="hero-visual"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hv-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E2147" />
          <stop offset="1" stopColor="#081126" />
        </linearGradient>
        <pattern id="hv-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
        <linearGradient id="hv-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F97316" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F97316" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="480" height="560" rx="26" fill="url(#hv-bg)" />
      <rect width="480" height="560" rx="26" fill="url(#hv-grid)" />
      <circle cx="420" cy="110" r="180" fill="url(#hv-glow)" />

      {/* tower outline */}
      <rect x="96" y="64" width="288" height="436" rx="6" fill="none" stroke={LINE} strokeWidth="2" />
      <rect x="96" y="64" width="288" height="12" fill={ORANGE} opacity="0.9" />

      {/* windows */}
      {Array.from({ length: 5 }, (_, i) => i).map(i => (
        <g key={i}>
          <rect x="128" y={104 + i * 74} width="26" height="38" rx="2" fill={NAVY_SOFT} stroke={LINE} />
          <rect x="170" y={104 + i * 74} width="26" height="38" rx="2" fill={NAVY_SOFT} stroke={LINE} />
          <rect x="284" y={104 + i * 74} width="26" height="38" rx="2" fill={NAVY_SOFT} stroke={LINE} />
          <rect x="326" y={104 + i * 74} width="26" height="38" rx="2" fill={NAVY_SOFT} stroke={LINE} />
          <rect x="222" y={104 + i * 74} width="36" height="38" rx="2" fill={NAVY_SOFT} stroke={LINE} strokeDasharray="3 3" />
        </g>
      ))}

      {/* shaft */}
      <rect x="214" y="64" width="52" height="436" fill="rgba(255,255,255,0.03)" />
      <line x1="214" y1="64" x2="214" y2="500" stroke={LINE} strokeWidth="2" />
      <line x1="266" y1="64" x2="266" y2="500" stroke={LINE} strokeWidth="2" />
      <rect x="220" y="62" width="5" height="440" rx="2" fill="rgba(255,255,255,0.3)" />
      <rect x="255" y="62" width="5" height="440" rx="2" fill="rgba(255,255,255,0.3)" />

      {/* travelling car */}
      <g className="hv-car">
        <rect x="216" y="252" width="48" height="150" rx="6" fill="#FFFFFF" />
        <path d="M216 258v-6h48l-7 6z" fill={ORANGE} />
        <line x1="240" y1="262" x2="240" y2="398" stroke={NAVY} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.25" />
        <rect x="226" y="278" width="10" height="16" rx="2" fill="#EAF0F8" stroke="rgba(11,27,61,0.3)" />
        <rect x="244" y="278" width="10" height="16" rx="2" fill="#EAF0F8" stroke="rgba(11,27,61,0.3)" />
        <rect x="224" y="330" width="32" height="34" rx="3" fill="#F2F5FA" stroke="rgba(11,27,61,0.3)" />
        <circle cx="240" cy="347" r="2.5" fill={ORANGE} />
        <rect x="220" y="402" width="40" height="5" rx="2" fill={NAVY} opacity="0.35" />
      </g>
      <line x1="216" y1="408" x2="264" y2="408" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" />

      {/* floor labels */}
      {[0, 1, 2, 3, 4].map(i => (
        <text
          key={i}
          x={i === 4 ? 76 : 80}
          y={140 + i * 74}
          textAnchor="end"
          fontSize="15"
          fontWeight="700"
          fill="rgba(255,255,255,0.55)"
          fontFamily="system-ui, sans-serif"
        >
          {5 - i}
        </text>
      ))}

      {/* chips */}
      <g transform="translate(24 28)">
        <rect width="112" height="34" rx="17" fill="rgba(255,255,255,0.08)" stroke={LINE} />
        <text x="56" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">
          Est. 2006
        </text>
      </g>
      <g transform="translate(24 552)">
        <rect width="150" height="34" rx="17" fill={ORANGE} />
        <text x="75" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B1B3D" fontFamily="system-ui, sans-serif">
          24×7 Support
        </text>
      </g>
      <g transform="translate(296 552)">
        <rect width="160" height="34" rx="17" fill="rgba(255,255,255,0.08)" stroke={LINE} />
        <text x="80" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">
          IoT Enabled
        </text>
      </g>
    </svg>
  );
}
