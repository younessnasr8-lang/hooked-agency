/**
 * Illustrations Hooked Agency — version 2 (« premium ») : une scène propre à chaque expertise, sous-service, ville
 * et secteur, construite à partir d'objets dessinés (navigateur, téléphone, résultats de recherche, annonces, flux,
 * tableaux de bord, boutique, colis, caméra, grille de logo, monuments…) et non plus une icône dans un gabarit unique.
 * Identité : Midnight #0B0B2B, Hooked Blue #333498, Electric Violet #6236F5, Lavande #EDE9FF, ruban infini, verre.
 * Une teinte d'accent par famille d'expertise. Aucun texte, aucun chiffre, aucune marque tierce.
 */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as Lucide from 'lucide-react'

export const W = 1600
export const H = 900
const C = { night: '#0B0B2B', blue: '#333498', violet: '#6236F5', vl: '#7B5CFF', lilac: '#B9A6FF', lav: '#EDE9FF', ice: '#F7F8FC', ink: '#120e3d' }
export type Family = 'strategy' | 'seo' | 'ads' | 'social' | 'web' | 'brand' | 'data'
export const ACCENT: Record<Family, string> = {
  strategy: '#7B5CFF', seo: '#4F7CFF', ads: '#8B5CF6', social: '#C25CF0', web: '#3D8BFD', brand: '#A16BFF', data: '#4AA8F0',
}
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
export function icon(name: string, x: number, y: number, size: number, color = '#fff', stroke = 1.6) {
  const Cmp = (Lucide as unknown as Record<string, any>)[name] ?? Lucide.Sparkles
  return renderToStaticMarkup(createElement(Cmp, { size, color, strokeWidth: stroke })).replace('<svg ', `<svg x="${x}" y="${y}" `)
}

/* ------------------------------ fonds ------------------------------ */
function defs(a: string, extra = '') {
  return `<defs>
<linearGradient id="bgD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.night}"/><stop offset=".6" stop-color="#16115a"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
<linearGradient id="bgL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfbff"/><stop offset=".55" stop-color="${C.lav}"/><stop offset="1" stop-color="#dcd3ff"/></linearGradient>
<linearGradient id="acc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
<linearGradient id="accS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".95"/><stop offset="1" stop-color="${a}" stop-opacity=".55"/></linearGradient>
<linearGradient id="rib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.lilac}"/><stop offset=".45" stop-color="${C.vl}"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
<linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1eeff"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${a}" stop-opacity=".75"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.lilac}" stop-opacity=".9"/><stop offset="1" stop-color="${C.lilac}" stop-opacity="0"/></radialGradient>
<filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="44"/></filter>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="26" flood-color="#0B0B2B" flood-opacity=".42"/></filter>
<filter id="shL" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#333498" flood-opacity=".22"/></filter>
${extra}</defs>`
}
const grid = (light: boolean) => {
  let g = ''
  for (let x = 0; x <= W; x += 64) g += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`
  for (let y = 0; y <= H; y += 64) g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`
  return `<g stroke="${light ? C.blue : '#fff'}" stroke-opacity="${light ? 0.05 : 0.06}">${g}</g>`
}
const ribbon = (cx: number, cy: number, s: number, rot: number, o = 1) =>
  `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s}) translate(-200 -100)" opacity="${o}"><path d="${RIBBON}" fill="none" stroke="${C.vl}" stroke-width="34" opacity=".5" filter="url(#blur)"/><path d="${RIBBON}" fill="none" stroke="url(#rib)" stroke-width="24" stroke-linecap="round"/><path d="${RIBBON}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4" transform="translate(0 -6)"/></g>`
function frame(a: string, light: boolean, body: string, seed: string) {
  const r = rng(seed)
  const gx = 900 + r() * 260
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs(a)}
<rect width="${W}" height="${H}" fill="url(#${light ? 'bgL' : 'bgD'})"/>
<circle cx="${gx}" cy="${380 + r() * 120}" r="520" fill="url(#${light ? 'glowL' : 'glow'})" opacity="${light ? 0.75 : 0.9}" filter="url(#soft)"/>
${grid(light)}
${body}
</svg>`
}

/* ------------------------------ objets dessinés ------------------------------ */
const P = { light: false }
const line = (x: number, y: number, w: number, o = 0.35, c = P.light ? C.blue : '#fff', h = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}" fill-opacity="${o}"/>`
const glass = (x: number, y: number, w: number, h: number, r = 28) =>
  P.light
    ? `<g filter="url(#shL)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" fill-opacity=".92" stroke="${C.violet}" stroke-opacity=".14" stroke-width="2"/></g>`
    : `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#gl)" stroke="#fff" stroke-opacity=".3" stroke-width="2"/></g><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${(h - 4) * 0.4}" rx="${r - 2}" fill="#fff" fill-opacity=".05"/>`
const tile = (x: number, y: number, s: number, ic: string, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.24}" fill="url(#acc)"/></g><rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s * 0.42}" rx="${s * 0.22}" fill="#fff" fill-opacity=".12"/>` + icon(ic, x + s * 0.22, y + s * 0.22, s * 0.56, '#fff', 1.5)

export function browser(x: number, y: number, w: number, h: number, inner: string) {
  return `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="url(#scr)"/></g>
<rect x="${x}" y="${y}" width="${w}" height="46" rx="22" fill="${C.lav}"/><rect x="${x}" y="${y + 26}" width="${w}" height="20" fill="${C.lav}"/>
${[0, 1, 2].map((i) => `<circle cx="${x + 26 + i * 20}" cy="${y + 23}" r="6" fill="${C.lilac}"/>`).join('')}
<rect x="${x + 100}" y="${y + 13}" width="${w * 0.45}" height="20" rx="10" fill="#fff"/>${inner}`
}
export function phone(x: number, y: number, w: number, h: number, inner: string) {
  return `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.16}" fill="${C.ink}"/></g>
<rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="${w * 0.13}" fill="url(#scr)"/>
<rect x="${x + w / 2 - 34}" y="${y + 18}" width="68" height="16" rx="8" fill="${C.ink}"/>${inner}`
}
const serpRows = (x: number, y: number, w: number, a: string, adTag = false) =>
  `<rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="#fff" stroke="${C.lilac}" stroke-width="2"/>${icon('Search', x + 16, y + 11, 24, a, 2.4)}${line(x + 56, y + 18, w * 0.4, 0.5, C.blue)}` +
  [0, 1, 2].map((i) => {
    const yy = y + 76 + i * 98
    const hi = i === 0
    return `${hi ? `<rect x="${x - 14}" y="${yy - 14}" width="${w + 28}" height="92" rx="16" fill="${a}" fill-opacity=".1" stroke="${a}" stroke-opacity=".5" stroke-width="2"/>` : ''}` +
      `${adTag && i < 2 ? `<rect x="${x}" y="${yy}" width="34" height="18" rx="5" fill="${a}"/>` : `<circle cx="${x + 9}" cy="${yy + 9}" r="9" fill="${C.lilac}"/>`}` +
      `${line(x + 46, yy + 4, w * 0.3, 0.35, C.blue, 8)}${line(x, yy + 28, w * (hi ? 0.78 : 0.62), hi ? 1 : 0.7, hi ? a : C.blue, 14)}${line(x, yy + 54, w * 0.9, 0.18, C.blue, 8)}`
  }).join('')
const bars = (x: number, y: number, w: number, h: number, a: string, n = 6) =>
  Array.from({ length: n }, (_, i) => { const bh = h * (0.28 + (i / (n - 1)) * 0.7); const bw = (w / n) * 0.58; return `<rect x="${x + i * (w / n)}" y="${y + h - bh}" width="${bw}" height="${bh}" rx="${bw * 0.3}" fill="${i === n - 1 ? a : P.light ? C.lilac : '#fff'}" fill-opacity="${i === n - 1 ? 1 : 0.55}"/>` }).join('')
const curve = (x: number, y: number, w: number, h: number, a: string, arrow = true) =>
  `<path d="M${x} ${y + h} C ${x + w * 0.3} ${y + h * 0.9}, ${x + w * 0.45} ${y + h * 0.35}, ${x + w * 0.65} ${y + h * 0.45} S ${x + w * 0.9} ${y + h * 0.05}, ${x + w} ${y}" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round"/>` +
  `<path d="M${x} ${y + h} C ${x + w * 0.3} ${y + h * 0.9}, ${x + w * 0.45} ${y + h * 0.35}, ${x + w * 0.65} ${y + h * 0.45} S ${x + w * 0.9} ${y + h * 0.05}, ${x + w} ${y} V ${y + h} Z" fill="${a}" fill-opacity=".14"/>` +
  (arrow ? `<circle cx="${x + w}" cy="${y}" r="14" fill="#fff" stroke="${a}" stroke-width="6"/>` : '')
const donut = (cx: number, cy: number, r: number, a: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${P.light ? C.lav : '#fff'}" stroke-opacity="${P.light ? 1 : 0.18}" stroke-width="${r * 0.36}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${a}" stroke-width="${r * 0.36}" stroke-dasharray="${2 * Math.PI * r * 0.62} 999" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.lilac}" stroke-width="${r * 0.36}" stroke-dasharray="0 ${2 * Math.PI * r * 0.66} ${2 * Math.PI * r * 0.2} 999" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>`
const funnel = (x: number, y: number, w: number, a: string) =>
  [0, 1, 2, 3].map((i) => { const ww = w * (1 - i * 0.2); return `<rect x="${x + (w - ww) / 2}" y="${y + i * 58}" width="${ww}" height="46" rx="14" fill="${a}" fill-opacity="${0.35 + i * 0.2}"/>` }).join('') +
  [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${x + 20 + ((i * 53) % w)}" cy="${y - 30 - (i % 3) * 18}" r="9" fill="${C.lilac}"/>`).join('')
const gauge = (cx: number, cy: number, r: number, a: string) =>
  `<path d="M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${P.light ? C.lav : '#fff'}" stroke-opacity="${P.light ? 1 : 0.2}" stroke-width="${r * 0.22}" stroke-linecap="round"/>` +
  `<path d="M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r * 0.71} ${cy - r * 0.71}" fill="none" stroke="${a}" stroke-width="${r * 0.22}" stroke-linecap="round"/>` +
  `<line x1="${cx}" y1="${cy}" x2="${cx + r * 0.55}" y2="${cy - r * 0.55}" stroke="${P.light ? C.ink : '#fff'}" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="12" fill="${P.light ? C.ink : '#fff'}"/>`
const target = (cx: number, cy: number, r: number, a: string) =>
  [1, 0.7, 0.4].map((f, i) => `<circle cx="${cx}" cy="${cy}" r="${r * f}" fill="${i === 2 ? a : 'none'}" stroke="${a}" stroke-width="${r * 0.1}" stroke-opacity="${1 - i * 0.2}"/>`).join('') +
  `<line x1="${cx + r * 1.3}" y1="${cy - r * 1.3}" x2="${cx + 8}" y2="${cy - 8}" stroke="${P.light ? C.ink : '#fff'}" stroke-width="10" stroke-linecap="round"/><path d="M${cx + r * 1.3} ${cy - r * 1.3} l 30 -6 l -6 30 z" fill="${P.light ? C.ink : '#fff'}"/>`
const mapPins = (x: number, y: number, w: number, h: number, a: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${P.light ? '#fff' : C.ink}" fill-opacity="${P.light ? 1 : 0.6}"/>` +
  `<path d="M${x} ${y + h * 0.6} C ${x + w * 0.3} ${y + h * 0.45}, ${x + w * 0.6} ${y + h * 0.8}, ${x + w} ${y + h * 0.55}" stroke="${C.lilac}" stroke-width="14" fill="none" stroke-opacity=".7"/>` +
  `<path d="M${x + w * 0.35} ${y} L ${x + w * 0.5} ${y + h}" stroke="${C.lilac}" stroke-width="10" stroke-opacity=".5"/>` +
  [[0.3, 0.35, 1], [0.66, 0.4, 0.7], [0.5, 0.72, 0.6]].map(([fx, fy, s]) => `<g transform="translate(${x + w * fx} ${y + h * fy}) scale(${s})"><path d="M0 0 c -26 -30 -34 -46 -34 -62 a 34 34 0 0 1 68 0 c 0 16 -8 32 -34 62 z" fill="${a}"/><circle cx="0" cy="-62" r="12" fill="#fff"/></g>`).join('')
const calendar = (x: number, y: number, w: number, a: string) =>
  glass(x, y, w, w * 0.86, 24) + `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.18}" rx="24" fill="${a}"/>` +
  Array.from({ length: 15 }, (_, i) => `<rect x="${x + 24 + (i % 5) * ((w - 48) / 5)}" y="${y + w * 0.26 + Math.floor(i / 5) * (w * 0.18)}" width="${(w - 48) / 5 - 10}" height="${w * 0.12}" rx="8" fill="${[2, 6, 9, 13].includes(i) ? a : P.light ? C.lav : '#fff'}" fill-opacity="${[2, 6, 9, 13].includes(i) ? 0.9 : P.light ? 1 : 0.15}"/>`).join('')
const chat = (x: number, y: number, w: number, a: string) =>
  `<rect x="${x}" y="${y}" width="${w * 0.72}" height="62" rx="26" fill="${P.light ? C.lav : '#fff'}" fill-opacity="${P.light ? 1 : 0.18}"/>${line(x + 22, y + 18, w * 0.45, 0.5)}${line(x + 22, y + 36, w * 0.3, 0.3)}` +
  `<rect x="${x + w * 0.28}" y="${y + 84}" width="${w * 0.72}" height="62" rx="26" fill="${a}"/>${line(x + w * 0.28 + 22, y + 102, w * 0.45, 0.9, '#fff')}${line(x + w * 0.28 + 22, y + 120, w * 0.25, 0.6, '#fff')}` +
  `<rect x="${x}" y="${y + 168}" width="${w * 0.5}" height="50" rx="22" fill="${P.light ? C.lav : '#fff'}" fill-opacity="${P.light ? 1 : 0.18}"/>${[0, 1, 2].map((i) => `<circle cx="${x + 34 + i * 26}" cy="${y + 193}" r="7" fill="${P.light ? C.blue : '#fff'}" fill-opacity=".5"/>`).join('')}`
const network = (cx: number, cy: number, r: number, a: string, n = 6) => {
  const pts = Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * 6.28) * r, cy + Math.sin((i / n) * 6.28) * r * 0.7])
  return pts.map(([x, y], i) => `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${C.lilac}" stroke-width="4" stroke-opacity=".6"/><line x1="${x}" y1="${y}" x2="${pts[(i + 1) % n][0]}" y2="${pts[(i + 1) % n][1]}" stroke="${C.lilac}" stroke-width="2" stroke-opacity=".35"/>`).join('') +
    pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${18 + (i % 3) * 5}" fill="${i % 2 ? a : P.light ? '#fff' : C.ink}" stroke="${a}" stroke-width="4"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="40" fill="url(#acc)" stroke="#fff" stroke-width="4"/>`
}
const flow = (x: number, y: number, a: string, icons: string[]) =>
  icons.map((ic, i) => {
    const xx = x + i * 190
    const yy = y + (i % 2) * 90
    const link = i < icons.length - 1 ? `<path d="M${xx + 120} ${yy + 60} C ${xx + 160} ${yy + 60}, ${xx + 150} ${y + ((i + 1) % 2) * 90 + 60}, ${xx + 190} ${y + ((i + 1) % 2) * 90 + 60}" stroke="${a}" stroke-width="6" fill="none" stroke-dasharray="12 10"/>` : ''
    return link + tile(xx, yy, 120, ic, a)
  }).join('')
const productCard = (x: number, y: number, w: number, a: string) =>
  glass(x, y, w, w * 1.25, 26) + `<rect x="${x + 18}" y="${y + 18}" width="${w - 36}" height="${w * 0.7}" rx="18" fill="url(#acc)" fill-opacity=".8"/>` + icon('ShoppingBag', x + w / 2 - 40, y + w * 0.35 - 22, 80, '#fff', 1.4) +
  line(x + 22, y + w * 0.84, w * 0.6, 0.6) + line(x + 22, y + w * 0.84 + 24, w * 0.35, 0.35) + `<rect x="${x + 22}" y="${y + w * 1.04}" width="${w - 44}" height="40" rx="20" fill="${a}"/>`
const parcel = (x: number, y: number, s: number, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><path d="M${x} ${y + s * 0.3} L ${x + s * 0.5} ${y} L ${x + s} ${y + s * 0.3} L ${x + s} ${y + s * 0.85} L ${x + s * 0.5} ${y + s * 1.15} L ${x} ${y + s * 0.85} Z" fill="#c9a06b"/></g>` +
  `<path d="M${x} ${y + s * 0.3} L ${x + s * 0.5} ${y + s * 0.6} L ${x + s} ${y + s * 0.3} L ${x + s * 0.5} ${y} Z" fill="#e2c08f"/><path d="M${x + s * 0.5} ${y + s * 0.6} V ${y + s * 1.15}" stroke="#a9824f" stroke-width="3"/>` +
  `<path d="M${x + s * 0.25} ${y + s * 0.15} L ${x + s * 0.75} ${y + s * 0.45}" stroke="${a}" stroke-width="${s * 0.08}"/>`
const storefront = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y + w * 0.22}" width="${w}" height="${w * 0.62}" rx="14" fill="${P.light ? '#fff' : '#efeaff'}"/></g>` +
  Array.from({ length: 6 }, (_, i) => `<path d="M${x + (i * w) / 6} ${y + w * 0.12} h ${w / 6} v ${w * 0.12} a ${w / 12} ${w / 14} 0 0 1 ${-w / 6} 0 z" fill="${i % 2 ? '#fff' : a}"/>`).join('') +
  `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.13}" rx="10" fill="${C.ink}"/><rect x="${x + w * 0.1}" y="${y + w * 0.4}" width="${w * 0.4}" height="${w * 0.3}" rx="8" fill="${C.lilac}" fill-opacity=".6"/><rect x="${x + w * 0.6}" y="${y + w * 0.4}" width="${w * 0.28}" height="${w * 0.44}" rx="8" fill="${C.blue}"/>`
const logoGrid = (cx: number, cy: number, r: number, a: string) =>
  `<g stroke="${P.light ? C.blue : '#fff'}" stroke-opacity=".25" fill="none" stroke-width="2"><circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx - r * 0.5}" cy="${cy}" r="${r * 0.5}"/><circle cx="${cx + r * 0.5}" cy="${cy}" r="${r * 0.5}"/><line x1="${cx - r * 1.3}" y1="${cy}" x2="${cx + r * 1.3}" y2="${cy}"/><line x1="${cx}" y1="${cy - r * 1.3}" x2="${cx}" y2="${cy + r * 1.3}"/><line x1="${cx - r}" y1="${cy - r}" x2="${cx + r}" y2="${cy + r}"/></g>` +
  `<g transform="translate(${cx} ${cy}) scale(${r / 120}) translate(-200 -100)"><path d="${RIBBON}" fill="none" stroke="url(#acc)" stroke-width="30" stroke-linecap="round"/></g>` +
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy]) => `<rect x="${cx + dx * r - 7}" y="${cy + dy * r * 0.5 - 7}" width="14" height="14" fill="#fff" stroke="${a}" stroke-width="3"/>`).join('')
const swatches = (x: number, y: number, a: string) =>
  [C.night, C.blue, C.violet, a, C.lilac, C.lav].map((c, i) => `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x + i * 64}" y="${y + (i % 2) * 18}" width="56" height="120" rx="16" fill="${c}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`).join('')
const camera = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y + w * 0.12}" width="${w}" height="${w * 0.6}" rx="${w * 0.1}" fill="${C.ink}"/></g><rect x="${x + w * 0.12}" y="${y}" width="${w * 0.3}" height="${w * 0.16}" rx="12" fill="${C.ink}"/>` +
  `<circle cx="${x + w * 0.5}" cy="${y + w * 0.42}" r="${w * 0.22}" fill="${C.blue}" stroke="${C.lilac}" stroke-width="10"/><circle cx="${x + w * 0.5}" cy="${y + w * 0.42}" r="${w * 0.11}" fill="url(#acc)"/><circle cx="${x + w * 0.44}" cy="${y + w * 0.36}" r="${w * 0.04}" fill="#fff" fill-opacity=".8"/><circle cx="${x + w * 0.86}" cy="${y + w * 0.24}" r="10" fill="${a}"/>`
const filmStrip = (x: number, y: number, w: number, a: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="140" rx="16" fill="${C.ink}"/>` + Array.from({ length: Math.floor(w / 46) }, (_, i) => `<rect x="${x + 14 + i * 46}" y="${y + 10}" width="22" height="14" rx="3" fill="#fff" fill-opacity=".6"/><rect x="${x + 14 + i * 46}" y="${y + 116}" width="22" height="14" rx="3" fill="#fff" fill-opacity=".6"/>`).join('') +
  [0, 1, 2].map((i) => `<rect x="${x + 16 + i * ((w - 32) / 3)}" y="${y + 34}" width="${(w - 32) / 3 - 12}" height="72" rx="8" fill="${i === 1 ? a : C.blue}"/>`).join('')
const playCard = (x: number, y: number, w: number, h: number, a: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="url(#acc)"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${Math.min(w, h) * 0.18}" fill="#fff" fill-opacity=".95"/><path d="M${x + w / 2 - 12} ${y + h / 2 - 18} L ${x + w / 2 + 20} ${y + h / 2} L ${x + w / 2 - 12} ${y + h / 2 + 18} Z" fill="${a}"/>`
const postCard = (x: number, y: number, w: number, a: string) =>
  `<circle cx="${x + 22}" cy="${y + 22}" r="18" fill="url(#acc)"/>${line(x + 50, y + 16, w * 0.4, 0.5, C.blue, 8)}` + `<rect x="${x}" y="${y + 52}" width="${w}" height="${w * 0.72}" rx="16" fill="url(#acc)" fill-opacity=".75"/>` +
  icon('Heart', x, y + 66 + w * 0.72, 30, a, 2.2) + icon('MessageCircle', x + 44, y + 66 + w * 0.72, 30, C.blue, 2) + icon('Send', x + 88, y + 66 + w * 0.72, 30, C.blue, 2)
const roadmap = (x: number, y: number, w: number, a: string) =>
  `<path d="M${x} ${y + 160} C ${x + w * 0.25} ${y + 160}, ${x + w * 0.2} ${y + 20}, ${x + w * 0.5} ${y + 40} S ${x + w * 0.75} ${y + 200}, ${x + w} ${y + 60}" stroke="${P.light ? C.lilac : '#fff'}" stroke-opacity=".45" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="2 26"/>` +
  [[0, 160], [0.5, 40], [1, 60]].map(([f, yy], i) => `<circle cx="${x + w * f}" cy="${y + yy}" r="${i === 2 ? 34 : 24}" fill="${i === 2 ? a : P.light ? '#fff' : C.ink}" stroke="${a}" stroke-width="6"/>`).join('') + icon('Flag', x + w - 20, y + 40, 40, '#fff', 2)
const orbit = (cx: number, cy: number, r: number, a: string, icons: string[]) =>
  [1, 0.66].map((f) => `<ellipse cx="${cx}" cy="${cy}" rx="${r * f * 1.4}" ry="${r * f * 0.62}" fill="none" stroke="${C.lilac}" stroke-opacity=".5" stroke-width="3"/>`).join('') +
  icons.map((ic, i) => { const ang = (i / icons.length) * 6.28 + 0.4; return tile(cx + Math.cos(ang) * r * 1.4 - 55, cy + Math.sin(ang) * r * 0.62 - 55, 110, ic, a) }).join('')
const rocketTrail = (x: number, y: number, a: string) =>
  `<path d="M${x} ${y + 360} C ${x + 160} ${y + 340}, ${x + 260} ${y + 220}, ${x + 360} ${y + 60}" stroke="url(#acc)" stroke-width="18" fill="none" stroke-linecap="round" stroke-opacity=".8"/>` +
  `<path d="M${x} ${y + 360} C ${x + 160} ${y + 340}, ${x + 260} ${y + 220}, ${x + 360} ${y + 60}" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="4 18" stroke-linecap="round"/>` + tile(x + 300, y - 40, 150, 'Rocket', a)
const pressSheet = (x: number, y: number, w: number) =>
  glass(x, y, w, w * 1.2, 18) + `<rect x="${x + 22}" y="${y + 24}" width="${w - 44}" height="34" rx="6" fill="${P.light ? C.ink : '#fff'}" fill-opacity=".8"/>` +
  `<rect x="${x + 22}" y="${y + 76}" width="${(w - 54) / 2}" height="${w * 0.34}" rx="8" fill="url(#acc)"/>` + Array.from({ length: 8 }, (_, i) => line(i < 4 ? x + 32 + (w - 54) / 2 : x + 22, y + 82 + (i % 4) * 28 + (i >= 4 ? w * 0.36 : 0), i < 4 ? (w - 64) / 2 : w - 44, 0.3, undefined, 8)).join('')
const billboard = (x: number, y: number, w: number, a: string) =>
  `<rect x="${x + w * 0.45}" y="${y + w * 0.5}" width="${w * 0.1}" height="${w * 0.4}" fill="${C.ink}"/><g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y}" width="${w}" height="${w * 0.52}" rx="14" fill="url(#acc)"/></g>` +
  `<g transform="translate(${x + w * 0.5} ${y + w * 0.26}) scale(${w / 900}) translate(-200 -100)"><path d="${RIBBON}" fill="none" stroke="#fff" stroke-width="26"/></g>`
const checklist = (x: number, y: number, w: number, a: string) =>
  glass(x, y, w, 230, 24) + [0, 1, 2, 3].map((i) => `<rect x="${x + 24}" y="${y + 28 + i * 48}" width="28" height="28" rx="8" fill="${i < 3 ? a : 'none'}" stroke="${a}" stroke-width="3"/>${i < 3 ? `<path d="M${x + 31} ${y + 42 + i * 48} l 6 6 l 10 -12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>` : ''}${line(x + 66, y + 37 + i * 48, w * (0.65 - (i % 2) * 0.15), 0.4)}`).join('')
const codePanel = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><rect x="${x}" y="${y}" width="${w}" height="220" rx="20" fill="${C.ink}"/></g>` +
  [[0, 0.3, a], [1, 0.55, '#fff'], [2, 0.4, C.lilac], [3, 0.6, '#fff'], [4, 0.25, a]].map(([i, f, c]) => `<rect x="${x + 28 + ((i as number) % 2) * 30}" y="${y + 30 + (i as number) * 36}" width="${w * (f as number)}" height="12" rx="6" fill="${c}" fill-opacity="${c === '#fff' ? 0.5 : 0.9}"/>`).join('')
const globe = (cx: number, cy: number, r: number, a: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#acc)" fill-opacity=".85"/><g stroke="#fff" stroke-opacity=".45" fill="none" stroke-width="3"><ellipse cx="${cx}" cy="${cy}" rx="${r * 0.45}" ry="${r}"/><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.35}"/><line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}"/><line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}"/></g>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${a}" stroke-width="4"/>`
const docs = (x: number, y: number, w: number) =>
  [2, 1, 0].map((i) => glass(x + i * 26, y - i * 26, w, w * 1.3, 18)).join('') + Array.from({ length: 6 }, (_, i) => line(x + 24, y + 30 + i * 30, w * (i === 0 ? 0.5 : 0.75 - (i % 3) * 0.12), i === 0 ? 0.8 : 0.3, undefined, i === 0 ? 14 : 9)).join('')
const avatars = (x: number, y: number, a: string) =>
  [0, 1, 2].map((i) => `<g filter="url(#${P.light ? 'shL' : 'sh'})"><circle cx="${x + i * 120}" cy="${y + (i % 2) * 40}" r="54" fill="url(#acc)" stroke="#fff" stroke-width="6"/></g><circle cx="${x + i * 120}" cy="${y + (i % 2) * 40 - 12}" r="18" fill="#fff" fill-opacity=".85"/><path d="M${x + i * 120 - 30} ${y + (i % 2) * 40 + 34} a 30 22 0 0 1 60 0" fill="#fff" fill-opacity=".85"/>` + (i === 1 ? icon('BadgeCheck', x + i * 120 + 26, y + (i % 2) * 40 - 60, 40, a, 2.2) : '')).join('')
const shield = (cx: number, cy: number, s: number, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><path d="M${cx} ${cy - s} L ${cx + s * 0.8} ${cy - s * 0.65} V ${cy} C ${cx + s * 0.8} ${cy + s * 0.55}, ${cx + s * 0.35} ${cy + s * 0.85}, ${cx} ${cy + s} C ${cx - s * 0.35} ${cy + s * 0.85}, ${cx - s * 0.8} ${cy + s * 0.55}, ${cx - s * 0.8} ${cy} V ${cy - s * 0.65} Z" fill="url(#acc)"/></g><path d="M${cx - s * 0.3} ${cy} l ${s * 0.2} ${s * 0.22} l ${s * 0.42} ${s * 0.42 * -1.1}" stroke="#fff" stroke-width="${s * 0.12}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
const lens = (cx: number, cy: number, r: number, a: string) =>
  `<g filter="url(#${P.light ? 'shL' : 'sh'})"><line x1="${cx + r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 1.45}" y2="${cy + r * 1.45}" stroke="${C.ink}" stroke-width="${r * 0.28}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" fill-opacity=".25" stroke="url(#acc)" stroke-width="${r * 0.16}"/></g><path d="M${cx - r * 0.55} ${cy - r * 0.2} a ${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.4} ${-r * 0.4}" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" stroke-opacity=".8"/>`
const sparkle = (x: number, y: number, s: number, c = '#fff') => `<path d="M${x} ${y - s} C ${x + s * 0.15} ${y - s * 0.15}, ${x + s * 0.15} ${y - s * 0.15}, ${x + s} ${y} C ${x + s * 0.15} ${y + s * 0.15}, ${x + s * 0.15} ${y + s * 0.15}, ${x} ${y + s} C ${x - s * 0.15} ${y + s * 0.15}, ${x - s * 0.15} ${y + s * 0.15}, ${x - s} ${y} C ${x - s * 0.15} ${y - s * 0.15}, ${x - s * 0.15} ${y - s * 0.15}, ${x} ${y - s} Z" fill="${c}"/>`

/* ------------------------------ objets « focaux » (sous-services) ------------------------------ */
export type Focal =
  | 'serp' | 'audit' | 'code' | 'map' | 'product' | 'globe' | 'network' | 'docs' | 'ai-chat' | 'schema' | 'gauge' | 'bars' | 'curve'
  | 'video' | 'target' | 'retarget' | 'browser' | 'phone-site' | 'cart' | 'parcel' | 'store' | 'shield' | 'chat' | 'bot' | 'funnel'
  | 'flow' | 'crm' | 'calendar' | 'post' | 'avatars' | 'brief' | 'donut' | 'roadmap' | 'checklist' | 'press' | 'billboard' | 'logo'
  | 'swatches' | 'camera' | 'film' | 'orbit' | 'rocket' | 'compass' | 'mail' | 'leadform' | 'whatsapp' | 'catalog' | 'dashboard' | 'eye'
const leadForm = (x: number, y: number, w: number, a: string) =>
  glass(x, y, w, 300, 24) + [0, 1, 2].map((i) => `<rect x="${x + 24}" y="${y + 30 + i * 62}" width="${w - 48}" height="44" rx="12" fill="${P.light ? C.lav : '#fff'}" fill-opacity="${P.light ? 1 : 0.15}"/>${line(x + 40, y + 47 + i * 62, w * 0.3, 0.4, undefined, 9)}`).join('') + `<rect x="${x + 24}" y="${y + 222}" width="${w - 48}" height="50" rx="25" fill="${a}"/>`
const dashboard = (x: number, y: number, a: string) =>
  glass(x, y, 520, 340, 28) + bars(x + 30, y + 60, 220, 150, a) + donut(x + 390, y + 140, 70, a) + curve(x + 30, y + 240, 460, 70, a, false)
export function focal(kind: Focal, x: number, y: number, a: string, ic = 'Sparkles'): string {
  switch (kind) {
    case 'serp': return browser(x, y, 560, 420, serpRows(x + 40, y + 72, 480, a))
    case 'audit': return checklist(x, y + 40, 380, a) + gauge(x + 520, y + 300, 110, a)
    case 'code': return codePanel(x, y, 440, a) + gauge(x + 360, y + 360, 90, a)
    case 'map': return mapPins(x, y, 520, 380, a)
    case 'product': return browser(x, y, 560, 420, serpRows(x + 40, y + 72, 300, a)) + productCard(x + 380, y + 90, 200, a)
    case 'globe': return globe(x + 220, y + 210, 190, a) + [0, 1, 2].map((i) => `<rect x="${x + 360 + i * 40}" y="${y + 40 + i * 70}" width="120" height="48" rx="24" fill="${P.light ? '#fff' : C.ink}" stroke="${a}" stroke-width="3"/>`).join('')
    case 'network': return network(x + 260, y + 210, 220, a)
    case 'docs': return docs(x + 60, y + 60, 300) + icon('PenLine', x + 380, y + 300, 90, a, 1.6)
    case 'ai-chat': return glass(x, y, 520, 420, 30) + chat(x + 40, y + 50, 440, a) + [0, 1, 2].map((i) => `<rect x="${x + 40 + i * 150}" y="${y + 320}" width="130" height="56" rx="16" fill="${a}" fill-opacity="${0.25 + i * 0.2}"/>`).join('') + sparkle(x + 470, y + 40, 26)
    case 'schema': return codePanel(x, y + 40, 420, a) + network(x + 470, y + 160, 110, a, 5)
    case 'gauge': return glass(x, y, 460, 320, 30) + gauge(x + 230, y + 240, 160, a)
    case 'bars': return glass(x, y, 500, 340, 30) + bars(x + 40, y + 60, 420, 240, a)
    case 'curve': return glass(x, y, 520, 340, 30) + curve(x + 40, y + 60, 440, 240, a)
    case 'video': return phone(x + 120, y - 20, 260, 480, playCard(x + 140, y + 40, 220, 360, a)) + icon('Music', x + 400, y + 60, 70, a, 2)
    case 'target': return target(x + 230, y + 220, 170, a)
    case 'retarget': return browser(x, y, 420, 300, `<rect x="${x + 30}" y="${y + 70}" width="360" height="200" rx="14" fill="url(#acc)" fill-opacity=".5"/>`) + `<path d="M${x + 440} ${y + 150} C ${x + 560} ${y + 120}, ${x + 560} ${y + 360}, ${x + 420} ${y + 380}" stroke="${a}" stroke-width="10" fill="none" stroke-linecap="round"/>` + phone(x + 180, y + 280, 150, 240, `<rect x="${x + 200}" y="${y + 330}" width="110" height="80" rx="10" fill="${a}"/>`)
    case 'browser': return browser(x, y, 580, 420, `<rect x="${x + 30}" y="${y + 70}" width="300" height="40" rx="12" fill="${C.ink}" fill-opacity=".85"/>${line(x + 30, y + 130, 360, 0.3, C.blue)}${line(x + 30, y + 150, 280, 0.3, C.blue)}<rect x="${x + 30}" y="${y + 190}" width="140" height="44" rx="22" fill="${a}"/><rect x="${x + 360}" y="${y + 70}" width="190" height="300" rx="16" fill="url(#acc)" fill-opacity=".7"/>` + [0, 1, 2].map((i) => `<rect x="${x + 30 + i * 110}" y="${y + 270}" width="96" height="100" rx="12" fill="${C.lav}"/>`).join(''))
    case 'phone-site': return browser(x, y + 40, 460, 340, `<rect x="${x + 30}" y="${y + 110}" width="220" height="36" rx="10" fill="${C.ink}" fill-opacity=".8"/><rect x="${x + 280}" y="${y + 110}" width="150" height="240" rx="12" fill="url(#acc)" fill-opacity=".6"/>`) + phone(x + 400, y + 120, 180, 340, `<rect x="${x + 420}" y="${y + 180}" width="140" height="120" rx="12" fill="url(#acc)" fill-opacity=".7"/>${line(x + 420, y + 320, 120, 0.4, C.blue)}${line(x + 420, y + 344, 80, 0.4, C.blue)}`)
    case 'cart': return productCard(x, y, 240, a) + productCard(x + 270, y + 50, 240, a)
    case 'parcel': return parcel(x + 60, y + 60, 260, a) + icon('Truck', x + 340, y + 200, 150, a, 1.4)
    case 'store': return storefront(x + 40, y + 40, 460, a)
    case 'shield': return shield(x + 230, y + 210, 190, a)
    case 'chat': return glass(x, y, 500, 300, 30) + chat(x + 40, y + 40, 420, a)
    case 'bot': return tile(x + 160, y + 60, 220, 'Bot', a) + chat(x + 20, y + 300, 300, a).replace(/y="(\d+)/g, (m) => m)
    case 'funnel': return glass(x, y, 460, 360, 30) + funnel(x + 50, y + 100, 360, a)
    case 'flow': return flow(x, y + 80, a, ['MousePointerClick', 'Workflow', 'Mail'])
    case 'crm': return glass(x, y, 480, 360, 28) + [0, 1, 2, 3].map((i) => `<circle cx="${x + 56}" cy="${y + 64 + i * 76}" r="22" fill="url(#acc)"/>${line(x + 96, y + 52 + i * 76, 220 - i * 30, 0.5)}${line(x + 96, y + 72 + i * 76, 140, 0.25, undefined, 8)}<rect x="${x + 360}" y="${y + 50 + i * 76}" width="90" height="28" rx="14" fill="${a}" fill-opacity="${1 - i * 0.2}"/>`).join('')
    case 'calendar': return calendar(x + 40, y + 20, 420, a)
    case 'post': return phone(x + 140, y - 20, 280, 500, postCard(x + 166, y + 50, 228, a))
    case 'avatars': return avatars(x + 100, y + 160, a)
    case 'brief': return docs(x + 80, y + 80, 280) + icon('ClipboardList', x + 380, y + 60, 100, a, 1.6)
    case 'donut': return glass(x, y, 420, 380, 30) + donut(x + 210, y + 190, 110, a)
    case 'roadmap': return roadmap(x, y + 100, 540, a)
    case 'checklist': return checklist(x + 40, y + 60, 440, a)
    case 'press': return pressSheet(x + 60, y, 360) + icon('Newspaper', x + 400, y + 300, 90, a, 1.6)
    case 'billboard': return billboard(x + 40, y + 20, 460, a)
    case 'logo': return logoGrid(x + 260, y + 220, 170, a)
    case 'swatches': return swatches(x + 60, y + 120, a) + `<g transform="translate(${x + 200} ${y + 40})">${icon('Type', 0, 0, 90, P.light ? C.ink : '#fff', 1.6)}</g>`
    case 'camera': return camera(x + 60, y + 60, 400, a)
    case 'film': return filmStrip(x, y + 140, 560, a)
    case 'orbit': return orbit(x + 280, y + 220, 200, a, ['Search', 'Megaphone', 'MessagesSquare', 'Laptop'])
    case 'rocket': return rocketTrail(x + 40, y + 20, a)
    case 'compass': return tile(x + 140, y + 60, 300, 'Compass', a)
    case 'mail': return tile(x + 60, y + 80, 200, 'Mail', a) + tile(x + 300, y + 180, 200, 'MessageCircle', a)
    case 'leadform': return leadForm(x + 80, y + 40, 400, a)
    case 'whatsapp': return phone(x + 160, y - 20, 260, 480, chat(x + 186, y + 60, 210, a)) + tile(x + 400, y + 280, 120, 'MessageCircle', a)
    case 'catalog': return [0, 1, 2].map((i) => productCard(x + i * 180, y + (i % 2) * 40 + 20, 170, a)).join('')
    case 'dashboard': return dashboard(x, y + 20, a)
    case 'eye': return glass(x + 60, y + 60, 420, 300, 30) + icon('Eye', x + 200, y + 140, 140, a, 1.4) + sparkle(x + 450, y + 80, 22, a)
  }
}

/* ------------------------------ Services : une scène par expertise ------------------------------ */
type Scene = { family: Family; focal: [Focal, Focal?]; tile: string }
export const SERVICE_SCENES: Record<number, Scene> = {
  101: { family: 'strategy', focal: ['roadmap', 'checklist'], tile: 'Compass' },
  102: { family: 'ads', focal: ['target', 'bars'], tile: 'Megaphone' },
  103: { family: 'seo', focal: ['serp', 'gauge'], tile: 'Search' },
  124: { family: 'seo', focal: ['map', 'chat'], tile: 'MapPin' },
  104: { family: 'social', focal: ['post', 'calendar'], tile: 'MessagesSquare' },
  105: { family: 'web', focal: ['phone-site', 'gauge'], tile: 'Laptop' },
  106: { family: 'brand', focal: ['camera', 'film'], tile: 'Clapperboard' },
  107: { family: 'data', focal: ['dashboard', 'funnel'], tile: 'BarChart3' },
  108: { family: 'data', focal: ['ai-chat', 'network'], tile: 'Bot' },
  109: { family: 'seo', focal: ['ai-chat', 'schema'], tile: 'Sparkles' },
  110: { family: 'ads', focal: ['serp', 'bars'], tile: 'MousePointerClick' },
  111: { family: 'ads', focal: ['post', 'leadform'], tile: 'ThumbsUp' },
  112: { family: 'web', focal: ['store', 'cart'], tile: 'ShoppingBag' },
  113: { family: 'brand', focal: ['logo', 'swatches'], tile: 'Palette' },
  114: { family: 'brand', focal: ['billboard', 'press'], tile: 'Megaphone' },
  115: { family: 'web', focal: ['catalog', 'parcel'], tile: 'ShoppingCart' },
  116: { family: 'strategy', focal: ['orbit', 'dashboard'], tile: 'Orbit' },
  117: { family: 'ads', focal: ['video', 'bars'], tile: 'Music' },
  118: { family: 'ads', focal: ['avatars', 'funnel'], tile: 'Briefcase' },
  119: { family: 'social', focal: ['whatsapp', 'calendar'], tile: 'MessageCircle' },
  120: { family: 'social', focal: ['avatars', 'video'], tile: 'Star' },
  121: { family: 'strategy', focal: ['funnel', 'crm'], tile: 'Magnet' },
  122: { family: 'data', focal: ['flow', 'mail'], tile: 'Workflow' },
  123: { family: 'strategy', focal: ['rocket', 'curve'], tile: 'Rocket' },
}
export function serviceSVG2(id: number, seed: string) {
  const s = SERVICE_SCENES[id] ?? { family: 'strategy' as Family, focal: ['curve', 'checklist'] as [Focal, Focal], tile: 'Sparkles' }
  const a = ACCENT[s.family]
  P.light = false
  const r = rng(seed)
  // Scène principale au centre-droit (zone visible dans le hero), secondaire en retrait, tuile d'expertise en avant-plan
  const body =
    ribbon(1020, 560, 2.5, -10 + r() * 20, 0.55) +
    `<g transform="translate(${1020} ${150}) scale(.92)">${focal(s.focal[1] ?? 'curve', 0, 0, a)}</g>` +
    `<g transform="translate(${430} ${170}) scale(1.14)">${focal(s.focal[0], 0, 0, a)}</g>` +
    tile(860 + r() * 40, 560 + r() * 30, 190, s.tile, a) +
    sparkle(1480, 120, 18) + sparkle(420 + r() * 80, 140, 12, C.lilac)
  return frame(a, false, body, seed)
}

/* ------------------------------ Sous-services ------------------------------ */
export const SUB_FOCAL: [RegExp, Focal][] = [
  [/citations? locales?/i, 'checklist'], [/r[ée]putation locale/i, 'chat'], [/locale dans les moteurs ia/i, 'ai-chat'], [/google business profile/i, 'store'],
  [/audit|diagnostic|bilan/i, 'audit'], [/technique|vitesse|server|serveur/i, 'code'], [/local|maps|google business/i, 'map'],
  [/seo e-?commerce|seo shopify|référencement site e/i, 'product'], [/international|multiling/i, 'globe'], [/netlinking|mentions|backlink/i, 'network'],
  [/content|contenus? citables|rédaction|contenus d.expertise/i, 'docs'], [/geo|aeo|visibilit|chatgpt|entity/i, 'ai-chat'], [/données structurées|schema|pixel|api/i, 'schema'],
  [/suivi mensuel|reporting|rapport|tableau|dashboard|mesure|pilotage/i, 'dashboard'], [/search|google ads$/i, 'serp'], [/performance max|shopping|catalogue|advantage/i, 'catalog'],
  [/youtube|display|reels|tiktok|vidéo|video/i, 'video'], [/remarketing|retarget/i, 'retarget'], [/conversion|cro|tests|expérimentation/i, 'curve'],
  [/vitrine|wordpress|landing|refonte|ux|ui/i, 'browser'], [/site e-?commerce|boutique|woocommerce|création de boutique/i, 'store'],
  [/paiement|livraison/i, 'parcel'], [/maintenance|support|modération|e-réputation|réputation/i, 'shield'], [/chatbot|whatsapp|messages/i, 'whatsapp'],
  [/agents? ia/i, 'bot'], [/qualification|funnel|acquisition|lead gen|leads/i, 'funnel'], [/workflow|automatisation|intégrations|e-mail/i, 'flow'],
  [/crm|scoring/i, 'crm'], [/animation|publication|calendrier|plan marketing|plan annuel/i, 'calendar'], [/création de contenus|contenus du quotidien|social ads|facebook|instagram|meta/i, 'post'],
  [/créateurs|influence|personas|décideurs|ciblage/i, 'avatars'], [/brief|cadrage/i, 'brief'], [/stratégie|plan d.action|plan média|benchmark/i, 'roadmap'],
  [/relations presse|corporate/i, 'press'], [/campagnes 360|print|plv/i, 'billboard'], [/logo|refonte de marque/i, 'logo'], [/charte|plateforme de marque|naming/i, 'swatches'],
  [/photo/i, 'camera'], [/motion/i, 'film'], [/rétention|activation/i, 'mail'], [/multicanale/i, 'orbit'], [/lead ads|formulaire/i, 'leadform'],
  [/google ads|linkedin ads|tiktok ads|meta ads/i, 'target'], [/veille/i, 'eye'],
]
export const subFocal = (title: string, fallback: Focal): Focal => SUB_FOCAL.find(([re]) => re.test(title))?.[1] ?? fallback
export function subServiceSVG2(serviceId: number, title: string, seed: string) {
  const s = SERVICE_SCENES[serviceId] ?? { family: 'strategy' as Family, focal: ['curve'] as [Focal], tile: 'Sparkles' }
  const a = ACCENT[s.family]
  P.light = true
  const r = rng(seed)
  const f = subFocal(title, s.focal[0])
  const body =
    ribbon(1180, 640, 1.9, -24 + r() * 48, 0.38) +
    `<g transform="translate(${470 + r() * 40} ${150 + r() * 30}) scale(1.22)">${focal(f, 0, 0, a)}</g>` +
    tile(1240, 120 + r() * 60, 140, s.tile, a) +
    sparkle(1180 + r() * 100, 600, 16, a)
  const out = frame(a, true, body, seed)
  P.light = false
  return out
}

/* ------------------------------ Secteurs : 18 scènes ------------------------------ */
const building = (x: number, y: number, w: number, h: number, a: string) =>
  `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#efeaff"/></g><rect x="${x}" y="${y}" width="${w}" height="26" rx="10" fill="${a}"/>` +
  Array.from({ length: Math.floor((h - 60) / 54) * 3 }, (_, i) => `<rect x="${x + 22 + (i % 3) * ((w - 44) / 3)}" y="${y + 48 + Math.floor(i / 3) * 54}" width="${(w - 44) / 3 - 16}" height="32" rx="6" fill="${(i * 7) % 5 === 0 ? '#ffd88a' : C.lilac}" fill-opacity="${(i * 7) % 5 === 0 ? 0.9 : 0.6}"/>`).join('')
const car = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#sh)"><path d="M${x} ${y + w * 0.3} Q ${x + w * 0.05} ${y + w * 0.16} ${x + w * 0.22} ${y + w * 0.14} L ${x + w * 0.34} ${y} H ${x + w * 0.68} L ${x + w * 0.82} ${y + w * 0.14} Q ${x + w} ${y + w * 0.16} ${x + w} ${y + w * 0.3} V ${y + w * 0.36} H ${x} Z" fill="url(#acc)"/></g>` +
  `<path d="M${x + w * 0.37} ${y + w * 0.03} H ${x + w * 0.5} V ${y + w * 0.13} H ${x + w * 0.3} Z M${x + w * 0.53} ${y + w * 0.03} H ${x + w * 0.66} L ${x + w * 0.76} ${y + w * 0.13} H ${x + w * 0.53} Z" fill="#fff" fill-opacity=".7"/>` +
  [0.22, 0.78].map((f) => `<circle cx="${x + w * f}" cy="${y + w * 0.36}" r="${w * 0.09}" fill="${C.ink}" stroke="${C.lilac}" stroke-width="8"/>`).join('') + `<rect x="${x + w * 0.93}" y="${y + w * 0.2}" width="${w * 0.06}" height="16" rx="6" fill="#ffd88a"/>`
const crane = (x: number, y: number, h: number, a: string) =>
  `<g stroke="${a}" stroke-width="10" fill="none"><path d="M${x} ${y + h} V ${y}"/><path d="M${x - 120} ${y + 20} H ${x + 360}"/><path d="M${x} ${y - 40} L ${x - 120} ${y + 20} M ${x} ${y - 40} L ${x + 360} ${y + 20}" stroke-width="4"/></g>` +
  Array.from({ length: Math.floor(h / 40) }, (_, i) => `<path d="M${x - 12} ${y + 20 + i * 40} L ${x + 12} ${y + 60 + i * 40}" stroke="${a}" stroke-width="4"/>`).join('') +
  `<line x1="${x + 280}" y1="${y + 20}" x2="${x + 280}" y2="${y + 180}" stroke="#fff" stroke-width="3"/><rect x="${x + 250}" y="${y + 180}" width="60" height="40" rx="4" fill="${C.lilac}"/><rect x="${x - 150}" y="${y + 10}" width="60" height="40" fill="${C.ink}"/>`
const factory = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#sh)"><path d="M${x} ${y + 260} V ${y + 120} L ${x + w * 0.22} ${y + 60} V ${y + 120} L ${x + w * 0.44} ${y + 60} V ${y + 120} L ${x + w * 0.66} ${y + 60} V ${y + 120} H ${x + w} V ${y + 260} Z" fill="#efeaff"/></g>` +
  `<rect x="${x + w * 0.76}" y="${y - 40}" width="44" height="170" fill="${C.ink}"/><circle cx="${x + w * 0.8}" cy="${y - 70}" r="26" fill="#fff" fill-opacity=".3"/><circle cx="${x + w * 0.86}" cy="${y - 110}" r="34" fill="#fff" fill-opacity=".2"/>` +
  [0, 1, 2, 3].map((i) => `<rect x="${x + 30 + i * (w / 4.4)}" y="${y + 160}" width="${w / 6}" height="56" rx="6" fill="${a}" fill-opacity=".8"/>`).join('') + icon('Cog', x + w * 0.4, y + 270, 90, a, 1.6)
const bank = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#sh)"><path d="M${x} ${y + 90} L ${x + w / 2} ${y} L ${x + w} ${y + 90} Z" fill="url(#acc)"/></g><rect x="${x}" y="${y + 96}" width="${w}" height="24" fill="#efeaff"/>` +
  Array.from({ length: 5 }, (_, i) => `<rect x="${x + 26 + i * ((w - 52) / 4.6)}" y="${y + 132}" width="34" height="190" rx="6" fill="#efeaff"/>`).join('') + `<rect x="${x - 20}" y="${y + 330}" width="${w + 40}" height="30" rx="6" fill="${C.lilac}"/>`
const card = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${w * 0.62}" rx="${w * 0.07}" fill="url(#acc)"/></g><rect x="${x + w * 0.08}" y="${y + w * 0.22}" width="${w * 0.16}" height="${w * 0.12}" rx="8" fill="#ffd88a"/>${line(x + w * 0.08, y + w * 0.44, w * 0.6, 0.8, '#fff', 12)}${line(x + w * 0.08, y + w * 0.52, w * 0.3, 0.5, '#fff', 10)}`
const truck = (x: number, y: number, w: number, a: string) =>
  `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w * 0.68}" height="${w * 0.34}" rx="12" fill="#efeaff"/><path d="M${x + w * 0.7} ${y + w * 0.1} H ${x + w * 0.88} L ${x + w} ${y + w * 0.22} V ${y + w * 0.34} H ${x + w * 0.7} Z" fill="url(#acc)"/></g>` +
  `<g transform="translate(${x + w * 0.34} ${y + w * 0.17}) scale(${w / 2200}) translate(-200 -100)"><path d="${RIBBON}" fill="none" stroke="${a}" stroke-width="26"/></g>` +
  [0.16, 0.52, 0.86].map((f) => `<circle cx="${x + w * f}" cy="${y + w * 0.36}" r="${w * 0.06}" fill="${C.ink}" stroke="${C.lilac}" stroke-width="6"/>`).join('')
const containers = (x: number, y: number, a: string) =>
  [[0, 0, a], [130, 0, C.blue], [65, -80, C.lilac]].map(([dx, dy, c]) => `<g filter="url(#sh)"><rect x="${x + (dx as number)}" y="${y + (dy as number)}" width="124" height="74" rx="6" fill="${c}"/></g>` + Array.from({ length: 6 }, (_, i) => `<line x1="${x + (dx as number) + 14 + i * 19}" y1="${y + (dy as number) + 10}" x2="${x + (dx as number) + 14 + i * 19}" y2="${y + (dy as number) + 64}" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`).join('')).join('')
const tooth = (cx: number, cy: number, s: number, a: string) =>
  `<g filter="url(#sh)"><path d="M${cx - s} ${cy - s * 0.6} C ${cx - s} ${cy - s * 1.2}, ${cx - s * 0.3} ${cy - s * 1.1}, ${cx} ${cy - s * 0.85} C ${cx + s * 0.3} ${cy - s * 1.1}, ${cx + s} ${cy - s * 1.2}, ${cx + s} ${cy - s * 0.6} C ${cx + s} ${cy}, ${cx + s * 0.7} ${cy + s * 0.2}, ${cx + s * 0.55} ${cy + s * 1.1} C ${cx + s * 0.45} ${cy + s * 1.4}, ${cx + s * 0.15} ${cy + s * 1.3}, ${cx + s * 0.1} ${cy + s * 0.6} C ${cx} ${cy + s * 0.4}, ${cx} ${cy + s * 0.4}, ${cx - s * 0.1} ${cy + s * 0.6} C ${cx - s * 0.15} ${cy + s * 1.3}, ${cx - s * 0.45} ${cy + s * 1.4}, ${cx - s * 0.55} ${cy + s * 1.1} C ${cx - s * 0.7} ${cy + s * 0.2}, ${cx - s} ${cy}, ${cx - s} ${cy - s * 0.6} Z" fill="#fff"/></g>` + sparkle(cx + s * 0.9, cy - s * 0.9, s * 0.22, a)
const bottles = (x: number, y: number, a: string) =>
  `<g filter="url(#sh)"><rect x="${x}" y="${y + 60}" width="110" height="220" rx="30" fill="url(#acc)"/><rect x="${x + 30}" y="${y + 20}" width="50" height="50" rx="8" fill="${C.ink}"/>` +
  `<rect x="${x + 140}" y="${y + 120}" width="150" height="160" rx="24" fill="#efeaff"/><rect x="${x + 150}" y="${y + 90}" width="130" height="40" rx="10" fill="${a}"/>` +
  `<rect x="${x + 320}" y="${y}" width="70" height="280" rx="20" fill="${C.lilac}"/><rect x="${x + 335}" y="${y - 40}" width="40" height="50" rx="6" fill="${C.ink}"/></g>` + sparkle(x + 300, y + 30, 22) + sparkle(x - 30, y + 40, 14, C.lilac)
const crossSign = (cx: number, cy: number, s: number, a: string) =>
  `<g filter="url(#sh)"><path d="M${cx - s * 0.35} ${cy - s} H ${cx + s * 0.35} V ${cy - s * 0.35} H ${cx + s} V ${cy + s * 0.35} H ${cx + s * 0.35} V ${cy + s} H ${cx - s * 0.35} V ${cy + s * 0.35} H ${cx - s} V ${cy - s * 0.35} H ${cx - s * 0.35} Z" fill="url(#acc)"/></g>`
const plate = (cx: number, cy: number, r: number, a: string) =>
  `<g filter="url(#sh)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/></g><circle cx="${cx}" cy="${cy}" r="${r * 0.72}" fill="${C.lav}"/><circle cx="${cx - r * 0.2}" cy="${cy - r * 0.1}" r="${r * 0.22}" fill="${a}"/><circle cx="${cx + r * 0.2}" cy="${cy + r * 0.15}" r="${r * 0.18}" fill="#ffd88a"/><circle cx="${cx + r * 0.05}" cy="${cy - r * 0.3}" r="${r * 0.1}" fill="${C.blue}"/>` +
  `<rect x="${cx - r * 1.35}" y="${cy - r * 0.8}" width="16" height="${r * 1.6}" rx="8" fill="#efeaff"/><rect x="${cx + r * 1.25}" y="${cy - r * 0.8}" width="22" height="${r * 1.6}" rx="10" fill="#efeaff"/>`
const wheat = (x: number, y: number, a: string) =>
  [0, 1, 2].map((k) => `<path d="M${x + k * 70} ${y + 340} Q ${x + k * 70 + 10} ${y + 160} ${x + k * 70 - 10 + k * 10} ${y + 20}" stroke="#e2c08f" stroke-width="8" fill="none"/>` + Array.from({ length: 6 }, (_, i) => `<ellipse cx="${x + k * 70 + (i % 2 ? 16 : -16)}" cy="${y + 40 + i * 26}" rx="12" ry="22" fill="#e2c08f" transform="rotate(${i % 2 ? 30 : -30} ${x + k * 70} ${y + 40 + i * 26})"/>`).join('')).join('') +
  `<g filter="url(#sh)"><rect x="${x + 220}" y="${y + 230}" width="220" height="130" rx="12" fill="#c9a06b"/></g>` + [0, 1, 2].map((i) => `<rect x="${x + 220}" y="${y + 250 + i * 38}" width="220" height="8" fill="#a9824f"/>`).join('') + `<circle cx="${x + 420}" cy="${y + 40}" r="50" fill="#ffd88a" fill-opacity=".8"/>`
const hotel = (x: number, y: number, a: string) => building(x, y + 40, 300, 380, a) + `<rect x="${x + 110}" y="${y + 360}" width="80" height="60" rx="6" fill="${C.ink}"/>` + [0, 1, 2, 3, 4].map((i) => sparkle(x + 60 + i * 45, y + 10, 12, '#ffd88a')).join('')
const plane = (x: number, y: number, a: string) =>
  `<path d="M${x - 260} ${y + 260} C ${x - 140} ${y + 120}, ${x - 40} ${y + 160}, ${x} ${y}" stroke="#fff" stroke-width="5" stroke-dasharray="14 14" fill="none"/>` + `<g transform="translate(${x} ${y}) rotate(-35)">${icon('Plane', -60, -60, 120, '#fff', 1.6)}</g>`

type SectorScene = { a: string; draw: (x: number, y: number, a: string) => string; tiles: [string, string]; widget: Focal }
export const SECTOR_SCENES: Record<string, SectorScene> = {
  'immobilier-btp': { a: '#7B5CFF', draw: (x, y, a) => building(x + 40, y + 40, 220, 420, a) + building(x + 280, y + 160, 180, 300, C.blue), tiles: ['KeyRound', 'Home'], widget: 'map' },
  'hotellerie-tourisme': { a: '#8B5CF6', draw: (x, y, a) => hotel(x + 60, y, a), tiles: ['BedDouble', 'ConciergeBell'], widget: 'calendar' },
  'tourisme-agences-voyages': { a: '#4F7CFF', draw: (x, y, a) => globe(x + 220, y + 260, 200, a) + plane(x + 420, y + 40, a), tiles: ['Luggage', 'Palmtree'], widget: 'map' },
  restauration: { a: '#C25CF0', draw: (x, y, a) => plate(x + 260, y + 260, 170, a), tiles: ['ChefHat', 'UtensilsCrossed'], widget: 'post' },
  cosmetique: { a: '#C25CF0', draw: (x, y, a) => bottles(x + 60, y + 120, a), tiles: ['Sparkles', 'Flower2'], widget: 'post' },
  parapharmacie: { a: '#4AA8F0', draw: (x, y, a) => crossSign(x + 200, y + 200, 140, a) + productCard(x + 330, y + 160, 200, a), tiles: ['Pill', 'HeartPulse'], widget: 'catalog' },
  'sante-beaute': { a: '#4AA8F0', draw: (x, y, a) => tooth(x + 230, y + 220, 160, a), tiles: ['Stethoscope', 'CalendarCheck'], widget: 'calendar' },
  automobile: { a: '#4F7CFF', draw: (x, y, a) => car(x, y + 200, 560, a), tiles: ['Gauge', 'KeyRound'], widget: 'leadform' },
  industrie: { a: '#7B5CFF', draw: (x, y, a) => factory(x + 20, y + 140, 520, a), tiles: ['Factory', 'Globe'], widget: 'funnel' },
  btp: { a: '#8B5CF6', draw: (x, y, a) => crane(x + 160, y + 60, 420, a) + building(x + 300, y + 220, 200, 260, a), tiles: ['HardHat', 'Ruler'], widget: 'checklist' },
  'education-formation': { a: '#7B5CFF', draw: (x, y, a) => tile(x + 120, y + 60, 300, 'GraduationCap', a) + docs(x + 60, y + 400, 180), tiles: ['BookOpen', 'School'], widget: 'calendar' },
  'e-commerce': { a: '#3D8BFD', draw: (x, y, a) => phone(x + 120, y, 260, 480, productCard(x + 150, y + 70, 200, a)) + parcel(x + 360, y + 260, 200, a), tiles: ['ShoppingCart', 'Truck'], widget: 'curve' },
  'retail-ecommerce': { a: '#3D8BFD', draw: (x, y, a) => storefront(x + 40, y + 60, 480, a), tiles: ['ShoppingBag', 'MapPin'], widget: 'map' },
  'banque-assurance': { a: '#333498', draw: (x, y, a) => bank(x + 80, y + 60, 400, a), tiles: ['ShieldCheck', 'Landmark'], widget: 'docs' },
  'finance-fintech': { a: '#4F7CFF', draw: (x, y, a) => phone(x + 60, y, 260, 480, curve(x + 90, y + 160, 200, 160, a)) + card(x + 280, y + 260, 300, a), tiles: ['Wallet', 'ShieldCheck'], widget: 'curve' },
  logistique: { a: '#4AA8F0', draw: (x, y, a) => truck(x, y + 230, 560, a) + containers(x + 160, y + 100, a), tiles: ['Ship', 'MapPin'], widget: 'map' },
  agroalimentaire: { a: '#8B5CF6', draw: (x, y, a) => wheat(x + 60, y + 60, a), tiles: ['Wheat', 'Globe'], widget: 'catalog' },
  'services-b2b': { a: '#7B5CFF', draw: (x, y, a) => network(x + 260, y + 240, 230, a), tiles: ['Briefcase', 'Handshake'], widget: 'crm' },
}
export function sectorSVG2(key: string, seed: string) {
  const s = SECTOR_SCENES[key] ?? SECTOR_SCENES['services-b2b']
  P.light = false
  const r = rng(seed)
  const body =
    ribbon(1060, 700, 2.4, -8 + r() * 16, 0.45) +
    `<g transform="translate(1080 170) scale(.74)">${focal(s.widget, 0, 0, s.a)}</g>` +
    `<g transform="translate(470 170)">${s.draw(0, 0, s.a)}</g>` +
    tile(1110, 560, 150, s.tiles[0], s.a) + tile(1300, 600, 120, s.tiles[1], s.a) + sparkle(1460, 140, 16)
  return frame(s.a, false, body, seed)
}
