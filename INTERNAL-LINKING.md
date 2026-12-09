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

## Prochaine étape : Internal Linking Engine
Graphe des liens, pages orphelines, liens cassés, chaînes de redirection, profondeur, ancres, suggestions
sémantiques avec validation manuelle et historique.
