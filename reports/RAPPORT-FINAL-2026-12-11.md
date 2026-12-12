# Hooked Agency — Rapport final avant staging (v0.15.0, 11/12/2026)

**Verdict : GO staging · NO-GO production.**
Pendant cette session, je n'ai rien publié, rien déployé, supprimé aucun lead, engagé aucune dépense et je n'ai pas touché à hookeddigital.net.
Tous les tests d'écriture ont tourné sur des bases isolées (`hooked_qa`, et des bases jetables supprimées ensuite).

---

## 1. Inventaire des fonctionnalités

Légende :
- ✅ opérationnel aujourd'hui ;
- 🟡 prêt, mais à installer ou configurer sur le VPS ;
- ⛔ manquant ou bloqué par une décision ou un accès.

### 1.1 Administration sans code (Hooked OS)
| Fonction | Où | Statut |
| --- | --- | --- |
| Textes de l'accueil, CTA, menus, bandeau cookies, pourquoi Hooked, méthode | Textes du site → « Accueil, menus, CTA et pied de page » | ✅ |
| Textes des pages services / villes / secteurs / 404 | Textes du site → « Pages services, villes et secteurs » | ✅ |
| Formulaires, devis, contact, tarifs | Textes du site → « Formulaires, devis et tarifs » | ✅ |
| Blog, outils, Academy, Observatory | Textes du site → « Blog, outils et ressources » | ✅ |
| Menus et sous-menus (ordre, libellés, liens internes, système ou externes, masquer) | Réglages du site → Navigation → onglet En-tête | ✅ (brouillon prêt, voir §7) |
| Pied de page (colonnes, liens, liens légaux, CTA) | Navigation → onglet Pied de page | ✅ |
| Catégories de services (nom FR/EN/AR, ordre, affichage dans le menu) | Collections → Catégories de services | ✅ |
| Sections de page | Page Builder (déjà en place) | ✅ |
| Informations de l'agence | Réglages du site → Agence | ✅ |
| SEO global : suffixe de titre, description par défaut, image OG, titres et descriptions des pages système | Réglages du site → SEO global | ✅ |
| Contenu FR/EN/AR | Sélecteur de langue de chaque fiche | ✅ |
| Admin en français par défaut, bascule EN/AR | Compte → Langue | ✅ |

Notes :
- Chaque champ de texte affiche la valeur par défaut FR/EN/AR. Un champ laissé vide garde le texte d'origine, ce qui évite de casser le site.
- Les modifications passent par un brouillon, peuvent être programmées et se publient sans redéploiement.
- Si un document lié est encore en brouillon, son lien est masqué automatiquement.

### 1.2 Traduction intelligente
| Fonction | Statut |
| --- | --- |
| Suivi champ par champ (empreinte FR au moment de la traduction) : à jour / obsolète / manquante / manuelle | ✅ (6 180 champs suivis sur la base de développement) |
| Retraduction des seuls champs obsolètes ou manquants | ✅ logique testée avec un moteur simulé |
| Traductions validées à la main protégées (marquées « à revoir », jamais écrasées sans « forcer ») | ✅ testé |
| Traduction en masse (simulation obligatoire, puis application en brouillon, statut « à relire ») | ✅ / 🟡 moteur |
| Comparaison FR / EN / AR côte à côte | ✅ |
| Glossaire de marque (« garder tel quel » ou « traduction imposée ») | ✅ |
| Erreurs et historique (Journal des automatisations) | ✅ |
| Moteur LibreTranslate (auto-hébergé, gratuit) | 🟡 conteneur prévu dans `deploy/compose.shared.yml`, pas démarré |
| DeepL / Anthropic | ⛔ désactivés (payants, accord nécessaire) |

### 1.3 SEO en masse
| Action | Type | Statut |
| --- | --- | --- |
| Alias, métadonnées, mots-clés, recalcul du maillage | Écriture | ✅ |
| FAQ, données structurées, audit SEO/GEO, cannibalisation, contrôle multilingue | Rapport (aucune écriture) | ✅ |

Règles appliquées à toutes ces actions :
- simulation et aperçu avant/après d'abord ;
- application en brouillon uniquement ;
- les pages publiées sont ignorées sauf si l'option est cochée ;
- appliquer est réservé à admin et seo.

### 1.4 Gestion des contenus
| Fonction | Statut |
| --- | --- |
| Export Excel / CSV (une colonne par champ et par langue, feuille « Mode d'emploi ») | ✅ |
| Import Excel / CSV (cellules modifiées uniquement, simulation, puis brouillons ; aucune création ni suppression) | ✅ testé avec des fichiers réenregistrés par Excel/LibreOffice |
| Modification en masse, filtres avancés, filtres enregistrés | ✅ (fonctions natives, présets activés) |
| Historique, comparaison et restauration de versions, « Modifié par » | ✅ |
| Publication programmée | ✅ testé sur base isolée · 🟡 nécessite le serveur ou le worker en marche |
| Journal des automatisations | ✅ |
| Permissions par rôle (6 rôles, matrice visible dans l'admin) | ✅ 28/28 contrôles conformes |

### 1.5 Exploitation (staging)
| Script | Rôle | Statut |
| --- | --- | --- |
| `deploy/setup-vps.sh` | Installation du serveur, pare-feu, Docker, commandes `hooked-*` | 🟡 |
| `deploy/init-env.sh` | Secrets générés sur le serveur, jamais dans Git | 🟡 |
| `deploy/export-dev-data.sh` | Paquet de données initial avec empreintes | ✅ testé |
| `deploy/backup.sh` / `deploy/restore.sh` (+ copie hors serveur) | Sauvegarde et restauration | ✅ restauration testée · 🟡 stockage hors serveur à choisir |
| Surveillance (`/healthz`, Uptime Kuma, contrôle des séquences) | Monitoring | 🟡 |
| `deploy.yml` (GitHub Actions, environnement `staging`) | Déploiement | 🟡 secrets GitHub à créer |

---

## 2. Résultats des tests
| Test | Résultat |
| --- | --- |
| Typecheck / build de production | ✅ propre / ✅ BUILD 0 |
| Tests unitaires | ✅ 12/12 |
| Garde anti-dépublication | ✅ 5/5 · `check:published` : aucune page publiée perdue (48 documents) |
| Tests de bout en bout Playwright (site + admin, 3 tailles d'écran) | ✅ **96/96** |
| QA SEO (447 pages dont 219 brouillons) | ✅ **0 erreur**, 94 avertissements (voir §4) |
| Inventaire | 528 URL (176 par langue) |
| Migrations sur base vide | ✅ 15 migrations ; schéma identique à la base de développement (3 402 colonnes, 0 écart) |
| Rendu du site après refonte menus et pied de page | ✅ identique (25 liens de menu, 32 de pied de page, 7 catégories) |
| Cycle brouillon → publication (textes, navigation) | ✅ le brouillon ne change rien au site ; la publication s'affiche en FR, sans fuite en EN/AR |
| Rôles (traducteur ne peut pas publier, commercial sans accès aux contenus…) | ✅ 28/28 |
| Import / export / SEO en masse (simulation puis application) | ✅ voir détail ci-dessous |
| Traduction (base jetable + moteur simulé) | ✅ champ FR modifié détecté ; seule la langue manquante traduite ; traduction manuelle protégée |
| Publication programmée (base isolée) | ✅ admin : publié · traducteur : refusé · exécution après redémarrage sans visite admin |
| Export → restauration → démarrage | ✅ aucune migration rejouée, `/healthz` 200 |

Détail des tests import / export / SEO en masse :
- export : 49 colonnes ;
- import : 124 champs appliqués en brouillon, 103 ignorés car publiés ;
- métadonnées en masse : 4 appliquées, 4 ignorées.

### Défauts trouvés et corrigés pendant les tests
1. **Interface admin et EN** :
   - un seul ensemble de textes dépassait la limite PostgreSQL de 100 arguments, d'où le découpage en 4 ensembles ;
   - le libellé « Tarifs » fuyait en anglais.
2. **Droits** : un traducteur pouvait publier. C'est maintenant bloqué pour les collections et les réglages.
3. **Import et SEO en masse** :
   - une page publiée qui avait un brouillon plus récent était traitée comme non publiée ;
   - l'import plantait sur un fichier réenregistré par Excel.
4. **Tâches planifiées** :
   - la liste était invisible ;
   - elles ne s'exécutaient pas après un redémarrage tant que personne n'ouvrait l'admin.
5. **Maillage interne** : une ancre modifiée ou un lien désactivé mettait jusqu'à 5 minutes à apparaître sur le site. La page est maintenant invalidée immédiatement.

---

## 3. Captures
- Planche : `reports/planche-dashboard-v015.jpg` (23 captures de l'admin).
- Détail : `reports/v015/`, de `admin-01` à `admin-14` (tableau de bord FR, menus, textes FR et AR, catégories, SEO global, traductions, comparaison, SEO en masse, données structurées, import/export, rôles, glossaire, journal, tâches planifiées, filtres, modification en masse, programmation, langue).
- Site public : `site-01` à `site-03` (accueil, méga-menu, pied de page).

---

## 4. Contrôle SEO final

### 4.1 Les 94 avertissements (tous « contenu court »)
Je n'ai rallongé aucun texte pour atteindre un nombre de mots.

| Nb | Type de page | Mots | Analyse |
| --- | --- | --- | --- |
| 34 | Outils interactifs | 183–299 | **Non pertinent** : la valeur est l'outil, pas le texte |
| 13 | Pages système (devis, hubs) | 103–267 | **Non pertinent** : pages de navigation ou de conversion |
| 10 | Pages légales | 59–255 | **Non pertinent** |
| 28 | Tarifs « Sur devis » | 207–296 | **Vrai sujet, mais c'est une décision** : page mince tant qu'aucun prix n'est validé. Deux options : `noindex` jusqu'à validation des tarifs, ou maintien |
| 9 | Institutionnel (contact, expertises, notre agence, tarifs AR) | 218–295 | **Vrai sujet** : il faut du contenu réel (équipe, histoire, méthode). C'est à vous de le fournir, pas à moi de le remplir |

### 4.2 285 pages « publiées » avant, 228 maintenant
Aucune page n'a été dépubliée par erreur (`check:published` et la garde anti-dépublication le confirment). Les deux chiffres ne comptent pas la même chose :

- **285** = 189 documents publiés + 54 catégories de blog vides + 42 pages tarifs « Sur devis ».
- **228** = 189 − 3 pages Academy (en `noindex` tant qu'il y a moins de 3 guides publiés) + 42 pages tarifs.

Les catégories de blog vides ne sont plus comptées comme pages publiables.

---

## 5. Ce qui demande l'installation sur le VPS
1. Le serveur lui-même (Docker, PostgreSQL, application, Nginx + certbot pour le HTTPS) : `setup-vps.sh`.
2. Les secrets, générés sur le serveur : `init-env.sh`.
3. Le chargement des données de développement : `export-dev-data.sh`, puis `hooked-restore`.
4. LibreTranslate, pour la traduction automatique gratuite.
5. Le worker, ou au minimum le serveur en marche, pour la publication programmée et les tâches.
6. Les sauvegardes hors serveur et la surveillance externe (UptimeRobot ou Uptime Kuma).
7. Les mesures de performance réelles (PageSpeed sur le staging) et le test de charge, avec votre accord.

Procédure pas à pas : `reports/CHECKLIST-STAGING-2026-12-11.md`.

---

## 6. Blocages restants
| Blocage | Ce qu'il faut |
| --- | --- |
| Accès VPS, DNS `staging` | IP, accès SSH root, enregistrement A |
| Secrets GitHub (environnement `staging`) | Clé de déploiement créée par vous |
| IDs de tracking | GTM, GA4, Google Ads, Meta, codes GSC/Bing |
| SMTP | Service d'envoi (dépense éventuelle à autoriser) |
| Pages légales, CNDP | Relecture juridique, numéro de récépissé |
| Fiche Google Business Profile | Accès |
| Tarifs | Grille validée, ou décision `noindex` |
| Contenus en brouillon (services, secteurs, guides, comparatifs, pages locales) | Relecture puis publication par vous |
| Équipe, références, avis | Accords et sources réelles |

Liste complète : `BLOCKERS.md`.

---

## 7. Décisions attendues de votre part
1. Pages tarifs « Sur devis » : `noindex` jusqu'à validation des prix, ou maintien ?
2. Installation de LibreTranslate sur le VPS (gratuit, environ 2 Go de RAM) : oui ou non ?
3. Traduction par IA payante (DeepL ou Anthropic) : oui ou non ?
4. Stockage des sauvegardes hors serveur et surveillance externe (des offres gratuites existent) : quels services ?
5. Test de charge sur le staging : autorisé ?
6. Nettoyage des 8 leads de test avant production. La procédure est prête, rien n'a été supprimé.
7. Publication du brouillon « Navigation ». Il reproduit le menu actuel, donc le publier ne change rien visuellement, mais le rend modifiable depuis l'admin.

---

## 8. Checklist de lancement (production)
- [ ] Staging installé, `/healthz` OK, HTTPS, `noindex` staging actif
- [ ] Données restaurées, séquences OK, sauvegarde quotidienne et copie hors serveur vérifiées par une restauration test
- [ ] Contenus relus et publiés ; tarifs décidés ; pages légales validées (case cochée) ; CNDP
- [ ] Tracking configuré et vérifié (GTM Preview, GA4 DebugView, conversions)
- [ ] SMTP ou webhook des leads testé ; 8 leads de test nettoyés (sauvegarde avant)
- [ ] PageSpeed mobile mesuré sur le staging ; test de charge (si autorisé)
- [ ] GSC / Bing : propriétés validées, sitemap soumis
- [ ] Bascule du domaine de production sur votre accord écrit. hookeddigital.net n'est jamais touché.
- [ ] Surveillance externe active ; plan de retour arrière (`hooked-restore`) relu
