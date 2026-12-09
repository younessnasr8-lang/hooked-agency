# Architecture du site

## Hiérarchie
```
/{lang}                                   Homepage nationale = « agence marketing digital Maroc »
├── /{lang}/{ville}                        Page ville = « agence marketing digital [ville] » (6 villes)
├── /{lang}/{service}                      Service national (15 services)
│   └── /{lang}/{service-ville}            Service × ville (publié si intention réelle + contrôle qualité)
├── /{lang}/services | villes              Index
└── /{lang}/devis                          Demande de devis
```
Langues : `fr` (défaut, x-default), `en`, `ar` (RTL). Chaque document a un slug propre par langue.

## Règles anti-doublon
- La page ville EST la page « agence marketing digital [ville] » : aucune page « marketing digital × ville » séparée.
- La homepage EST la page « agence marketing digital Maroc ».
- Un service × ville n'existe que s'il apporte un contenu local réel (champ `localContent` ≥ 300 caractères, `qualityChecked`).

## Pages publiées en staging (v0.3.0)
| Type | Nombre par langue | Total (×3) |
| --- | --- | --- |
| Homepage | 1 | 3 |
| Pages système | 3 | 9 |
| Villes | 6 | 18 |
| Services nationaux | 15 | 45 |
| Services × villes | 4 (SEO, Google Ads, site web, communication — Casablanca) | 12 |
| **Total** | **29** | **87** |

Le registre complet est dans `URL-INVENTORY.csv` (`npm run url-inventory`).

## Capacité
Le modèle supporte les 25 services prioritaires × 6 villes × 3 langues (450 pages locales potentielles) et
un catalogue de 80 services : aucune limite technique, la publication reste une décision éditoriale.
