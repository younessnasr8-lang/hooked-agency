# Architecture commerciale de référence (77 services, 8 catégories, 18 secteurs, 8 marchés)

Référence permanente, établie le 15/12/2026 à partir de deux sources :
- les consignes du client (plan « Internal Linking & Topical Authority » du 14/12, consignes de phase 2 du 15/12) ;
- l'état réel de la base de production (`3ed8bbe`).

Chaque élément indique sa source. Rien n'est complété par supposition.

## 1. Cadre validé par le client

- 77 familles commerciales : 43 dans le méga-menu, 34 hors menu. L'ancienne répartition 37 / 40 est obsolète.
- Le statut « hors menu » ne change ni l'indexation ni l'éligibilité au sitemap (plan, §4).
- Langues : FR, EN, AR.

## 2. Huit catégories (plan §3 ; présentes dans le CMS, collection `service-categories`)

| Ordre | Clé | Catégorie | Services en production |
|---|---|---|---|
| 10 | strategy | Stratégie & Conseil | 8 (7 au menu) |
| 20 | ads | Acquisition & Publicité | 7 |
| 30 | seo | SEO & Visibilité IA | 3 |
| 40 | social | Social Media & Influence | 5 |
| 50 | web | Web & E-commerce | 6 |
| 60 | brand | Branding & Production | 3 |
| 70 | crm | CRM & Automatisation | 0 (voir l'écart ci-dessous) |
| 80 | ai | Intelligence artificielle & Data | 6 |

**Écart technique.** Le champ `category` des services ne propose que 7 valeurs et ne contient pas `crm`.
« Intégration CRM » et « Automatisation marketing » sont donc classés dans `ai`. À corriger par une migration
additive au moment du lot de création des services.

## 3. Huit marchés (plan §5)

| Marché | CMS |
|---|---|
| Maroc (pages nationales) | ✅ |
| Casablanca (37) | ✅ publié |
| Rabat (38) | ✅ publié |
| Marrakech (39) | ✅ publié |
| Tanger (40) | ✅ publié |
| Agadir (41) | ✅ publié |
| Mohammedia | ⏳ approuvée, à créer |
| Fès | ⏳ approuvée, à créer |
| Dakhla (42) | ✅ conservée, hors des 8 marchés prioritaires |

Hooked est basée à Casablanca. Aucune page ville ne revendique de bureau local.

## 4. Dix-huit secteurs (CMS de production)

| Id | Secteur | Page |
|---|---|---|
| 49 | Hôtellerie & Tourisme | ✅ |
| 50 | Automobile & Mobilité | ✅ |
| 51 | Santé & Beauté | ✅ |
| 52 | BTP & Immobilier | ✅ |
| 53 | Retail & E-commerce | ✅ |
| 54 | Services B2B | ✅ |
| 55 | Restauration & Lifestyle | ✅ |
| 56 | Éducation & Formation | ✅ |
| 57 | Tourisme et agences de voyages | ✅ |
| 58 | Cosmétique | ✅ |
| 59 | Parapharmacie | ✅ |
| 60 | BTP | ✅ |
| 61 | E-commerce | désactivée (doublon de Retail & E-commerce) |
| 62 | Industrie | ✅ |
| 63 | Banque et assurance | ✅ |
| 64 | Finance et Fintech | ✅ |
| 65 | Logistique | ✅ |
| 66 | Agroalimentaire | ✅ |

## 5. Les 38 services existants (production ; un seul hors menu : `generation-leads-b2b`)

| Catégorie | Services (slug FR) |
|---|---|
| strategy | strategie-digitale, agence-de-communication, accompagnement-marketing-360, generation-leads-b2b, agence-growth-marketing, agence-email-marketing, agence-generation-leads, agence-inbound-marketing |
| seo | agence-seo, agence-geo, agence-referencement-local |
| ads | publicite-digitale, agence-google-ads, agence-meta-ads, agence-tiktok-ads, agence-linkedin-ads, agence-media-buying, agence-performance-marketing |
| social | gestion-reseaux-sociaux, community-management, marketing-influence, agence-e-reputation, agence-whatsapp-marketing |
| web | creation-site-web, agence-shopify, agence-e-commerce, developpement-application-mobile, developpement-web-sur-mesure, optimisation-conversions-cro |
| brand | production-video-ugc, branding-identite-visuelle, production-audiovisuelle |
| ai | data-analytics-tracking, agence-intelligence-artificielle, automatisation-marketing, agence-agents-ia, creation-chatbot-ia, integration-crm |

## 6. Les 39 services à créer (approbation finale du client, 15/12/2026)

Données exploitables par les scripts : `scripts/content-services-77/architecture.ts` (clé, catégorie, menu, slugs
FR/EN/AR), contrôlées par `tests/unit/architecture.test.ts`.

| Catégorie | Service | Menu | Slug FR |
|---|---|---|---|
| Stratégie & Conseil | Agence digitale | ✅ | agence-digitale |
| Stratégie & Conseil | Audit marketing digital | — | audit-marketing-digital |
| Stratégie & Conseil | Transformation digitale | — | transformation-digitale |
| Acquisition & Publicité | YouTube Ads | ✅ | agence-youtube-ads |
| Acquisition & Publicité | Remarketing & Retargeting | — | remarketing-retargeting |
| SEO & GEO | Audit SEO | — | audit-seo |
| SEO & GEO | SEO technique | — | seo-technique |
| SEO & GEO | SEO e-commerce | — | seo-e-commerce |
| SEO & GEO | Référencement international | — | referencement-international |
| SEO & GEO | Netlinking & Backlinks | — | netlinking-backlinks |
| Social Media & Influence | Création de contenu | — | creation-de-contenu |
| Social Media & Influence | Rédaction web & Copywriting | — | redaction-web-copywriting |
| Social Media & Influence | Social Listening & Veille digitale | — | social-listening-veille-digitale |
| Web & E-commerce | Agence web | ✅ | agence-web |
| Web & E-commerce | WordPress | — | agence-wordpress |
| Web & E-commerce | Création de site e-commerce | ✅ | creation-site-e-commerce |
| Web & E-commerce | Création de site vitrine | — | creation-site-vitrine |
| Web & E-commerce | Refonte de site web | — | refonte-site-web |
| Web & E-commerce | Maintenance de site web | — | maintenance-site-web |
| Web & E-commerce | Création de landing page | — | creation-landing-page |
| Web & E-commerce | UX/UI Design | — | ux-ui-design |
| Branding & Production | Création de logo | — | creation-logo |
| Branding & Production | Création de charte graphique | — | creation-charte-graphique |
| Branding & Production | Design graphique | — | design-graphique |
| Branding & Production | Production vidéo | ✅ | production-video |
| Branding & Production | Film institutionnel | — | film-institutionnel |
| Branding & Production | Spot publicitaire | — | spot-publicitaire |
| Branding & Production | Motion Design | ✅ | motion-design |
| Branding & Production | Photographie professionnelle | ✅ | photographie-professionnelle |
| Branding & Production | Photographie produit & Packshot | — | photographie-produit-packshot |
| CRM & Automatisation | SMS Marketing | ✅ | sms-marketing |
| CRM & Automatisation | Automatisation commerciale | — | automatisation-commerciale |
| CRM & Automatisation | Automatisation n8n | — | automatisation-n8n |
| CRM & Automatisation | Intégration API | — | integration-api |
| Intelligence artificielle & Data | AI Community Manager | — | ai-community-manager |
| Intelligence artificielle & Data | Automatisation IA | — | automatisation-ia |
| Intelligence artificielle & Data | Business Intelligence | — | business-intelligence |
| Intelligence artificielle & Data | Tracking server-side | — | tracking-server-side |
| Intelligence artificielle & Data | Conseil en intelligence artificielle | — | conseil-intelligence-artificielle |

**Méga-menu.**
- Cible annoncée : 43 au menu et 34 hors menu.
- Publicité digitale et Génération de leads B2B restent publiées, hors menu.
- Base de production du 15/12 : 37 services au menu. Avec Publicité digitale hors menu et les 8 nouveaux au menu, on
  obtenait 44.
- Le client a redemandé exactement 43 / 34. « Accompagnement marketing 360° » sort donc du menu (lot 4e, `46959c6`) :
  l’offre globale y est déjà portée par « Agence digitale ». La page reste publiée, indexable et dans le sitemap.
  Le choix est réversible : il suffit de retirer le slug de `EXISTING_OFF_MENU`.
- Résultat : 35 services existants + 8 nouveaux = 43 au menu ; 3 existants + 31 nouveaux = 34 hors menu (test
  `tests/unit/architecture.test.ts`).

**Vidéo & UGC (106) et Production vidéo.**
- Ce sont deux services distincts (décision du client).
- Constat du 15/12 : 106 visait « production vidéo maroc » dans les trois langues, alors que son contenu porte sur
  les Reels, TikTok et UGC.
- Le titre, le H1, le résumé et le SEO de 106 sont recentrés sur la création de contenu UGC. Son URL, son id et son
  contenu restent inchangés (`scripts/content-services-77/reposition.ts`).
- La requête « production vidéo » passe à la nouvelle page.
- Slug AR de la nouvelle page : `إنتاج-الفيديو-الاحترافي`, car `إنتاج-الفيديو` reste l’URL de 106.
- Périmètres sans cannibalisation :
  - Production audiovisuelle : page pilier, toutes les productions ;
  - Production vidéo : vidéos de marque et d’entreprise, interviews, tournage et montage ;
  - Film institutionnel : format long et scénarisé ;
  - Spot publicitaire : télévision, cinéma, affichage digital ;
  - Motion design : animation ;
  - UGC : créateurs, format authentique pour les réseaux et la publicité.

## 7. Relations validées par le client (plan §3 et §6)

Chaînes de services :
- Google Ads → Landing page → CRO → Tracking → CRM
- Shopify → SEO e-commerce → Meta Ads → UGC → CRO
- SEO → GEO → Audit SEO → SEO technique → Netlinking
- Chatbots IA → WhatsApp Marketing → CRM → n8n → Agents IA
- Branding → Logo → Charte graphique → Design graphique
- Production audiovisuelle → Production vidéo → Motion design → YouTube Ads

Secteurs × services :
- Immobilier → génération de leads, Meta Ads, Google Ads, CRM
- Hôtellerie → SEO local, création de site, Google Ads, photographie
- Éducation → génération de leads, CRM, Google Ads, Meta Ads
- Cosmétique → influence, UGC, e-commerce, TikTok Ads
- Industrie → leads B2B, LinkedIn Ads, SEO, films institutionnels

Règle du plan : pas de lien automatique de chaque service vers tous les autres.

La matrice complète des 77 services, de leurs relations et des 18 secteurs se construit à partir de ces règles et
de la liste complète. Elle est servie par le module Couverture et par les relations `relatedServices` et `sectors`
des services.
