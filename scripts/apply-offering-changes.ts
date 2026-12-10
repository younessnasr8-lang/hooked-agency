/**
 * Décision de la direction (10/12/2026) : radio et organisation événementielle retirées provisoirement des prestations.
 * Les livrables concernés sont décochés (« Proposé actuellement »), pas supprimés : réactivables depuis le dashboard.
 * Chaque modification crée une version (historique et restauration dans Payload).
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

type Loc = 'fr' | 'en' | 'ar'
const RADIO_EVENT =
  /radio|événementiel|evenementiel|event communication|إذاعة|التواصل في الفعاليات/i
const REPLACE: Record<Loc, [RegExp, string][]> = {
  fr: [
    [/, relations presse et événementiel/g, ' et relations presse'],
    [/relations presse et événementiel/g, 'relations presse'],
    [
      /relations presse, communication événementielle et supports imprimés/g,
      'relations presse, contenus et supports imprimés',
    ],
  ],
  en: [
    [/, PR and events/g, ' and PR'],
    [/PR and events/g, 'PR'],
    [/press relations and events/g, 'press relations'],
    [/press relations, event communication and print/g, 'press relations, content and print'],
  ],
  ar: [
    [/ والعلاقات الإعلامية والفعاليات/g, ' والعلاقات الإعلامية'],
    [/وعلاقات إعلامية وفعاليات/g, 'وعلاقات إعلامية'],
    [
      /والعلاقات الإعلامية والتواصل في الفعاليات والمطبوعات/g,
      'والعلاقات الإعلامية والمحتوى والمطبوعات',
    ],
  ],
}
const fix = (loc: Loc, v?: string | null) =>
  v ? REPLACE[loc].reduce((s, [re, to]) => s.replace(re, to), v) : v

async function main() {
  const payload = await getPayload({ config })
  const svc = (
    await payload.find({
      collection: 'services',
      where: { slug: { equals: 'agence-de-communication' } },
      locale: 'fr',
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
  ).docs[0]
  if (!svc) throw new Error('service communication introuvable')
  const NEW_360: Record<Loc, string> = {
    fr: 'Campagnes 360° (digital, affichage, print)',
    en: '360° campaigns (digital, outdoor, print)',
    ar: 'حملات 360° (رقمي، لوحات إعلانية، مطبوعات)',
  }
  for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
    const d = (await payload.findByID({
      collection: 'services',
      id: svc.id,
      locale: loc,
      fallbackLocale: false,
      depth: 0,
      overrideAccess: true,
    })) as unknown as {
      cardDescription?: string
      intro?: string
      directAnswer?: string
      deliverables?: { id?: string; item: string; available?: boolean }[]
    }
    const deliverables = (d.deliverables ?? []).map((x) =>
      RADIO_EVENT.test(x.item) ? { ...x, available: false } : x,
    )
    if (!deliverables.some((x) => x.item === NEW_360[loc]))
      deliverables.push({ item: NEW_360[loc], available: true })
    await payload.update({
      collection: 'services',
      id: svc.id,
      locale: loc,
      overrideAccess: true,
      // _status explicite : sinon Payload repart du dernier brouillon et dépublie la page
      data: {
        cardDescription: fix(loc, d.cardDescription),
        intro: fix(loc, d.intro),
        deliverables,
        directAnswer: fix(loc, d.directAnswer),
        _status: 'published',
      } as never,
    })
    console.log(
      'service communication',
      loc,
      deliverables.filter((x) => x.available === false).map((x) => x.item),
    )
  }
  const local = (
    await payload.find({
      collection: 'local-services',
      where: { slug: { equals: 'agence-de-communication-casablanca' } },
      locale: 'fr',
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
  ).docs[0]
  if (local)
    for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
      const d = (await payload.findByID({
        collection: 'local-services',
        id: local.id,
        locale: loc,
        depth: 0,
        overrideAccess: true,
      })) as unknown as { intro?: string }
      await payload.update({
        collection: 'local-services',
        id: local.id,
        locale: loc,
        overrideAccess: true,
        data: { intro: fix(loc, d.intro), _status: 'published' } as never,
      })
      console.log('communication casablanca', loc, fix(loc, d.intro))
    }
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
