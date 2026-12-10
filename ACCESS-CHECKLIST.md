# Accès et configurations à fournir — Hooked Agency (10 décembre 2026)

Le développement continue sans ces éléments ; chacun débloque une fonctionnalité déjà codée.
**Règles** : aucune clé, aucun mot de passe dans Git ni dans une conversation. Les secrets se saisissent directement
dans `.env.production` sur le serveur ou dans les *Secrets* GitHub. Aucun service payant n'est activé sans votre accord écrit.

## 1. Hébergement et déploiement (priorité 1)
| Élément | Où le saisir | Débloque |
| --- | --- | --- |
| IP du VPS Hostinger + accès SSH root (ou utilisateur sudo) | Session SSH (vous-même ou partage d'écran) | `deploy/setup-vps.sh`, staging |
| Enregistrement DNS A `staging` → IP du VPS | Panneau Hostinger → Domaines → DNS | HTTPS du staging |
| Secrets GitHub `VPS_HOST`, `VPS_USER`, `VPS_PORT`, `VPS_SSH_KEY` | GitHub → Settings → Environments → staging | Déploiement automatique |
| Variable GitHub `DEPLOY_ENABLED=true` | GitHub → Settings → Variables | Déploiement à chaque push |
| Service de monitoring gratuit (ex. UptimeRobot) — compte créé par vous | — | Alerte si `/healthz` tombe |

## 2. Mesure et tracking (priorité 1)
| Élément | Où le saisir | Débloque |
| --- | --- | --- |
| ID Google Tag Manager (`GTM-…`) | CMS → Paramètres du site → Tracking & consentement | Toutes les balises après consentement |
| ID GA4 (`G-…`) | idem | Mesure d'audience |
| ID Google Ads (`AW-…`) + libellé de conversion | idem | Conversions Ads |
| ID Meta Pixel | idem | Pixel après consentement |
| Jeton Meta Conversions API | `.env.production` : `META_CAPI_TOKEN` | Conversions serveur |
| Codes de vérification Search Console et Bing | CMS → Paramètres du site | Propriété des sites |

## 3. Données Google / Bing / performance (gratuit)
| Élément | Où le saisir | Débloque |
| --- | --- | --- |
| Compte de service Google (JSON) ajouté comme utilisateur de la propriété Search Console | `.env.production` : `GSC_SERVICE_ACCOUNT_JSON`, `GSC_SITE_URL` | Synchro GSC automatique |
| Clé API Bing Webmaster | `.env.production` : `BING_WEBMASTER_API_KEY`, `BING_SITE_URL` | Synchro Bing |
| Clé PageSpeed (facultative) | `.env.production` : `PAGESPEED_API_KEY` | Quota PSI plus élevé |
| ID de propriété GA4 | `.env.production` : `GA4_PROPERTY_ID` | Reporting GA4 (à brancher) |
| En attendant : exports CSV « Performances » de Search Console et Bing | Hooked OS → SEO & GEO Intelligence → Importer | Tableau de bord |

## 4. Suivi GEO automatisé (payant à l'usage — accord requis)
| Élément | Où le saisir | Débloque |
| --- | --- | --- |
| Clés `OPENAI_API_KEY`, `GEMINI_API_KEY`, `PERPLEXITY_API_KEY`, `ANTHROPIC_API_KEY` (au choix) | `.env.production` | Observations IA par API |
| Autorisation de dépense + plafond | `GEO_API_ENABLED=true`, `GEO_MAX_CALLS=20` | Exécution réelle |
| Copilot, AI Overviews, AI Mode | Relevés manuels (pas d'API autorisée) | — |

## 5. E-mails automatiques
| Élément | Où le saisir | Débloque |
| --- | --- | --- |
| Accès SMTP (ou service d'envoi — éventuellement payant) | `.env.production` : `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Accusés de réception, notifications |

## 6. Contenus et validations
| Élément | Débloque |
| --- | --- |
| Validation juridique des 4 pages légales + numéro de récépissé CNDP | Publication en production |
| Validation des 7 nouveaux services (brouillons « à relire ») | Publication |
| Validation des 8 pages secteurs (case « Page secteur en ligne ») | Mise en ligne |
| Relecture des 2 articles commerciaux (FR/EN/AR) ; rédaction des 34 guides | Blog |
| Confirmation des 8 profils de l'équipe (et accord de chaque personne) | Page Équipe, auteurs des articles |
| Autorisations écrites des clients de référence | Références, études de cas |
| Grille tarifaire | Page Tarifs (affiche « Sur devis » d'ici là) |
| Liens des fiches Google Business Profile / Clutch **de Hooked Agency** | Avis clients |
| Comptes annuaires (Sortlist, Clutch, GoodFirms, Kerix…) créés par vous | Profils cohérents (GEO) |
| Fichier « 268 nouveaux mots-clés » | Analyse d'opportunités |
| Autorisation d'exécuter Lighthouse (ou mesure PSI sur le staging) | Rapport de performance |
