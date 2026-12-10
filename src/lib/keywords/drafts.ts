import type { Payload } from 'payload'

type Opp = {
  id: number
  kind: string
  status: string
  priority?: string
  language: 'fr' | 'en' | 'ar'
  service?: number
  city?: number
  recommendedUrl?: string
  h1?: string
  seoTitle?: string
  metaDescription?: string
  outline?: { h2: string; h3?: string }[]
  secondaryText?: string
  primaryKeywordText?: string
  primaryVolumeRange?: string
  internalLinks?: { url: string; anchor: string; exists?: boolean }[]
  geoPrompts?: string
  localServiceDraft?: number
}

export type DraftResult = { id: number; existed: boolean } | { error: string }

/**
 * Crée le brouillon de page service × ville d'une opportunité validée.
 * Le brouillon reçoit H1, title, meta et le brief éditorial ; intro et contenu local restent vides :
 * ils doivent être rédigés à partir de faits réels, puis contrôlés (`qualityChecked`) avant toute publication.
 */
export async function createDraftFromOpportunity(
  payload: Payload,
  id: number,
): Promise<DraftResult> {
  const o = (await payload.findByID({
    collection: 'seo-opportunities',
    id,
    depth: 0,
    overrideAccess: true,
  })) as unknown as Opp
  if (o.kind !== 'new-local-page' || !o.service || !o.city)
    return {
      error: 'Seules les opportunités « Nouvelle page service × ville » créent un brouillon.',
    }
  if (o.status !== 'validated' && o.status !== 'draft-created')
    return { error: 'Validez d’abord l’opportunité.' }
  if (o.localServiceDraft) return { id: o.localServiceDraft, existed: true }

  const exists = await payload.find({
    collection: 'local-services',
    depth: 0,
    limit: 1,
    draft: true,
    overrideAccess: true,
    where: { and: [{ service: { equals: o.service } }, { city: { equals: o.city } }] },
  })
  let draftId = exists.docs[0]?.id as number | undefined

  const brief = [
    `Mot-clé principal : ${o.primaryKeywordText}${o.primaryVolumeRange ? ` (${o.primaryVolumeRange} recherches / mois, Keyword Planner)` : ''}`,
    `Priorité : P${o.priority ?? '?'} · URL : ${o.recommendedUrl ?? ''}`,
    '',
    'Plan :',
    ...(o.outline ?? []).map((x) => `H2 ${x.h2}${x.h3 ? `\n   H3 ${x.h3}` : ''}`),
    '',
    'Mots-clés secondaires :',
    o.secondaryText ?? '',
    '',
    'Liens internes :',
    ...(o.internalLinks ?? []).map(
      (l) => `${l.anchor} → ${l.url}${l.exists === false ? ' (page à publier)' : ''}`,
    ),
    '',
    'Questions GEO suivies :',
    o.geoPrompts ?? '',
    '',
    'À rédiger avant publication : intro, contenu local réel (≥ 300 caractères : clients, secteurs, quartiers, contexte),',
    'FAQ locale. Ne pas évoquer de bureau dans cette ville : Hooked est basée à Casablanca.',
  ].join('\n')

  if (!draftId) {
    const [svc, city] = await Promise.all([
      payload.findByID({
        collection: 'services',
        id: o.service,
        locale: 'fr',
        depth: 0,
        draft: true,
        overrideAccess: true,
      }),
      payload.findByID({
        collection: 'cities',
        id: o.city,
        locale: 'fr',
        depth: 0,
        overrideAccess: true,
      }),
    ])
    const slug = (o.recommendedUrl ?? '').split('/').pop() || `${svc.slug}-${city.slug}`
    const doc = await payload.create({
      collection: 'local-services',
      locale: o.language,
      draft: true,
      overrideAccess: true,
      data: {
        internalName: `${svc.title} × ${city.name} (${o.language.toUpperCase()})`,
        service: o.service,
        city: o.city,
        slug,
        h1: o.h1,
        intro: '',
        localContent: '',
        qualityChecked: false,
        review: 'todo',
        editorialBrief: brief,
        seo: { title: o.seoTitle, description: o.metaDescription },
        _status: 'draft',
      } as never,
    })
    draftId = doc.id as number
  }
  await payload.update({
    collection: 'seo-opportunities',
    id,
    overrideAccess: true,
    data: { status: 'draft-created', localServiceDraft: draftId } as never,
  })
  return { id: draftId, existed: Boolean(exists.docs[0]) }
}

/** Valide un lot d'opportunités (le hook ajoute leurs questions GEO aux prompts IA). */
export async function validateOpportunities(payload: Payload, where: Record<string, unknown>) {
  const res = await payload.find({
    collection: 'seo-opportunities',
    depth: 0,
    limit: 1000,
    pagination: false,
    overrideAccess: true,
    where: { and: [where, { status: { equals: 'proposed' } }] } as never,
    select: { kind: true },
  })
  const validated: number[] = []
  for (const d of res.docs) {
    await payload.update({
      collection: 'seo-opportunities',
      id: d.id,
      overrideAccess: true,
      data: { status: 'validated' } as never,
    })
    validated.push(d.id as number)
  }
  return validated
}
