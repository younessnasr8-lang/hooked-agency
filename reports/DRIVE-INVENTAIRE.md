# Google Drive — inventaire avant import (lot 18, phase 2)

Relevé le 16/12/2026 avec le connecteur Google Drive (lecture seule, métadonnées uniquement, aucun fichier ouvert,
téléchargé ni modifié). Le détail nominatif (clients, personnes, identifiants de fichiers) n'est **pas** versionné :
ce dépôt est public. Il est conservé hors dépôt, dans l'espace de travail privé de la session.

## Accès

- Dossier autorisé : (identifiant conservé hors dépôt : variable serveur `DRIVE_ROOT_FOLDER_ID`), intitulé « mes projets ».
- Partagé avec le compte de travail, **en lecture seule** : modification, déplacement et suppression impossibles.
- Le propriétaire est un **compte Google personnel tiers**, pas un compte Hooked Digital.
- La recherche récursive (`ancestors`) ne renvoie rien sur ce dossier partagé ; la recherche dossier par dossier
  (`parentId`) fonctionne.

## Arborescence et volumes

| Dossier | Contenu | Fichiers | Poids |
|---|---|---|---|
| Branding / Identité visuelle | présentations PDF d'identités (5 marques) et 1 charte graphique | 6 PDF | ≈ 131 Mo, dont une charte de 114 Mo |
| Les photos (racine) | photos JPEG sans nom descriptif (`untitled-…`) | 16 | ≈ 83 Mo |
| Les photos / Event | photos d'événement | 15 | ≈ 88 Mo |
| Les photos / Padel | photos d'un club de padel, plus 6 visuels légers | 22 | ≈ 230 Mo |
| Les photos / Restauration | photos de restauration | ≥ 2 (liste paginée, incomplète) | ≥ 22 Mo |
| Les photos / Real estate | photos et captures immobilières | ≥ 100 (liste paginée, incomplète) | ≥ 603 Mo |
| Les photos / Product photography | photos produit et visuels de publications pour des marques de grande consommation | ≈ 27 | ≈ 330 Mo |
| Les vidéos | films « best of » d'événements et vidéos de marques | 14 MP4 | ≈ 3,1 Go |
| Les vidéos / Videos reels | reels : secteur santé (cliniques, médecins nommés), architecture, université | 12 MP4 | ≈ 0,8 Go |

Total observé : environ 245 fichiers au moins, pour plus de 5,4 Go.

## Classement par rapport aux catégories demandées

| Catégorie | Trouvé |
|---|---|
| Identités de marque, chartes, présentations PDF | oui : Branding |
| Photos professionnelles | oui : événement, padel, restauration, immobilier, produit |
| Créations sociales et publicitaires | probable : visuels de publications de marques, à confirmer |
| Vidéos | oui : 26 MP4, pour YouTube uniquement |
| Captures de sites | non identifié |
| **Captures de performance, Search Console, GA4, Google Ads, Meta Ads, Shopify, preuves SEO et GEO** | **aucune** |
| **Témoignages** | **aucun** identifié par le nom |
| Documents de projet (devis, briefs, rapports) | aucun |
| Logos isolés | aucun fichier dédié (logos présents dans les PDF) |

Conséquence : ce dossier peut alimenter le **Portfolio** (identités, photos, vidéos). Il ne contient **aucune preuve
de performance**. Le Centre de preuves et les études de cas ne peuvent pas s'appuyer sur lui pour des résultats
chiffrés.

## Points bloquants (décision humaine requise)

1. **Droits et attribution.** Le dossier appartient à un compte personnel et s'intitule « mes projets ». Il faut
   confirmer, projet par projet, que le travail a été réalisé par Hooked Digital et non par une autre agence ou un
   freelance pour son propre compte. Il faut aussi l'autorisation de publication de chaque client. Sans cette
   confirmation, rien n'est importé dans la médiathèque publique.
2. **Contenus sensibles.** Les reels du secteur santé nomment des médecins et des cliniques. Avant toute diffusion,
   il faut l'accord écrit des praticiens et vérifier que les patients filmés y ont consenti.
3. **Marques de tiers.** Les visuels de publications pour de grandes marques internationales exigent une preuve que
   la commande venait bien de ces marques. Sinon, ils sont à présenter comme travaux personnels ou à exclure.
4. **Vidéos.** Elles ne seront jamais stockées sur le VPS. Leur publication sur YouTube demande ton autorisation et
   l'accès à la chaîne. Hooked OS stockera uniquement l'URL, l'identifiant, les métadonnées et la vignette.
5. **Connexion de Hooked OS au Drive.** Le serveur doit avoir son propre accès en lecture seule, distinct de cette
   session. Deux options :
   - un compte de service Google auquel le propriétaire partage le dossier en lecture seule ;
   - ou une connexion OAuth en lecture seule (`drive.readonly`) via le projet Google Cloud existant.

   Les deux demandent une action de ta part ou du propriétaire du dossier. Je ne partage pas le dossier moi-même et
   je ne le rends jamais public.

## Ce qui sera fait sans attendre

- Le modèle de données (Portfolio, origine Drive des médias, vidéos YouTube) et le connecteur, construits sans
  dépendre de ces autorisations. Ils restent désactivés tant qu'aucun accès serveur n'est configuré.
- La recette avec des fichiers synthétiques isolés, supprimés ensuite. Aucun import réel avant les décisions
  ci-dessus.
