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

## 6. Services manquants : 39 au total

**Répartition visée.** Il faut 6 services de plus au menu (37 → 43) et 33 de plus hors menu (1 → 34).

**Nommés par le client (13).** Ces services apparaissent dans les chaînes du plan (§3 et §6) et n'existent pas en
production. La catégorie indiquée est celle du groupe du plan où ils figurent.

| Service | Catégorie | Source |
|---|---|---|
| Création de landing page | web | §3 « Google Ads → Landing page → CRO → Tracking → CRM » |
| SEO e-commerce | seo | §3 « Shopify → SEO e-commerce → … » |
| Audit SEO | seo | §3 « SEO → GEO → Audit SEO → SEO technique → Netlinking » |
| SEO technique | seo | idem |
| Netlinking | seo | idem |
| Automatisation n8n | crm | §3 « Chatbots IA → WhatsApp Marketing → CRM → n8n → Agents IA » |
| Création de logo | brand | §3 « Branding → Logo → Charte graphique → Design graphique » |
| Charte graphique | brand | idem |
| Design graphique | brand | idem |
| Motion design | brand | §3 « Production audiovisuelle → Production vidéo → Motion Design → YouTube Ads » |
| YouTube Ads | ads | idem |
| Photographie professionnelle | brand | §6 « Hospitality → …, photography » |
| Film institutionnel | brand | §6 « Industrial companies → …, corporate films » |

**À confirmer : « Production vidéo ».** Elle est citée au §3. Il faut savoir si c'est une page distincte de
« Vidéo & UGC » (`production-video-ugc`).

**Non nommés : 26.** Ils ne figurent dans aucun message ni document reçu. On ne les invente pas. La place au menu
(6 au menu, 33 hors menu) n'est pas non plus précisée pour les 13 services nommés. Par défaut, ils sont créés hors
menu, ce qui reste sans effet sur l'indexation.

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
