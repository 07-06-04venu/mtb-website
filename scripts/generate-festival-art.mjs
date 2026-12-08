/**
 * Festival artwork generator — MTB Lifts premium festival poster system.
 *
 * Generates the festival-specific poster SVGs under `public/festival/<id>/`.
 * This is a build-time design tool (no runtime dependency). Run:
 *   node scripts/generate-festival-art.mjs
 *
 * Design system:
 *  - Shared: premium elevator (the MTB product), MTB navy/orange brand palette,
 *    generous whitespace, restrained decoration, MTB wordmark footer.
 *  - Variable: every festival gets its own composition, background treatment,
 *    and culturally appropriate elements. No single generic template.
 *
 * Each festival emits `desktop.svg` (600x800) and `mobile.svg` (420x620).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'festival');

/* MTB brand palette */
const NAVY = '#0b1b3d';
const NAVY_2 = '#10264f';
const NAVY_3 = '#16335f';
const ORANGE = '#f97316';
const ORANGE_D = '#ea580c';
const GOLD = '#fbbf24';
const WHITE = '#ffffff';
const SOFT = '#f6f8fb';

/* ── Shared SVG fragment builders ─────────────────────────────────────── */

/** Premium elevator (MTB product anchor) centred in a local 200x500 box. */
function elevator({ x = 0, y = 0, w = 200, h = 500, frame = NAVY, inner = NAVY_2, trim = ORANGE }) {
  const rx = w * 0.11;
  const pad = w * 0.09;
  const iw = w - pad * 2;
  const ih = h - pad * 2;
  return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${frame}"/>
    <rect x="${x + pad}" y="${y + pad}" width="${iw}" height="${ih}" rx="${rx - 4}" fill="${inner}"/>
    <rect x="${x + pad + iw * 0.08}" y="${y + pad + ih * 0.06}" width="${iw * 0.84}" height="${ih * 0.82}" rx="${rx - 8}" fill="url(#glass)"/>
    <line x1="${x + w / 2}" y1="${y + pad}" x2="${x + w / 2}" y2="${y + pad + ih}" stroke="${trim}" stroke-width="${w * 0.016}" opacity="0.85"/>
    <circle cx="${x + w / 2}" cy="${y + pad * 0.42}" r="${w * 0.038}" fill="${trim}"/>
    <rect x="${x + w * 0.18}" y="${y + h * 0.28}" width="${w * 0.22}" height="${h * 0.052}" rx="${w * 0.022}" fill="${WHITE}" opacity="0.9"/>
    <rect x="${x + w * 0.60}" y="${y + h * 0.28}" width="${w * 0.22}" height="${h * 0.052}" rx="${w * 0.022}" fill="${WHITE}" opacity="0.5"/>
    <rect x="${x + w * 0.18}" y="${y + h * 0.50}" width="${w * 0.22}" height="${h * 0.052}" rx="${w * 0.022}" fill="${WHITE}" opacity="0.5"/>
    <rect x="${x + w * 0.60}" y="${y + h * 0.50}" width="${w * 0.22}" height="${h * 0.052}" rx="${w * 0.022}" fill="${WHITE}" opacity="0.9"/>
    <rect x="${x + w * 0.18}" y="${y + h * 0.72}" width="${w * 0.22}" height="${h * 0.052}" rx="${w * 0.022}" fill="${WHITE}" opacity="0.9"/>
    <rect x="${x + w * 0.60}" y="${y + h * 0.72}" width="${w * 0.22}" height="${h * 0.052}" rx="${w * 0.022}" fill="${WHITE}" opacity="0.5"/>
  </g>`;
}

/** Ashoka Chakra with 24 spokes. */
function chakra(cx, cy, r, color = '#138808', sw = 4, opacity = 0.85) {
  const spokes = [];
  for (let i = 0; i < 24; i += 1) {
    const a = (i * Math.PI * 2) / 24;
    spokes.push(
      `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.sin(a)).toFixed(1)}" y2="${(cy - r * Math.cos(a)).toFixed(1)}" stroke="${color}" stroke-width="${(sw * 0.6).toFixed(1)}" opacity="0.55"/>`,
    );
  }
  return `
  <g opacity="${opacity}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}"/>
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.16).toFixed(1)}" fill="${color}"/>
    ${spokes.join('\n')}
  </g>`;
}

/** Diya (oil lamp). */
function diya(cx, cy, s = 1, main = ORANGE) {
  return `
  <g transform="translate(${cx} ${cy}) scale(${s})" opacity="0.95">
    <path d="M-24 12 Q0 36 24 12 Z" fill="${main}"/>
    <ellipse cx="0" cy="12" rx="24" ry="6" fill="${ORANGE_D}"/>
    <path d="M0 -10 Q9 6 0 16 Q-9 6 0 -10 Z" fill="#ffd9a0"/>
    <circle cx="0" cy="0" r="4" fill="#fff3d6"/>
  </g>`;
}

/** Subtle geometric rangoli. */
function rangoli(cx, cy, r, c1 = ORANGE, c2 = GOLD, n = 8, opacity = 0.7) {
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const a = (i * Math.PI * 2) / n;
    const px = cx + r * Math.sin(a);
    const py = cy - r * Math.cos(a);
    out += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(r * 0.2).toFixed(1)}" ry="${(r * 0.46).toFixed(1)}" fill="${i % 2 ? c1 : c2}" opacity="0.55" transform="rotate(${(i * 360) / n} ${px.toFixed(1)} ${py.toFixed(1)})"/>`;
  }
  return `<g opacity="${opacity}">${out}<circle cx="${cx}" cy="${cy}" r="${(r * 0.3).toFixed(1)}" fill="none" stroke="${c1}" stroke-width="2"/></g>`;
}

/** Kite (Sankranti). */
function kite(cx, cy, s, fill) {
  return `
  <g transform="translate(${cx} ${cy}) scale(${s})" opacity="0.9">
    <path d="M0 -30 L20 0 L0 30 L-20 0 Z" fill="${fill}"/>
    <path d="M0 -30 L0 30 M-20 0 L20 0" stroke="${WHITE}" stroke-width="2.4" opacity="0.75"/>
    <path d="M0 30 Q7 48 -4 64 Q10 56 3 76" fill="none" stroke="${fill}" stroke-width="2" opacity="0.7"/>
  </g>`;
}

/** Lotus — respectful, minimal Ganesh-inspired motif. */
function lotus(cx, cy, r, c = GOLD) {
  let petals = '';
  for (let i = -2; i <= 2; i += 1) {
    const a = (i * 26 * Math.PI) / 180;
    const px = cx + Math.sin(a) * r * 0.55;
    const py = cy - Math.cos(a) * r * 0.55;
    petals += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(r * 0.2).toFixed(1)}" ry="${(r * 0.6).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.6" transform="rotate(${(i * 26).toFixed(0)} ${cx} ${cy})"/>`;
  }
  return `
  <g opacity="0.95">
    ${petals}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.18).toFixed(1)}" fill="${c}"/>
  </g>`;
}

/** Crescent moon (Eid). */
function crescent(cx, cy, r, c = GOLD) {
  return `
  <g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>
    <circle cx="${(cx + r * 0.5).toFixed(1)}" cy="${(cy - r * 0.3).toFixed(1)}" r="${(r * 0.82).toFixed(1)}" fill="url(#night)"/>
  </g>`;
}

/** Four-point star. */
function star(cx, cy, r, c = GOLD) {
  return `<path d="M${cx} ${(cy - r).toFixed(1)} L${(cx + r * 0.28).toFixed(1)} ${(cy - r * 0.28).toFixed(1)} L${(cx + r).toFixed(1)} ${cy} L${(cx + r * 0.28).toFixed(1)} ${(cy + r * 0.28).toFixed(1)} L${cx} ${(cy + r).toFixed(1)} L${(cx - r * 0.28).toFixed(1)} ${(cy + r * 0.28).toFixed(1)} L${(cx - r).toFixed(1)} ${cy} L${(cx - r * 0.28).toFixed(1)} ${(cy - r * 0.28).toFixed(1)} Z" fill="${c}"/>`;
}

/** Sprout / new-beginnings motif (Ugadi). */
function sprout(cx, cy, s, c1 = '#16a34a', c2 = '#4ade80') {
  return `
  <g transform="translate(${cx} ${cy}) scale(${s})" opacity="0.9">
    <path d="M0 26 Q-14 12 0 -8" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M0 26 Q14 14 0 -2" fill="none" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="0" cy="26" r="3" fill="${c1}"/>
  </g>`;
}

function glow(cx, cy, r, color, opacity = 0.12) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
}

function dot(cx, cy, r, color, opacity = 0.5) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
}

/** MTB wordmark footer. */
function footer(W, H, dark = false) {
  const y1 = H - 34;
  const y2 = H - 16;
  const y3 = H - 2;
  const color = dark ? WHITE : NAVY;
  const muted = dark ? 'rgba(255,255,255,0.6)' : 'rgba(11,27,61,0.55)';
  return `
  <g font-family="Inter, 'Segoe UI', system-ui, sans-serif">
    <rect x="${W / 2 - 64}" y="${y1 - 8}" width="128" height="2" fill="${ORANGE}"/>
    <text x="${W / 2}" y="${y2}" text-anchor="middle" font-size="17" font-weight="800" letter-spacing="4" fill="${color}">MTB LIFTS</text>
    <text x="${W / 2}" y="${y3}" text-anchor="middle" font-size="8.5" letter-spacing="3" fill="${muted}">PRIVATE LIMITED · ELEVATORS & ESCALATORS</text>
  </g>`;
}

function wrap(content, W, H, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
${defs}
  </defs>
${content}
</svg>
`;
}

const DEFS_LIGHT = `
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="${SOFT}"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="rgba(255,255,255,0.92)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.35)"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#fff4e8"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>`;

const DEFS_NAVY = `
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_3}"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="rgba(255,255,255,0.94)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.38)"/>
    </linearGradient>
    <radialGradient id="warm" cx="50%" cy="46%" r="62%">
      <stop offset="0%" stop-color="rgba(249,115,22,0.22)"/>
      <stop offset="100%" stop-color="rgba(249,115,22,0)"/>
    </radialGradient>`;