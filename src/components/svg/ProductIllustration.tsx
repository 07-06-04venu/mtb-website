import type { ReactNode } from 'react';
import type { IllustrationVariant } from '../../data/products';

/**
 * Original SVG "elevator scene" used for each product family.
 * A single shared composition (building floors + shaft + car) with
 * variant-specific engineering details. Lightweight, scalable, no raster assets.
 */

const NAVY = '#0B1B3D';
const NAVY_40 = 'rgba(11,27,61,0.4)';
const NAVY_LINE = '#C7D2E0';
const ORANGE = '#F97316';

const labels: Record<IllustrationVariant, string> = {
  home: 'Home lift in a residential building',
  belt: 'Belt-driven home lift with belt-drive unit',
  mrl: 'Machine room-less elevator with compact top unit',
  hospital: 'Hospital lift with medical marking',
  goods: 'Goods lift with cargo loading',
  hydraulic: 'Hydraulic lift with piston cylinder',
  capsule: 'Capsule lift with panoramic glass cabin',
};

interface Props {
  variant: IllustrationVariant;
  className?: string;
}

const variantExtras: Record<IllustrationVariant, ReactNode> = {
  home: (
    <g>
      <rect x="84" y="150" width="22" height="18" rx="2" fill="#DBE4F0" stroke={NAVY_LINE} />
      <path d="M88 158h14M95 151v14" stroke="#94A3B8" />
    </g>
  ),
  belt: (
    <g>
      <circle cx="210" cy="86" r="11" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <circle cx="210" cy="86" r="3.5" fill={ORANGE} />
      <path d="M202 93v56M218 93v56" stroke={NAVY} strokeWidth="2.5" />
      <rect x="188" y="60" width="44" height="16" rx="4" fill={ORANGE} />
    </g>
  ),
  mrl: (
    <g>
      <rect x="186" y="62" width="48" height="22" rx="4" fill="#E4EAF3" stroke={NAVY} strokeWidth="1.5" />
      <rect x="196" y="67" width="16" height="8" rx="2" fill={NAVY} />
      <path d="M200 62v-6M210 62v-6" stroke={NAVY_LINE} strokeWidth="2" />
    </g>
  ),
  hospital: (
    <g>
      <rect x="196" y="244" width="12" height="4" rx="1" fill={ORANGE} />
      <rect x="200" y="240" width="4" height="12" rx="1" fill={ORANGE} />
      <rect x="196" y="252" width="12" height="4" rx="1" fill={ORANGE} />
    </g>
  ),
  goods: (
    <g>
      <rect x="191" y="260" width="38" height="26" rx="2" fill="#FFE3C7" stroke={ORANGE} strokeWidth="1.5" />
      <path d="M199 268h22M199 276h22" stroke={ORANGE} strokeWidth="1.5" />
      <path d="M183 336h54l-6 8h-42z" fill="#FFD9A8" stroke={ORANGE} strokeWidth="1" />
    </g>
  ),
  hydraulic: (
    <g>
      <rect x="252" y="220" width="18" height="196" rx="4" fill="#E4EAF3" stroke={NAVY} strokeWidth="1.5" />
      <rect x="258" y="96" width="6" height="128" fill={NAVY_40} />
      <rect x="254" y="208" width="14" height="10" rx="2" fill={ORANGE} />
      <circle cx="261" cy="318" r="4" fill="#fff" stroke={NAVY_40} />
    </g>
  ),
  capsule: (
    <g>
      <path d="M176 200h68v146h-68z" fill="#fff" opacity="0.25" />
      <path d="M184 208l46 130" stroke="#fff" strokeWidth="2" opacity="0.55" />
      <rect x="196" y="240" width="12" height="3" rx="1.5" fill={NAVY_40} />
      <rect x="196" y="248" width="12" height="3" rx="1.5" fill={NAVY_40} />
      <rect x="196" y="256" width="12" height="3" rx="1.5" fill={NAVY_40} />
    </g>
  ),
};
export default function ProductIllustration({ variant, className }: Props) {
  const isCapsule = variant === 'capsule';

  return (
    <svg
      viewBox="0 0 420 470"
      role="img"
      aria-label={labels[variant]}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="il-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F9FC" />
          <stop offset="1" stopColor="#EAF0F8" />
        </linearGradient>
        <pattern id="il-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0v28" fill="none" stroke="#D7E0EC" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="420" height="470" rx="18" fill="url(#il-bg)" />
      <rect width="420" height="470" rx="18" fill="url(#il-grid)" opacity="0.6" />

      {/* floor slabs */}
      {[96, 166, 236, 306, 376].map(y => (
        <g key={y}>
          <rect x="60" y={y} width="300" height="6" rx="2" fill="#fff" stroke={NAVY_LINE} />
          <text
            x="52"
            y={y + 13}
            textAnchor="end"
            fontSize="13"
            fontWeight="600"
            fill={NAVY_40}
            fontFamily="system-ui, sans-serif"
          >
            {y === 376 ? 'G' : `${Math.round((376 - y) / 70)}`}
          </text>
        </g>
      ))}

      {/* building silhouette */}
      <rect x="60" y="86" width="300" height="350" rx="4" fill="none" stroke={NAVY_LINE} strokeWidth="2" />
      <rect x="92" y="106" width="22" height="46" rx="2" fill="#fff" stroke={NAVY_LINE} />
      <rect x="306" y="106" width="22" height="46" rx="2" fill="#fff" stroke={NAVY_LINE} />
      <rect x="92" y="172" width="22" height="46" rx="2" fill="#fff" stroke={NAVY_LINE} />
      <rect x="306" y="172" width="22" height="46" rx="2" fill="#fff" stroke={NAVY_LINE} />
      <rect x="92" y="316" width="22" height="46" rx="2" fill="#fff" stroke={NAVY_LINE} />
      <rect x="306" y="316" width="22" height="46" rx="2" fill="#fff" stroke={NAVY_LINE} />

      {/* shaft */}
      <rect x="176" y="86" width="68" height="330" fill="#fff" opacity="0.5" />
      <line x1="176" y1="86" x2="176" y2="416" stroke={NAVY_LINE} strokeWidth="2" />
      <line x1="244" y1="86" x2="244" y2="416" stroke={NAVY_LINE} strokeWidth="2" />

      {/* guide rails */}
      <rect x="180" y="84" width="5" height="336" rx="2" fill="#9FB0C8" />
      <rect x="235" y="84" width="5" height="336" rx="2" fill="#9FB0C8" />

      {/* car */}
      <g className={variant === 'capsule' ? 'il-car il-car-capsule' : 'il-car'}>
        <rect
          x={isCapsule ? 176 : 180}
          y="206"
          width={isCapsule ? 68 : 60}
          height={isCapsule ? 150 : 142}
          rx="6"
          fill="#fff"
          stroke={NAVY}
          strokeWidth="2.5"
        />
        <path d={`M${isCapsule ? 176 : 180} 212v-6h${isCapsule ? 68 : 60}l-7 6z`} fill={ORANGE} />
        <line x1="210" y1="218" x2="210" y2="352" stroke={NAVY_40} strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="186" y="228" width="11" height="15" rx="2" fill="#EAF0F8" stroke={NAVY_40} />
        <rect x="223" y="228" width="11" height="15" rx="2" fill="#EAF0F8" stroke={NAVY_40} />
        {variantExtras[variant]}
        <rect x="186" y="356" width="48" height="4" rx="2" fill={NAVY_40} opacity="0.5" />
      </g>

      {/* pit */}
      <rect x="176" y="412" width="68" height="6" rx="2" fill={NAVY_40} opacity="0.35" />
      <rect x="176" y="436" width="68" height="6" rx="2" fill={NAVY_40} opacity="0.2" />

      {/* label chip */}
      <g transform="translate(286 420)">
        <rect width="120" height="34" rx="17" fill={NAVY} />
        <text x="60" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">
          {chipLabel(variant)}
        </text>
      </g>
    </svg>
  );
}

function chipLabel(variant: IllustrationVariant): string {
  const map: Record<IllustrationVariant, string> = {
    home: 'Home Lift',
    belt: 'Belt Drive',
    mrl: 'MRL',
    hospital: 'Hospital',
    goods: 'Goods',
    hydraulic: 'Hydraulic',
    capsule: 'Capsule',
  };
  return map[variant];
}

