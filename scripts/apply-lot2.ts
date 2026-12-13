/**
 * Lot 2 (13/12/2026) — fiche Google, pages publicité à demande confirmée, secteurs complétés. Idempotent ;
 * staging ou local uniquement.   npx tsx scripts/apply-lot2.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (!/staging\.|localhost|127\.0\.0\.1/.test(site)) {
  console.error(`✘ refusé : NEXT_PUBLIC_SITE_URL=${site || '(vide)'} n'est ni le staging ni un poste local`)
  process.exit(1)
}
const payload = await getPayload({ config })
const opts = { overrideAccess: true, depth: 0 } as const
const strip = (d: Record<string, unknown>) => {
  const { id: _i, createdAt: _c, updatedAt: _u, _status: _s, ...rest } = d
  return rest
}

// 1. Fiche Google Business Profile officielle (lien fourni par la direction le 13/12/2026)
const GBP = 'https://maps.app.goo.gl/17ynvpPaqrh1Mu5R6'
const settings = (await payload.findGlobal({ slug: 'site-settings', ...opts })) as { googleMapsUrl?: string }
if (!settings.googleMapsUrl) {
  await payload.updateGlobal({ slug: 'site-settings', ...opts, data: { googleMapsUrl: GBP } as never })
  console.log('✔ lien de la fiche Google enregistré')
}

// 2. Pages publicité à demande mesurée (Casablanca, Marrakech, Tanger) : contenu FR/EN/AR complet relu,
//    contrôle qualité validé sur demande écrite de la direction (13/12/2026), publiées sur le staging.
for (const slug of ['agence-publicite-casablanca', 'agence-publicite-marrakech', 'agence-publicite-tanger']) {
  const d = (await payload.find({ collection: 'local-services', where: { slug: { equals: slug } }, locale: 'fr', draft: true, limit: 1, ...opts })).docs[0] as { id: number; _status?: string } | undefined
  if (!d) { console.warn(`! ${slug} introuvable`); continue }
  if (d._status === 'published') { console.log(`= ${slug} déjà publiée`); continue }
  const ok = await Promise.all(LOCS.map(async (loc) => Boolean(((await payload.findByID({ collection: 'local-services', id: d.id, locale: loc, draft: true, fallbackLocale: false as never, ...opts })) as { slug?: string; localContent?: string }).localContent)))
  if (ok.includes(false)) { console.warn(`! ${slug} : traduction incomplète, non publiée`); continue }
  for (const loc of LOCS) {
    const cur = (await payload.findByID({ collection: 'local-services', id: d.id, locale: loc, draft: true, fallbackLocale: false as never, ...opts })) as unknown as Record<string, unknown>
    await payload.update({ collection: 'local-services', id: d.id, locale: loc, ...opts, draft: false, data: { ...strip(cur), qualityChecked: true, _status: 'published' } as never })
  }
  console.log(`✔ publiée : ${slug} (FR, EN, AR)`)
}

// 3. Secteurs ajoutés en dernier : problématiques, FAQ et services recommandés
try {
  const { SECTORS_COMPLETE } = (await import('./content-services-v2/sectors-complete')) as {
    SECTORS_COMPLETE: Record<number, { recommendedServices: number[] } & Record<Loc, { challenges: unknown[]; faqs: unknown[] }>>
  }
  for (const [id, s] of Object.entries(SECTORS_COMPLETE)) {
    const sid = Number(id)
    const doc = (await payload.find({ collection: 'sectors', where: { id: { equals: sid } }, draft: true, limit: 1, ...opts })).docs[0] as { _status?: string } | undefined
    if (!doc) continue
    const pub = ((await payload.findByID({ collection: 'sectors', id: sid, ...opts })) as { _status?: string })._status === 'published'
    // tableaux localisés : écrits langue par langue
    for (const loc of LOCS)
      await payload.update({ collection: 'sectors', id: sid, locale: loc, ...opts, draft: !pub, data: { challenges: s[loc].challenges, faqs: s[loc].faqs, recommendedServices: s.recommendedServices, ...(pub ? { _status: 'published' } : {}) } as never })
    console.log(`✔ secteur ${sid} complété${pub ? ' (en ligne)' : ' (brouillon)'}`)
  }
} catch (e) {
  console.warn(`! secteurs : ${(e as Error).message.split('\n')[0]}`)
}
process.exit(0)
