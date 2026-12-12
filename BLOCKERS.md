# Blocages et éléments en attente — 12 décembre 2026 (v0.16.0)

Statuts : **Décision requise** · **En attente d'informations** · **En attente de validation** · **Bloqué techniquement** ·
**Reporté (hébergement, dernière étape)**. Priorités : P0 avant toute démonstration externe ou staging · P1 avant la production
· P2 après. Détail : `AUDIT-COMPLET.md`, `ROADMAP-FINALISATION.md`, `SECURITY-AUDIT.md`.

## A. Sécurité et données personnelles
| # | Sujet | Statut | Ce qu'il faut | Priorité |
| --- | --- | --- | --- | --- |
| A1 | Dépôt GitHub public | Décision requise | Passer `younessnasr8-lang/hooked-agency` en privé (Settings → General → Change visibility) | P0 |
| A2 | 8 profils d'experts | Champ « Accord écrit confirmé » ajouté : profils masqués en production | Fournir l'accord de chaque personne | P0 |
| A3 | Ancien export `staging-data/20261211-0826` (anciens mots de passe) | Décision requise | Ne pas l'utiliser ; accord pour le supprimer (fichier local hors Git) | P0 |
| A4 | Bases annexes `hooked_t`, `hooked_prod` (anciennes copies du 09/12) | Décision requise | Conserver ou supprimer | P2 |

## B. Décisions à prendre
| # | Sujet | Statut | Proposition | Priorité |
| --- | --- | --- | --- | --- |
| B1 | Noindex des pages tarifs | Case disponible (non appliquée) | Décider page par page (`reports/commercial/AUDIT-CRO.xlsx`, onglet Pages tarifs) | P1 |
| B2 | Recalcul des mots-clés et opportunités | ✔ Fait le 12/12 (sauvegarde dans `backups/`) | — | — |
| B3 | Navigation | ✔ Publiée en local, rendu identique FR/EN/AR | — | — |
| B4 | Secteurs : doublons de périmètre | Décision requise | Fusionner : BTP / BTP & Immobilier ; E-commerce / Retail & E-commerce ; Hôtellerie & Tourisme / Tourisme et agences de voyages ; choisir les secteurs à activer | P1 |
| B5 | Exemples d'études de cas du seed (3, visibles en staging) | Décision requise | Dépublier avant toute démonstration externe du staging | P1 |
| B6 | Canal de notification des leads | Décision requise | Webhook (n8n, gratuit) et/ou SMTP (éventuellement payant : accord nécessaire) | P1 |
| B7 | API payantes (GEO, DeepL, Anthropic) | Refusé pour l'instant (12/12) | — | — |

## C. Informations réelles à fournir
| # | Sujet | Ce qu'il faut | Débloque | Priorité |
| --- | --- | --- | --- | --- |
| C1 | Équipe | Prénom, fonction, bio, photo et accord écrit de chaque personne | Page Équipe, blocs Experts | P0 |
| C2 | Études de cas (15 prioritaires) | Questionnaire de `ROADMAP-FINALISATION.md` (annexe A) rempli, preuves des résultats, accord écrit du client | Études de cas, Réalisations | P1 |
| C3 | Références clients | Liste des clients de Hooked Agency avec accord écrit et logo (aucun transfert depuis Hooked Digital sans justification) | Références, logos | P1 |
| C4 | Grille tarifaire | Fourchettes HT par formule, ou maintien de « Sur devis » | Pages tarifs | P1 |
| C5 | Agence | Date de création, histoire, valeurs, méthode, photos des locaux ; horaires et délai de réponse garantis | Notre agence, À propos, Contact | P1 |
| C6 | Certifications | Certifications réellement obtenues et preuves | Expertises | P1 |
| C7 | Chiffres clés | Confirmer ou corriger +400 projets, +100 clients, 98 % de satisfaction (masqués sinon) | Accueil, villes, services | P1 |
| C8 | Avis clients | Liens des fiches Google / Clutch de Hooked Agency | Bloc Avis | P2 |
| C9 | IDs de tracking | GTM, GA4, Google Ads (ID et libellé de conversion), Meta Pixel, jeton CAPI, codes GSC / Bing | Mesure | P1 |
| C10 | Pages légales | Relecture par un juriste (case « Validé par un juriste »), numéro de récépissé CNDP, entité de l'hébergeur | Mise en production (bloquée par le CMS sans validation) | P1 |
| C11 | Glossaire de marque | Termes à ne jamais traduire, ou à traduire de façon imposée | Qualité des traductions automatiques | P1 |
| C12 | Fiche Google Business Profile | Accès | Référencement local, cohérence NAP | P1 |
| C13 | « 268 nouveaux mots-clés » | Fichier annoncé | Analyse d'opportunités | P2 |

## D. Validations éditoriales (contenus prêts en brouillon)
| # | Contenu | URL | Ce qu'il faut | Priorité |
| --- | --- | --- | --- | --- |
| D1 | 9 services (Growth marketing, Référencement local, Automatisation, Leads B2B, Influence, Community management, LinkedIn Ads, TikTok Ads, 360°) | 27 | Relecture FR/EN/AR puis publication | P1 |
| D2 | 5 pages locales (publicité Casablanca/Tanger/Marrakech, SEO Marrakech, communication Tanger) | 15 | Relecture puis case « Contenu local vérifié » | P1 |
| D3 | 25 guides Academy | 75 | Relecture (statut « à relire ») ; l'Academy sort du noindex dès 3 guides publiés | P1 |
| D4 | 9 comparatifs + 2 articles | 33 | Relecture ; publier « Comment choisir une agence » en même temps que le comparatif SEO | P1 |
| D5 | 18 secteurs | 54 | Après décision B4 : enrichir (116–409 mots aujourd'hui) puis activer | P1 |
| D6 | 49 nouveaux sous-services, illustrations v2 | — | Relecture ; valider `reports/illustrations-planche.jpg` puis `publish-visuals.ts --confirm` | P1 |
| D7 | Formulations à confirmer | — | Technologies listées sur l'accueil (sans badge partenaire) ; « recommandation écrite avant engagement » | P1 |
| D8 | Page nationale « Agence de communication » | — | Relecture (radio et événementiel retirés, réactivables) | P1 |
| D9 | Hooked Observatory | — | Valider la publication des agrégats Keyword Planner (`OBSERVATORY_PUBLIC=true`) | P2 |

## E. Blocages techniques
| # | Sujet | Statut | Contournement | Priorité |
| --- | --- | --- | --- | --- |
| E1 | LibreTranslate en local | Bloqué techniquement : modèles uniquement sur des domaines bloqués par le réseau de cet environnement | Autoriser `argos-net.com` et `data.argosopentech.com` dans les réglages de Claude, ou lancer le conteneur sur votre ordinateur | P1 |
| E2 | E-mails (accusés de réception, notifications, mot de passe oublié) | Bloqué : aucun adaptateur SMTP | Webhook leads ; SMTP après décision B6 | P1 |
| E3 | Lighthouse / test de charge | Refusés par la politique de cet environnement | À mesurer sur le staging | P2 |
| E4 | Mesure de visibilité réelle (GSC, Bing, IA) | Impossible avant la mise en ligne | Connecter dès la mise en ligne ; échantillon manuel de prompts IA (gratuit) | P2 |

## F. Reporté : hébergement (dernière étape, aucune demande d'accès pour l'instant)
VPS, SSH, DNS `staging`, secrets GitHub de déploiement, sauvegardes externes (préparées, non activées), surveillance
(préparée, non activée), Docker sur serveur, test de persistance sous Docker. Procédure prête : `reports/CHECKLIST-STAGING-2026-12-11.md`.

## G. Conservé volontairement
| Sujet | Règle |
| --- | --- |
| 8 leads de test | Conservés (décision du 12/12). Avant production : `backup-leads.sh`, puis `clean-test-leads.ts --confirm --backup=…` sur votre accord |
| hookeddigital.net | Jamais modifié ni redirigé sans accord écrit |

## H. Ajouts du 12/12 (v0.16.0)
| # | Sujet | Statut | Ce qu'il faut | Priorité |
| --- | --- | --- | --- | --- |
| H1 | Outils de sécurité locaux (Gitleaks, Semgrep, Trivy, ZAP) | Bloqués par le mode automatique (téléchargement de binaires) | Votre accord pour les installer ici, ou exécution en CI une fois le dépôt privé | P1 |
| H2 | Brouillons à relire et publier | 192 fiches (mot-clé, intention), 8 meta descriptions | Relecture puis publication en lot | P1 |
| H3 | Promesses commerciales vérifiables | Décision requise | Sans engagement ? Recommandation écrite ? Délai de réponse garanti ? | P0 |
| H4 | Robots d'entraînement IA | Bloqués par défaut (cohérent avec GPTBot) | Confirmer ou autoriser dans Réglages → Robots & IA | P2 |
| H5 | Protection des branches GitHub | À faire | Selon votre offre GitHub | P1 |
