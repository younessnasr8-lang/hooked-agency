import type { CollectionAfterChangeHook, CollectionBeforeChangeHook, CollectionConfig, Payload } from 'payload'
import { APIError } from 'payload'
import { canEditContent, canManageContent, hasRole, type Role } from '../access/roles'
import { PUBLIC_APPROVED, isApproved, publicApproved, publicationFields } from '../fields/publication'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'
import { driveEndpoints } from '../lib/drive/endpoints'
import { authorityCoverageEndpoint } from '../lib/authority-coverage'
import { parseYouTube, thumbnailSource, watchUrl } from '../lib/youtube'

const relations = [
  { name: 'client', type: 'relationship' as const, relationTo: 'clients' as const, label: 'Client' },
  { name: 'services', type: 'relationship' as const, relationTo: 'services' as const, hasMany: true },
  { name: 'sectors', type: 'relationship' as const, relationTo: 'sectors' as const, hasMany: true },
  { name: 'cities', type: 'relationship' as const, relationTo: 'cities' as const, hasMany: true },
]

export { isApproved }

const ids = (v: unknown): number[] =>
  (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x))).filter(Boolean)

/**
 * Propagation des droits aux images importées (Drive, vignettes YouTube) d'un projet ou d'une vidéo : autorisées quand
 * le contenu est approuvé, restreintes quand il ne l'est plus. Les médias téléversés à la main ne sont jamais touchés.
 */
export async function propagatePublication(payload: Payload, mediaIds: number[], approved: boolean) {
  for (const id of [...new Set(mediaIds)]) {
    const m = (await payload.findByID({ collection: 'media', id, depth: 0, overrideAccess: true }).catch(() => null)) as Record<string, any> | null
    if (!m || !['drive', 'youtube', 'screenshot', 'pdf'].includes(m.source?.origin)) continue
    // Retrait d'approbation : tout média importé du projet redevient privé (fail-closed). Approbation : seule la
    // vignette YouTube (déjà publique) suit ; captures, extraits de PDF et fichiers Drive s'autorisent à l'unité.
    if (approved && m.source?.origin !== 'youtube') continue
    const target = approved ? 'authorized' : 'restricted'
    if (m.publication === target) continue
    if (approved && m.sensitive && !m.consentConfirmed) continue
    await payload.update({ collection: 'media', id, data: { publication: target } as never, overrideAccess: true, context: { mediaAuto: true } })
  }
}

// ── Vidéos YouTube ───────────────────────────────────────────────────────────

const videoBeforeChange: CollectionBeforeChangeHook = ({ data }) => {
  const ref = parseYouTube(data.url)
  if (!ref) throw new APIError('Adresse YouTube non reconnue (vidéo, Short ou playlist).', 400, null, true)
  data.youtubeId = ref.id
  data.kind = ref.kind
  data.url = watchUrl(ref)
  return data
}

/** Vignette : lue une fois côté serveur, optimisée en WebP dans la médiathèque (aucune requête YouTube au rendu). */
async function ensureThumbnail(payload: Payload, doc: Record<string, any>) {
  if (doc.thumbnail || doc.kind === 'playlist' || !doc.youtubeId) return
  try {
    const res = await fetch(thumbnailSource(doc.youtubeId), { signal: AbortSignal.timeout(10_000) })
    if (!res.ok) return
    const data = Buffer.from(await res.arrayBuffer())
    if (data.length > 2_000_000) return
    const title = (typeof doc.title === 'string' ? doc.title : '') || doc.youtubeId
    let mediaId: number | undefined
    try {
      const m = await payload.create({
        collection: 'media',
        data: { category: 'video', publication: isApproved(doc) ? 'authorized' : 'pending', source: { origin: 'youtube', originalName: `${doc.youtubeId}.jpg` } } as never,
        file: { data, name: `video-${String(title).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || doc.youtubeId}.jpg`, mimetype: 'image/jpeg', size: data.length },
        overrideAccess: true,
      })
      mediaId = m.id as number
    } catch (e) {
      const dup = /n° (\d+)/.exec((e as Error).message)
      if (dup) mediaId = Number(dup[1])
    }
    if (mediaId) await payload.update({ collection: 'videos', id: doc.id, data: { thumbnail: mediaId } as never, overrideAccess: true, context: { videoAuto: true } })
  } catch (e) {
    payload.logger.warn(`vidéo ${doc.id} : vignette non récupérée (${(e as Error).message})`)
  }
}

const videoAfterChange: CollectionAfterChangeHook = ({ doc, req, context }) => {
  if (context?.videoAuto) return doc
  const payload = req.payload
  setTimeout(() => {
    void (async () => {
      await ensureThumbnail(payload, doc)
      const fresh = (await payload.findByID({ collection: 'videos', id: doc.id, depth: 0, overrideAccess: true })) as Record<string, any>
      await propagatePublication(payload, ids(fresh.thumbnail), isApproved(fresh))
    })().catch(() => undefined)
  }, 500)
  return doc
}

export const Videos: CollectionConfig = {
  slug: 'videos',
  labels: { singular: 'Vidéo YouTube', plural: 'Vidéos YouTube' },
  admin: {
    group: 'Preuves',
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'client', 'publication', 'updatedAt'],
    description: 'Vidéos hébergées sur YouTube uniquement (aucun fichier vidéo sur le serveur). Visibles sur le site seulement si la publication est autorisée.',
  },
  access: { read: publicApproved, create: canEditContent, update: canEditContent, delete: canManageContent },
  hooks: { beforeChange: [videoBeforeChange], afterChange: [videoAfterChange, revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'url', type: 'text', required: true, label: 'Adresse YouTube (vidéo, Short ou playlist)' },
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'description', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'kind', type: 'select', admin: { readOnly: true, width: '33%' }, options: [{ label: 'Vidéo', value: 'video' }, { label: 'Short', value: 'short' }, { label: 'Playlist', value: 'playlist' }] },
        { name: 'youtubeId', type: 'text', index: true, admin: { readOnly: true, width: '33%' } },
        { name: 'publishedAt', type: 'date', admin: { width: '33%' } },
      ],
    },
    { name: 'thumbnail', type: 'upload', relationTo: 'media', label: 'Vignette (récupérée automatiquement)' },
    { name: 'project', type: 'relationship', relationTo: 'portfolio-projects', label: 'Projet' },
    ...relations,
    { name: 'featured', type: 'checkbox', defaultValue: false, label: 'Mise en avant', admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 100, label: 'Ordre', admin: { position: 'sidebar' } },
    ...publicationFields(),
  ],
}

// ── Portfolio ────────────────────────────────────────────────────────────────

/**
 * Huit catégories publiques de navigation du portfolio (un projet peut en avoir plusieurs). Elles ne remplacent pas
 * l'architecture SEO : chaque projet reste rattaché en détail aux 77 services.
 */
export const PORTFOLIO_CATEGORIES = [
  { label: 'Sites web & e-commerce', value: 'web' },
  { label: 'SEO & GEO', value: 'seo-geo' },
  { label: 'Publicité, acquisition & génération de leads', value: 'ads' },
  { label: 'Réseaux sociaux & influence', value: 'social' },
  { label: 'Branding & design', value: 'branding' },
  { label: 'Production audiovisuelle & photographie', value: 'audiovisual' },
  { label: 'IA, CRM & automatisation', value: 'ai-crm' },
  { label: 'Stratégie digitale & conseil', value: 'strategy' },
]

const projectAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  const payload = req.payload
  const media = [...ids(doc.gallery), ...ids(doc.cover), ...ids(doc.screenshots), ...ids(doc.evidence)]
  setTimeout(() => void propagatePublication(payload, media, isApproved(doc)).catch(() => undefined), 300)
  return doc
}

export const PortfolioProjects: CollectionConfig = {
  slug: 'portfolio-projects',
  labels: { singular: 'Projet (portfolio)', plural: 'Portfolio' },
  admin: {
    group: 'Preuves',
    useAsTitle: 'title',
    defaultColumns: ['title', 'categories', 'client', 'publication', 'ownershipConfirmed', 'updatedAt'],
    description: 'Projets réalisés par Hooked Digital. Un projet n’apparaît sur le site que si le travail est confirmé comme le nôtre et la publication autorisée par le client.',
  },
  endpoints: [authorityCoverageEndpoint],
  access: { read: publicApproved, create: canEditContent, update: canEditContent, delete: canManageContent },
  hooks: { afterChange: [projectAfterChange, revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      type: 'text',
      localized: true,
      index: true,
      label: 'Slug de la page projet',
      admin: { position: 'sidebar', description: 'Obligatoire pour publier. Minuscules, chiffres et tirets.' },
      validate: (v: unknown) => (!v || (typeof v === 'string' && /^[\p{Ll}\p{Lo}0-9]+(?:-[\p{Ll}\p{Lo}0-9]+)*$/u.test(v)) ? true : 'Minuscules, chiffres et tirets uniquement'),
    },
    { name: 'categories', type: 'select', hasMany: true, required: true, options: PORTFOLIO_CATEGORIES, label: 'Catégories du portfolio (une ou plusieurs)' },
    {
      name: 'presentation',
      type: 'select',
      defaultValue: 'auto',
      label: 'Présentation',
      admin: { description: 'Site web : capture réelle défilante (ordinateur / mobile). Visuel : grandes planches (branding, photo). Automatique : site web si des captures existent.' },
      options: [
        { label: 'Automatique', value: 'auto' },
        { label: 'Site web (captures)', value: 'website' },
        { label: 'Visuel (planches, photos)', value: 'visual' },
        { label: 'Vidéo', value: 'video' },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true, label: 'Présentation (faits uniquement)' },
    { name: 'challenge', type: 'textarea', localized: true, label: 'Contexte et besoin du client' },
    { name: 'work', type: 'textarea', localized: true, label: 'Ce que Hooked Digital a réalisé' },
    { name: 'year', type: 'number', label: 'Année de réalisation' },
    { name: 'technologies', type: 'text', hasMany: true, label: 'Technologies et outils (ex. Shopify, WordPress, Meta Ads)' },
    { name: 'cover', type: 'upload', relationTo: 'media', label: 'Image principale' },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, label: 'Galerie' },
    { name: 'websiteUrl', type: 'text', label: 'Site réalisé (URL publique)' },
    {
      name: 'capture',
      type: 'group',
      label: 'Captures du site',
      admin: { condition: (d) => Boolean(d?.websiteUrl), description: 'Cochez « Demander des captures » puis enregistrez : le serveur capture le site (ordinateur, tablette, mobile, page complète, pages intérieures) dans un navigateur isolé. Les nouvelles captures arrivent « en attente » et ne remplacent jamais une capture validée.' },
      fields: [
        { name: 'requested', type: 'checkbox', defaultValue: false, label: 'Demander des captures (nouvelle version)' },
        { name: 'pages', type: 'text', hasMany: true, label: 'Pages intérieures à capturer (URL du même site, 5 au plus)', admin: { description: 'Laissé vide : les pages principales du menu sont choisies automatiquement.' } },
        { name: 'status', type: 'text', label: 'Dernier traitement', admin: { readOnly: true } },
        { name: 'lastRunAt', type: 'date', label: 'Capturé le', admin: { readOnly: true } },
        { name: 'version', type: 'number', label: 'Version actuelle', admin: { readOnly: true } },
        { name: 'detected', type: 'json', label: 'Analyse du site (lecture seule)', admin: { readOnly: true, description: 'Langues, titre, technologies détectées dans le code public de la page. Ce qui est visible sur le site n’est pas forcément ce que Hooked Digital a réalisé.' } },
      ],
    },
    { name: 'screenshots', type: 'upload', relationTo: 'media', hasMany: true, label: 'Captures du site (ordinateur, tablette, mobile)' },
    { name: 'evidence', type: 'upload', relationTo: 'media', hasMany: true, label: 'Preuves de performance authentiques (captures Search Console, Ads, Analytics…)' },
    {
      name: 'results',
      type: 'array',
      label: 'Résultats mesurés (publiés seulement si vérifiés)',
      fields: [
        {
          name: 'label',
          type: 'text',
          localized: true,
          label: 'Indicateur (ex. leads, CPL, clics organiques)',
          // Obligatoire en français (langue de référence). En anglais et en arabe, un libellé vide n'empêche pas
          // d'enregistrer la traduction du reste de la fiche : l'indicateur n'est simplement pas affiché dans cette langue.
          validate: (v: unknown, { req }: { req: { locale?: string | null } }) =>
            req.locale && req.locale !== 'fr' ? true : String(v ?? '').trim() ? true : 'Libellé obligatoire en français.',
          admin: { description: 'Obligatoire en français ; sans libellé en anglais ou en arabe, l’indicateur est masqué dans cette langue.' },
        },
        { name: 'value', type: 'text', required: true, label: 'Valeur' },
        { name: 'period', type: 'text', localized: true, label: 'Période' },
        { name: 'source', type: 'text', required: true, label: 'Source (outil, export, capture)' },
        { name: 'verified', type: 'checkbox', defaultValue: false, label: 'Vérifié sur la source' },
      ],
    },
    { name: 'videos', type: 'relationship', relationTo: 'videos', hasMany: true },
    { name: 'caseStudy', type: 'relationship', relationTo: 'case-studies', label: 'Étude de cas liée' },
    ...relations,
    { name: 'driveFolder', type: 'text', label: 'Dossier source (Drive)', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, label: 'Mise en avant', admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 100, label: 'Ordre', admin: { position: 'sidebar' } },
    {
      name: 'placement',
      type: 'group',
      label: 'Diffusion sur le site',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'exclude', type: 'checkbox', defaultValue: false, label: 'Ne jamais afficher automatiquement' },
        { name: 'onHome', type: 'checkbox', defaultValue: false, label: 'Afficher sur l’accueil' },
      ],
    },
    ...publicationFields(),
  ],
}

// ── Inventaire Google Drive (privé) ──────────────────────────────────────────

const staffRead = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor')

export const DRIVE_KINDS = [
  { label: 'Identité / branding', value: 'branding' },
  { label: 'Photo', value: 'photo' },
  { label: 'Vidéo', value: 'video' },
  { label: 'PDF / présentation', value: 'pdf' },
  { label: 'Capture de site', value: 'screenshot' },
  { label: 'Preuve de performance', value: 'performance' },
  { label: 'Création publicitaire / sociale', value: 'creative' },
  { label: 'Document', value: 'document' },
  { label: 'Autre', value: 'other' },
]

export const DriveAssets: CollectionConfig = {
  slug: 'drive-assets',
  labels: { singular: 'Fichier Drive', plural: 'Inventaire Drive' },
  admin: {
    group: 'Contenus',
    useAsTitle: 'name',
    defaultColumns: ['name', 'folderPath', 'kind', 'state', 'importStatus', 'sensitive', 'publication'],
    description: 'Inventaire en lecture seule du dossier Google Drive autorisé. Les originaux restent dans le Drive ; seules des versions optimisées sont importées.',
  },
  access: { read: staffRead, create: () => false, update: canEditContent, delete: () => false },
  endpoints: driveEndpoints,
  fields: [
    { name: 'driveId', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true } },
    { name: 'name', type: 'text', required: true, admin: { readOnly: true } },
    { name: 'folderPath', type: 'text', index: true, admin: { readOnly: true } },
    { name: 'parentId', type: 'text', admin: { readOnly: true } },
    { name: 'mimeType', type: 'text', admin: { readOnly: true } },
    { name: 'size', type: 'number', admin: { readOnly: true } },
    { name: 'checksum', type: 'text', admin: { readOnly: true } },
    { name: 'modifiedTime', type: 'date', admin: { readOnly: true } },
    { name: 'lastSeenAt', type: 'date', admin: { readOnly: true } },
    {
      name: 'state',
      type: 'select',
      index: true,
      defaultValue: 'new',
      admin: { readOnly: true },
      options: [
        { label: 'Nouveau', value: 'new' },
        { label: 'Inchangé', value: 'unchanged' },
        { label: 'Modifié dans le Drive (à revoir)', value: 'changed' },
        { label: 'Disparu du Drive (signalé)', value: 'missing' },
      ],
    },
    { name: 'kind', type: 'select', options: DRIVE_KINDS, label: 'Classement' },
    { name: 'classificationNote', type: 'text', label: 'Pourquoi ce classement', admin: { readOnly: true } },
    { name: 'uncertain', type: 'checkbox', defaultValue: true, label: 'Classement à vérifier' },
    { name: 'suggestedProject', type: 'text', label: 'Projet ou client suggéré (à confirmer)' },
    { name: 'project', type: 'relationship', relationTo: 'portfolio-projects' },
    ...relations,
    {
      name: 'importStatus',
      type: 'select',
      index: true,
      defaultValue: 'none',
      options: [
        { label: 'Non importé', value: 'none' },
        { label: 'Importé (version optimisée)', value: 'imported' },
        { label: 'Hors import (reste dans le Drive)', value: 'skipped' },
        { label: 'Échec', value: 'failed' },
      ],
    },
    { name: 'importNote', type: 'text', admin: { readOnly: true } },
    { name: 'media', type: 'upload', relationTo: 'media', label: 'Média importé', admin: { readOnly: true } },
    { name: 'importedAt', type: 'date', admin: { readOnly: true } },
    { name: 'optimizedBytes', type: 'number', admin: { readOnly: true } },
    ...publicationFields(),
  ],
}

export { PUBLIC_APPROVED }
