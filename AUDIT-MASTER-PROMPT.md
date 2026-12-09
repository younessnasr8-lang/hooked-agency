# Audit du projet face au master prompt « Page architecture, SEO, GEO & conversion » (9 déc. 2026)

Légende : ✅ en place · 🟡 partiel · ❌ absent · ⏭ planifié (phase suivante)

## Architecture Services × Villes × Langues
| Exigence | État avant | Action dans cette itération |
| --- | --- | --- |
| Services nationaux (25 prioritaires) | 🟡 14 services | + Agence e-commerce ; Solutions IA → Agence intelligence artificielle. Les 10 autres services (TikTok Ads, LinkedIn Ads, influence, B2B…) ⏭ |
| Combinaisons service × ville administrables | ✅ collection `local-services`, publication soumise au contrôle qualité | Contenu enrichi, 3 nouvelles pages de référence |
| 3 langues, slugs propres | ✅ | — |
| Pas de doublon ville / marketing digital local | ✅ la page ville EST la page « agence marketing [ville] » | Documenté (KEYWORD-MAPPING.md) |

## Structure des pages (24 blocs)
| Bloc | Avant | Après |
| --- | --- | --- |
| 01 Header, méga-menu, villes, secteurs, langue, CTA | 🟡 Ressources/Références absents (pages inexistantes) | inchangé ⏭ |
| 02 Breadcrumb cliquable + JSON-LD | ✅ | Format « Accueil > Service > Ville » sur service × ville |
| 03 Hero, 2 CTA | 🟡 un seul CTA sur service | 2 CTA |
| 04 Social proof (masqué si non vérifié) | ✅ | — |
| 05 Direct answer | ❌ | ✅ champ `directAnswer` + bloc « En bref » |
| 06 Présentation du service | 🟡 | ✅ |
| 07 Sous-services en cartes liées | ❌ | ✅ champ `subServices` (lien seulement si page publiée) |
| 08 Expertise locale | ✅ | — |
| 09 Problématiques | ✅ | — |
| 10 Pourquoi Hooked | ✅ 3–4 points | 6 points |
| 11 Méthodologie | ✅ | — |
| 12 Livrables | ✅ | — |
| 13 Études de cas | ✅ (vérifiées uniquement) | — |
| 14 Secteurs | ✅ | — |
| 15 Équipe / experts | ❌ | ✅ collection `experts`, bloc masqué si vide |
| 16 Tarifs | ❌ | ✅ facteurs de prix + fourchettes affichées seulement si validées |
| 17 Outils interactifs | ❌ | ⏭ (Hooked Tools) |
| 18 Témoignages | 🟡 collection sans affichage | ✅ bloc (vérifiés uniquement) |
| 19 Services dans la même ville | ❌ | ✅ (pages publiées uniquement) |
| 20 Même service, autres villes + service national | ❌ | ✅ |
| 21 Articles et ressources | ❌ | ⏭ (blog) |
| 22 FAQ service × ville × langue | ✅ | — |
| 23 Formulaire complet | 🟡 sans entreprise, ville, service, budget | ✅ |
| 24 Footer | ✅ | — |

## CMS / données
✅ Services, Cities, Sectors (Industries), LocalServices (ServiceLocations), CaseStudies, Clients, Testimonials, Posts (Articles), Media, Leads, Users, SiteSettings, versions/brouillons (ContentVersions), SEO par document (SeoMetadata).
Ajouts : Experts, Redirects. ⏭ PageBlocks / GlobalBlocks (page builder), Keywords / KeywordClusters, InternalLinks, PricingPages, Comparisons, Tools, Courses.

## SEO technique
✅ SSR/ISR, canonical, hreflang réciproque + x-default, sitemaps segmentés par type, robots.txt, 404, noindex, OG, JSON-LD.
Ajout : redirections 301 gérées dans le CMS. ⏭ sitemaps par langue (actuellement par type, toutes langues), mesures Core Web Vitals sur serveur réel.

## Hors périmètre de cette itération (⏭)
Page builder drag-and-drop à 4 niveaux d'héritage, Internal Linking Engine, dashboard SEO/GEO, outils interactifs,
GA4/GTM + bannière de consentement, pages Ressources/Références/équipe/tarifs/glossaire, 10 services restants.
