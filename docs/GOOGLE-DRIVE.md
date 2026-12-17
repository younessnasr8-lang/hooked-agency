# Google Drive — connecteur en lecture seule (Hooked OS)

## Principe

| Stockage | Contenu |
|---|---|
| Google Drive | Originaux : PDF, photos haute définition, fichiers de branding, vidéos, documents |
| YouTube | Vidéos publiques autorisées (aucun envoi automatique depuis le Drive) |
| VPS | Versions WebP optimisées, vignettes, aperçus de PDF, captures assainies |
| Hooked OS | Métadonnées, classement, relations, droits et statut de publication |

Le site public ne fait **aucune** requête vers Google Drive : il ne sert que les versions importées dans la médiathèque.

## Sécurité

- Compte de service **dédié** (distinct de l'indexation et des avis Google), portée `drive.readonly`.
- Il ne voit que le dossier que la propriétaire du Drive partage avec lui en **Lecteur**. Aucune écriture, aucun
  partage, aucune suppression n'est techniquement possible.
- Toutes les requêtes partent du dossier autorisé (`DRIVE_ROOT_FOLDER_ID`, variable serveur, jamais dans Git).
- Clé JSON déposée sur le serveur seulement (`/root/secrets/drive-service-account.json`, chmod 600), puis copiée sur une
  ligne dans `DRIVE_SERVICE_ACCOUNT_JSON` (.env du serveur). Jamais dans Git, jamais affichée par Hooked OS.
- Le contenu des fichiers est une donnée : rien n'est exécuté ni interprété (pas de macro, pas de script).
- Tout import arrive « en attente de vérification » et reste privé (médias compris : `/api/media/file/…` refusé aux
  visiteurs) jusqu'à validation des droits dans Hooked OS. Les contenus santé sont marqués sensibles et exigent la
  confirmation des consentements.

## Mise en place (une seule fois, par la direction)

État au 16/12 : projet `hooked-drive-integration` (« Hooked Drive Integration », sans facturation), API Google Drive
activée, compte de service `hooked-drive-reader@hooked-drive-integration.iam.gserviceaccount.com` créé sans rôle ni clé.
Restent (vérifié le 17/12) : partage du dossier par sa propriétaire (étape 4, pas encore fait) et création de la clé JSON (étape 3, aucune clé sur le serveur). Ne pas créer d'autre compte de service.
Le compte de la direction n'est que lecteur du dossier : il ne peut pas le partager lui-même.

1. **Google Cloud** (compte technique, projet existant, sans facturation) : IAM et administration → Comptes de service
   → Créer : nom `hooked-drive-reader`, **aucun rôle de projet**. Adresse obtenue :
   `hooked-drive-reader@<identifiant-du-projet>.iam.gserviceaccount.com`.
2. **API** : API et services → Bibliothèque → « Google Drive API » → Activer (gratuit).
3. **Clé** : onglet Clés → Ajouter une clé → JSON. Le fichier est un secret : le déposer sans l'ouvrir ni l'envoyer par
   messagerie : `scp <fichier>.json root@189.105.62.228:/root/secrets/drive-service-account.json`.
4. **Partage du dossier** (par la propriétaire du dossier) : Partager → adresse du compte de service → **Lecteur**,
   sans notification. Ne pas rendre le dossier public.
5. **Activation** (par Claude) : variables
   `DRIVE_SERVICE_ACCOUNT_JSON` et `DRIVE_ROOT_FOLDER_ID` dans les `.env` du staging puis de la production.

## Utilisation (Hooked OS → Autorité & Réputation)

- **Inventaire Google Drive** : `POST /api/drive-assets/drive/inventory` (administrateur) — inventaire récursif paginé,
  incrémental : nouveau, modifié (somme de contrôle ou date), disparu (signalé, jamais supprimé). Les décisions
  humaines (classement, projet, droits) ne sont jamais écrasées. Doublons détectés par somme de contrôle.
- **Import** : `POST /api/drive-assets/drive/import` `{ "ids": [...] }` (50 au plus par lot) — images et aperçus de PDF
  seulement, en WebP optimisé avec variantes responsives, nom de fichier SEO, texte alternatif FR/EN/AR généré à partir
  des services, secteurs et villes associés. Doublon de contenu → média existant réutilisé.
- **État** : `GET /api/drive-assets/drive/status`.
- **Droits** : Portfolio → « Droits à valider » ; sélection multiple → Modifier → Publication / Travail confirmé /
  Consentements. Les médias importés d'un projet suivent automatiquement son statut.
