# Audit SEO technique — 10 décembre 2026 (v0.7.0)

Source : `node scripts/qa-seo.mjs` (rapport complet : `reports/qa-seo.md` / `.json`), base de développement = contenu du futur staging.

## Synthèse
| Indicateur | Résultat |
| --- | --- |
| Pages contrôlées (sitemap) | **132** (FR / EN / AR) |
| Pages en erreur | **0** (12 liens vers la page « Agence de communication » corrigés : page republiée et les liens vers une page non publiée ne sont plus affichés) |
| Pages indexables | 0 — normal : `SITE_INDEXABLE=false` hors production |
| H1 | 1 par page (règle appliquée aussi dans le Page Builder : un seul bloc Hero, en première position) |
| Canonical / hreflang | présents partout, réciproques, x-default = FR |
| Données structurées | Organization (RC, ICE, IF, fondateur, contactPoint), WebSite, BreadcrumbList, Service, FAQPage, AboutPage / ContactPage / CollectionPage |
| Maillage interne | 903 liens actifs (301 par langue), 0 orpheline, 0 lien cassé, 0 page avec liens excessifs |
| Titles optimisés | 17 pages × 3 langues publiées (historique conservé, restauration possible) — `reports/titles-applied.txt` |

## Avertissements restants (non bloquants)
| Type | Nombre | Action prévue |
| --- | --- | --- |
| Contenu court | 31 | Pages système (devis, index, légal) : normal ; accueil à enrichir (phase 2) |
| Title > 65 car. | 9 | Pages non incluses dans les 23 titles validés (GEO, SEO AR, Google Ads Casablanca…) : proposition au prochain lot |
| Similarité 51–62 % | 14 | Villes (51–53 %) : différenciation par secteurs locaux (§18) ; service communication ↔ Communication Casablanca (62 %) : réécriture de l'une des deux |
| Meta hors plage | 4 | Accueil FR/AR (> 160), devis AR |

## Performance
Non mesurée : Lighthouse local refusé par la politique de sécurité de l'environnement, PSI nécessite le staging en ligne.
Cibles : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Mesures déjà en place : ISR, polices auto-hébergées, aucune balise tierce
avant consentement, images Next optimisées.
