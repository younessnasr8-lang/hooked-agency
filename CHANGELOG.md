# Changelog

## 0.3.0 — 2026-12-09 (master prompt « Page architecture »)
- Template service / service × ville à 24 blocs : réponse directe, sous-services liés, expertise locale, Pourquoi Hooked (6 points),
  équipe, tarifs (fourchettes masquées tant que non validées), témoignages vérifiés, services de la même ville,
  même service dans les autres villes, formulaire complet (entreprise, ville, service, budget).
- Nouvelles collections : Experts, Redirects (301/302 gérées dans le CMS). Leads enrichis. Migration `page_blocks_experts_redirects`.
- Pages de référence : SEO Casablanca, Google Ads Casablanca, Création site web Casablanca, Agence e-commerce,
  Agence intelligence artificielle (ex-Solutions IA, slug renommé avant indexation) ; contenus SEO/GEO/IA/web enrichis (FR/EN/AR).
- Outils : `npm run url-inventory` (URL-INVENTORY.csv), `npm run check:links` (liens cassés + orphelines), tests Playwright des 10 pages.
- Docs : AUDIT-MASTER-PROMPT, SITE-ARCHITECTURE, PAGE-STRUCTURE, KEYWORD-MAPPING, MULTILINGUAL-SEO.

## 0.2.0 — 2026-12-09
- Nouveau service « Agence de communication » (FR/EN/AR) et première page service × ville « Agence de communication Casablanca » (brouillon à valider).
- Contenus enrichis : problématiques, livrables et FAQ pour les 14 services ; FAQ locales pour les 6 villes (`scripts/content.ts`).
- Nouvelles sections : « Pourquoi Hooked » (villes et services), méthode en 5 étapes (villes), secteurs concernés et études de cas liées (services).
- Maillage géographique : service national → page service × ville publiée ; page ville → ses services spécialisés.

## 0.1.0 — 2026-12-09
Première version (MVP semaine 1) : socle Next.js + Payload + PostgreSQL, CMS trilingue, design system,
homepage, pages villes, services, services × villes, devis, SEO/GEO technique, formulaire et leads,
Docker, CI et documentation.
