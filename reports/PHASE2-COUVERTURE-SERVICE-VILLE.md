# Phase 2 — couverture Service × Ville (exigence intégrée au plan maître, 15/12/2026)

## Cible

| Élément | Nombre |
|---|---|
| Offres nationales (une par service, page service = couverture « Maroc ») | 77 |
| Combinaisons service × ville (8 villes : Casablanca, Rabat, Marrakech, Tanger, Agadir, Mohammedia, Fès, Dakhla) | 616 |
| Total des combinaisons suivies | 693 |
| URL localisées potentielles (FR, EN, AR) | 2 079 |

**Règle de suivi.** Chaque combinaison est suivie dans le Coverage Manager de Hooked OS, avec une décision explicite
et documentée. Aucune exclusion silencieuse.

## Décisions possibles par combinaison

| Décision | Condition | Ce qui est publié |
|---|---|---|
| **Publiée** | Contenu local réellement différencié (secteurs, problèmes et solutions propres à la ville), métadonnées SEO, réponse GEO, FAQ, maillage ; contrôle qualité coché ; aucune cannibalisation | Page service × ville en FR, EN, AR |
| **En préparation** | Demande mesurée ou plausible et contenu local disponible, rédaction ou relecture en cours | Rien (brouillon) |
| **Consolidée** | L'intention est mieux servie par une page existante : page service nationale, page ville ou autre page locale. La page cible est nommée. | Rien de nouveau : la page cible couvre la ville (mention, FAQ, maillage) |
| **Différée** | Aucune demande mesurée, contenu local réel indisponible, service ou ville pas encore créé. Le motif et une date de réexamen sont obligatoires. | Rien |

## Règles anti-doublons et anti-pages satellites

- Une page locale n'est jamais un gabarit dont seul le nom de ville change. Le contenu local doit décrire l'économie,
  les secteurs et les contraintes propres à la ville, et ce que Hooked y fait concrètement (déplacement, distance).
- Pas d'implantation prétendue : la page dit « basée à Casablanca », « pas de bureau à … ».
- Les services dont la prestation est identique partout (outils, intégrations techniques) sont consolidés par
  défaut dans la page nationale, sauf si une demande locale est mesurée.
- Une seule page par intention : avant chaque création, le Coverage Manager signale les doublons ou la
  cannibalisation.

## Mise en œuvre dans Hooked OS

1. **Registre des décisions** (service, ville ou « national », décision, motif, page de consolidation, date de
   réexamen), lu par la matrice de couverture.
   - Toute combinaison sans page ni décision est comptée « non documentée ». L'objectif est 0.
   - Export CSV avec le motif.
2. **Villes Mohammedia et Fès** : fiches créées dans le CMS, sans page publiée avant un contenu local réel.
3. **77 services** : la matrice passe automatiquement à 77 × 8 dès que les services existent.
4. **Publication progressive par lots** :
   - priorité aux combinaisons à demande mesurée, puis à celles dont le contenu local est disponible ;
   - à chaque lot : staging, validation, puis production par script idempotent (jamais sync ni prepare).

## État au 15/12/2026

- **Services :** 38 sur 77.
  - La liste nominative des 39 services à créer, et leur classement définitif (43 au méga-menu, 34 hors menu),
    n'a pas encore été transmise. Le plan maître en 37 sections, annoncé dans les consignes, n'était pas joint au
    message.
  - Ces services ne seront ni créés ni classés sans cette liste. Les 7 reclassements temporaires du staging ne
    sont pas repris.
- **Villes :** 6 sur 8.
- **Pages locales :** 32 au total (19 publiées, 13 dans le lot 1 en cours).
- **Matrice actuelle :** 38 × 6 = 228 combinaisons ; à 77 × 8, 616 combinaisons.
