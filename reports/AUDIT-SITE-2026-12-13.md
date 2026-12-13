# Audit global du site — 13/12/2026 (build de production local, base du staging)

Périmètre : les **345 URL du sitemap** en FR, EN et AR. Contrôles automatiques (`scripts/site-audit.mjs`), complétés par des tests ciblés dans un navigateur (menu, langues, formulaires).
Données brutes : `reports/audit/site-audit-2026-12-13.json`.

## Synthèse

| Contrôle | Résultat |
|---|---|
| Statut HTTP | 345/345 en 200 |
| H1 unique, canonical = URL, hreflang FR/EN/AR/x-default, `dir="rtl"` en arabe | 0 anomalie |
| Données structurées JSON-LD | 0 erreur de syntaxe |
| Images sans texte alternatif | 0 |
| Texte français sur les pages EN/AR (heuristique) | 0 page |
| Lien vers le devis | présent sur 345/345 pages |
| Débordement horizontal mobile (390 px) | 0 page |
| LCP (local, sans réseau) | médiane 124 ms, maximum 684 ms · CLS : 0 page au-dessus de 0,1 |
| Poids HTML | médiane 279 ko (aucune page au-dessus de 400 ko) |
| Menu et langues | 18 types de pages : le changement de langue mène à la page traduite équivalente (testé au clic sur mobile), jamais à l'accueil |

Ces mesures sont faites en local : elles ne remplacent pas un test réel en 4G. PageSpeed Insights sur la production est à lancer après le déploiement.

## Anomalies à corriger

1. **7 balises title hors de la plage 30–65 caractères** :
   - /en/cookie-policy (29), /en/legal-notice (28), /fr/outils/audit-geo-checklist (107), /en/pricing/social-media-management (68), /en/pricing/website-design (67), /fr/tarifs/data-analytics-tracking (67), /fr/tarifs/branding-identite-visuelle (68).
   - Correction : Hooked OS → SEO en masse.
2. **Texte « à compléter avant publication »** sur l'accueil et sur /fr/etudes-de-cas. Il ne s'affiche que sur le staging (fiches clients non vérifiées) et jamais en production (`CONTENT_PREVIEW=false`), donc rien à corriger dans le code.
3. **Cibles tactiles de moins de 24 px** (liens dans les cartes, en mobile) sur 231 pages. Le cas le plus courant : les liens « En savoir plus » des cartes et les puces de filtres. Lot UX : agrandir la zone cliquable sans changer le design.
4. **Erreurs console « 404 »** relevées pendant le passage automatique sur 114 pages : **non reproduites** lors de 3 contre-tests ciblés (aucune ressource en erreur). Elles sont probablement dues au préchargement pendant le crawl. À revérifier sur la production avec la console du navigateur.
5. **Pages courtes (moins de 250 mots dans le contenu principal)** : 22 URL, en grande majorité des pages système (devis, villes, pages légales, tarifs, consentement, outils). C'est normal pour un formulaire ou une page légale. En revanche, l'index **Villes** et l'index **Études de cas** gagneraient à avoir un vrai contenu.

## Pages incomplètes, rubriques masquées, fonctionnalités non opérationnelles

| Élément | État réel | Pourquoi | Action |
|---|---|---|---|
| **18 secteurs** | 18 fiches, dont 8 publiées sur le staging ; **aucune page secteur activée**. Les secteurs n'apparaissent que dans les blocs des pages services, et la rubrique Secteurs est masquée dans le menu. | Pages secteurs jamais activées (« Page activée ») | Relire les 8 secteurs complets (49–56) et les 8 complétés aujourd'hui (57–66), puis activer leurs pages : nouvelles URL, sitemap, menu |
| **38 services** | 38 publiés ; FR, EN et AR complets (réponse directe et introduction dans les 3 langues) | — | Relecture humaine des traductions |
| **6 villes** | 6 publiées, 19 pages locales publiées sur 32 (13 brouillons justifiés) | Demande non mesurée ou contenu à relire | Publier selon la matrice de couverture |
| **27 articles (Insights)** | **27 en brouillon**, 0 publié. Le blog est vide et « Insights » est masqué dans Ressources. | Relecture non faite | Relire et publier par lots de 5 (vérifier les sources citées) |
| **Études de cas** | 9 fiches, **0 vérifiée**. Index et fiches visibles seulement sur le staging ; rubrique masquée en production. | Preuves et autorisations clients manquantes | Direction : Galaxy Voyage d'abord |
| **Pages institutionnelles** | 22 pages Page Builder, dont 8 publiées. En brouillon : Équipe, Références, Réalisations, Grille tarifaire, Études de cas (page), 9 comparatifs et guides. | Contenus à fournir ou à relire | Équipe : photos et accords ; comparatifs : relecture |
| **Avis Google** | Section masquée | Note et nombre d'avis non saisis | Direction : saisir dans Réglages du site |
| **Notifications de leads** | Leads visibles uniquement dans Hooked OS, aucun email ni webhook | Pas de SMTP ni de webhook configuré | Brancher l'email Hostinger (mot de passe saisi par la direction sur le serveur) |
| **Mentions et citations GEO** | Tableau de bord vide | Aucun relevé encore | Protocole `reports/geo/PROTOCOLE-RELEVE-GEO.md` |
| **Tracking publicitaire (GA4, GTM, pixels)** | Code prêt, identifiants vides | Identifiants non fournis | Direction : identifiants |

## Important : publier des contenus après le lancement

La production a sa propre base de données depuis le 13/12, et `prod-quick.sh sync` est désormais bloqué, pour ne jamais écraser les leads. Les **contenus** relus sur le staging (secteurs, articles, pages locales) ne passent donc plus automatiquement en production. Deux voies sûres :
1. les publier directement dans Hooked OS en production, après relecture ;
2. pour les lots importants, passer par un script d'application dédié (comme `apply-lot2.ts`), rejouable et limité aux contenus visés, lancé en production avec votre accord, après une sauvegarde.
