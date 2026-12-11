# Rapport de vérification avant staging — 11 décembre 2026 (v0.14.0)

**Décision : GO pour préparer le staging · NO-GO pour la production.**
Rien n'a été publié ni déployé. Aucune dépense, aucun lead supprimé, hookeddigital.net non modifié.
Le test complet de Hooked OS a été fait sur une **copie jetable de la base** (`hooked_qa`), jamais sur la base de travail.

---

## 1. Référencement local

### Chevauchements analysés avant création
| Existant | Rôle | Décision |
| --- | --- | --- |
| SEO / GEO (services/103) | page « agence SEO » : technique, contenu, netlinking, international | Reste la page SEO. Son sous-service « Référencement local » pointe vers le nouveau service (lien affiché seulement quand il sera publié). |
| Pages « agence SEO + ville » (4 villes) | intention géographique (« agence seo casablanca ») | Conservées ; les mots-clés avec une ville y restent. |
| Agence GEO (services/109) | visibilité dans les moteurs IA, générale | Le sous-service « Visibilité locale dans les moteurs IA » renvoie vers elle. |

Demande Keyword Planner (fourchettes, aucun volume inventé) : 477 mots-clés « référencement local / Google Maps / Business
Profile » hors ville et hors intention emploi, dont **433 en anglais, 42 en français, 2 en arabe**, presque tous à 10–100
recherches/mois. La demande existe mais reste modeste en français et quasi nulle en arabe : c'est la valeur d'un lead local
(cliniques, cabinets, hôtels, restaurants) et la visibilité GEO qui justifient le service plus que le volume.
Les 477 mots-clés sont réaffectés au nouveau service (données internes, `mapping = missing-page` tant qu'il est en brouillon ;
script `scripts/remap-keywords-local-seo.sql`).

### Service créé — services/124, BROUILLON, FR / EN / AR
- URL prévues : `/fr/agence-referencement-local` · `/en/local-seo-agency` · `/ar/وكالة-السيو-المحلي`
- 6 sous-services, chacun avec un mot-clé cible par langue et une intention : Optimisation Google Business Profile,
  Référencement Google Maps, Audit SEO local, Gestion des citations locales, E-réputation locale (aucun faux avis, aucun
  achat d'avis), Visibilité locale dans les moteurs IA.
- Contenu complet : problèmes, livrables, méthode, 4 FAQ (réponses « meilleure agence » de 80 à 180 mots, sans classement
  ni garantie), metas contrôlées. Aucune fausse implantation : « basée à Casablanca, accompagne tout le Maroc ».
- 7 illustrations (service + 6 sous-services) reliées en brouillon : `reports/illustrations-referencement-local.jpg`.

---

## 2. Test complet de Hooked OS (page fictive créée depuis le dashboard)

Page « [TEST] SEO pour cliniques dentaires », modèle « Service × secteur », 42 captures réelles dans
`reports/hooked-os-test/`, planche : `reports/planche-hooked-os.jpg`.

| # | Étape | Résultat | Captures |
| --- | --- | --- | --- |
| 1 | Création du contenu | ✅ depuis un modèle (FR/EN/AR créés), sections modifiables | 01, 02, 09-* |
| 2 | Alias FR/EN/AR | ✅ `seo-cliniques-dentaires-maroc` · `seo-dental-clinics-morocco` · `السيو-لعيادات-طب-الاسنان-المغرب` | 03, 10a-* |
| 3 | Métadonnées | ✅ title 53 car., meta 157 car. (FR), générés de même en EN et AR | 11-* |
| 4 | Mots-clés | ✅ FR/EN pertinents (« dental seo… ») · ⚠️ AR générique (aucune donnée « dentaire » en arabe dans la base) | 05, 10a-* |
| 5 | Maillage entrant / sortant | ✅ après correction : 6 liens sortants, 2 entrants (SEO / GEO, Agence GEO), recalcul automatique 10 s après publication | 18a, 18b, 19 |
| 6 | FAQ | ✅ questions suggérées quand la recherche existe ; ici « Aucune question trouvée » (honnête) ; réponses écrites par l'équipe | 06, 02 |
| 7 | Illustrations | ✅ choisie dans la médiathèque, servie en WebP/AVIF | 07a–c |
| 8 | Traduction automatique | ⚠️ circuit prêt et testé avec un faux moteur ; **moteur LibreTranslate à installer** (message affiché) | 12 |
| 9 | Canonical et hreflang | ✅ canonical + fr-MA / en / ar-MA / x-default, réciproques | 20 |
| 10 | Données structurées | ✅ WebPage, BreadcrumbList, FAQPage (2 questions) ; 1 seul H1 | 20 |
| 11 | Aperçu desktop / mobile | ✅ aperçu en direct dans l'admin + site rendu (FR, EN, AR en RTL) | 14a–b, 19-* |
| 12 | Audit SEO/GEO | ✅ 100/100 ; bloque les textes d'exemple du modèle, les collisions d'URL | 01c, 13, 16 |
| 13 | Validation et publication | ✅ relecture par langue (« Validé »), publication ; collision avec `agence-seo` refusée | 15-*, 16, 17 |
| 14 | Sitemap | ✅ page ajoutée avec ses 3 alternatives hreflang | 21 |
| 15 | Changement d'alias + 301 | ✅ après correction : redirection permanente créée, chaînes mises à jour (Next.js répond 308, équivalent permanent de 301 pour Google) | 22a–b |
| 16 | Restauration d'une version | ✅ après correction : alias d'origine rétabli, redirections inversées sans boucle | 23a–e |

### Défauts trouvés pendant le test et corrigés
1. **Enregistrement automatique** : les champs remplis par l'assistant (alias, metas, mot-clé) n'étaient pas sauvegardés. Corrigé.
2. **Assistant sur le Page Builder** : il lisait le titre interne « [TEST]… » au lieu du H1 ; meta trop courte (56 car.) ;
   mots-clés hors sujet (« dentsu » rapproché de « dentaire »). Corrigé : H1 et intro du bloc Hero, meta ≥ 110 car.,
   rapprochement par racines (dentaire ↔ dentiste), mots vides ignorés.
3. **Maillage** : une nouvelle page du Page Builder ne recevait aucun lien automatique (page orpheline) et le graphe ne se
   recalculait qu'à la main. Corrigé : champ « Services liés » (liens dans les deux sens) et recalcul automatique après publication.
4. **Redirections 301** : aucune redirection n'était créée quand une page à enregistrement automatique changeait d'alias ; une
   restauration de version échouait. Corrigé (lecture de l'alias publié avant écriture, ordre boucle → chaînes → création).
5. **Audit multilingue** : un texte d'exemple resté dans la version arabe a été publié (visible sur la capture mobile AR) car
   l'audit ne contrôlait que la langue affichée. Corrigé : la publication est bloquée si EN ou AR contient encore « [Service] », « [القطاع] »…
6. **Audit H1** : les pages légales (sans bloc Hero, titre affiché en H1) auraient été bloquées par la nouvelle règle. Corrigé avant livraison.

Incident d'environnement (pas un défaut du produit) : après un redémarrage brutal de l'environnement de développement,
des séquences PostgreSQL de la copie de test étaient en retard (« Value must be unique »). Sur une copie saine, tout
fonctionne. Contrôle ajouté à la surveillance : `scripts/check-sequences.sql` (lecture seule).

### Opérationnel ou à installer / configurer
| Opérationnel sans code | À installer / configurer |
| --- | --- |
| Création de pages depuis modèle, sections, médiathèque, alias, metas, mots-clés, FAQ (questions), maillage, canonical/hreflang, données structurées, aperçu, audit bloquant, relecture par langue, publication, sitemap, 301, versions et restauration | Traduction : LibreTranslate sur le VPS (gratuit) · alternative IA payante sur autorisation · e-mails : SMTP · mesure : IDs GTM/GA4/Ads/Pixel/CAPI, GSC/Bing · suivi GEO par API (payant, désactivé) |

---

## 3. Architecture

### 525 URL recensées et 444 pages contrôlées (aujourd'hui 528 et 447)
- **528 URL** = toutes les adresses prévues FR/EN/AR (176 par langue), y compris celles qui ne produisent pas encore de page.
  +3 depuis hier : le service Référencement local (brouillon).
- **447 pages contrôlées** par la QA SEO = toutes les URL qui rendent une page réelle, publiées (228) ou en brouillon via
  l'aperçu (219). Résultat : **0 erreur**, 94 avertissements (contenus courts sur hubs, outils, tarifs, légal).
- **81 URL non contrôlées**, volontairement : 54 catégories de blog vides (hors sitemap tant qu'aucun article n'est publié),
  21 pages tarifs masquées (404 tant que leur service est en brouillon), 3 pages Academy (noindex sous 3 guides),
  3 pages Observatory (staging uniquement).

### Les 131 sous-services
| Contrôle | Résultat |
| --- | --- |
| Structure | blocs du service (H3 dans la section « Prestations »), **pas d'URL propre** : aucune page mince, pas de cannibalisation |
| Indexabilité | indexés avec la page du service ; en ligne aujourd'hui : 40 (services publiés) ; 49 en brouillon sur des services publiés ; 42 dans des services en brouillon |
| Mots-clés | 131 × 3 langues renseignés, **aucun doublon** dans une même langue |
| Intentions | 86 commerciales, 20 transactionnelles, 25 informationnelles |
| Relations | 30 liens vers un service spécialisé (21 cibles publiées, 9 en brouillon : lien masqué jusqu'à publication) |
| Illustrations | 131 / 131 |

Un sous-service qui mérite sa propre page devient un service (création dans le CMS, sans code).

### Extensibilité sans code (vérifié)
| Ajout | Sans code ? |
| --- | --- |
| Service, ville, secteur, page locale, page du Page Builder, article, guide, FAQ, média | **Oui** : routes, menus, pied de page, sitemap, hreflang, maillage, données structurées et pages tarifs sont générés depuis le CMS (page de test créée entièrement depuis le dashboard) |
| Nouvelle catégorie de services, nouveau type de gabarit, nouveau bloc de section | Non : code |
| Illustration dessinée automatiquement pour une nouvelle ville | Non (scènes codées) ; une image peut être ajoutée depuis la médiathèque sans code |
| Textes d'interface (boutons, libellés) et certains textes d'accueil | Non : dictionnaires dans le code (plan « textes éditables » après lancement) |
| Libellés natifs de l'admin Payload | en anglais (« Publish changes »…) ; le français peut être activé par configuration |

---

## 4. Traduction automatique
- **Modèles** (index Argos vérifié) : FR↔EN et AR↔EN. **Pas de modèle direct FR↔AR** : passage par l'anglais, qualité
  arabe plus faible attendue. Téléchargement impossible depuis l'environnement de développement (site bloqué) : le test
  de qualité est prêt pour le VPS (`scripts/translation/evaluate.ts`, score chrF contre nos traductions humaines + exemples côte à côte).
- **Ressources** : 2–4 Go de RAM, 2 vCPU, ~1 Go de modèles ; un seul exemplaire partagé staging + production.
- **Améliorations livrées** : glossaire protégé (Hooked Agency, Google Ads, SEO, GEO…), traduction des sections du Page
  Builder (copiées et traduites quand la langue cible est vide), résultat toujours en brouillon « à relire ».
- **Alternative IA optionnelle** : DeepL ou IA Anthropic (`TRANSLATION_PROVIDER`), désactivée, **payante : sur autorisation**.

## 5. VPS (préparé, rien d'installé)
Fichiers : `docker-compose.yml`, `deploy/compose.shared.yml`, `deploy/setup-vps.sh`, `deploy/backup.sh`,
`deploy/backup-offsite.sh`, `deploy/monitor.sh`, `deploy/load-test/`, détail dans `DEPLOYMENT.md`.

Couverture de la demande : Ubuntu 24.04 · Docker Compose · Next.js + Payload · PostgreSQL 16 réglé (sans port public) ·
Valkey (prêt, optionnel : inutile tant qu'une seule instance tourne — expliqué) · LibreTranslate partagé · worker optionnel
(tâches Payload dans PostgreSQL) · Nginx · Let's Encrypt · UFW + fail2ban + pare-feu Hostinger · sauvegardes locales 14 j +
externes chiffrées 30 j (rclone crypt) · surveillance toutes les 5 min + sonde externe · staging privé (mot de passe,
X-Robots-Tag, SITE_INDEXABLE=false, robots.txt).
**Test de charge contrôlé** prêt (k6 en conteneur, staging uniquement, confirmation « LANCER », paliers 5 → 20 → 50
utilisateurs, arrêt au-delà de 1 % d'erreurs) : à lancer après installation du staging et votre accord.

## 6. Contrôle final

### Fonctionnalités
**Opérationnelles (testées)** : CMS FR/EN/AR et RTL · Page Builder et modèles · médiathèque WebP/AVIF/OG + ALT · assistant
SEO/GEO (alias, metas, mots-clés, FAQ, audit bloquant multilingue) · maillage automatique entrant/sortant · canonical,
hreflang, données structurées · sitemap segmenté sans plafond · 301 automatiques avec chaînes · versions et restauration ·
relecture par langue · gardes de publication (preuves `verified`, pages locales `qualityChecked`, pages légales) ·
cannibalisation · CRM et leads · sauvegardes et retour arrière · QA SEO (447 pages, 0 erreur).

**Partielles** : traduction (moteur à installer ; sections traduites seulement si la langue cible est vide) · suggestions de
mots-clés / FAQ limitées par la base Keyword Planner (arabe faible) · libellés de l'admin en anglais · page de service
mise à jour par le cache sous 5 min après un nouveau lien · publication programmée (présente, non testée dans ce parcours).

**Manquantes** : textes d'interface et d'accueil éditables dans le CMS · nouvelles catégories / types de gabarits sans code ·
mesure réelle (PageSpeed, test de charge) · e-mails automatiques (SMTP) · tracking (IDs) · suivi GEO automatique (API payante).

### Ce dont j'ai besoin de votre part
| Sujet | Information / accès / décision |
| --- | --- |
| VPS | IP, accès SSH (clé ou root initial), confirmation de la configuration (6–8 vCPU, 16 Go, 200 Go NVMe) |
| DNS | enregistrement A `staging` (ou accès à la zone DNS) |
| GitHub | droits admin du dépôt pour créer l'environnement `staging` et ses secrets |
| Sauvegardes externes | choix du stockage (Backblaze B2 gratuit 10 Go, Google Drive de l'entreprise…) et création du compte |
| Surveillance | e-mail pour la sonde externe (UptimeRobot, gratuit) et, si souhaité, un webhook d'alerte |
| Tracking | IDs GTM, GA4, Google Ads (ID + libellé de conversion), Meta Pixel, jeton CAPI ; vérification GSC et Bing |
| E-mails | accès SMTP (service payant éventuel : à autoriser) |
| Juridique | relecture des 4 pages légales par un juriste ; récépissé CNDP |
| Accords | test de charge sur le staging · installation de LibreTranslate (gratuit, 2–4 Go RAM) · alternative IA payante (oui/non) · nettoyage des 8 leads de test · publication des brouillons (Growth, CM, 49 sous-services, Référencement local, 10 secteurs) · validation des visuels |
| Référencement local | accès à la fiche Google Business Profile **de Hooked Agency** (pour notre propre cas local, sans reprendre les avis de Hooked Digital) |
