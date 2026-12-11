# Blocages et éléments en attente — 11 décembre 2026 (v0.15.0)

Liste détaillée des accès : **ACCESS-CHECKLIST.md**.

Statuts : **En attente d'informations** · **En attente de validation** · **Bloquée techniquement** · **En attente d'accès**

| # | Sujet | Statut | Ce qu'il faut | Impact |
| --- | --- | --- | --- | --- |
| 1 | Accès VPS Hostinger (IP, accès root SSH) + DNS `staging` | En attente d'accès | IP du VPS, accès SSH, enregistrement A `staging` | Staging, PSI/Lighthouse, tests réels |
| 2 | Validation juridique des pages légales (loi 09-08) | En attente de validation | Relecture par un juriste ; cocher « Validé par un juriste » sur les 4 pages légales | Publication en production bloquée par le CMS tant que non coché |
| 3 | Déclaration CNDP | En attente d'informations | Numéro de récépissé (ou confirmation que la déclaration est à faire) | Mention dans la politique de confidentialité |
| 4 | Exploitation de la marque par HOOKED DIGITAL SARL | ✔ Confirmé le 10/12 | — | — |
| 5 | Hébergeur (mentions légales) | En attente de validation | Confirmer l'entité de facturation Hostinger (Hostinger International Ltd, Chypre, d'après les CGV publiques) | Mentions légales |
| 6 | E-mails automatiques (accusé de réception, notification lead) | Bloquée techniquement | Accès SMTP (ou service d'envoi) — **service payant éventuel : à autoriser** | Notifications ; le webhook `LEADS_WEBHOOK_URL` reste disponible |
| 7 | IDs de tracking | En attente d'informations | GTM, GA4, Google Ads (ID + libellé de conversion), Meta Pixel, jeton CAPI (en variable d'environnement), codes de vérification GSC / Bing | Mesure ; tout est prêt côté code |
| 8 | Équipe (8 profils) | En attente de validation | Confirmation des prénoms, rôles, bios, photos et accord de chaque personne | Page Équipe en brouillon |
| 9 | Références (17) | En attente d'autorisation | Accord écrit de chaque client ; aucune référence Hooked Digital transférée sans justification | Pages Références / Réalisations / Études de cas en brouillon |
| 10 | Tarifs | En attente de validation | Grille validée (type de prix, montants HT, engagement) | 19 pages tarifs publiées en staging avec « Sur devis » ; fourchettes affichées seulement si « Fourchettes validées » est coché |
| 11 | Avis clients | En attente d'informations | Liens des fiches Google / Clutch **de Hooked Agency** ; aucun avis Hooked Digital transféré | Bloc Avis vide |
| 12 | Lighthouse local | En attente de validation | Autoriser l'exécution de Lighthouse (refusée par la politique de sécurité de l'environnement) ou mesurer avec PSI sur le staging | Rapport de performance |
| 13 | « 268 nouveaux mots-clés » | En attente d'informations | Fichier à fournir | Analyse d'opportunités |
| 14 | Monitoring externe / stockage de sauvegardes hors serveur | En attente de validation | Choix du service (plans gratuits possibles) — aucune dépense sans accord | Résilience |
| 15 | Page nationale « Agence de communication » | En attente de validation | Relecture (radio et événementiel retirés de l'offre, réactivables) | Publiée en staging |
| 16 | 8 services (dont Growth marketing), 8 secteurs, 2 articles | En attente de validation | Relecture puis publication (CMS) | Pages en brouillon / désactivées |
| 17 | Suivi GEO par API | En attente de validation | Clés API + autorisation de dépense (`GEO_API_ENABLED`) | Observations automatiques |
| 18 | 25 guides × 3 langues (34 opportunités Keyword Planner) | En attente de validation | Relecture puis publication (CMS, statut « à relire ») | Brouillons ; Academy en noindex tant que < 3 guides publiés |
| 19 | 9 comparatifs × 3 langues | En attente de validation | Relecture puis publication ; publier **en même temps** l'article « Comment choisir une agence marketing digital » (lien depuis le comparatif SEO) | Brouillons |
| 20 | 5 pages locales P2 (publicité Casablanca, communication Tanger, SEO Marrakech, publicité Marrakech, publicité Tanger) | En attente de validation | Relecture puis case « Contenu local vérifié » | Brouillons |
| 21 | Hooked Observatory | En attente de validation | Valider la publication des agrégats Keyword Planner (`OBSERVATORY_PUBLIC=true`) | Visible seulement en staging ; blocs « Ce que le Maroc recherche » masqués en production |
| 22 | Formulations à confirmer | En attente de validation | Technologies listées sur l'accueil (plateformes utilisées, sans badge partenaire) ; « recommandation écrite avant engagement » | Accueil, comparatifs |
| 23 | Growth marketing (validé sur le principe le 10/12) | En attente de validation éditoriale | Relecture FR/EN/AR puis `publish-services.ts --ids=123 --confirm` | Brouillon prêt ; maillage et page tarif automatiques à la publication |
| 24 | Community management mensuel (repositionnement validé le 10/12) | En attente de validation éditoriale | Relecture FR/EN/AR puis `publish-services.ts --ids=119 --confirm` ; title « de référence » de la page Réseaux sociaux à confirmer | Brouillon, page tarif prête |
| 25 | Illustrations (172 générées, v2) et photos | En attente de validation | Valider la planche `reports/illustrations-planche.jpg` puis `publish-visuals.ts --confirm` ; fournir les photos réelles (équipe, Technopark) | Visuels reliés en brouillon |
| 26 | Leads de test (8, e2e@example.com) | En attente de validation | Avant production : `backup-leads.sh` puis `clean-test-leads.ts --confirm --backup=…` (procédure prête, rien supprimé) | CRM et rapports faussés en production sinon |
| 27 | 49 nouveaux sous-services (9 services) | En attente de validation éditoriale | Rédigés FR/EN/AR et illustrés en brouillon ; relecture | Pages services moins détaillées en production |
| 28 | Service Référencement local (services/124) | En attente de validation éditoriale | Relecture FR/EN/AR puis publication ; accès à la fiche Google Business Profile de Hooked Agency | Brouillon prêt |
| 29 | 10 nouveaux secteurs | En attente de validation | Relecture puis activation de la page | Pages désactivées |
| 30 | Test de charge | En attente d'autorisation | Autoriser autocannon (refusé par la politique de sécurité) ou le lancer sur le staging | Dimensionnement VPS non confirmé sous charge |
| 31 | LibreTranslate | En attente de validation | Accord d'installation sur le VPS (gratuit, 2–4 Go RAM) puis `scripts/translation/evaluate.ts` ; alternative IA payante : décision | Traduction automatique inactive |
| 32 | Sauvegardes externes et surveillance | En attente d'informations | Choix du stockage externe (compte), e-mail UptimeRobot, webhook d'alerte facultatif | Résilience |
| 23 | Pages tarifs « Sur devis » (28 avertissements « contenu court ») | En attente de validation | Choisir : `noindex` jusqu'à validation des prix, ou maintien | SEO (pages minces) |
| 24 | Traduction automatique | En attente de validation | Accord pour installer LibreTranslate sur le VPS (gratuit) ; DeepL/Anthropic payants désactivés | Traduction en masse |
| 25 | Brouillon « Navigation » | En attente de validation | Publier (reproduit le menu actuel) pour rendre les menus modifiables depuis l'admin | Aucun changement visuel |
| 26 | Pages institutionnelles (contact, expertises, notre agence) | En attente d'informations | Contenu réel (équipe, histoire, méthode) — pas de remplissage artificiel | 9 avertissements « contenu court » |
