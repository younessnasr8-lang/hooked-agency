import type { PayloadRequest } from 'payload'

type Loc = 'fr' | 'en' | 'ar'
const LOCALES: Loc[] = ['fr', 'en', 'ar']
const SLUG_RE = /^[\p{Ll}\p{Lo}0-9]+(?:-[\p{Ll}\p{Lo}0-9]+)*$/u

/** Retire les identifiants de blocs / lignes pour obtenir des copies indépendantes. */
export function stripIds<T>(v: T): T {
  if (Array.isArray(v)) return v.map(stripIds) as T
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, x] of Object.entries(v)) if (k !== 'id') out[k] = stripIds(x)
    return out as T
  }
  return v
}

/** Crée une page en BROUILLON à partir d'un modèle (toutes les langues du modèle). */
export async function createPageFromTemplate(
  req: PayloadRequest,
  templateId: number,
  title: string,
  slug: string,
) {
  if (!templateId) throw new Error('Modèle manquant')
  if (!title.trim()) throw new Error('Titre obligatoire')
  if (!SLUG_RE.test(slug)) throw new Error('Slug invalide (minuscules, chiffres, tirets)')
  const { payload } = req
  const tpl = (await payload.findByID({
    collection: 'page-templates',
    id: templateId,
    locale: 'all',
    depth: 0,
    req,
  })) as unknown as {
    pageType: string
    schemaType?: string
    layout?: Partial<Record<Loc, unknown[]>>
  }
  let id: number | undefined
  for (const loc of LOCALES) {
    const layout = stripIds(tpl.layout?.[loc] ?? [])
    if (loc !== 'fr' && !layout.length) continue
    const data = {
      title,
      slug: loc === 'fr' ? slug : `${slug}-${loc}`,
      pageType: tpl.pageType,
      schemaType: tpl.schemaType ?? 'WebPage',
      layout,
      review: 'draft',
      _status: 'draft',
    }
    if (!id)
      id = (
        await payload.create({
          collection: 'pages',
          locale: loc,
          data: data as never,
          draft: true,
          req,
        })
      ).id as number
    else
      await payload.update({
        collection: 'pages',
        id,
        locale: loc,
        data: data as never,
        draft: true,
        req,
      })
  }
  return { id: id! }
}

/** Enregistre la structure d'une page existante comme modèle réutilisable. */
export async function savePageAsTemplate(req: PayloadRequest, pageId: number, name: string) {
  if (!name.trim()) throw new Error('Nom du modèle obligatoire')
  const { payload } = req
  const page = (await payload.findByID({
    collection: 'pages',
    id: pageId,
    locale: 'all',
    depth: 0,
    draft: true,
    req,
  })) as unknown as {
    pageType: string
    schemaType?: string
    layout?: Partial<Record<Loc, unknown[]>>
  }
  let id: number | undefined
  for (const loc of LOCALES) {
    const data = {
      name,
      pageType: page.pageType,
      schemaType: page.schemaType,
      layout: stripIds(page.layout?.[loc] ?? []),
    }
    if (!id)
      id = (
        await payload.create({
          collection: 'page-templates',
          locale: loc,
          data: data as never,
          req,
        })
      ).id as number
    else
      await payload.update({
        collection: 'page-templates',
        id,
        locale: loc,
        data: data as never,
        req,
      })
  }
  return { id: id! }
}
