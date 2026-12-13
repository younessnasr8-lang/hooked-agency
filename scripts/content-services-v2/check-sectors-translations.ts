/**
 * Contrôle de sectors-translations.ts contre la dernière version FR en base (lecture seule).
 *   npx tsx scripts/content-services-v2/check-sectors-translations.ts
 * Vérifie : champs FR non vides traduits, même nombre d'éléments par tableau, SEO title ≤ 60 et meta 110–160,
 * format des slugs, unicité interne, absence dans sectors/services/cities/local_services/pages_locales
 * et dans les brouillons d'autres secteurs, aucun chiffre absent du FR.
 */
import { execFileSync } from 'node:child_process'
import { SECTOR_TRANSLATIONS, type SectorLoc } from './sectors-translations'

const IDS = [57, 58, 59, 62, 63, 64, 65, 66]

function sql(q: string): string[] {
  const out = execFileSync('su', ['postgres', '-c', `psql -d hooked -At -F '\t' -v ON_ERROR_STOP=1`], { cwd: '/tmp', encoding: 'utf8', input: q.replace(/\s+/g, ' ') + ';' })
  return out.split('\n').filter(Boolean)
}

type Fr = Record<string, string | number>
const frRows = sql(`select v.parent_id, coalesce(l.version_name,''), coalesce(l.version_slug,''), coalesce(l.version_description,''),
  coalesce(l.version_h1,''), coalesce(l.version_intro,''), coalesce(l.version_approach,''), coalesce(l.version_seo_title,''),
  coalesce(l.version_seo_description,''), coalesce(l.version_seo_primary_keyword,''),
  (select count(*) from _sectors_v_version_challenges c where c._parent_id=v.id and c._locale='fr'),
  (select count(*) from _sectors_v_version_faqs f where f._parent_id=v.id and f._locale='fr'),
  (select count(*) from _sectors_v_texts t where t.parent_id=v.id and t.locale='fr' and t.path like 'seo.secondaryKeywords%')
  from _sectors_v v join _sectors_v_locales l on l._parent_id=v.id and l._locale='fr'
  where v.latest and v.parent_id in (${IDS.join(',')})`)
const FR = new Map<number, Fr>()
for (const r of frRows) {
  const c = r.split('\t')
  FR.set(Number(c[0]), {
    name: c[1], slug: c[2], description: c[3], h1: c[4], intro: c[5], approach: c[6],
    'seo.title': c[7], 'seo.description': c[8], 'seo.primaryKeyword': c[9],
    challenges: Number(c[10]), faqs: Number(c[11]), 'seo.secondaryKeywords': Number(c[12]),
  })
}

const existing = new Map<string, string>()
for (const t of ['sectors', 'services', 'cities', 'local_services', 'pages']) {
  for (const r of sql(`select _locale, slug from ${t}_locales where slug is not null`)) {
    const [loc, slug] = r.split('\t')
    existing.set(`${loc}|${slug}`, t)
  }
}
const otherDrafts = new Map<string, number>()
for (const r of sql(`select l._locale, l.version_slug, v.parent_id from _sectors_v v join _sectors_v_locales l on l._parent_id=v.id where v.latest and l.version_slug is not null`)) {
  const [loc, slug, pid] = r.split('\t')
  otherDrafts.set(`${loc}|${slug}`, Number(pid))
}

const errors: string[] = []
const seen = new Map<string, string>()
const get = (d: SectorLoc, k: string): string => (k.startsWith('seo.') ? (d.seo as Record<string, unknown>)[k.slice(4)] : (d as Record<string, unknown>)[k]) as string
const digits = (s: string) => new Set(s.match(/\d+/g) ?? [])

for (const id of IDS) {
  const fr = FR.get(id)
  const tr = SECTOR_TRANSLATIONS[id]
  if (!fr) { errors.push(`${id}: version FR introuvable`); continue }
  if (!tr) { errors.push(`${id}: traduction manquante`); continue }
  const frText = Object.values(fr).filter((v) => typeof v === 'string').join(' ')
  for (const loc of ['en', 'ar'] as const) {
    const d = tr[loc]
    const t = `${id} ${loc}`
    for (const k of ['name', 'slug', 'description', 'h1', 'intro', 'approach', 'seo.title', 'seo.description', 'seo.primaryKeyword']) {
      if (String(fr[k]).trim() && !String(get(d, k) ?? '').trim()) errors.push(`${t}: ${k} vide alors que le FR est rempli`)
    }
    if (d.challenges.length !== fr.challenges) errors.push(`${t}: challenges ${d.challenges.length} ≠ FR ${fr.challenges}`)
    if (d.faqs.length !== fr.faqs) errors.push(`${t}: faqs ${d.faqs.length} ≠ FR ${fr.faqs}`)
    if (d.seo.secondaryKeywords.length !== fr['seo.secondaryKeywords']) errors.push(`${t}: secondaryKeywords ≠ FR`)
    const tl = [...d.seo.title].length
    const dl = [...d.seo.description].length
    if (tl > 60) errors.push(`${t}: SEO title ${tl} > 60`)
    if (dl < 110 || dl > 160) errors.push(`${t}: meta ${dl} hors 110–160`)
    if (loc === 'en' && !/^digital-marketing-[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) errors.push(`${t}: slug EN invalide`)
    if (loc === 'ar' && !/^التسويق-الرقمي-ل[؀-ۿ]+(-[؀-ۿ]+)*$/.test(d.slug)) errors.push(`${t}: slug AR invalide`)
    const key = `${loc}|${d.slug}`
    if (seen.has(key)) errors.push(`${t}: slug en double avec ${seen.get(key)}`); else seen.set(key, t)
    if (existing.has(key)) errors.push(`${t}: slug déjà utilisé dans ${existing.get(key)}_locales`)
    const draftOwner = otherDrafts.get(key)
    if (draftOwner !== undefined && draftOwner !== id) errors.push(`${t}: slug utilisé par le brouillon du secteur ${draftOwner}`)
    const all = [d.name, d.description, d.h1, d.intro, d.approach, d.seo.title, d.seo.description,
      ...d.challenges.flatMap((c) => [c.title, c.text]), ...d.faqs.flatMap((f) => [f.question, f.answer])].join(' ')
    const frDigits = digits(frText)
    for (const n of digits(all)) if (!frDigits.has(n)) errors.push(`${t}: chiffre « ${n} » absent du FR`)
    console.log(`${t.padEnd(7)} title ${String(tl).padStart(2)} · meta ${String(dl).padStart(3)} · ${d.slug}`)
  }
}

if (errors.length) {
  console.error(`\n${errors.length} erreur(s) :\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`\nOK : ${IDS.length} secteurs × 2 langues, ${existing.size} slugs existants comparés, aucune erreur.`)
