/**
 * Classement automatique d'un fichier Drive à partir de faits observables (dossier, nom, type MIME). Jamais de
 * relation ni de résultat inventé : chaque suggestion reste « à vérifier », la raison est consignée.
 */
export type Classification = { kind: string; reason: string; sensitive: boolean; importable: 'image' | 'preview' | 'none'; suggestedProject: string | null }

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

const HEALTH = /\b(dr|docteur|doctor|clinique|clinic|ophtalm\w*|medec\w*|medic\w*|sante|health|patient\w*|dentaire|dentist\w*|hopital|hospital|pharma\w*|chirurg\w*|kine\w*)\b/
const PERF = /\b(search ?console|gsc|ga4|analytics|google ?ads|meta ?ads|facebook ?ads|tiktok ?ads|linkedin ?ads|shopify|rapport|report|resultats?|results?|kpi|performance|dashboard|stats?|semrush|ahrefs|ranking|positions?)\b/
const SCREEN = /\b(screenshot|capture|ecran|site ?web|website|homepage|landing)\b/
const BRAND = /\b(branding|identite|logo|charte|brand ?book|guideline\w*)\b/
const CREATIVE = /\b(post|story|stories|reel|ads?|banniere|banner|affiche|flyer|visuel|creative|carrousel|carousel)\b/

const GENERIC_NAME = /^(untitled|img|dsc|ph|photo|image|video|vid|scan|capture|screenshot)[-_ ]?\d*/

/** Nom de projet suggéré : dossier le plus profond s'il n'est pas générique, sinon nom de fichier parlant. */
export function suggestProject(folderPath: string, name: string): string | null {
  const parts = folderPath.split('/').filter(Boolean).map((p) => p.trim())
  const generic = /^(les photos|les videos|photos|videos|videos reels|branding \/ identite visuelle|branding|identite visuelle|event|events|product photography|real estate|restauration)$/
  const deep = [...parts].reverse().find((p) => !generic.test(norm(p)))
  if (deep) return deep
  const base = name.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[-_]+/g, ' ').replace(/\(\d+\)|\bv\d+\b|\d+$/gi, '').trim()
  return base && !GENERIC_NAME.test(norm(base)) && base.length > 2 ? base : null
}

export function classify(input: { name: string; mimeType: string; folderPath: string }): Classification {
  const text = norm(`${input.folderPath} ${input.name}`)
  const mime = input.mimeType
  const sensitive = HEALTH.test(text)
  const suggestedProject = suggestProject(input.folderPath, input.name)
  const res = (kind: string, reason: string, importable: Classification['importable']): Classification => ({ kind, reason, sensitive, importable, suggestedProject })
  if (mime.startsWith('video/')) return res('video', 'type vidéo : reste dans le Drive, publication via YouTube seulement', 'none')
  if (mime === 'application/pdf') {
    if (BRAND.test(text)) return res('branding', 'PDF dans un dossier ou au nom « branding / charte » : aperçu importable', 'preview')
    if (PERF.test(text)) return res('performance', 'PDF au nom de rapport ou de plateforme publicitaire : preuve à vérifier', 'preview')
    return res('pdf', 'document PDF : aperçu importable, original dans le Drive', 'preview')
  }
  if (mime.startsWith('image/')) {
    const importable = /^image\/(jpeg|png|webp|svg\+xml|gif|tiff|heic|heif|avif)$/.test(mime) ? 'image' : 'none'
    if (PERF.test(text)) return res('performance', 'image au nom de rapport ou de plateforme : preuve de performance à vérifier', importable)
    if (SCREEN.test(text)) return res('screenshot', 'image au nom de capture de site', importable)
    if (BRAND.test(text)) return res('branding', 'image dans un dossier ou au nom « branding / logo / charte »', importable)
    if (CREATIVE.test(text)) return res('creative', 'image au nom de publication ou de visuel publicitaire', importable)
    return res('photo', 'image sans autre indice : photographie', importable)
  }
  if (/^application\/vnd\.google-apps\./.test(mime) || /officedocument|msword|text\//.test(mime)) return res('document', 'document : reste dans le Drive', 'none')
  return res('other', 'type non pris en charge : reste dans le Drive', 'none')
}

/** Nom de fichier SEO : projet ou dossier + type, en minuscules ASCII ; jamais le nom d'origine générique. */
export function seoFilename(c: Classification, folderPath: string, index: number, ext = 'webp'): string {
  const slug = (s: string) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const folder = folderPath.split('/').filter(Boolean).pop() ?? ''
  const base = [c.kind === 'other' ? '' : c.kind, slug(c.suggestedProject ?? '') || slug(folder), 'hooked-agency'].filter(Boolean).join('-')
  return `${base.slice(0, 70).replace(/-$/, '')}-${index}.${ext}`
}
