# Stratégie SEO (technique implémentée + règles)

## Implémenté
- Metadata par page : title, description, canonical absolu, Open Graph, Twitter.
- **hreflang réciproque** fr-MA / en / ar-MA + x-default (→ FR), dans le `<head>` et dans les sitemaps.
- **Sitemaps segmentés** : `/sitemap.xml` (index) → `/sitemaps/{pages,services,cities,local-services}.xml`.
  Les pages `noindex` en sont exclues.
- **robots.txt** piloté par le CMS ; tout bloqué hors production.
- JSON-LD : Organization + ProfessionalService (homepage et ville siège), WebSite, BreadcrumbList,
  Service (avec areaServed), FAQPage. Le balisage reflète uniquement le contenu visible.
- Un seul H1, fil d'Ariane visible, liens HTML, ISR (HTML complet pour les robots).
- Slugs localisés et validés ; ne pas les modifier après indexation sans 301.

## Mots-clés prioritaires (à confirmer avec Keyword Planner — aucun volume inventé)
FR : agence marketing casablanca, agence marketing digital maroc, agence seo casablanca, agence google ads maroc,
création site web casablanca. EN : digital marketing agency morocco, seo agency casablanca.
AR : وكالة تسويق رقمي في المغرب, أفضل شركة تصميم مواقع في الدار البيضاء.

## Prochaines étapes
SEO Engine (import CSV, clustering, keyword mapping, cannibalisation), intégrations Search Console / GA4 / Bing,
pages tarifs, guides, comparatifs.
