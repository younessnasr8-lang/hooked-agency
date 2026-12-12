# Services v2 × villes : demande mesurée, pertinence et priorités

Rabat, Marrakech, Tanger, Agadir et Dakhla × les 14 services v2. Analyse du 12/12/2026.

**Source des volumes** : table `keywords` de la base locale `inspect`. Il s'agit d'un import Keyword Planner
pour le Maroc, en un seul lot (`collected_at` = 10/12/2026). Les volumes sont des **tranches**
(`10 – 100`, `100 – 1 000`), pas des chiffres exacts. Rien n'a été estimé ni extrapolé.
**Rappel des règles du projet** :
- Hooked n'a de bureau qu'à Casablanca. Une page ville ne prétend jamais à une implantation locale.
- Une page service × ville n'est publiée qu'avec un contenu local réel et la case `qualityChecked` cochée.
  Une combinaison qui existe ne suffit pas.

---

## 1. Demande mesurée : ce que dit la base

### 1.1 Constat principal

**Aucune combinaison « service v2 × ville » n'a de volume mesuré dans la base, ni pour ces 5 villes ni pour
Casablanca.** Toutes les requêtes avec une ville et un volume relèvent des services déjà en ligne :
- agence de communication, agence web, agence marketing digital ;
- SEO, publicité, community management.

Les requêtes v2 avec ville présentes dans la base ont toutes été créées par le générateur
(`source = generator`, `data_status = to-analyze`, volume vide). Elles **ne sont pas encore mesurées** :
- `génération de leads <ville>`, `lead generation agency <ville>`, `استقطاب العملاء المحتملين في <ville>` ;
- `production audiovisuelle <ville>`, `video production agency <ville>`, `photographe professionnel <ville>`,
  `professional photography <ville>`, `التصوير الاحترافي في <ville>` ;
- `création chatbot <ville>`, `AI chatbot development <ville>` ;
- `agence intelligence artificielle <ville>`, `AI agency <ville>` ;
- `automatisation marketing <ville>`, `marketing automation <ville>`.

Pour les autres services v2, il n'existe **aucune requête avec ville**, même non mesurée :
- media buying, performance marketing, WhatsApp marketing, e-réputation ;
- développement web sur mesure, inbound, emailing, intégration CRM, CRO, application mobile, agents IA.

Absence de donnée ≠ absence de demande. En revanche, aucune page de la liste ci-dessous ne peut aujourd'hui
s'appuyer sur un volume local mesuré.

### 1.2 Demande locale mesurée par ville (tous services confondus)

C'est un indicateur de l'intention « agence + ville ». Il ne mesure pas la demande d'un service v2.

| Ville | Requêtes avec ville dans la base | Mesurées (volume > 0) | Tranche 100 – 1 000 | Tranche 10 – 100 |
|---|---|---|---|---|
| Marrakech | 130 | 32 | 7 | 25 |
| Rabat | 117 | 18 | 7 | 11 |
| Tanger | 111 | 11 | 2 | 9 |
| Agadir | 111 | 9 | 1 | 8 |
| Dakhla | 103 | **0** | 0 | 0 |

Exemples de requêtes mesurées, toutes en français et à intention `local-commercial` :

- **Marrakech**, tranche 100 – 1 000 :
  - `agence web Marrakech`, `agence de communication marrakech`, `agence marketing digital Marrakech` ;
  - `agence digital marrakech`, `agence marketing marrakech`.
  - Tranche 10 – 100 : `agence de publicité marrakech`, `agence referencement marrakech`,
    `seo expert in marrakech` (en), `digital marketing agency marrakech`.
- **Rabat**, tranche 100 – 1 000 :
  - `agence SEO Rabat`, `agence web Rabat`, `agence de communication rabat` ;
  - `agence digitale rabat`, `agence marketing digital Rabat`, `agence marketing rabat`.
  - Tranche 10 – 100 : `agence community management rabat`, `agence de publicité rabat`,
    `communication digitale rabat`.
- **Tanger**, tranche 100 – 1 000 : `agence marketing digital Tanger`, `agence SEO Tanger`.
  - Tranche 10 – 100 : `agence publicité Tanger`, `agence digital tanger`, `boite de communication tanger`.
- **Agadir**, tranche 100 – 1 000 : `agence de communication agadir`.
  - Tranche 10 – 100 : `agence marketing agadir`, `agence de publicité agadir`, `agence web marketing agadir`.
- **Dakhla** : 103 requêtes générées, aucune mesurée.

### 1.3 Demande nationale des services v2 (sans ville)

Elle sert à juger quels services méritent une déclinaison locale.

| Service v2 | Requêtes mesurées les plus fortes (Maroc) | Tranche max |
|---|---|---|
| production-audiovisuelle | `production audiovisuelle`, `production audiovisuel`, `boite de production`, `photographe professionnel`, `agence de communication et production audiovisuelle` | 100 – 1 000 |
| agence-generation-leads | `génération leads`, `lead generations` (en) | 100 – 1 000 |
| agence-media-buying | `media buying` | 100 – 1 000 |
| developpement-web-sur-mesure | `développement web`, `developpeur web`, `website developers` (en) | 100 – 1 000 |
| agence-agents-ia | `agents ia`, `agence ia`, `agence intelligence artificielle` | 100 – 1 000 |
| agence-performance-marketing | `agence performance marketing`, `agence de performance digitale` | 10 – 100 |
| agence-inbound-marketing | `agence inbound marketing` | 10 – 100 |
| agence-email-marketing | `agence emailing`, `emailing b2b` | 10 – 100 |
| creation-chatbot-ia | `création chatbot`, `création de chatbot` | 10 – 100 |
| integration-crm | `intégration crm` | 10 – 100 |
| developpement-application-mobile | `agence web application mobile`, `web and mobile app development agency` (en) | 10 – 100 |
| optimisation-conversions-cro | `conversion optimization experts` (en) | 10 – 100 |
| agence-e-reputation | uniquement des requêtes anglaises (`online reputation marketing`, `social media reputation management`) ; aucune requête FR/AR mesurée | 10 – 100 |
| agence-whatsapp-marketing | `publicité whatsapp facebook` seulement | 10 – 100 |

À noter : `agence evenementielle casablanca` et `agence evenementielle maroc` sont dans la tranche 100 – 1 000.
L'événementiel n'est pas un service v2, mais cette demande soutient la captation vidéo et photo d'événements,
notamment à Marrakech, ville de congrès.

---

## 2. Pertinence au vu du tissu économique

Ce tissu économique est décrit en termes généraux et vérifiables. Les secteurs cités ne sont pas des clients.

- **Rabat** : capitale administrative.
  - Ministères, établissements publics, représentations diplomatiques, organisations internationales.
  - Universités et écoles supérieures, cliniques.
  - Cabinets de conseil et prestataires du secteur public, notamment à Agdal, Hay Riad et Souissi.
  - Pôle d'offshoring et de services (Technopolis de Rabat-Salé).
  - Public bilingue, souvent trilingue.
- **Marrakech** : première destination touristique du pays.
  - Hôtellerie, riads, restauration, tourisme de loisirs et d'affaires (congrès, séminaires, événements).
  - Immobilier résidentiel et résidences secondaires, artisanat.
  - Clientèle internationale multilingue.
- **Tanger** : plateforme industrielle et logistique tournée vers l'export.
  - Port de Tanger Med et zones d'activités.
  - Filière automobile, textile et sous-traitance, transport et transit.
  - Proximité de l'Europe ; tourisme et commerce urbain en croissance.
- **Agadir** : tourisme balnéaire.
  - Agriculture et agro-export du Souss-Massa (primeurs, agrumes, stations de conditionnement).
  - Pêche et port, industrie agroalimentaire.
- **Dakhla** : petit marché.
  - Pêche et produits de la mer, aquaculture.
  - Tourisme de niche (sports de glisse, écotourisme).
  - Grands projets d'infrastructure en cours ; tissu d'entreprises locales limité.

### Matrice de pertinence qualitative

**F** = forte, **M** = moyenne, **f** = faible. Jugement éditorial, pas une mesure.

| Service v2 | Rabat | Marrakech | Tanger | Agadir | Dakhla |
|---|---|---|---|---|---|
| agence-generation-leads | **F** (conseil, écoles, cliniques, immobilier) | **F** (immobilier, événementiel B2B) | **F** (sous-traitance et logistique : acheteurs étrangers) | M | f |
| agence-performance-marketing | M | **F** (réservations directes des hôtels et riads) | M | M (hôtellerie) | f |
| agence-media-buying | M (campagnes d'organisations, écoles) | M | f | f | f |
| agence-whatsapp-marketing | M | **F** (réservation, conciergerie, clients étrangers) | M | M | f |
| agence-e-reputation | M (cliniques, écoles) | **F** (avis hôtels, riads, restaurants) | f | **F** (hôtellerie balnéaire) | M (tourisme de niche) |
| production-audiovisuelle | M (institutionnel, organisations) | **F** (hôtels, riads, événements, immobilier) | **F** (films industriels et logistiques pour l'export) | M (tourisme, agro-export) | M (tourisme, produits de la mer) |
| developpement-web-sur-mesure | **F** (portails et plateformes d'organisations, écoles) | M (plateformes de réservation) | **F** (outils logistiques, portails B2B) | f | f |
| creation-chatbot-ia | M (accueil des usagers, écoles) | **F** (assistant multilingue pour voyageurs) | M | M | f |
| agence-agents-ia | M | f | M (processus logistiques) | f | f |
| agence-inbound-marketing | M (conseil, enseignement supérieur) | f | M (B2B export) | f | f |
| agence-email-marketing | M | M (fidélisation hôtelière) | f | f | f |
| integration-crm | M | M | M | f | f |
| optimisation-conversions-cro | f | M (sites de réservation) | f | f | f |
| developpement-application-mobile | M | f | f | f | f |

**Ce qu'il faut en retenir** :
- Marrakech et Tanger offrent les intentions les plus spécifiques : le tourisme pour l'une,
  l'industrie et l'export pour l'autre.
- Rabat a la demande « agence + ville » la plus proche de Marrakech et un profil institutionnel distinct.
- Agadir reste secondaire.
- **Dakhla ne justifie aucune page v2 à court terme** : aucune requête mesurée sur 103 et un tissu d'entreprises
  restreint.

---

## 3. Liste priorisée des pages locales à créer ensuite

### Critères de priorité, dans l'ordre

1. Demande mesurée « agence + ville » (Marrakech ≈ Rabat > Tanger > Agadir > Dakhla).
2. Demande nationale du service (tranche 100 – 1 000 en tête).
3. Adéquation avec le tissu économique.
4. Intention clairement distincte de la page nationale et des pages locales existantes.
5. Faisabilité d'un contenu local réel sans prétendre à un bureau.

**Aucune des pages suivantes n'a de volume local mesuré.** Elles restent en brouillon jusqu'à deux conditions :
mesure des mots-clés, puis relecture du contenu local (`qualityChecked`).

### Slugs
- Slugs FR proposés au format `<clé>-<ville>`. Aucun n'existe dans `existing-slugs.txt`.
- Les slugs EN existants hésitent entre `marrakech` et `marrakesh` : `web-development-marrakech` d'un côté,
  `seo-agency-marrakesh` de l'autre. **Il faut trancher avant de créer les pages EN.**

### Vague 1

| # | Page (slug FR) | Intention distincte qui la justifie | Signaux |
|---|---|---|---|
| 1 | `production-audiovisuelle-marrakech` | Un hôtel, un riad, un organisateur d'événements ou un promoteur cherche une équipe pour tourner sur place : film de présentation d'établissement, photos hôtelières, captation de congrès ou de séminaire. Équipe interne qui se déplace depuis Casablanca. | Demande « agence + Marrakech » la plus forte de la base. `production audiovisuelle` et `photographe professionnel` en 100 – 1 000 au niveau national. Événementiel mesuré. Requêtes générées à mesurer : `production audiovisuelle Marrakech`, `video production agency Marrakech`, `photographe professionnel Marrakech`. |
| 2 | `agence-generation-leads-rabat` | Écoles supérieures, cliniques, cabinets de conseil et promoteurs de Rabat qui veulent des demandes qualifiées (inscriptions, rendez-vous, rendez-vous B2B) en FR et AR. Différent de la page SEO Rabat (visibilité) et de la page nationale (méthode générale). | 7 requêtes Rabat en 100 – 1 000. `génération leads` en 100 – 1 000 au niveau national. À mesurer : `génération de leads Rabat`, `lead generation agency Rabat`. |
| 3 | `production-audiovisuelle-tanger` | Un industriel ou un logisticien qui doit montrer son site à des donneurs d'ordre étrangers : visite d'usine filmée, vidéos de process, photos d'installations, versions EN et ES. Intention « vidéo de présentation industrielle pour l'export ». | `agence marketing digital Tanger` et `agence SEO Tanger` en 100 – 1 000. Demande nationale audiovisuelle 100 – 1 000. À mesurer : `production audiovisuelle Tanger`, `video production agency Tangier`. |
| 4 | `agence-e-reputation-marrakech` | Hôtels, riads et restaurants dont les réservations dépendent des avis Google, des plateformes de réservation et des sites d'avis de voyageurs : collecte d'avis, réponses multilingues, gestion des avis négatifs. | Fort ancrage sectoriel. **Aucune donnée mesurée** : e-réputation non mesurée en FR et AR au niveau national, et aucune requête avec ville. Mots-clés à créer et mesurer avant rédaction. |
| 5 | `developpement-web-sur-mesure-rabat` | Organisations, écoles et prestataires du secteur public qui ont besoin d'une plateforme : inscriptions, candidatures, portail usagers ou adhérents, bilingue FR/AR et accessible. Distinct de `creation-site-web-rabat` (sites vitrines). | `agence web Rabat` en 100 – 1 000. `développement web` en 100 – 1 000 au niveau national. **Aucune requête « développement sur mesure + Rabat » dans la base.** |
| 6 | `agence-generation-leads-tanger` | Sous-traitants, transitaires et industriels de Tanger qui cherchent des acheteurs en Europe : campagnes LinkedIn et Google en EN, FR et ES, pages par capacité ou certification, qualification des demandes de devis. Intention internationale B2B, absente des autres villes. | Demande Tanger mesurée sur les requêtes génériques. À mesurer : `génération de leads Tanger`, `lead generation agency Tangier`. Risque de recouvrement avec le service 121 (leads B2B) : rattacher la page au service v2 principal et faire un lien vers 121. |

### Vague 2

| # | Page (slug FR) | Intention distincte | Signaux |
|---|---|---|---|
| 7 | `agence-performance-marketing-marrakech` | Hôtels et riads qui veulent plus de **réservations directes rentables** face aux plateformes de réservation : suivi des réservations, coût par réservation, optimisation du moteur de réservation. | Demande Marrakech forte sur les requêtes génériques. `agence performance marketing` en 10 – 100 au niveau national. **Aucune requête avec ville.** |
| 8 | `agence-generation-leads-marrakech` | Promoteurs et agences immobilières (acheteurs marocains et étrangers), organisateurs d'événements B2B. Leads qualifiés, pas réservations hôtelières : intention distincte de la page 7. | À mesurer : `génération de leads Marrakech`, `lead generation agency Marrakech`. |
| 9 | `creation-chatbot-ia-marrakech` | Assistant conversationnel multilingue (FR, EN, ES, AR) sur le site et WhatsApp pour répondre aux voyageurs : disponibilités, transferts, services, et passage à l'équipe. | `création chatbot` en 10 – 100 au niveau national. À mesurer : `création chatbot Marrakech`, `AI chatbot development Marrakech`. |
| 10 | `developpement-web-sur-mesure-tanger` | Outils B2B pour la logistique et l'industrie : suivi d'expéditions, demandes de cotation, portails clients et transporteurs, connexions API avec les outils existants. | Demande nationale « développement web » en 100 – 1 000. **Aucune requête avec ville.** |
| 11 | `production-audiovisuelle-agadir` | Hôtellerie balnéaire (films et photos d'établissements) et **agro-export** (vidéos de stations de conditionnement et d'exploitations pour acheteurs étrangers). | `agence de communication agadir` en 100 – 1 000. À mesurer : `production audiovisuelle Agadir`, `video production agency Agadir`. |

### Vague 3 (seulement si la mesure confirme)

| # | Page (slug FR) | Intention distincte | Signaux |
|---|---|---|---|
| 12 | `agence-e-reputation-agadir` | Hôtels-clubs, restaurants et activités touristiques d'Agadir face aux avis de voyageurs et des tour-opérateurs. Clientèle européenne de séjour, différente de la clientèle de city-break de Marrakech. | **Aucune donnée mesurée.** À ne rédiger qu'avec des mots-clés mesurés et un contenu local réellement distinct de la page 4. |
| 13 | `agence-whatsapp-marketing-marrakech` | Réservations, conciergerie et relances clients via WhatsApp Business pour l'hôtellerie et la restauration. | **Aucune donnée mesurée** (WhatsApp marketing quasi absent de la base, y compris au niveau national). À fusionner avec la page 9 si la mesure ne différencie pas les intentions. |

**Non recommandé pour l'instant** :
- **Toutes les combinaisons avec Dakhla.** Zéro requête mesurée. À réévaluer après mesure ou à la demande
  d'un vrai prospect. Seule piste éventuelle : `production-audiovisuelle-dakhla` pour le tourisme de niche
  et les produits de la mer.
- **Les déclinaisons locales** de media buying, agents IA, inbound, emailing, intégration CRM, CRO et
  application mobile. Leur demande nationale est faible (10 – 100) ou leur intention n'a pas de dimension
  locale. Les pages nationales suffisent.

---

## 4. Prochaines étapes de mesure (sans dépense)

1. **Mesurer dans Keyword Planner les requêtes générées déjà en base** (`data_status = to-analyze`) pour les
   services de la liste : leads, production audiovisuelle et photographie, chatbot, dans les 5 villes.
2. **Ajouter puis mesurer les variantes absentes de la base**, pour Marrakech, Rabat, Tanger et Agadir.
   - FR : `agence e-réputation <ville>`, `gestion des avis <ville>`, `développement web sur mesure <ville>`,
     `développeur web <ville>`, `agence performance marketing <ville>`, `agence media buying <ville>`,
     `whatsapp business <ville>`, `film institutionnel <ville>`, `photographe hôtel <ville>`,
     `photographe événementiel <ville>`, `boite de production <ville>`.
   - EN : `video production <city>`, `hotel photographer <city>`.
   - AR : `شركة إنتاج فيديو في <ville>`, `تطوير تطبيقات الويب في <ville>`.
3. Une fois mesurées, **rattacher les requêtes au service et à la ville** (`service_id`, `city_id`) et ajuster
   l'ordre ci-dessus. Une page sans demande mesurée peut exister si l'intention locale est réelle, mais elle
   passe après les pages dont la demande est mesurée.
