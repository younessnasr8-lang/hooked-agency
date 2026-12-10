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

## Prochaine étape : Internal Linking Engine (automatisation)
Graphe des liens, pages orphelines, liens cassés, chaînes de redirection, profondeur, ancres, suggestions
sémantiques avec validation manuelle et historique.
