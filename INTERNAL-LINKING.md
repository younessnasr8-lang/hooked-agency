# Maillage interne

## Implémenté
| Type | Où |
| --- | --- |
| Vertical | Fil d'Ariane (Accueil → Villes/Services → page), service × ville → service national |
| Horizontal | Page ville → autres villes (ExploreLinks), footer villes |
| Géographique | Cartes services d'une page ville → page service × ville si publiée, sinon service national |
| Sémantique | « Services complémentaires » (relation CMS, repli sur la même catégorie) |
| Commercial | CTA devis sur chaque page, ancres #devis |
| Navigation | Méga-menu services par catégorie, menu villes et secteurs, footer structuré, index services et villes |

Tous les liens sont des `<a href>` rendus côté serveur. Aucune redirection ne remplace un lien.

## Internal Linking Engine — recommandations (v0.5.0)
`linkRecommendations()` (`src/lib/keywords/opportunities.ts`) calcule pour chaque opportunité les pages à relier,
uniquement parmi les URL publiées (les pages à créer sont signalées) :
1. page parente (service national, ou accueil) · 2. page ville (hub local) · 3. même ville, services complémentaires
(pages locales publiées) · 4. même service, autres villes · 5. services liés (`relatedServices` du CMS) · 6. conversion (devis).
Ancres descriptives par langue (« Agence SEO à Rabat », pas « cliquez ici »). Stockées dans l'onglet « Maillage interne »
de chaque opportunité et copiées dans le brief du brouillon de page.

## Internal Linking Engine (v0.7.0)
Code : `src/lib/linking.ts`, collection `internal-links` (Hooked OS → Intelligence SEO / GEO → Maillage interne).

- **Graphe** : services, villes, pages service × ville, pages du Page Builder ; uniquement les pages publiées, par langue.
- **Règles** (toutes approuvées par défaut, modifiables dans `DEFAULT_APPROVED`) : parent, déclinaisons locales, même ville,
  même service, service complémentaire, hub ville, autre ville, conversion (contact), confiance (À propos, agence).
- **Statuts** : `auto` (inséré sur le site), `suggéré` (en attente), `manuel` (ancre modifiée à la main — jamais écrasé),
  `désactivé` (jamais affiché ni recréé). Historique : versions Payload.
- **Reconstruction** : bouton « Reconstruire le maillage » (admin) ou `npx tsx scripts/rebuild-links.ts`.
- **Analyse** : liens par langue, orphelines (aucun lien contextuel entrant hors menus), liens vers pages non publiées,
  pages > 25 liens sortants. État au 10/12 : 903 liens, 0 orpheline, 0 cassé.
- **Insertion** : bloc « Liens (maillage) » en mode automatique dans le Page Builder (`autoLinksFor`).
- **À faire** : brancher les sections « autres villes / services complémentaires » des templates service et ville sur le
  moteur (pour que les liens désactivés y disparaissent aussi), analyse sémantique des ancres, chaînes de redirection.
