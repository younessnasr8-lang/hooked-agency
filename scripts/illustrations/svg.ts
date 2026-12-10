/**
 * Compositions SVG des illustrations Hooked Agency (identité : Midnight #0B0B2B, Hooked Blue #333498,
 * Electric Violet #6236F5, Lavande #EDE9FF, ruban infini, cartes en verre, interfaces abstraites).
 * Aucune donnée chiffrée, aucun texte (images valables en FR / EN / AR), aucune marque tierce.
 * Déterministe : même slug → même image.
 */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as Lucide from 'lucide-react'

export const W = 1600
export const H = 900
const C = { night: '#0B0B2B', blue: '#333498', violet: '#6236F5', violetL: '#7B5CFF', lilac: '#B9A6FF', lav: '#EDE9FF', ice: '#F7F8FC' }
const RIBBON = 'M200 100c-28-38-50-56-80-56a56 56 0 0 0 0 112c30 0 52-18 80-56s50-56 80-56a56 56 0 0 1 0 112c-30 0-52-18-80-56z'

export function rng(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h += 0x6d2b79f5
    let t = h
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Icône lucide en SVG imbriqué (contour). */
export function icon(name: string, x: number, y: number, size: number, color = '#fff', stroke = 1.6) {
  const Cmp = (Lucide as unknown as Record<string, any>)[name] ?? Lucide.Sparkles
  const svg = renderToStaticMarkup(createElement(Cmp, { size, color, strokeWidth: stroke, absoluteStrokeWidth: false }))
  return svg.replace('<svg ', `<svg x="${x}" y="${y}" `)
}

const glass = (x: number, y: number, w: number, h: number, r = 28, o = 0.12, id = 'gl') =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${id})" fill-opacity="${o * 6}" stroke="#fff" stroke-opacity=".32" stroke-width="2"/>` +
  `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${(h - 4) * 0.45}" rx="${r - 2}" fill="#fff" fill-opacity=".06"/></g>`

const defs = (extra = '') => `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.night}"/><stop offset=".55" stop-color="#17125a"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
  <linearGradient id="bgL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.ice}"/><stop offset=".6" stop-color="${C.lav}"/><stop offset="1" stop-color="#d9d0ff"/></linearGradient>
  <linearGradient id="rib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.lilac}"/><stop offset=".45" stop-color="${C.violetL}"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient>
  <linearGradient id="glV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.violetL}" stop-opacity=".9"/><stop offset="1" stop-color="${C.blue}" stop-opacity=".9"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.violet}" stop-opacity=".75"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
  <radialGradient id="glowL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.lilac}" stop-opacity=".9"/><stop offset="1" stop-color="${C.lilac}" stop-opacity="0"/></radialGradient>
  <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="40"/></filter>
  <filter id="shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#0B0B2B" flood-opacity=".45"/></filter>
  ${extra}
</defs>`

const grid = (light = false) => {
  let g = ''
  for (let x = 0; x <= W; x += 64) g += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`
  for (let y = 0; y <= H; y += 64) g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`
  return `<g stroke="${light ? C.blue : '#fff'}" stroke-opacity="${light ? 0.06 : 0.07}" stroke-width="1">${g}</g>`
}

const ribbon = (cx: number, cy: number, scale: number, rot: number, opacity = 1) => {
  const tr = `translate(${cx} ${cy}) rotate(${rot}) scale(${scale}) translate(-200 -100)`
  return `<g transform="${tr}" opacity="${opacity}">
  <path d="${RIBBON}" fill="none" stroke="${C.violetL}" stroke-width="34" opacity=".55" filter="url(#blur)"/>
  <path d="${RIBBON}" fill="none" stroke="url(#rib)" stroke-width="26" stroke-linecap="round"/>
  <path d="${RIBBON}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round" transform="translate(0 -6)"/>
</g>`
}

/* ------------------------------- Widgets abstraits ------------------------------- */
type Widget = 'bars' | 'line' | 'search' | 'play' | 'chat' | 'cart' | 'palette' | 'flow' | 'map' | 'browser'
function widget(kind: Widget, x: number, y: number, light = false): string {
  const fg = light ? C.violet : '#fff'
  const soft = light ? C.blue : '#fff'
  const card = light
    ? `<rect x="${x}" y="${y}" width="300" height="200" rx="26" fill="#fff" fill-opacity=".85" stroke="${C.violet}" stroke-opacity=".18" stroke-width="2"/>`
    : glass(x, y, 300, 200, 26)
  let inner = ''
  switch (kind) {
    case 'bars':
      inner = [0, 1, 2, 3, 4].map((i) => `<rect x="${x + 44 + i * 46}" y="${y + 150 - (30 + i * 22)}" width="28" height="${30 + i * 22}" rx="8" fill="${i === 4 ? C.violetL : fg}" fill-opacity="${i === 4 ? 1 : 0.55}"/>`).join('')
      break
    case 'line':
      inner = `<polyline points="${x + 40},${y + 150} ${x + 100},${y + 120} ${x + 150},${y + 132} ${x + 205},${y + 84} ${x + 258},${y + 52}" fill="none" stroke="${C.violetL}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M${x + 238} ${y + 48} L${x + 262} ${y + 48} L${x + 262} ${y + 72}" fill="none" stroke="${C.violetL}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<line x1="${x + 40}" y1="${y + 168}" x2="${x + 262}" y2="${y + 168}" stroke="${soft}" stroke-opacity=".3" stroke-width="3"/>`
      break
    case 'search':
      inner = `<rect x="${x + 30}" y="${y + 34}" width="240" height="44" rx="22" fill="${light ? C.lav : '#fff'}" fill-opacity="${light ? 1 : 0.18}"/>` +
        icon('Search', x + 44, y + 44, 24, fg, 2.2) +
        `<rect x="${x + 80}" y="${y + 52}" width="120" height="8" rx="4" fill="${fg}" fill-opacity=".55"/>` +
        [0, 1, 2].map((i) => `<rect x="${x + 34}" y="${y + 100 + i * 26}" width="${200 - i * 40}" height="10" rx="5" fill="${i === 0 ? C.violetL : soft}" fill-opacity="${i === 0 ? 1 : 0.35}"/>`).join('')
      break
    case 'play':
      inner = `<rect x="${x + 30}" y="${y + 28}" width="240" height="144" rx="18" fill="${C.violet}" fill-opacity=".55"/>` +
        `<circle cx="${x + 150}" cy="${y + 100}" r="34" fill="#fff" fill-opacity=".9"/><path d="M${x + 140} ${y + 82} L${x + 168} ${y + 100} L${x + 140} ${y + 118} Z" fill="${C.violet}"/>`
      break
    case 'chat':
      inner = `<rect x="${x + 30}" y="${y + 34}" width="170" height="52" rx="22" fill="${soft}" fill-opacity=".22"/>` +
        `<rect x="${x + 100}" y="${y + 104}" width="170" height="52" rx="22" fill="${C.violetL}"/>` +
        [0, 1].map((i) => `<rect x="${x + 50}" y="${y + 52 + i * 16}" width="${120 - i * 40}" height="7" rx="3.5" fill="${fg}" fill-opacity=".6"/>`).join('') +
        [0, 1].map((i) => `<rect x="${x + 120}" y="${y + 122 + i * 16}" width="${120 - i * 50}" height="7" rx="3.5" fill="#fff" fill-opacity=".9"/>`).join('')
      break
    case 'cart':
      inner = `<rect x="${x + 30}" y="${y + 28}" width="110" height="110" rx="16" fill="${C.violet}" fill-opacity=".5"/>` + icon('ShoppingBag', x + 61, y + 59, 48, '#fff', 1.8) +
        `<rect x="${x + 160}" y="${y + 40}" width="100" height="10" rx="5" fill="${fg}" fill-opacity=".6"/><rect x="${x + 160}" y="${y + 62}" width="70" height="10" rx="5" fill="${fg}" fill-opacity=".35"/>` +
        `<rect x="${x + 160}" y="${y + 110}" width="100" height="32" rx="16" fill="${C.violetL}"/>`
      break
    case 'palette':
      inner = [C.night, C.blue, C.violet, C.lilac, C.lav].map((c, i) => `<circle cx="${x + 58 + i * 46}" cy="${y + 84}" r="24" fill="${c}" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`).join('') +
        `<rect x="${x + 40}" y="${y + 132}" width="220" height="10" rx="5" fill="${soft}" fill-opacity=".35"/>`
      break
    case 'flow':
      inner = `<path d="M${x + 70} ${y + 100} C ${x + 120} ${y + 40}, ${x + 180} ${y + 160}, ${x + 230} ${y + 100}" fill="none" stroke="${soft}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="10 8"/>` +
        [[x + 70, y + 100], [x + 150, y + 100], [x + 230, y + 100]].map(([cx, cy], i) => `<circle cx="${cx}" cy="${cy}" r="${i === 1 ? 30 : 24}" fill="${i === 1 ? C.violetL : soft}" fill-opacity="${i === 1 ? 1 : 0.3}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`).join('')
      break
    case 'map':
      inner = `<circle cx="${x + 150}" cy="${y + 100}" r="70" fill="none" stroke="${soft}" stroke-opacity=".25" stroke-width="3" stroke-dasharray="6 8"/>` +
        `<circle cx="${x + 150}" cy="${y + 100}" r="40" fill="${C.violetL}" fill-opacity=".35"/>` + icon('MapPin', x + 126, y + 74, 48, fg, 2)
      break
    case 'browser':
      inner = `<rect x="${x + 24}" y="${y + 24}" width="252" height="152" rx="14" fill="${soft}" fill-opacity=".12"/>` +
        [0, 1, 2].map((i) => `<circle cx="${x + 44 + i * 16}" cy="${y + 42}" r="5" fill="${soft}" fill-opacity=".5"/>`).join('') +
        `<rect x="${x + 40}" y="${y + 64}" width="130" height="14" rx="7" fill="${fg}" fill-opacity=".7"/><rect x="${x + 40}" y="${y + 88}" width="180" height="8" rx="4" fill="${soft}" fill-opacity=".4"/>` +
        `<rect x="${x + 40}" y="${y + 124}" width="92" height="30" rx="15" fill="${C.violetL}"/><rect x="${x + 186}" y="${y + 64}" width="70" height="92" rx="10" fill="${C.violet}" fill-opacity=".5"/>`
      break
  }
  return `<g filter="url(#shadow)">${card}</g>${inner}`
}

export const WIDGETS_BY_CATEGORY: Record<string, Widget[]> = {
  strategy: ['line', 'flow'],
  seo: ['search', 'map'],
  ads: ['bars', 'line'],
  social: ['chat', 'play'],
  web: ['browser', 'cart'],
  brand: ['palette', 'play'],
  ai: ['flow', 'chat'],
}

/* ------------------------------- Service ------------------------------- */
export function serviceSVG(o: { seed: string; icon: string; chips: string[]; category: string }) {
  const r = rng(o.seed)
  const rot = -14 + r() * 28
  const cx = 1010 + (r() - 0.5) * 60
  const cy = 470 + (r() - 0.5) * 40
  const [w1, w2] = WIDGETS_BY_CATEGORY[o.category] ?? ['line', 'flow']
  const slots = [
    [cx - 430, cy - 300],
    [cx + 250, cy - 330],
    [cx + 320, cy + 120],
    [cx - 470, cy + 160],
  ].sort(() => r() - 0.5)
  const chips = o.chips.slice(0, 3).map((ic, i) => {
    const [x, y] = slots[i]
    return `<g filter="url(#shadow)">${glass(x, y, 150, 150, 34)}</g>` + icon(ic, x + 43, y + 43, 64, '#fff', 1.6)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="${cx}" cy="${cy}" r="520" fill="url(#glow)" filter="url(#soft)"/>
<circle cx="${cx + 420 * (r() - 0.3)}" cy="${120 + r() * 120}" r="260" fill="url(#glowL)" opacity=".35" filter="url(#soft)"/>
${grid()}
${ribbon(cx, cy + 40, 2.35, rot, 0.95)}
${widget(w1, cx - 610 + r() * 40, cy - 40 + r() * 40)}
${widget(w2, cx + 300 + r() * 30, cy - 120 + r() * 60)}
${chips.join('\n')}
<g filter="url(#shadow)">${glass(cx - 160, cy - 190, 320, 320, 56, 0.16)}</g>
<rect x="${cx - 160}" y="${cy - 190}" width="320" height="320" rx="56" fill="url(#glV)" fill-opacity=".82"/>
${icon(o.icon, cx - 90, cy - 120, 180, '#fff', 1.4)}
</svg>`
}

/* ------------------------------- Sous-service ------------------------------- */
export function subServiceSVG(o: { seed: string; icon: string; parentIcon: string; category: string }) {
  const r = rng(o.seed)
  const cx = 860 + (r() - 0.5) * 120
  const cy = 450 + (r() - 0.5) * 60
  const ws = WIDGETS_BY_CATEGORY[o.category] ?? ['line', 'flow']
  const w = ws[Math.floor(r() * ws.length)]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}
<rect width="${W}" height="${H}" fill="url(#bgL)"/>
<circle cx="${cx + 120}" cy="${cy}" r="480" fill="url(#glowL)" opacity=".8" filter="url(#soft)"/>
${grid(true)}
${ribbon(cx + 160, cy + 120, 1.9, -20 + r() * 40, 0.55)}
${widget(w, cx + 230 + r() * 40, cy - 250 + r() * 60, true)}
<g filter="url(#shadow)"><rect x="${cx - 200}" y="${cy - 200}" width="400" height="400" rx="72" fill="url(#glV)"/></g>
<rect x="${cx - 198}" y="${cy - 198}" width="396" height="180" rx="70" fill="#fff" fill-opacity=".10"/>
${icon(o.icon, cx - 110, cy - 110, 220, '#fff', 1.3)}
<g filter="url(#shadow)"><rect x="${cx - 330}" y="${cy + 120}" width="150" height="150" rx="36" fill="#fff" stroke="${C.violet}" stroke-opacity=".2" stroke-width="2"/></g>
${icon(o.parentIcon, cx - 297, cy + 153, 84, C.violet, 1.6)}
</svg>`
}

/* ------------------------------- Secteur ------------------------------- */
export function sectorSVG(o: { seed: string; icons: [string, string, string] }) {
  const r = rng(o.seed)
  const cx = 980
  const cy = 560
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="${cx}" cy="${cy}" r="560" fill="url(#glow)" filter="url(#soft)"/>
${grid()}
${ribbon(cx, cy + 160, 2.6, -8 + r() * 16, 0.8)}
<g filter="url(#shadow)">${glass(cx - 440, cy - 130, 220, 220, 48)}</g>${icon(o.icons[1], cx - 385, cy - 75, 110, '#fff', 1.5)}
<g filter="url(#shadow)">${glass(cx + 220, cy - 330, 220, 220, 48)}</g>${icon(o.icons[2], cx + 275, cy - 275, 110, '#fff', 1.5)}
<g filter="url(#shadow)"><rect x="${cx - 170}" y="${cy - 260}" width="340" height="340" rx="64" fill="url(#glV)"/></g>
<rect x="${cx - 168}" y="${cy - 258}" width="336" height="150" rx="62" fill="#fff" fill-opacity=".1"/>
${icon(o.icons[0], cx - 100, cy - 190, 200, '#fff', 1.3)}
${widget(r() > 0.5 ? 'line' : 'bars', cx + 200, cy + 20)}
</svg>`
}

/* ------------------------------- Villes ------------------------------- */
const windows = (x: number, y: number, w: number, h: number, r: () => number, dens = 0.35) => {
  let s = ''
  for (let yy = y + 12; yy < y + h - 12; yy += 22)
    for (let xx = x + 10; xx < x + w - 10; xx += 18) if (r() < dens) s += `<rect x="${xx}" y="${yy}" width="7" height="10" rx="1.5" fill="${C.lilac}" fill-opacity="${0.5 + r() * 0.5}"/>`
  return s
}
const minaret = (x: number, base: number, w: number, h: number, ink: string) =>
  `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${ink}"/>` +
  `<rect x="${x - 6}" y="${base - h - 8}" width="${w + 12}" height="12" fill="${ink}"/>` +
  `<rect x="${x + w * 0.22}" y="${base - h - 8 - w * 0.55}" width="${w * 0.56}" height="${w * 0.55}" fill="${ink}"/>` +
  `<rect x="${x + w * 0.46}" y="${base - h - 8 - w * 0.55 - 34}" width="${w * 0.08}" height="34" fill="${ink}"/>` +
  `<circle cx="${x + w / 2}" cy="${base - h - 8 - w * 0.55 - 18}" r="${w * 0.07}" fill="${ink}"/>` +
  [0.25, 0.5, 0.75].map((f) => `<rect x="${x + w * 0.38}" y="${base - h * f - 22}" width="${w * 0.24}" height="30" rx="${w * 0.12}" fill="${C.lilac}" fill-opacity=".55"/>`).join('')
const palm = (x: number, base: number, s: number, ink: string) =>
  `<path d="M${x} ${base} C ${x + 6 * s} ${base - 60 * s}, ${x - 4 * s} ${base - 120 * s}, ${x + 8 * s} ${base - 170 * s}" stroke="${ink}" stroke-width="${7 * s}" fill="none"/>` +
  [-60, -25, 15, 50, 85].map((a) => `<path d="M${x + 8 * s} ${base - 170 * s} q ${Math.cos((a * Math.PI) / 180) * 50 * s} ${-30 * s} ${Math.cos((a * Math.PI) / 180) * 90 * s} ${Math.sin((a * Math.PI) / 180) * 50 * s + 20 * s}" stroke="${ink}" stroke-width="${8 * s}" fill="none" stroke-linecap="round"/>`).join('')
const sea = (y: number) =>
  `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="url(#sea)"/>` +
  [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${120 + i * 230} ${y + 40 + i * 18} h ${140 - i * 10}" stroke="${C.lilac}" stroke-opacity="${0.5 - i * 0.06}" stroke-width="4" stroke-linecap="round"/>`).join('')
const skyDefs = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.night}"/><stop offset=".45" stop-color="#2a1f86"/><stop offset=".78" stop-color="${C.violetL}"/><stop offset="1" stop-color="${C.lilac}"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2fa8"/><stop offset="1" stop-color="${C.night}"/></linearGradient>`

export function citySVG(key: string) {
  const r = rng('city-' + key)
  const ink = '#120e3d'
  let scene = ''
  const horizon = 640
  const stars = Array.from({ length: 40 }, () => `<circle cx="${r() * W}" cy="${r() * 300}" r="${1 + r() * 1.8}" fill="#fff" fill-opacity="${0.3 + r() * 0.5}"/>`).join('')
  const moon = `<circle cx="${1300 + r() * 120}" cy="${150 + r() * 60}" r="46" fill="${C.lav}" fill-opacity=".9"/><circle cx="${1300 + r() * 120}" cy="${150}" r="120" fill="url(#glowL)" opacity=".5"/>`
  switch (key) {
    case 'casablanca': // Hassan II (minaret élancé), mosquée basse, tours d'affaires, océan
      scene = sea(horizon) +
        [[1180, 260], [1240, 330], [1300, 230], [1370, 300], [1430, 250], [1500, 320]].map(([x, h]) => `<rect x="${x}" y="${horizon - h}" width="56" height="${h}" fill="${ink}"/>` + windows(x, horizon - h, 56, h, r, 0.4)).join('') +
        `<path d="M560 ${horizon} L560 ${horizon - 80} Q 700 ${horizon - 130} 840 ${horizon - 80} L1040 ${horizon - 80} L1040 ${horizon} Z" fill="${ink}"/>` +
        [600, 660, 720, 780, 900, 960].map((x) => `<path d="M${x} ${horizon} v -40 a 18 18 0 0 1 36 0 v 40 z" fill="${C.lilac}" fill-opacity=".35"/>`).join('') +
        minaret(470, horizon, 74, 470, ink)
      break
    case 'rabat': // Tour Hassan (tour carrée inachevée) + colonnes + remparts des Oudayas
      scene = sea(horizon + 40) +
        `<rect x="900" y="${horizon - 300}" width="170" height="300" fill="${ink}"/>` +
        [0, 1, 2].map((i) => `<path d="M${930 + i * 40} ${horizon - 240 + i * 60} v 50 a 12 12 0 0 1 24 0 v -50 z" fill="${C.lilac}" fill-opacity=".45" transform="rotate(180 ${942 + i * 40} ${horizon - 215 + i * 60})"/>`).join('') +
        Array.from({ length: 9 }, (_, i) => `<rect x="${380 + i * 52}" y="${horizon - 70}" width="22" height="70" fill="${ink}"/>`).join('') +
        `<path d="M1120 ${horizon} V ${horizon - 120} ${Array.from({ length: 12 }, (_, i) => `h 16 v -18 h 16 v 18`).join(' ')} V ${horizon} Z" fill="${ink}"/>` +
        `<rect x="-300" y="${horizon}" width="${W + 600}" height="40" fill="${ink}"/>`
      break
    case 'marrakech': // Koutoubia, palmiers, Atlas
      scene = `<path d="M0 ${horizon - 40} L180 ${horizon - 190} L330 ${horizon - 90} L520 ${horizon - 260} L700 ${horizon - 110} L860 ${horizon - 220} L1060 ${horizon - 80} L1260 ${horizon - 240} L1450 ${horizon - 120} L1600 ${horizon - 200} V ${H} H 0 Z" fill="#2a1f86" fill-opacity=".85"/>` +
        `<path d="M500 ${horizon - 245} L520 ${horizon - 260} L545 ${horizon - 240} Z M1240 ${horizon - 225} L1260 ${horizon - 240} L1282 ${horizon - 222} Z" fill="${C.lav}"/>` +
        `<rect x="0" y="${horizon}" width="${W}" height="${H - horizon}" fill="${ink}"/>` +
        `<path d="M300 ${horizon} V ${horizon - 60} ${Array.from({ length: 30 }, () => 'h 14 v -14 h 14 v 14').join(' ')} V ${horizon} Z" fill="${ink}"/>` +
        minaret(980, horizon, 110, 360, ink) + palm(760, horizon, 1.2, ink) + palm(1260, horizon, 1.4, ink) + palm(1380, horizon, 1, ink)
      break
    case 'tanger': // détroit, phare du cap Spartel, port et grues, médina en terrasses
      scene = sea(horizon) +
        `<path d="M1150 ${horizon - 30} Q 1350 ${horizon - 80} 1600 ${horizon - 50} V ${horizon} H 1150 Z" fill="#2a1f86" fill-opacity=".8"/>` +
        Array.from({ length: 14 }, (_, i) => { const x = 200 + i * 46; const h = 50 + ((i * 37) % 90); return `<rect x="${x}" y="${horizon - h}" width="44" height="${h}" fill="${ink}"/>` + windows(x, horizon - h, 44, h, r, 0.25) }).join('') +
        `<rect x="900" y="${horizon - 260}" width="46" height="260" fill="${ink}"/><rect x="890" y="${horizon - 290}" width="66" height="34" fill="${ink}"/><circle cx="923" cy="${horizon - 273}" r="10" fill="${C.lav}"/>` +
        `<path d="M935 ${horizon - 273} L1320 ${horizon - 340} L1320 ${horizon - 206} Z" fill="${C.lav}" fill-opacity=".14"/>` +
        [1020, 1110].map((x) => `<path d="M${x} ${horizon} V ${horizon - 170} H ${x + 90} M ${x + 10} ${horizon - 170} L ${x + 40} ${horizon - 120}" stroke="${ink}" stroke-width="10" fill="none"/>`).join('') +
        `<rect x="-300" y="${horizon}" width="1450" height="16" fill="${ink}"/>`
      break
    case 'agadir': // colline de la Kasbah, plage, vagues, palmiers
      scene = sea(horizon + 30) +
        `<path d="M760 ${horizon + 30} Q 980 ${horizon - 220} 1220 ${horizon + 30} Z" fill="${ink}"/>` +
        `<path d="M890 ${horizon - 110} h 200 v -24 ${Array.from({ length: 10 }, () => 'h -10 v -12 h -10 v 12').join(' ')} Z" fill="${ink}"/>` +
        `<path d="M0 ${horizon + 30} Q 400 ${horizon + 10} 760 ${horizon + 30} V ${horizon + 70} H 0 Z" fill="#2a1f86"/>` +
        palm(260, horizon + 40, 1.3, ink) + palm(380, horizon + 40, 1, ink) + palm(1380, horizon + 40, 1.2, ink)
      break
    default: // dakhla : lagune, dunes, voile de kitesurf
      scene = sea(horizon) +
        `<path d="M0 ${horizon} Q 300 ${horizon - 90} 620 ${horizon - 20} T 1200 ${horizon - 40} T 1600 ${horizon - 10} V ${horizon + 10} H 0 Z" fill="${ink}"/>` +
        `<path d="M900 230 Q 1050 150 1200 230" stroke="${C.lav}" stroke-width="26" fill="none" stroke-linecap="round"/>` +
        `<line x1="910" y1="236" x2="1040" y2="${horizon + 70}" stroke="${C.lav}" stroke-opacity=".6" stroke-width="2"/><line x1="1190" y1="236" x2="1050" y2="${horizon + 70}" stroke="${C.lav}" stroke-opacity=".6" stroke-width="2"/>` +
        `<path d="M1020 ${horizon + 80} l 50 -6 l 4 10 l -50 6 z" fill="${C.lav}"/><circle cx="1046" cy="${horizon + 48}" r="9" fill="${ink}"/><path d="M1046 ${horizon + 57} v 20" stroke="${ink}" stroke-width="6"/>`
      break
  }
  const shift = ({ casablanca: 260, rabat: 120, tanger: 160 } as Record<string, number>)[key] ?? 0
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs(skyDefs)}
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars}${moon}
${ribbon(1000, 300, 2.2, -6, 0.35)}
<rect x="0" y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#sea)"/>
<g transform="translate(${shift} 0)">${scene}</g>
<g filter="url(#shadow)">${glass(1010, 730, 230, 110, 30)}</g>${icon('MapPin', 1042, 758, 54, '#fff', 2)}<rect x="1110" y="770" width="96" height="12" rx="6" fill="#fff" fill-opacity=".8"/><rect x="1110" y="794" width="64" height="10" rx="5" fill="#fff" fill-opacity=".45"/>
</svg>`
}
