# SEO multilingue (FR / EN / AR)

| Élément | Implémentation |
| --- | --- |
| URL | `/{fr|en|ar}/{slug localisé}` ; slugs arabes en caractères arabes |
| hreflang | `fr-MA`, `en`, `ar-MA` + `x-default` (FR), réciproques, dans le `<head>` et les sitemaps |
| Canonical | auto-référent par langue |
| Sélecteur de langue | lien vers la version traduite de la page courante, jamais de redirection automatique |
| RTL | `dir="rtl"`, propriétés CSS logiques, flèches inversées, police IBM Plex Sans Arabic |
| Contenu | champs localisés dans le CMS (titre, slug, H1, intro, réponse directe, contenus, FAQ, SEO) |
| Statut | brouillon/publication et `noindex` par document |
| Formulaire | libellés, budgets et messages traduits ; la langue est enregistrée avec le lead |

## Règles
- Pas de traduction littérale : mots-clés recherchés par langue (voir KEYWORD-MAPPING.md).
- Les textes EN et AR de cette version sont des premières traductions à faire relire par des locuteurs natifs.
- ⏭ Statut de publication distinct par langue (aujourd'hui : un statut commun aux 3 langues d'un document).
