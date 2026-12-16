import { createHash } from 'node:crypto'
import sharp, { type Metadata } from 'sharp'
import { sanitizeSvg } from './svg'

/** Réglages d'optimisation (global « media-settings ») ; valeurs par défaut sûres si le global est vide. */
export type MediaSettings = { quality: number; maxWidth: number; autoMetadata: boolean }
export const MEDIA_DEFAULTS: MediaSettings = { quality: 82, maxWidth: 2560, autoMetadata: true }

export function normalizeSettings(s: Partial<MediaSettings> | null | undefined): MediaSettings {
  const n = (v: unknown, min: number, max: number, d: number) => {
    const x = Number(v)
    return Number.isFinite(x) ? Math.min(max, Math.max(min, Math.round(x))) : d
  }
  return {
    quality: n(s?.quality, 40, 95, MEDIA_DEFAULTS.quality),
    maxWidth: n(s?.maxWidth, 640, 4096, MEDIA_DEFAULTS.maxWidth),
    autoMetadata: s?.autoMetadata !== false,
  }
}

export const sha256 = (data: Buffer) => createHash('sha256').update(data).digest('hex')

export type Optimized = {
  data: Buffer
  mimetype: string
  name: string
  status: 'done' | 'skipped' | 'failed'
  originalBytes: number
  storedBytes: number
  note: string
}

const swapExt = (name: string, ext: string) => `${name.replace(/\.[a-z0-9]+$/i, '')}.${ext}`

/**
 * Optimise un fichier téléversé. JPEG et PNG → WebP (qualité réglable, largeur bornée) ; WebP trop large → redimensionné ;
 * SVG → contrôlé et assaini, jamais rastérisé ; autres formats (GIF animé, AVIF, vidéo) conservés.
 * En cas d'échec du traitement, l'original est conservé et l'échec signalé : un téléversement n'est jamais perdu.
 * Un SVG dangereux lève une erreur (refus explicite).
 */
export async function optimizeUpload(file: { data: Buffer; mimetype: string; name: string }, s: MediaSettings): Promise<Optimized> {
  const base = { originalBytes: file.data.length }
  if (file.mimetype === 'image/svg+xml') {
    const r = sanitizeSvg(file.data.toString('utf8'))
    if (!r.ok) throw new Error(r.reason)
    const data = Buffer.from(r.svg, 'utf8')
    return { ...base, data, mimetype: file.mimetype, name: file.name, status: 'done', storedBytes: data.length, note: 'SVG assaini, vectoriel conservé' }
  }
  const raster = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)
  if (!raster) return { ...base, ...file, status: 'skipped', storedBytes: file.data.length, note: 'format conservé tel quel' }
  let meta: Metadata
  try {
    meta = await sharp(file.data, { failOn: 'error' }).metadata()
  } catch {
    // Fichier illisible ou corrompu : refus explicite (aucune taille ne pourrait être générée)
    throw new Error('Fichier image illisible ou corrompu : exportez-le de nouveau puis téléversez-le')
  }
  try {
    const img = sharp(file.data, { failOn: 'error' }).rotate()
    const tooWide = (meta.width ?? 0) > s.maxWidth
    if (file.mimetype === 'image/webp' && !tooWide)
      return { ...base, ...file, status: 'skipped', storedBytes: file.data.length, note: 'déjà en WebP à la bonne taille (pas de recompression)' }
    const out = await img
      .resize({ width: s.maxWidth, withoutEnlargement: true })
      .webp({ quality: s.quality, effort: 4 })
      .toBuffer()
    // Un PNG très compressé peut grossir en WebP : on garde alors l'original
    if (out.length >= file.data.length && !tooWide)
      return { ...base, ...file, status: 'skipped', storedBytes: file.data.length, note: 'WebP plus lourd que l’original : original conservé' }
    return { ...base, data: out, mimetype: 'image/webp', name: swapExt(file.name, 'webp'), status: 'done', storedBytes: out.length, note: `WebP q${s.quality}${tooWide ? `, largeur ramenée à ${s.maxWidth}px` : ''}` }
  } catch (e) {
    return { ...base, ...file, status: 'failed', storedBytes: file.data.length, note: `optimisation impossible, original conservé : ${(e as Error).message.slice(0, 160)}` }
  }
}
