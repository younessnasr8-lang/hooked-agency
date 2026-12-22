import type { Payload } from 'payload'

/**
 * Tableau d'avancement affiché en haut du dashboard Hooked OS :
 * ce qui manque avant la mise en ligne, et ce qui est masqué sur le site public en attendant.
 */
type Item = { label: string; value: string; ok: boolean; href: string; hint?: string }

async function count(
  payload: Payload,
  collection: Parameters<Payload['count']>[0]['collection'],
  where?: object,
  locale?: string,
) {
  const r = await payload.count({
    collection,
    where: where as never,
    overrideAccess: true,
    locale: locale as never,
  })
  return r.totalDocs
}

export async function Readiness({ payload }: { payload: Payload }) {
  const s = await payload.findGlobal({ slug: 'site-settings', overrideAccess: true })
  const [
    clients,
    clientsOk,
    experts,
    expertsPhoto,
    cases,
    casesOk,
    testi,
    testiOk,
    kw,
    kwVol,
    prompts,
    promptsAll,
    promptsObserved,
    mediaCity,
    draftServices,
  ] = await Promise.all([
    count(payload, 'clients'),
    count(payload, 'clients', {
      and: [{ verified: { equals: true } }, { permission: { equals: 'granted' } }],
    }),
    count(payload, 'experts'),
    count(payload, 'experts', { photo: { exists: true } }),
    count(payload, 'case-studies'),
    count(payload, 'case-studies', { verified: { equals: true } }),
    count(payload, 'testimonials'),
    count(payload, 'testimonials', { verified: { equals: true } }),
    count(payload, 'keywords'),
    // Volumes réels : chiffre exact ou tranche Keyword Planner (compte sans dépenses publicitaires)
    count(payload, 'keywords', { dataStatus: { in: ['measured', 'range'] } }),
    count(payload, 'ai-prompts', { active: { equals: true } }),
    count(payload, 'ai-prompts'),
    count(payload, 'ai-prompts', { origin: { equals: 'observed' } }),
    count(payload, 'media', { category: { equals: 'city' } }),
    count(payload, 'services', { _status: { equals: 'draft' } }),
  ])
  const services = await payload.find({
    collection: 'services',
    depth: 0,
    limit: 200,
    overrideAccess: true,
    draft: true,
    select: { pricing: true },
  })
  const pricesPending = services.docs.filter((d) => {
    const p = (d as { pricing?: { ranges?: unknown[]; rangesValidated?: boolean } }).pricing
    return p?.ranges?.length && !p.rangesValidated
  }).length
  const pricesOk = services.docs.filter(
    (d) => (d as { pricing?: { rangesValidated?: boolean } }).pricing?.rangesValidated,
  ).length
  const cities = await payload.find({
    collection: 'cities',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    select: { heroImage: true },
  })
  const citiesNoPhoto = cities.docs.filter((c) => !(c as { heroImage?: unknown }).heroImage).length

  const review: Item[] = []
  for (const [locale, label] of [
    ['fr', 'FR'],
    ['en', 'EN'],
    ['ar', 'AR'],
  ] as const) {
    const total =
      (await count(payload, 'services', undefined, locale)) +
      (await count(payload, 'cities', undefined, locale)) +
      (await count(payload, 'local-services', undefined, locale))
    const ok =
      (await count(payload, 'services', { review: { equals: 'approved' } }, locale)) +
      (await count(payload, 'cities', { review: { equals: 'approved' } }, locale)) +
      (await count(payload, 'local-services', { review: { equals: 'approved' } }, locale))
    review.push({
      label: `Relecture ${label}`,
      value: `${ok} / ${total} pages validées`,
      ok: ok === total && total > 0,
      href: `/admin/collections/services?locale=${locale}`,
    })
  }

  const items: Item[] = [
    {
      label: 'Téléphone officiel',
      value: s.phone ? s.phone : 'à confirmer (masqué sur le site)',
      ok: Boolean(s.phone),
      href: '/admin/globals/site-settings',
      hint: 'Doit être identique à la fiche Google Business Profile.',
    },
    {
      label: 'Adresse, email, RC, ICE',
      value: s.address?.street && s.email && s.rc && s.ice ? 'renseignés' : 'incomplets',
      ok: Boolean(s.address?.street && s.email && s.rc && s.ice),
      href: '/admin/globals/site-settings',
    },
    {
      label: 'Logos clients autorisés',
      value: `${clientsOk} / ${clients}`,
      ok: clients > 0 && clientsOk === clients,
      href: '/admin/collections/clients',
      hint: 'Droits « Accordé » + « vérifié » pour apparaître en production.',
    },
    {
      label: 'Équipe : photos',
      value: `${expertsPhoto} / ${experts}`,
      ok: experts > 0 && expertsPhoto === experts,
      href: '/admin/collections/experts',
    },
    {
      label: 'Tarifs validés',
      value: `${pricesOk} validés, ${pricesPending} en attente`,
      ok: pricesPending === 0 && pricesOk > 0,
      href: '/admin/collections/services',
      hint: 'Aucune fourchette n’est affichée avant validation.',
    },
    {
      label: 'Études de cas vérifiées',
      value: `${casesOk} / ${cases}`,
      ok: casesOk > 0,
      href: '/admin/collections/case-studies',
    },
    {
      label: 'Témoignages vérifiés',
      value: `${testiOk} / ${testi}`,
      ok: testiOk > 0,
      href: '/admin/collections/testimonials',
    },
    {
      label: 'Photos des villes',
      value: `${cities.docs.length - citiesNoPhoto} / ${cities.docs.length} villes (${mediaCity} médias)`,
      ok: citiesNoPhoto === 0,
      href: '/admin/collections/media',
    },
    ...review,
    {
      label: 'Mots-clés avec volume Keyword Planner',
      value: `${kwVol} / ${kw} (tranches de volume ; ${kw - kwVol} sans donnée)`,
      ok: kwVol > 0,
      href: '/admin/collections/keywords',
      hint: 'Importer un export Keyword Planner depuis l’écran Mots-clés.',
    },
    {
      label: 'Prompts IA actifs (hypothèses à vérifier)',
      value: `${prompts} actifs sur ${promptsAll} · ${promptsObserved} observé(s) chez des prospects ou outils`,
      ok: prompts > 0,
      href: '/admin/collections/ai-prompts',
    },
    {
      label: 'Services en brouillon',
      value: String(draftServices),
      ok: draftServices === 0,
      href: '/admin/collections/services?where[_status][equals]=draft',
    },
  ]
  const done = items.filter((i) => i.ok).length

  return (
    <div
      style={{
        border: '1px solid var(--theme-elevation-150)',
        borderRadius: 10,
        padding: 20,
        marginBottom: 28,
      }}
    >
      <h2 style={{ margin: 0 }}>
        Avancement avant mise en ligne — {done} / {items.length}
      </h2>
      <p style={{ margin: '6px 0 16px', opacity: 0.75 }}>
        Les blocs incomplets ou non vérifiés sont masqués sur le site public. Complétez-les ici,
        puis validez-les.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 10,
        }}
      >
        {items.map((i) => (
          <a
            key={i.label}
            href={i.href}
            title={i.hint}
            style={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              padding: '10px 12px',
              borderRadius: 8,
              borderInlineStart: `4px solid ${i.ok ? '#2e9e5b' : '#e0a100'}`,
              background: 'var(--theme-elevation-50)',
            }}
          >
            <div style={{ fontSize: 12, opacity: 0.7 }}>{i.ok ? '✓ Complet' : '• À compléter'}</div>
            <div style={{ fontWeight: 600 }}>{i.label}</div>
            <div style={{ fontSize: 13 }}>{i.value}</div>
          </a>
        ))}
      </div>
    </div>
  )
}
