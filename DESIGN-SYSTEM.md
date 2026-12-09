# Design System

Source : maquettes `design/maquettes/` et palette du brief.

## Couleurs (tokens Tailwind)
| Token | Valeur | Usage |
| --- | --- | --- |
| `hooked` | #333498 | Liens forts, dégradés |
| `midnight` | #0B0B2B | Fonds sombres, texte principal |
| `violet` | #6236F5 | Accent, CTA, icônes |
| `violet-light` | #8B6CFF | Accent sur fond sombre |
| `lavande` | #EDE9FF | Pastilles, survols |
| `ice` | #F7F8FC | Fonds clairs |

Écart à trancher : le brand board indique #7A3CFF pour le violet ; le brief indique #6236F5 (retenu).

## Typographie
Inter Variable (latin), IBM Plex Sans Arabic (arabe). H1 40/56/60 px, H2 28/36 px, texte 15–17 px.

## Composants (`src/components`)
- `brand/` : `Logo`, `InfinityRibbon` (symbole OO en SVG), `HeroVisual`, `MediaTile` (image CMS ou dégradé de repli)
- `layout/` : `Header` (méga-menu services, villes, secteurs, sélecteur de langue, menu mobile sans JS), `Footer`, `PageShell`
- `sections/` : `Hero`, `Pillars`, `StatsRow`, `ClientsBar`, `ServiceCards`, `AIBanner`, `CitiesBand`, `CaseStudyCards`,
  `CaseStudyBanner`, `InsightCards`, `SectorsBand`, `ExploreLinks`, `FAQ`, `CTABand`, `Breadcrumbs`
- `forms/QuoteForm` · `ui/Button`, `SectionHeading`, `Icon`
- Classes : `.container-x`, `.card`, `.card-hover`, `.glass`, `.bg-hero`, `.bg-panel`, `.bg-cta`, `.text-gradient`, `.eyebrow`, `.flip-rtl`

## Images
Aucune photo de stock n'est utilisée sans droits. Tant que les photos (bureau, villes, secteurs) ne sont pas
importées dans le CMS, des compositions de marque (dégradés + ruban infini) les remplacent.
