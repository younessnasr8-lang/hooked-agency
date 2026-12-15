# Hooked OS — système de design (0.26)

Source unique : `src/app/(payload)/custom.scss` (jetons `--hk-*` + surcharge des variables Payload).
Composants : `src/components/admin/os/` (barre latérale, en-tête, interface des vues).

## Principes

- **Identité officielle.** Logo fourni, sans modification (`public/brand/hooked-logo-*.png`, `hooked-mark.svg`).
- **Un seul système pour tous les écrans.** L'échelle de gris de Payload (`--color-base-0` à `--color-base-1000`) est
  remplacée par une échelle neutre teintée navy. Toutes les listes, formulaires, modales et tiroirs natifs suivent donc
  l'identité, sans réécrire leurs composants.
- **Données avant décoration.** Une carte dit toujours d'où vient le chiffre et si la donnée est mesurée, absente ou
  non connectée.
- **Accessibilité.** Texte au contraste AA, focus visible (anneau violet de 3 px), cibles d'au moins 32 px,
  navigation au clavier, `prefers-reduced-motion` respecté.

## Couleurs

| Jeton | Clair | Sombre | Usage |
|---|---|---|---|
| `--hk-accent` | `#7A3CFF` | `#8F5BFF` | Actions principales, liens, indicateur actif |
| `--hk-accent-soft` | `#EDE9FF` (lavande) | violet 18 % | Survol, sélection, badges d'accent |
| `--hk-navy` | `#0B0B2B` | `#0B0B2B` | Barre latérale |
| `--theme-bg` | `#F7F8FC` | `rgb(11 12 30)` | Fond de l'application |
| `--hk-card` | `#FFFFFF` | `rgb(20 21 46)` | Cartes, tableaux, panneaux |
| `--hk-success` | `#0F8A5F` | `#39C08A` | Statut sain, valeur mesurée favorable |
| `--hk-warning` | `#A15C00` | `#F0A83A` | À traiter, accès requis |
| `--hk-danger` | `#C2312F` | `#FF6B66` | Critique, erreur |
| `--hk-info` | `#2456C7` | `#7AA2FF` | Information, simulation |
| `--hk-muted` | `#626984` | `#A3A9C2` | Texte secondaire, sources |

Chaque couleur sémantique a une variante `-soft` (fond de badge). Sur fond clair, les couleurs de texte atteignent un
contraste d'au moins 4,5:1.

## Typographie

Inter Variable (déjà servie par le site), puis les polices système. Chiffres tabulaires dans les indicateurs et tableaux.

| Jeton | Taille | Usage |
|---|---|---|
| `--hk-text-xs` | 12 px | Sources, métadonnées, en-têtes de tableau (majuscules espacées) |
| `--hk-text-sm` | 13 px | Corps des tableaux, navigation |
| `--hk-text-md` | 14 px | Texte courant |
| `--hk-text-lg` | 16 px | Titres de section |
| `--hk-text-2xl` / `--hk-text-3xl` | 26 / 32 px | Titre de page (H1 unique), indicateurs |

## Espacements, rayons, ombres

- Espacements : 4, 8, 12, 16, 20, 24, 32 et 40 px (`--hk-space-1` à `--hk-space-10`).
- Rayons : 6 px pour les contrôles, 10 px pour les boutons, champs et menus, 14 px pour les cartes, 999 px pour les
  pastilles.
- Ombres : `sm` (cartes), `md` (survol), `lg` (menus, palette, modales). Elles sont renforcées en sombre.
- Focus : `--hk-focus` (anneau `#7A3CFF` à 38 %).

## Mouvement

| Jeton | Durée | Usage |
|---|---|---|
| `--hk-dur-fast` | 150 ms | Survol, boutons, couleurs |
| `--hk-dur` | 220 ms | Menus, tiroirs, groupes de la barre latérale, changement de thème |
| `--hk-dur-slow` | 300 ms | Entrée des cartes (décalage de 40 ms par carte), barres de graphique |

- Courbe commune : `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Animations : entrée du logo à la connexion (tracé du symbole), indicateur actif, cartes, menus déroulants et
  modales, retour tactile des boutons, squelettes de chargement, barres.
- Tout est en CSS : aucune dépendance ajoutée (Framer Motion non nécessaire).
- `prefers-reduced-motion: reduce` ramène toutes les durées à 0.

## Composants

| Composant | Classe ou fichier | Rôle |
|---|---|---|
| Barre latérale | `OsNav`, `OsNavClient`, `.hk-nav` | 12 groupes numérotés et repliables, favoris, récents, filtre, mode rail (icônes seules), profil, site public, déconnexion |
| En-tête | `OsActions`, `.hk-actions` | Badge d'environnement, recherche Ctrl+K, notifications, thème clair ou sombre |
| Palette de commande | `.hk-palette` | Modules, actions rapides de création, recherche dans les contenus selon les droits |
| Centre de notifications | `.hk-popover`, `.hk-notif` | Alertes calculées à la demande |
| Gabarit de vue | `OsPage`, `PageHead`, `Section` | Fil d'Ariane, sur-titre du groupe, H1 unique, introduction, filtres |
| Indicateur | `MetricCard` | Valeur, source, comparaison, état : mesuré, pas encore de données ou source non connectée |
| Badge | `.hk-badge[data-tone]` | Statuts |
| Tableau | `.hk-table`, `.hk-scroll-x` | En-tête collant, nombres alignés à droite, survol, défilement horizontal sur mobile |
| Barre | `Bar`, `.hk-bar` | Répartitions |
| Segments | `.hk-seg` | Période (7, 30 ou 90 jours), langue, type |
| Liste de définitions | `.hk-dl` | Fiches de synthèse (système, sécurité, agents) |
| Chronologie | `.hk-timeline` | Activité, alertes |
| États vides | `.hk-empty`, `.hk-note`, `.hk-skeleton` | Vide, avertissement, chargement |

## Thème clair et sombre

- La préférence de Payload (cookie `payload-theme`, « Automatique » possible dans Compte) reste la référence.
- Le bouton de l'en-tête bascule entre clair et sombre.
- Les jetons `--hk-*` sont redéfinis sous `html[data-theme='dark']`.
- Le logo de connexion change de variante selon le thème.

## Réactivité

| Largeur | Comportement |
|---|---|
| Plus de 1024 px | Barre latérale fixe, ouverte par défaut (préférence mémorisée), mode rail disponible |
| 1024 px ou moins | Tiroir plein écran (hamburger), bouton de fermeture |
| 768 px ou moins | Marges réduites, grilles d'indicateurs en 2 colonnes, libellés des actions masqués, environnement abrégé |
| 520 à 640 px | Listes de définitions et chronologie sur une colonne |

- RTL : propriétés logiques (`inset-inline-*`, `padding-inline-*`), chevrons inversés, barres orientées à droite.
- Les contenus arabes s'affichent RTL dans les champs localisés.
