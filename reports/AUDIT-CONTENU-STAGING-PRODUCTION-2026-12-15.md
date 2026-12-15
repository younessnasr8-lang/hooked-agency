# Audit staging ↔ production — services, villes, secteurs, pages locales, navigation (15/12/2026)

- **Lecture seule.**
  - Requêtes SQL dans des transactions `READ ONLY` annulées.
  - Requêtes HTTP simples, sans JavaScript, donc aucun événement d'analytics.
  - Rien n'a été publié ni modifié.
- **Production :** v0.25.1 (`a476971`). Hooked OS 0.26 n'est pas déployé (en attente d'accord).
  - La version d'administration ne change aucune de ces données.
- **Méthode :**
  - correspondance par slug FR ;
  - empreinte par élément : tous les champs et textes localisés (FR, EN, AR), sans identifiants techniques ni dates ;
  - statut publié ou brouillon, plus la dernière version enregistrée (brouillon en attente) ;
  - code HTTP de chaque URL en production.

## Synthèse

| Type | Production | Staging | Identiques | Modifiés, non déployés | Brouillons | URL publiques (HTTP 200) |
|---|---|---|---|---|---|---|
| Services | 38 publiés | 38 publiés | 31 | **7** (catégorie seulement) | 0 | 114 (38 × FR, EN, AR) |
| Villes | 6 publiées | 6 | 6 | 0 | 0 | 18 |
| Secteurs | 17 publiés, 1 brouillon | identique | 18 | 0 | 1 | 48 (16 pages × 3) |
| Pages service × ville | 19 publiées, 13 brouillons | identique | 32 | 0 | 13 | 57 (19 × 3) |
| Catégories de services | 8 | 8 | 8 | 0 | — | (méga-menu) |
| Navigation (menus, pied de page) | publiée | publiée | identique (11 tables) | 0 | 0 | — |

- **Total des URL publiques :** 237, toutes en HTTP 200.
- **URL non publiques :** 17, toutes en HTTP 404, conformément à leur statut.
- Aucune version brouillon en attente sur un élément publié, dans les deux environnements.

## 1. Modifié sur le staging, non déployé : 7 services (catégorie du méga-menu)

Aucun texte, slug, métadonnée SEO ni statut ne diffère : seul le classement change (staging, 13/12 vers 17:27).

| Service | Production | Staging | URL concernées |
|---|---|---|---|
| Email marketing | CRM & Automatisation | **Stratégie & Conseil** | /fr/agence-email-marketing · /en/email-marketing-agency · /ar/وكالة-التسويق-عبر-البريد-الإلكتروني |
| Génération de leads | Acquisition & Publicité | **Stratégie & Conseil** | /fr/agence-generation-leads · /en/lead-generation-agency · /ar/وكالة-توليد-العملاء-المحتملين |
| Inbound marketing | Acquisition & Publicité | **Stratégie & Conseil** | /fr/agence-inbound-marketing · /en/inbound-marketing-agency · /ar/وكالة-التسويق-الداخلي |
| WhatsApp marketing | CRM & Automatisation | **Social Media & Influence** | /fr/agence-whatsapp-marketing · /en/whatsapp-marketing-agency · /ar/وكالة-التسويق-عبر-واتساب |
| Intégration CRM | CRM & Automatisation | **Intelligence artificielle & Data** | /fr/integration-crm · /en/crm-integration · /ar/تكامل-أنظمة-إدارة-العملاء |
| Automatisation marketing | ancien champ `category` = ai | ancien champ vide | /fr/automatisation-marketing · /en/marketing-automation · /ar/أتمتة-التسويق |
| Génération de leads B2B (hors menu) | ancien champ `category` = strategy | ads | /fr/generation-leads-b2b · /en/b2b-lead-generation · /ar/توليد-العملاء-للشركات |

- **Les 5 premiers :** une fois déployés, ils changent de colonne dans le méga-menu sur toutes les pages. Les URL restent
  identiques.
- **Les 2 derniers :** ne touchent que l'ancien champ `category`. Comme le méga-menu suit la catégorie liée, qui est
  identique ici, aucun effet visible n'est attendu.
- **Décision requise.** Valider ce reclassement avant un report en production.
  - Le report se fait par saisie dans Hooked OS de production.
  - Jamais par `sync` ni `prepare`.

## 2. Publié (production = staging)

- **Services : 38**, dont 37 au méga-menu et 1 hors menu (`generation-leads-b2b`). Répartition par catégorie en
  production :

  | Catégorie | Services |
  |---|---|
  | Acquisition & Publicité | 10 (dont le service hors menu) |
  | Web & E-commerce | 6 |
  | Intelligence artificielle & Data | 4 |
  | CRM & Automatisation | 4 |
  | Social Media & Influence | 4 |
  | Stratégie & Conseil | 4 |
  | SEO & Visibilité IA | 3 |
  | Branding & Production | 3 |

- **Villes : 6.**
  - Casablanca (siège) : /fr/agence-marketing-casablanca
  - Rabat : /fr/agence-marketing-rabat
  - Marrakech : /fr/agence-marketing-marrakech
  - Tanger : /fr/agence-marketing-tanger
  - Agadir : /fr/agence-marketing-agadir
  - Dakhla : /fr/agence-marketing-dakhla
  - Chacune existe aussi en EN et AR.
- **Secteurs : 16 pages publiées** (la liste des URL est en annexe).
  - `marketing-digital-e-commerce` est publié, mais sa page est désactivée (`pageEnabled = false`).
  - Ses 3 URL renvoient 404, ce qui est voulu ; le secteur sert de rattachement.
- **Pages service × ville : 19 publiées**, toutes avec contrôle qualité :
  - Casablanca : 10 ;
  - Marrakech : 3 ;
  - Rabat : 3 ;
  - Tanger : 2 ;
  - Agadir : 1.

## 3. Brouillons (identiques dans les deux environnements, HTTP 404 en production)

- **Secteur :** `marketing-digital-btp` (/fr/marketing-digital-btp).
  - Le secteur publié `marketing-digital-immobilier-btp` couvre déjà ce sujet.
- **Pages service × ville : 13**, sans contrôle qualité, slug FR seulement :

| Ville | Brouillons (slug FR) |
|---|---|
| Marrakech | /fr/agence-e-reputation-marrakech · /fr/agence-generation-leads-marrakech · /fr/agence-performance-marketing-marrakech · /fr/agence-seo-marrakech · /fr/creation-chatbot-ia-marrakech · /fr/production-audiovisuelle-marrakech |
| Tanger | /fr/agence-communication-tanger · /fr/agence-generation-leads-tanger · /fr/developpement-web-sur-mesure-tanger · /fr/production-audiovisuelle-tanger |
| Rabat | /fr/agence-generation-leads-rabat · /fr/developpement-web-sur-mesure-rabat |
| Agadir | /fr/production-audiovisuelle-agadir |

## 4. Pas encore créé (par rapport à l'architecture validée le 14/12)

| Élément | Cible | Existant | Écart |
|---|---|---|---|
| Familles commerciales (services) | 77, dont 43 au méga-menu et 34 hors menu | 38, dont 37 au menu et 1 hors menu | **39 à créer** : 6 au menu, 33 hors menu. Leur liste nominative n'est pas encore définie (plan maître en 37 sections attendu) |
| Catégories | 8 | 8 | 0 |
| Secteurs | 18 | 18 fiches, dont 16 pages publiées | 0 fiche ; 2 pages non publiées (BTP en brouillon, e-commerce désactivé) |
| Villes | Casablanca, Rabat, Marrakech, Tanger, Agadir, Mohammedia, Fès, plus Dakhla | 6 | **Mohammedia et Fès** à créer dans le CMS, sans page publiée avant un contenu local réel |
| Pages service × ville | Publiées seulement avec un contenu local réel et contrôlé (aucun objectif de volume) | 32 fiches sur 228 combinaisons possibles (38 × 6) | 196 combinaisons sans fiche, par conception. Avec 77 services et 8 villes : 616 combinaisons |

- Conformément aux consignes, ni les pages de l'extension à 77 services ni les 27 articles en brouillon n'ont été
  créés ou publiés.

## Annexe — URL de production vérifiées (HTTP, 15/12/2026, lecture seule)

### Services — publiées (114 URL)

| URL | HTTP |
|---|---|
| /fr/strategie-digitale | 200 |
| /en/digital-strategy | 200 |
| /ar/استراتيجية-رقمية | 200 |
| /fr/publicite-digitale | 200 |
| /en/digital-advertising | 200 |
| /ar/الإعلان-الرقمي | 200 |
| /fr/agence-seo | 200 |
| /en/seo-agency | 200 |
| /ar/وكالة-سيو | 200 |
| /fr/gestion-reseaux-sociaux | 200 |
| /en/social-media-management | 200 |
| /ar/إدارة-وسائل-التواصل | 200 |
| /fr/creation-site-web | 200 |
| /en/website-design | 200 |
| /ar/تصميم-المواقع | 200 |
| /fr/production-video-ugc | 200 |
| /en/video-production-ugc | 200 |
| /ar/إنتاج-الفيديو | 200 |
| /fr/data-analytics-tracking | 200 |
| /en/data-analytics-tracking | 200 |
| /ar/تحليل-البيانات | 200 |
| /fr/agence-intelligence-artificielle | 200 |
| /en/ai-agency | 200 |
| /ar/وكالة-الذكاء-الاصطناعي | 200 |
| /fr/agence-geo | 200 |
| /en/geo-agency | 200 |
| /ar/وكالة-الظهور-في-الذكاء-الاصطناعي | 200 |
| /fr/agence-google-ads | 200 |
| /en/google-ads-agency | 200 |
| /ar/وكالة-إعلانات-جوجل | 200 |
| /fr/agence-meta-ads | 200 |
| /en/meta-ads-agency | 200 |
| /ar/وكالة-إعلانات-ميتا | 200 |
| /fr/agence-shopify | 200 |
| /en/shopify-agency | 200 |
| /ar/وكالة-شوبيفاي | 200 |
| /fr/branding-identite-visuelle | 200 |
| /en/branding-visual-identity | 200 |
| /ar/الهوية-البصرية | 200 |
| /fr/agence-de-communication | 200 |
| /en/communication-agency | 200 |
| /ar/وكالة-التواصل | 200 |
| /fr/agence-e-commerce | 200 |
| /en/ecommerce-agency | 200 |
| /ar/وكالة-التجارة-الإلكترونية | 200 |
| /fr/accompagnement-marketing-360 | 200 |
| /en/full-service-digital-marketing | 200 |
| /ar/مرافقة-تسويقية-شاملة | 200 |
| /fr/agence-tiktok-ads | 200 |
| /en/tiktok-ads-agency | 200 |
| /ar/وكالة-إعلانات-تيك-توك | 200 |
| /fr/agence-linkedin-ads | 200 |
| /en/linkedin-ads-agency | 200 |
| /ar/وكالة-إعلانات-لينكدإن | 200 |
| /fr/community-management | 200 |
| /en/community-management | 200 |
| /ar/إدارة-حسابات-التواصل-الاجتماعي | 200 |
| /fr/marketing-influence | 200 |
| /en/influencer-marketing | 200 |
| /ar/التسويق-عبر-المؤثرين | 200 |
| /fr/generation-leads-b2b | 200 |
| /en/b2b-lead-generation | 200 |
| /ar/توليد-العملاء-للشركات | 200 |
| /fr/automatisation-marketing | 200 |
| /en/marketing-automation | 200 |
| /ar/أتمتة-التسويق | 200 |
| /fr/agence-growth-marketing | 200 |
| /en/growth-marketing-agency | 200 |
| /ar/وكالة-تسويق-النمو | 200 |
| /fr/agence-referencement-local | 200 |
| /en/local-seo-agency | 200 |
| /ar/وكالة-السيو-المحلي | 200 |
| /fr/agence-agents-ia | 200 |
| /en/ai-agents-development | 200 |
| /ar/تطوير-وكلاء-الذكاء-الاصطناعي | 200 |
| /fr/agence-e-reputation | 200 |
| /en/online-reputation-management | 200 |
| /ar/إدارة-السمعة-الرقمية | 200 |
| /fr/agence-email-marketing | 200 |
| /en/email-marketing-agency | 200 |
| /ar/وكالة-التسويق-عبر-البريد-الإلكتروني | 200 |
| /fr/agence-generation-leads | 200 |
| /en/lead-generation-agency | 200 |
| /ar/وكالة-توليد-العملاء-المحتملين | 200 |
| /fr/agence-inbound-marketing | 200 |
| /en/inbound-marketing-agency | 200 |
| /ar/وكالة-التسويق-الداخلي | 200 |
| /fr/agence-media-buying | 200 |
| /en/media-buying-agency | 200 |
| /ar/وكالة-شراء-المساحات-الإعلانية | 200 |
| /fr/agence-performance-marketing | 200 |
| /en/performance-marketing-agency | 200 |
| /ar/وكالة-التسويق-بالأداء | 200 |
| /fr/agence-whatsapp-marketing | 200 |
| /en/whatsapp-marketing-agency | 200 |
| /ar/وكالة-التسويق-عبر-واتساب | 200 |
| /fr/creation-chatbot-ia | 200 |
| /en/ai-chatbot-development | 200 |
| /ar/إنشاء-روبوت-محادثة | 200 |
| /fr/developpement-application-mobile | 200 |
| /en/mobile-app-development | 200 |
| /ar/تطوير-تطبيقات-الهاتف | 200 |
| /fr/developpement-web-sur-mesure | 200 |
| /en/custom-web-development | 200 |
| /ar/تطوير-المواقع-حسب-الطلب | 200 |
| /fr/integration-crm | 200 |
| /en/crm-integration | 200 |
| /ar/تكامل-أنظمة-إدارة-العملاء | 200 |
| /fr/optimisation-conversions-cro | 200 |
| /en/conversion-rate-optimization | 200 |
| /ar/تحسين-معدل-التحويل | 200 |
| /fr/production-audiovisuelle | 200 |
| /en/audiovisual-production | 200 |
| /ar/الإنتاج-السمعي-البصري | 200 |

### Villes — publiées (18 URL)

| URL | HTTP |
|---|---|
| /fr/agence-marketing-casablanca | 200 |
| /en/marketing-agency-casablanca | 200 |
| /ar/وكالة-تسويق-الدار-البيضاء | 200 |
| /fr/agence-marketing-rabat | 200 |
| /en/marketing-agency-rabat | 200 |
| /ar/وكالة-تسويق-الرباط | 200 |
| /fr/agence-marketing-marrakech | 200 |
| /en/marketing-agency-marrakech | 200 |
| /ar/وكالة-تسويق-مراكش | 200 |
| /fr/agence-marketing-tanger | 200 |
| /en/marketing-agency-tangier | 200 |
| /ar/وكالة-تسويق-طنجة | 200 |
| /fr/agence-marketing-agadir | 200 |
| /en/marketing-agency-agadir | 200 |
| /ar/وكالة-تسويق-أكادير | 200 |
| /fr/agence-marketing-dakhla | 200 |
| /en/marketing-agency-dakhla | 200 |
| /ar/وكالة-تسويق-الداخلة | 200 |

### Secteurs — publiées (48 URL)

| URL | HTTP |
|---|---|
| /fr/marketing-digital-hotellerie-tourisme | 200 |
| /en/digital-marketing-hospitality-tourism | 200 |
| /ar/التسويق-الرقمي-للفندقة-والسياحة | 200 |
| /fr/marketing-digital-automobile | 200 |
| /en/digital-marketing-automotive | 200 |
| /ar/التسويق-الرقمي-للسيارات | 200 |
| /fr/marketing-digital-sante-beaute | 200 |
| /en/digital-marketing-healthcare-beauty | 200 |
| /ar/التسويق-الرقمي-للصحة-والتجميل | 200 |
| /fr/marketing-digital-immobilier-btp | 200 |
| /en/digital-marketing-real-estate-construction | 200 |
| /ar/التسويق-الرقمي-للعقار-والبناء | 200 |
| /fr/marketing-digital-retail-ecommerce | 200 |
| /en/digital-marketing-retail-ecommerce | 200 |
| /ar/التسويق-الرقمي-للتجزئة-والتجارة-الإلكترونية | 200 |
| /fr/marketing-digital-services-b2b | 200 |
| /en/digital-marketing-b2b-services | 200 |
| /ar/التسويق-الرقمي-لخدمات-الشركات | 200 |
| /fr/marketing-digital-restauration | 200 |
| /en/digital-marketing-restaurants-lifestyle | 200 |
| /ar/التسويق-الرقمي-للمطاعم | 200 |
| /fr/marketing-digital-education-formation | 200 |
| /en/digital-marketing-education-training | 200 |
| /ar/التسويق-الرقمي-للتعليم-والتكوين | 200 |
| /fr/marketing-digital-tourisme-agences-voyages | 200 |
| /en/digital-marketing-tourism-travel-agencies | 200 |
| /ar/التسويق-الرقمي-للسياحة-ووكالات-الأسفار | 200 |
| /fr/marketing-digital-cosmetique | 200 |
| /en/digital-marketing-cosmetics | 200 |
| /ar/التسويق-الرقمي-لمستحضرات-التجميل | 200 |
| /fr/marketing-digital-parapharmacie | 200 |
| /en/digital-marketing-parapharmacy | 200 |
| /ar/التسويق-الرقمي-لشبه-الصيدلة | 200 |
| /fr/marketing-digital-industrie | 200 |
| /en/digital-marketing-manufacturing | 200 |
| /ar/التسويق-الرقمي-للصناعة | 200 |
| /fr/marketing-digital-banque-assurance | 200 |
| /en/digital-marketing-banking-insurance | 200 |
| /ar/التسويق-الرقمي-للأبناك-والتأمين | 200 |
| /fr/marketing-digital-finance-fintech | 200 |
| /en/digital-marketing-finance-fintech | 200 |
| /ar/التسويق-الرقمي-للمالية-والتكنولوجيا-المالية | 200 |
| /fr/marketing-digital-logistique | 200 |
| /en/digital-marketing-logistics | 200 |
| /ar/التسويق-الرقمي-للوجستيك | 200 |
| /fr/marketing-digital-agroalimentaire | 200 |
| /en/digital-marketing-food-agribusiness | 200 |
| /ar/التسويق-الرقمي-للصناعات-الغذائية | 200 |

### Secteurs — non publiques (4 URL)

| URL | HTTP |
|---|---|
| /fr/marketing-digital-btp | 404 |
| /fr/marketing-digital-e-commerce | 404 |
| /en/digital-marketing-ecommerce | 404 |
| /ar/التسويق-الرقمي-للتجارة-الإلكترونية | 404 |

### Pages service × ville — publiées (57 URL)

| URL | HTTP |
|---|---|
| /fr/agence-de-communication-agadir | 200 |
| /en/communication-agency-agadir | 200 |
| /ar/وكالة-التواصل-أكادير | 200 |
| /fr/creation-site-web-marrakech | 200 |
| /en/web-development-marrakech | 200 |
| /ar/تصميم-المواقع-مراكش | 200 |
| /fr/creation-site-web-casablanca | 200 |
| /en/web-development-casablanca | 200 |
| /ar/تصميم-المواقع-الدار-البيضاء | 200 |
| /fr/agence-google-ads-casablanca | 200 |
| /en/google-ads-agency-casablanca | 200 |
| /ar/وكالة-إعلانات-جوجل-الدار-البيضاء | 200 |
| /fr/agence-seo-casablanca | 200 |
| /en/seo-agency-casablanca | 200 |
| /ar/وكالة-سيو-الدار-البيضاء | 200 |
| /fr/agence-de-communication-casablanca | 200 |
| /en/communication-agency-casablanca | 200 |
| /ar/وكالة-التواصل-الدار-البيضاء | 200 |
| /fr/agence-de-communication-rabat | 200 |
| /en/communication-agency-rabat | 200 |
| /ar/وكالة-التواصل-الرباط | 200 |
| /fr/agence-publicite-casablanca | 200 |
| /en/advertising-agency-casablanca | 200 |
| /ar/وكالة-اشهار-الدار-البيضاء | 200 |
| /fr/agence-de-communication-marrakech | 200 |
| /en/communication-agency-marrakech | 200 |
| /ar/وكالة-التواصل-مراكش | 200 |
| /fr/agence-publicite-marrakech | 200 |
| /en/advertising-agency-marrakech | 200 |
| /ar/وكالة-اشهار-مراكش | 200 |
| /fr/agence-publicite-tanger | 200 |
| /en/advertising-agency-tangier | 200 |
| /ar/وكالة-اشهار-طنجة | 200 |
| /fr/agence-generation-leads-casablanca | 200 |
| /en/lead-generation-agency-casablanca | 200 |
| /ar/وكالة-توليد-العملاء-المحتملين-الدار-البيضاء | 200 |
| /fr/production-audiovisuelle-casablanca | 200 |
| /en/audiovisual-production-casablanca | 200 |
| /ar/الإنتاج-السمعي-البصري-الدار-البيضاء | 200 |
| /fr/developpement-web-sur-mesure-casablanca | 200 |
| /en/custom-web-development-casablanca | 200 |
| /ar/تطوير-الويب-حسب-الطلب-الدار-البيضاء | 200 |
| /fr/agence-media-buying-casablanca | 200 |
| /en/media-buying-agency-casablanca | 200 |
| /ar/وكالة-شراء-الإعلانات-الدار-البيضاء | 200 |
| /fr/agence-performance-marketing-casablanca | 200 |
| /en/performance-marketing-agency-casablanca | 200 |
| /ar/وكالة-التسويق-بالأداء-الدار-البيضاء | 200 |
| /fr/creation-site-web-rabat | 200 |
| /en/web-development-rabat | 200 |
| /ar/تصميم-المواقع-الرباط | 200 |
| /fr/agence-seo-rabat | 200 |
| /en/seo-agency-rabat | 200 |
| /ar/وكالة-سيو-الرباط | 200 |
| /fr/agence-seo-tanger | 200 |
| /en/seo-agency-tangier | 200 |
| /ar/وكالة-سيو-طنجة | 200 |

### Pages service × ville — non publiques (13 URL)

| URL | HTTP |
|---|---|
| /fr/production-audiovisuelle-marrakech | 404 |
| /fr/agence-generation-leads-rabat | 404 |
| /fr/production-audiovisuelle-tanger | 404 |
| /fr/agence-e-reputation-marrakech | 404 |
| /fr/developpement-web-sur-mesure-rabat | 404 |
| /fr/agence-generation-leads-tanger | 404 |
| /fr/agence-performance-marketing-marrakech | 404 |
| /fr/agence-communication-tanger | 404 |
| /fr/agence-seo-marrakech | 404 |
| /fr/agence-generation-leads-marrakech | 404 |
| /fr/creation-chatbot-ia-marrakech | 404 |
| /fr/developpement-web-sur-mesure-tanger | 404 |
| /fr/production-audiovisuelle-agadir | 404 |

