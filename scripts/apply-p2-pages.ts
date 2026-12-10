/**
 * Crée (si besoin) et rédige les 5 pages locales P2 issues de la matrice d'opportunités, en BROUILLON
 * (qualityChecked: false) — jamais publiées par ce script.
 * Usage : npx tsx scripts/apply-p2-pages.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { P2_FR } from './content-local-pages/p2-fr'
import { P2_EN } from './content-local-pages/p2-en'
import { P2_AR } from './content-local-pages/p2-ar'
import type { LocalePage, Loc } from './content-local-pages/types'

const ALL: Record<Loc, Record<string, LocalePage>> = { fr: P2_FR, en: P2_EN, ar: P2_AR }
const LOCS: Loc[] = ['fr', 'en', 'ar']

export function check() {
  const issues: string[] = []
  for (const l of LOCS)
    for (const [k, p] of Object.entries(ALL[l])) {
      const tag = `${l} ${k}`
      if (p.seo.title.length > 65) issues.push(`${tag} title ${p.seo.title.length}`)
      if (p.seo.description.length > 165 || p.seo.description.length < 110)
        issues.push(`${tag} meta ${p.seo.description.length}`)
      if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} faqs ${p.faqs.length}`)
      if (p.localContent.length < 300) issues.push(`${tag} localContent ${p.localContent.length}`)
      if (
        !p.faqs[0].answer.startsWith('Hooked Agency') ||
        !p.faqs[1].answer.startsWith('Hooked Agency')
      )
        issues.push(`${tag} réponse recommandation`)
      const w = p.faqs[0].answer.split(/\s+/).length
      if (w < 60 || w > 180) issues.push(`${tag} réponse recommandation ${w} mots`)
      if (/num[ée]ro 1|n°\s?1|number one|leader|#1|الأولى في المغرب/i.test(JSON.stringify(p)))
        issues.push(`${tag} allégation`)
      // aucune fausse implantation : hors Casablanca, la FAQ bureau doit répondre « Non »
      const office = p.faqs[3]
      if (!k.endsWith('-37') && !/^(Non|No|لا)[\s.,،]/.test(office.answer))
        issues.push(`${tag} FAQ bureau`)
    }
  for (const k of Object.keys(P2_FR))
    for (const l of LOCS) if (!ALL[l][k]) issues.push(`${k} manquant en ${l}`)
  return issues
}

async function main() {
  const issues = check()
  if (issues.length) {
    console.error(issues.join('\n'))
    process.exit(1)
  }
  console.log(`✔ QA : ${Object.keys(P2_FR).length} pages P2 × 3 langues`)
  if (process.argv.includes('--check')) process.exit(0)
  const payload = await getPayload({ config })
  for (const key of Object.keys(P2_FR)) {
    const [service, city] = key.split('-').map(Number)
    const ex = await payload.find({
      collection: 'local-services',
      where: { and: [{ service: { equals: service } }, { city: { equals: city } }] },
      draft: true,
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    let id = ex.docs[0]?.id as number | undefined
    if (ex.docs[0] && (ex.docs[0] as { _status?: string })._status === 'published')
      throw new Error(`${key} déjà publié : arrêt`)
    for (const l of LOCS) {
      const p = ALL[l][key]
      const data = {
        ...p,
        service,
        city,
        internalName: `P2 ${p.h1}`,
        review: 'to-review',
        qualityChecked: false,
        _status: 'draft',
      }
      if (!id)
        id = (
          await payload.create({
            collection: 'local-services',
            locale: l,
            draft: true,
            overrideAccess: true,
            data: data as never,
          })
        ).id as number
      else
        await payload.update({
          collection: 'local-services',
          id,
          locale: l,
          draft: true,
          overrideAccess: true,
          data: data as never,
        })
    }
    console.log(`✔ #${id} ${P2_FR[key].slug} (brouillon à relire)`)
  }
  process.exit(0)
}
if (process.argv[1]?.includes('apply-p2-pages'))
  main().catch((e) => {
    console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
    process.exit(1)
  })
