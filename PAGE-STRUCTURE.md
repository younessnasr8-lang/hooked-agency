# Structure des pages service et service × ville

Template : `src/components/templates/ServiceTemplate.tsx`. Un bloc sans contenu (ou sans contenu vérifié) ne s'affiche pas.

| # | Bloc | Source dans le CMS | Affiché si |
| --- | --- | --- | --- |
| 01 | Header, méga-menu, villes, secteurs, langue, CTA | collections | toujours |
| 02 | Fil d'Ariane + BreadcrumbList (Accueil > Service > Ville) | slugs | toujours |
| 03 | Hero : H1, proposition de valeur, 2 CTA, chiffres | `h1`, `intro`, Paramètres → chiffres | toujours (chiffres : vérifiés) |
| 04 | Logos clients | Clients | `verified` |
| 05 | Réponse directe « En bref » | `directAnswer` (local, sinon service) | renseigné |
| 08 | Expertise locale + quartiers | `localContent`, ville → `areas` | page locale |
| 07 | Sous-services (H3), liés aux pages publiées | `subServices` | renseigné |
| 09 | Problématiques | `problems` | section activée |
| 10 | Pourquoi Hooked (6 points) | dictionnaire | toujours |
| 11 | Méthodologie | `methodology` | section activée |
| 12 | Livrables | `deliverables` | section activée |
| 13 | Études de cas liées | Études de cas (service) | `verified` |
| 14 | Secteurs | `sectors` (sinon 6 premiers) | toujours |
| 15 | Équipe | Experts (service) | `published` |
| 16 | Tarifs : facteurs, inclus, fourchettes | `pricing` | facteurs/inclus ; fourchettes si `rangesValidated` |
| 17 | Outils interactifs | — | ⏭ Hooked Tools |
| 18 | Témoignages | Témoignages | `verified` |
| 19 | Autres services dans la même ville | services × ville publiés + page ville | page locale |
| 20 | Même service, autres villes + service national | services × ville publiés, sinon pages villes | section activée |
| — | Services complémentaires | `relatedServices` | section activée |
| 21 | Articles et ressources | — | ⏭ blog |
| 22 | FAQ + FAQPage | `faqs` (local, sinon service) | renseigné |
| 23 | Formulaire (nom, entreprise, téléphone, email, ville, service, budget, projet, consentement) | Leads | section activée |
| 24 | Footer | collections + Paramètres | toujours |

Hiérarchie : un seul H1 ; H2 par bloc ; H3 pour les sous-services, problématiques et sous-titres de tarifs.
