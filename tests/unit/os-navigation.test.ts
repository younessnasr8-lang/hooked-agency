import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import { DETAIL_VIEWS, INTERNAL_ENTITIES, NAV, OS_VIEWS, canSee, flatItems, matchRoute, navFromIds, visibleIds, visibleNav } from '../../src/components/admin/os/navigation'

const items = NAV.flatMap(flatItems)
const hrefs = items.map((i) => i.href ?? '')

/** Collections et globals déclarés dans les types générés par Payload (source : configuration réelle). */
function entities() {
  const src = fs.readFileSync('src/payload-types.ts', 'utf8')
  const start = src.indexOf('export interface Config {')
  const block = src.slice(start, src.indexOf('\n}\n', start))
  const section = (name: string) => {
    const s = block.indexOf(`  ${name}: {`)
    const e = block.indexOf('\n  };', s)
    return [...block.slice(s, e).matchAll(/^ {4}'?([a-z-]+)'?:/gm)].map((m) => m[1]!)
  }
  return { collections: section('collections'), globals: section('globals') }
}

test('navigation : 8 modules numérotés dans l’ordre du cahier des charges, identifiants uniques', () => {
  assert.equal(NAV.length, 8)
  assert.deepEqual(NAV.map((g) => g.number), ['01', '02', '03', '04', '05', '06', '07', '08'])
  assert.deepEqual(NAV.map((g) => g.label), ['Tableau de bord', 'Site web', 'SEO & GEO', 'Portfolio & Autorité', 'CRM & Ventes', 'Marketing & Tracking', 'Agents IA & Automatisations', 'Paramètres & Sécurité'])
  const ids = items.map((i) => i.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('correspondance des routes : chaque collection et global existant est accessible depuis la navigation', () => {
  const { collections, globals } = entities()
  assert.ok(collections.length > 40, 'types Payload lus')
  for (const slug of collections) {
    if (INTERNAL_ENTITIES.includes(slug)) continue
    assert.ok(hrefs.some((h) => h.startsWith(`/admin/collections/${slug}`)), `collection absente de la navigation : ${slug}`)
  }
  for (const slug of globals) {
    if (INTERNAL_ENTITIES.includes(slug)) continue
    assert.ok(hrefs.some((h) => h.startsWith(`/admin/globals/${slug}`)), `global absent de la navigation : ${slug}`)
  }
})

test('correspondance des routes : chaque vue de Hooked OS est déclarée dans la configuration et liée', () => {
  const config = fs.readFileSync('src/payload.config.ts', 'utf8')
  for (const [key, path] of Object.entries(OS_VIEWS)) {
    assert.match(config, new RegExp(`${key}: \\{ Component: '[^']+', path: '${path}'(, exact: true)? \\}`), `vue non déclarée : ${key}`)
    if (!DETAIL_VIEWS.includes(path)) assert.ok(hrefs.some((h) => h.split(/[?#]/)[0] === `/admin${path}`), `vue non liée : ${path}`)
  }
  // aucune vue déclarée dans la configuration n'est oubliée par la navigation
  for (const m of config.matchAll(/(\w+): \{ Component: '[^']+', path: '(\/[a-z-]+)'(?:, exact: true)? \}/g))
    assert.equal(OS_VIEWS[m[1]!], m[2], `vue de la configuration absente de OS_VIEWS : ${m[1]}`)
})

test('aucun lien mort : une entrée prévue n’a pas de lien, une entrée active en a un', () => {
  for (const i of items) {
    if (i.status === 'planned') assert.equal(i.href, undefined, i.id)
    else assert.ok(i.href && (i.href.startsWith('/admin') || i.href.startsWith('/securite/')), i.id)
  }
})

test('droits : la navigation respecte les permissions de lecture et les rôles des écrans', () => {
  const perms = { collections: { leads: { read: true }, pages: { read: true } }, globals: {} }
  const sales = visibleNav({ roles: ['sales'] }, perms).flatMap((g) => g.items.map((i) => i.id))
  assert.ok(sales.includes('leads') && sales.includes('pipeline'))
  assert.ok(!sales.includes('security-dashboard') && !sales.includes('keywords') && !sales.includes('indexation-dashboard'))
  assert.ok(!canSee(items.find((i) => i.id === 'security-events')!, { roles: ['admin'] }, perms))
  assert.ok(canSee(items.find((i) => i.id === 'security-events')!, { roles: ['super-admin'] }, perms))
})

test('fil d’Ariane : la route courante désigne la bonne entrée', () => {
  assert.equal(matchRoute('/admin')?.item.id, 'dashboard')
  assert.equal(matchRoute('/admin/collections/leads')?.item.id, 'leads')
  assert.equal(matchRoute('/admin/collections/leads/12')?.item.id, 'leads')
  assert.equal(matchRoute('/admin/collections/ai-traffic', '?where[kind][equals]=bot')?.item.id, 'ai-bots')
  assert.equal(matchRoute('/admin/globals/navigation')?.item.id, 'navigation')
  assert.equal(matchRoute('/admin/indexation')?.group.id, 'seo')
})

test('sous-entrées : un seul niveau, jamais de sous-entrée sans rubrique parente visible ni de doublon', () => {
  for (const g of NAV)
    for (const i of g.items) for (const ch of i.children ?? []) assert.equal(ch.children, undefined, `${ch.id} : deux niveaux`)
  // les anciennes rubriques fusionnées restent accessibles (sous-entrées)
  for (const id of ['pages', 'services', 'cities', 'sectors', 'local-services', 'keyword-research', 'competitor-observations', 'internal-links', 'client-logos', 'testimonials', 'google-reviews', 'glossary', 'translation-memory', 'follow-ups', 'footer'])
    assert.ok(items.some((i) => i.id === id), `rubrique fusionnée perdue : ${id}`)
})

test('permissions : une sous-entrée autorisée remonte quand sa rubrique parente est interdite', () => {
  // un rôle qui lit les services sans voir « Toutes les pages » n'existe pas (pas de droit), mais navFromIds doit rester sûr
  const nav = navFromIds(['services', 'leads'])
  const ids = nav.flatMap(flatItems).map((i) => i.id)
  assert.deepEqual(ids.sort(), ['leads', 'services'])
  const perms = { collections: { services: { read: true }, pages: { read: false } }, globals: {} }
  const v = visibleIds({ roles: ['editor'] }, perms)
  assert.ok(v.includes('all-pages') && v.includes('services') && !v.includes('pages'))
})

test('fil d’Ariane : une sous-entrée désigne sa rubrique parente et son module', () => {
  const m = matchRoute('/admin/collections/local-services/12')
  assert.equal(m?.item.id, 'local-services')
  assert.equal(m?.parent.id, 'all-pages')
  assert.equal(m?.group.id, 'website')
  assert.equal(matchRoute('/admin/pages')?.item.id, 'all-pages')
  assert.equal(matchRoute('/admin/page/services/3')?.parent.id, 'all-pages')
  assert.equal(matchRoute('/admin/collections/index-urls', '?where[auditAction][exists]=true')?.item.id, 'gsc-audit')
  assert.equal(matchRoute('/admin/system', '', '#alertes')?.item.id, 'monitoring')
  assert.equal(matchRoute('/admin/system')?.item.id, 'system')
})
