/**
 * Présentation (et donc meta description) des projets sites web : remplit seulement les champs vides, en français.
 *
 *   npx tsx scripts/project-summaries-set.ts [--apply]
 *
 * Faits uniquement : activité telle que le client la présente sur son propre site (titre de la page d'accueil relevé
 * lors des captures du 17/12/2026) et pages réellement capturées. Aucun chiffre, aucun résultat.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const apply = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (apply && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') throw new Error('Production : PHASE2_PRODUCTION=confirme requis.')

const S: Record<string, string> = {
  'centre-dentaire-zoubid-mohammedia-site-web': 'Site du Centre Dentaire Zoubid à Mohammedia réalisé par Hooked Agency : soins, à propos, blog et FAQ, en captures ordinateur et mobile.',
  'parfums-sophie-la-girafe-site-e-commerce': 'Boutique en ligne Parfums Sophie la Girafe réalisée par Hooked Agency : collections, coffrets cadeaux et histoire de la marque, ordinateur et mobile.',
  'osrah-cosmetics-site-e-commerce': 'Boutique en ligne Osrah Cosmetics réalisée par Hooked Agency : soins visage, corps et cheveux, magasins, en captures ordinateur et mobile.',
  'sehati-medical-site-web': 'Site de Sehati Medical réalisé par Hooked Agency : accueil, à propos, marques et contact, en captures ordinateur et mobile.',
  'renovbardage-site-web': 'Site de Renov Bardage France, rénovation de bardage métallique, réalisé par Hooked Agency : captures ordinateur et mobile.',
  'technicoat-site-web': 'Site de Technicoat, peinture industrielle et anticorrosion, réalisé par Hooked Agency : captures ordinateur et mobile.',
  'mawa-electric-site-web': 'Site de Mawa Electric réalisé par Hooked Agency : page d’accueil en captures tablette et mobile.',
  'danialand-site-web': 'Site du parc de loisirs Danialand réalisé par Hooked Agency : aquapark, téléphérique, restauration et contact, ordinateur et mobile.',
  'hr-now-site-web': 'Site de HR Now, cabinet de recrutement et de conseil RH, réalisé par Hooked Agency : recrutement, formation, coaching, ordinateur et mobile.',
  'keys-hr-site-web': 'Site de Keys Human Resources réalisé par Hooked Agency : expertise, offres d’emploi, candidature spontanée et contact, ordinateur et mobile.',
  'casablanca-city-center-site-web': 'Site de Casablanca City Center, hôtel et suites à Maârif, réalisé par Hooked Agency : chambres, galerie et contact, ordinateur et mobile.',
}
for (const [k, v] of Object.entries(S)) if (v.length > 155) throw new Error(`${k} : ${v.length} caractères (155 au plus)`)
if (new Set(Object.values(S)).size !== Object.keys(S).length) throw new Error('descriptions en double')

const payload = await getPayload({ config })
let n = 0
for (const [slug, text] of Object.entries(S)) {
  const r = await payload.find({ collection: 'portfolio-projects', where: { slug: { equals: slug } }, locale: 'fr', fallbackLocale: false as never, depth: 0, limit: 1, overrideAccess: true })
  const p = r.docs[0] as { id: number; summary?: string | null } | undefined
  if (!p) { console.log(`— ${slug} : introuvable`); continue }
  if (String(p.summary ?? '').trim()) { console.log(`= ${slug} : présentation déjà renseignée, conservée`); continue }
  console.log(`${apply ? '✔' : '·'} ${slug} (${text.length} car.) : ${text}`)
  if (apply) { await payload.update({ collection: 'portfolio-projects', id: p.id, locale: 'fr', data: { summary: text } as never, overrideAccess: true }); n++ }
}
console.log(apply ? `${n} présentation(s) écrite(s).` : '(simulation : relancer avec --apply)')
await new Promise((r) => setTimeout(r, 3000))
process.exit(0)
