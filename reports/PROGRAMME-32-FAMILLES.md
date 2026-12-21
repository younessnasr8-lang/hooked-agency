# Programme « 32 familles × 9 zones × 3 langues » — avancement (reprise après interruption)

Décision écrite de la direction du 19/12/2026 : chaque famille commerciale existe au Maroc et dans les 8 villes
(Casablanca, Rabat, Marrakech, Tanger, Agadir, Mohammedia, Fès, Dakhla), en FR, EN et AR, publiée par lots après
contrôle qualité et validation sur le staging. Cible : 32 × 9 × 3 = 864 pages-langue.

## Matrice de départ (production, 19/12/2026)
- Zone « Maroc » : 31 services nationaux publiés ; **SEA manquant** (famille 12).
- Famille 1 (agence de marketing digital) : couverte par les 8 pages ville (`agence-marketing-<ville>`) et l'accueil.
- Pages service × ville publiées dans les 30 autres familles : 31 (ne sont jamais réécrites).
- Contenus déjà rédigés et non publiés (scripts/content-local-pages/p3.ts) : réutilisés tels quels, pas regénérés.

## Méthode anti-duplication
Chaque page combine trois sources indépendantes (scripts/content-local-pages/gen/) :
1. le service (intention, livrables, FAQ propres, différence avec les services voisins) — `services.ts` ;
2. la lecture du marché local propre à la catégorie et à la ville — `cat-*.ts` (`market`) ;
3. les trois secteurs dominants de la ville, traités sous l'angle de la catégorie — `cities.ts` + `cat-*.ts` (`themes`).
Contrôle de similarité bloquant dans `scripts/apply-32-families.ts`.

## État des fichiers
| Étape | État |
|---|---|
| Profils villes (`gen/cities.ts`), secteurs liés (`gen/sectors.ts`) | ✅ |
| Générateur (`gen/index.ts`) | ✅ |
| Catégories : généraliste, publicité, SEO/GEO, web | ✅ |
| Catégories : social, création, IA | ✅ |
| Services `gen/svc-*.ts` : familles 2 à 20 (SEA compris) | ✅ |
| Services `gen/svc-*.ts` : familles 21 à 32 | ✅ |
| Décisions de couverture (`scripts/coverage-direction-32.ts`) | ✅ staging et production |
| Script de publication par lots (`scripts/apply-32-families.ts`) | ✅ |
| Service national SEA | ✅ publié (#178) |
| Staging → production par lots | ✅ 8 lots, 249 pages locales, 864/864 pages-langue (21/12/2026) |

## Conflits SEO réels à surveiller (différenciés par l'intention, pas supprimés)
- SEA / Google Ads / publicité digitale ; agence digitale / agence web / marketing 360 / pages ville.
- Création de site / développement sur mesure / WordPress ; e-commerce (115 vs 143).
- Réseaux sociaux / community management ; création de contenu / UGC / production audiovisuelle.
- Leads / B2B ; IA / conseil IA / agents IA.
