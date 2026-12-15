import type { Field, GlobalConfig, Tab } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { globalPublishRoleGuard } from '../lib/publishGuard'
import { defaultDictionary } from '../i18n/dictionaries'
import type { Locale } from '../i18n/config'
import { revalidateGlobal } from '../lib/revalidate'
import { resetUiTexts } from '../lib/uiTexts'

/**
 * Textes du site (boutons, titres de sections, page d'accueil, formulaires, CTA…), générés à partir des textes par
 * défaut du code : un onglet par groupe, chaque champ affiche la valeur par défaut de la langue en cours.
 * Un champ VIDE garde le texte par défaut. Enregistrer = brouillon ; « Publier » = en ligne (versions restaurables).
 */
export const UI_GROUP_LABELS: Record<string, string> = {
  home: 'Page d’accueil',
  nav: 'Menus',
  cta: 'Appels à l’action',
  common: 'Commun et pied de page',
  city: 'Pages villes',
  service: 'Pages services',
  sector: 'Pages secteurs',
  page: 'Pages génériques',
  form: 'Formulaires',
  quote: 'Devis',
  contact: 'Contact',
  why: 'Pourquoi Hooked',
  method: 'Méthode',
  servicesIndex: 'Tous les services',
  citiesIndex: 'Toutes les villes',
  blog: 'Blog',
  pricing: 'Tarifs (blocs)',
  pricingPage: 'Page tarifs',
  tools: 'Outils',
  academy: 'Académie',
  observatory: 'Observatoire',
  ecosystem: 'Écosystème',
  cookieBanner: 'Bandeau cookies',
  extra: 'Divers',
  notFound: 'Page 404',
  case: 'Études de cas',
}

const L: Locale[] = ['fr', 'en', 'ar']
const token = (n: number) => Array.from({ length: n }, (_, i) => `{${i + 1}}`)
/** Valeur par défaut affichable (les fonctions sont montrées avec leurs variables {1}, {2}…). */
const show = (v: unknown): string =>
  typeof v === 'function' ? String((v as (...a: string[]) => string)(...token(v.length))) : Array.isArray(v) ? v.map((x) => (typeof x === 'object' ? `${x.title} — ${x.text}` : x)).join(' · ') : String(v ?? '')
const at = (d: Record<string, any>, path: string[]) => path.reduce((o, k) => o?.[k], d as any)
const defaults = (path: string[]) => Object.fromEntries(L.map((l) => [l, show(at(defaultDictionary(l), path))]))
const desc = (path: string[], extra = '') => ({
  Description: { path: '@/components/admin/UiTextDefault#UiTextDefault', clientProps: { defaults: defaults(path), extra } },
})

function fieldFor(key: string, v: unknown, path: string[]): Field {
  if (typeof v === 'function') {
    return { name: key, type: 'text', localized: true, admin: { components: desc(path, `Variables : ${token(v.length).join(', ')} (ex. nom de la ville)`) } }
  }
  if (Array.isArray(v)) {
    const objects = v.some((x) => typeof x === 'object')
    return {
      name: key,
      type: 'array',
      localized: true,
      admin: { initCollapsed: true, components: desc(path, 'Liste vide = liste par défaut. Une liste remplie remplace entièrement la liste par défaut.') },
      fields: objects
        ? [
            { name: 'title', type: 'text', required: true },
            { name: 'text', type: 'textarea' },
          ]
        : [{ name: 'value', type: 'text', required: true }],
    }
  }
  if (v && typeof v === 'object') {
    return { name: key, type: 'group', fields: Object.entries(v).map(([k, x]) => fieldFor(k, x, [...path, k])) }
  }
  const long = String(v).length > 90
  return { name: key, type: long ? 'textarea' : 'text', localized: true, admin: { components: desc(path) } } as Field
}

const fr = defaultDictionary('fr') as Record<string, Record<string, unknown>>

/** Répartition en plusieurs formulaires : PostgreSQL limite à 100 colonnes localisées lues ensemble (versions). */
export const UI_TEXT_BUCKETS: { slug: string; label: string; groups: string[] }[] = [
  { slug: 'ui-texts', label: 'Textes — Accueil, menus, CTA et pied de page', groups: ['home', 'nav', 'cta', 'common', 'why', 'method', 'cookieBanner'] },
  { slug: 'ui-texts-pages', label: 'Textes — Pages services, villes et secteurs', groups: ['service', 'city', 'sector', 'page', 'servicesIndex', 'citiesIndex', 'extra', 'notFound'] },
  { slug: 'ui-texts-forms', label: 'Textes — Formulaires, devis et tarifs', groups: ['form', 'quote', 'contact', 'pricing', 'pricingPage'] },
  { slug: 'ui-texts-resources', label: 'Textes — Blog, outils et ressources', groups: ['blog', 'tools', 'academy', 'observatory', 'ecosystem'] },
  // Dernier formulaire : études de cas et tout groupe ajouté plus tard (le précédent dépassait la limite de colonnes)
  { slug: 'ui-texts-cases', label: 'Textes — Études de cas et divers', groups: ['case'] },
]
// Tout groupe ajouté plus tard au dictionnaire sans être réparti rejoint le dernier formulaire
const placed = new Set(UI_TEXT_BUCKETS.flatMap((b) => b.groups))
UI_TEXT_BUCKETS[UI_TEXT_BUCKETS.length - 1].groups.push(...Object.keys(fr).filter((g) => !placed.has(g)))

/** Colonnes localisées d'un formulaire (champs simples, y compris dans les groupes ; les listes ont leur propre table). */
export function localizedColumns(groups: string[]): number {
  const walk = (v: unknown): number =>
    typeof v === 'function' ? 1 : Array.isArray(v) ? 0 : v && typeof v === 'object' ? Object.values(v).reduce<number>((n, x) => n + walk(x), 0) : 1
  return groups.reduce((n, g) => n + walk(fr[g] ?? {}), 0)
}

const tabsFor = (groups: string[]): Tab[] =>
  groups.filter((g) => fr[g]).map((g) => ({ name: g, label: UI_GROUP_LABELS[g] ?? g, fields: Object.entries(fr[g]).map(([k, v]) => fieldFor(k, v, [g, k])) }))

export const UI_TEXT_GLOBALS: GlobalConfig[] = UI_TEXT_BUCKETS.map((b) => ({
  slug: b.slug,
  label: b.label,
  admin: {
    group: 'Textes du site',
    description:
      'Textes d’interface en FR / EN / AR (sélecteur de langue en haut à droite). Champ vide = texte par défaut affiché sous le champ. Enregistrer = brouillon ; « Publier » = en ligne ; « Versions » = historique et restauration.',
  },
  access: {
    read: () => true,
    update: ({ req }) => hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor', 'translator'),
  },
  versions: { drafts: { schedulePublish: true }, max: 30 },
  hooks: { beforeChange: [globalPublishRoleGuard], afterChange: [() => resetUiTexts(), revalidateGlobal] },
  fields: [{ type: 'tabs', tabs: tabsFor(b.groups) }],
}))
