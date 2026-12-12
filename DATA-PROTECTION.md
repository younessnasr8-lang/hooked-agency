# Protection des données — Hooked Agency (loi 09-08)

> Ce document décrit les mesures techniques et organisationnelles. Il ne remplace pas l'avis d'un juriste ni les démarches auprès de la CNDP (déclaration ou autorisation : statut **à confirmer**, voir `BLOCKERS.md` C10).

## 1. Inventaire des données personnelles

| Traitement | Données | Source | Finalité | Accès |
| --- | --- | --- | --- | --- |
| Prospects (CRM) | Nom, e-mail, téléphone, entreprise, ville, service, budget, message, page d'origine, UTM et identifiants de clic (gclid, fbclid) | Formulaire (consentement obligatoire) | Répondre à la demande, suivi commercial | Admin, commercial (lecture et modification), analyste (lecture) |
| Comptes Hooked OS | Nom, e-mail, rôle, journal de connexion (IP, navigateur) | Création par l'admin | Administration, sécurité | Admin ; journal : super-admin |
| Équipe (experts) | Prénom, fonction, photo, bio | Collaborateurs | Présentation de l'agence | Public **seulement avec accord écrit confirmé** |
| Mesure d'audience | Identifiants publicitaires et analytiques | GA4, Google Ads, Meta (après consentement) | Mesure, publicité | Fournisseurs |

## 2. Mesures techniques
- Accès par rôle, testé (44 contrôles) ; les leads ne sont jamais lisibles par un visiteur, un traducteur, un rédacteur ou le responsable SEO.
- **Journal des consultations et modifications** : chaque ouverture de fiche lead (une trace par utilisateur, par lead et par tranche de 10 min) et chaque modification sont enregistrées (`security-events`), sans copier les données.
- **Exports** : les leads ne figurent pas dans l'import/export ; les exports existants (contenus, mots-clés) sont neutralisés contre l'injection de formules et journalisés.
- **Aucun transfert vers un service d'IA** : la traduction automatique ne porte que sur les contenus éditoriaux ; aucune donnée de prospect n'est envoyée à LibreTranslate, DeepL ou Anthropic.
- Notifications sortantes (n8n) : webhook signé ; l'URL du récepteur doit être sous votre contrôle.
- Meta Conversions API : envoi côté serveur, uniquement après consentement publicitaire.
- Chiffrement en transit (HTTPS) ; sauvegardes externes chiffrées ; fichiers de sauvegarde en accès restreint.
- Formulaire : consentement explicite, finalité indiquée, lien vers la politique de confidentialité.

## 3. Conservation (proposition à valider)

| Données | Durée | Outil |
| --- | --- | --- |
| Leads perdus ou spam | 24 mois sans activité, puis anonymisation | `npx tsx scripts/data-protection/retention.ts` (simulation), puis `--apply --confirm=ANONYMISER` après sauvegarde |
| Clients (leads gagnés) | Durée de la relation + obligations légales et comptables | — |
| Journal de sécurité | 12 mois | À automatiser (purge des événements « info » de plus de 12 mois) |
| Leads de test (8) | Conservés jusqu'à votre accord (décision du 12/12) | `clean-test-leads.ts` |

## 4. Droits des personnes (accès, rectification, opposition, suppression)

1. Vérifier l'identité du demandeur (réponse à l'adresse e-mail du lead).
2. **Accès** : `npx tsx scripts/data-protection/data-subject.ts export --email=…`, ce qui produit un fichier JSON dans `.secrets/dsr/` (hors Git), à transmettre par un canal sûr, puis à supprimer.
3. **Rectification** : `… rectify --email=… --set='{"phone":"…"}' --confirm=RECTIFIER`.
4. **Suppression** : `… erase --email=… --confirm=SUPPRIMER`, après sauvegarde. Le lead est anonymisé, et la trace de la demande est conservée dans le journal.
5. Répondre dans le délai légal ; consigner la demande.

Sans `--confirm`, chaque commande ne fait qu'une simulation.

## 5. Sous-traitants (à lister dans la politique de confidentialité)
Hébergeur (VPS), Cloudflare (si retenu), Google (Analytics, Ads, Search Console), Meta (Pixel, CAPI), fournisseur SMTP (si retenu), outil d'automatisation (n8n auto-hébergé de préférence).

## 6. Violation de données
Voir `INCIDENT-RESPONSE.md` scénario B : contenir, évaluer, informer la CNDP et les personnes selon l'obligation applicable (avec votre conseil juridique), documenter.
