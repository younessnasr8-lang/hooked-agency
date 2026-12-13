# Stratégie GEO offensive — lot 1 (13/12/2026)

Décision de la direction (13/12/2026) : ouvrir les contenus publics à tous les robots IA officiels (recherche, consultation,
entraînement) et mesurer la visibilité IA avec des données réellement observées.

## Ce qui change (commit sur `develop`)

| Domaine | Changement |
|---|---|
| robots.txt | 19 robots IA autorisés, dont les robots d'entraînement (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent, Amazonbot) et Mistral AI (MistralAI-Index, MistralAI-User, MistralAI-Training). DuckAssistBot, Meta-WebIndexer et Meta-ExternalFetcher sont ajoutés. Zones privées interdites à tous : /admin, /api/, /preview, /securite. Liens vers llms.txt et llms-full.txt en commentaire. |
| Réglage CMS | Migration `geo_offensive` : ajoute les robots manquants à « Robots IA autorisés », sans retirer de choix existant. La direction peut toujours décocher un robot dans Paramètres du site → Robots & IA. |
| llms-full.txt | Nouveau fichier, généré depuis le CMS (cache 1 h) : faits de l'entreprise, services FR/EN/AR avec réponse directe, FAQ en français, villes, études de cas vérifiées seulement. Lien ajouté dans llms.txt. C'est une ressource complémentaire, pas un facteur de classement garanti. |
| Schema.org | L'entité Organization/ProfessionalService reçoit : `alternateName` (Hooked Digital, même société), `description`, `knowsAbout` et `hasOfferCatalog` (38 services publiés avec URL). |
| Suivi des robots IA | `src/proxy.ts` compte, par jour et par page, les requêtes des robots IA identifiés par leur user-agent. L'enregistrement passe par un appel interne signé, sans retarder la page. Aucune IP ni aucun user-agent complet n'est stocké. |
| Visites depuis les IA | Le même mécanisme compte les visiteurs arrivant de ChatGPT, Perplexity, Gemini, Copilot, Claude, Le Chat, Meta AI, DeepSeek et Grok (referrer ou `utm_source`). |
| Leads | Le canal « ai » reconnaît maintenant `utm_source` (ex. `chatgpt.com`) et les nouvelles plateformes. |
| Tableau de bord | Hooked OS → **Visibilité IA (GEO)** (`/admin/geo`) : robots IA (par robot, catégorie, page, semaine), visites et leads par plateforme, réponses des moteurs avec **mentions ≠ citations** par moteur, langue, service et ville, concurrents recommandés, domaines cités, pages Hooked citées, évolution sur 12 semaines. Les données JSON sont disponibles sur `/api/ai-traffic/dashboard` (rôles admin, SEO, analyste). |
| Moteurs suivis | « Le Chat (Mistral) » est ajouté aux prompts et aux observations. |
| Déploiement | `prod-quick.sh update` déploie le code validé en staging, avec sauvegarde, migrations, contrôle de santé et retour automatique en cas d'échec. Après le lancement, `prepare` est refusé, et `sync` exige « ECRASER LA PRODUCTION » (il effacerait les leads réels). |

## Ce que les données signifient (pour ne rien surinterpréter)

- **Robot IA** : une requête qui *déclare* venir d'un robot. Un user-agent peut être copié, donc ces chiffres sont indicatifs.
  Google-Extended et Applebot-Extended n'envoient aucune requête : ils n'apparaîtront jamais dans les visites.
- **Visite depuis une IA** : une personne arrive sur le site depuis une plateforme IA. Une partie de ce trafic n'a pas de referrer et reste invisible.
- **Mention** : Hooked est nommée dans une réponse. **Citation** : une page Hooked est donnée en source. Ces deux mesures viennent uniquement des
  relevés (manuels avec la compétence `geo-manual-check`, ou API si `GEO_API_ENABLED=true`, payant, non activé).
- **Lead IA** : un lead dont le referrer ou le `utm_source` correspond à une plateforme IA.

## Tests effectués (local, build de production)

- Build et typecheck OK. Migration appliquée dans une transaction : 19 robots autorisés.
- robots.txt : 20 groupes, zones privées interdites partout. llms.txt et llms-full.txt (160 ko) en 200.
- Suivi : GPTBot, ClaudeBot et MistralAI-User comptés, compteur incrémenté. Les referrers chatgpt.com et `utm_source=perplexity.ai` sont comptés.
  Une requête de préchargement (`sec-fetch-dest: empty`) et un navigateur ordinaire ne sont **pas** comptés.
- L'enregistrement sans signature est refusé (403), et le tableau de bord est refusé sans connexion (403).
- Pages publiques FR/EN/AR, sitemap, admin, API et fichiers statiques : 200, sans régression.
- JSON-LD : alternateName, knowsAbout (38) et hasOfferCatalog (38) présents.

## Déploiement (session Claude Code locale)

1. Staging : `bash /srv/hooked-staging/deploy/staging-quick.sh content`. Ce script met à jour le code et applique la migration au démarrage.
2. Contrôles sur le staging (avec le mot de passe d'accès) :
   - `/robots.txt` reste `Disallow: /` (staging non indexable, c'est normal) ;
   - `/llms-full.txt` répond 200 ;
   - `/admin/geo` s'affiche ;
   - une requête avec `-A "GPTBot/1.2"` apparaît dans Trafic IA.
3. Production, avec l'accord de la direction : `bash /srv/hooked-staging/deploy/prod-quick.sh update`.
4. Contrôles en production :
   - `curl -A "Mozilla/5.0 (compatible; GPTBot/1.2)" -I https://hookeddigitalagency.com/fr` doit répondre 200. C'est le test qui vérifie qu'aucun WAF, Traefik ou limite de débit ne bloque les robots ;
   - répéter le test avec ClaudeBot, PerplexityBot et MistralAI-User ;
   - lire `/robots.txt` et `/llms-full.txt`.

Aucune règle Traefik ni Coolify n'est modifiée. Le site ne limite le débit que sur les formulaires et l'authentification, jamais sur les pages publiques.

## Prochains lots GEO (par impact)

1. **Profils officiels (sameAs)** : renseigner LinkedIn, Instagram, Facebook, YouTube et TikTok dans Paramètres du site → Réseaux sociaux.
   C'est le signal d'entité le plus simple à ajouter, et il manque aujourd'hui.
2. **Relevés GEO hebdomadaires** : 20 prompts prioritaires × 6 moteurs, avec la compétence `geo-manual-check`. Sans relevé, les mentions et citations restent vides.
3. **Hooked Observatory** : une première étude originale, datée et sourcée, à partir des données Keyword Planner et Search Console.
4. **Études de cas vérifiées** : Galaxy Voyage d'abord, dès réception des captures et de l'autorisation écrite.
5. **Contenus « question commerciale »** : réponses directes en FR/EN/AR aux prompts où un concurrent est recommandé à la place de Hooked.
6. **Citations externes** : annuaires et médias marocains fiables (liste dans COMPETITOR-INTELLIGENCE.md), sans achat de liens.
