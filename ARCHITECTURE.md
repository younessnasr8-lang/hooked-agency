# Architecture

## Choix techniques
| Besoin | Choix | Raison |
| --- | --- | --- |
| Front + back | Next.js 16 (App Router) + Payload CMS 3.95 dans la même app | Un seul déploiement, API locale sans HTTP, admin intégré (`/admin`) |
| Base | PostgreSQL 16 (sans PostGIS) | Robuste, simple à sauvegarder ; coordonnées en champs numériques |
| Styles | Tailwind CSS v4 + tokens de marque | Design system centralisé, RTL via propriétés logiques |
| Icônes | lucide-react | Léger, cohérent |
| Polices | Inter Variable + IBM Plex Sans Arabic, auto-hébergées (@fontsource) | Pas d'appel à Google Fonts, performance et RGPD |
| Rendu | ISR : pages générées à la 1re visite, cache 300 s, invalidation à chaque modification CMS | Rapide, build indépendant de la base |
| Tests | Playwright | Captures visuelles + tests E2E |

**Volontairement non installés à ce stade** (complexité prématurée) : Redis, BullMQ, n8n, GSAP, Three.js,
Shadcn/ui. Ils arriveront avec les modules qui en ont besoin (agents IA, files d'attente, animations 3D).

## Arborescence
```
src/
  app/
    (frontend)/[locale]/         layout (lang/dir), homepage, [slug] (résolveur), actions (formulaire)
    (payload)/                   admin et API REST de Payload (générés)
    robots.txt/ llms.txt/ sitemap.xml/ sitemaps/[segment]/   routes SEO/GEO
  collections/                   Services, Cities, Sectors, LocalServices, Proof (cas, clients, avis, articles), Leads, Media, Users
  globals/SiteSettings.ts        NAP, chiffres clés, robots IA
  access/roles.ts                rôles et permissions
  fields/common.ts               slug localisé, groupe SEO, FAQ, icône, « verified »
  components/  brand/ layout/ sections/ templates/ forms/ ui/
  i18n/                          langues, pages système, dictionnaires FR/EN/AR
  lib/                           data (requêtes), seo (metadata + JSON-LD), urls, sitemap, rateLimit, revalidate
  migrations/                    migrations SQL versionnées (appliquées au démarrage en production)
scripts/seed.ts                  données initiales
tests/                           Playwright
design/                          maquettes et logo d'origine
deploy/nginx.conf                vhost d'exemple
```

## Routage
`/[locale]/[slug]` résout, dans l'ordre : page système (devis, services, villes) → service → ville →
service × ville. Le contenu brouillon n'est jamais servi. Les slugs étant localisés, le sélecteur de langue
et le hreflang pointent vers la vraie URL traduite de chaque page.

## Environnements
| | Local | Staging | Production |
| --- | --- | --- | --- |
| `SITE_INDEXABLE` | false | false | true |
| `CONTENT_PREVIEW` | true | true | false |
| Schéma BDD | push automatique | migrations | migrations |
