# Suivi global — Hooked Agency (mis à jour le 13/12/2026, 12:10)

Statuts : ✅ fait et testé · 🟡 prêt, déploiement en attente · 🔵 en cours · ⏳ à faire · ⛔ bloqué (cause indiquée)
« Agent » = agent Hooked AI OS qui prendra le suivi récurrent une fois activé (aucun agent n'est encore actif en production).

| Lot | Tâche | Prio | Statut | Agent | Dépendances | Résultat / preuve | Blocage | Prochaine action |
|---|---|---|---|---|---|---|---|---|
| Lancement | Production en ligne | P0 | ✅ | Security & Dev | — | hookeddigitalagency.com : HTTPS, index, follow, canonical OK (13/12 11:20) | — | Search Console, GBP (direction) |
| Lancement | Déploiement sûr `prod-quick.sh update` | P0 | 🟡 | Security & Dev | — | Sauvegarde, migrations, retour automatique ; `prepare`/`sync` bloqués après lancement | — | 1er usage avec le lot ci-dessous |
| GEO | Robots IA ouverts (19) + zones privées | P0 | 🟡 | GEO Domination | update | Local : robots.txt 20 groupes, /admin /api /preview /securite interdits | — | Contrôles curl en prod (GPTBot, ClaudeBot, PerplexityBot, MistralAI-User) |
| GEO | llms.txt + llms-full.txt automatiques | P0 | 🟡 | GEO Domination | update | Local 200, 160 ko, contenu publié uniquement | — | Vérifier en prod |
| GEO | Schema.org entité (alternateName, knowsAbout, hasOfferCatalog) | P1 | 🟡 | Technical SEO | update | 38 services dans le catalogue | sameAs vide (profils sociaux non saisis) | Direction : saisir les profils |
| GEO | Suivi robots / visites / leads IA | P0 | 🟡 | Analytics & BI | update | Local : robots et referrers comptés, préchargements ignorés, appel non signé refusé (403) | — | Observer 7 jours en prod |
| GEO | Vérification des robots par IP (vrais / usurpés) | P1 | 🟡 | Security & Dev | update | Test unitaire 6/6 (vérifié IPv4/IPv6, usurpé, non vérifiable) ; listes officielles OpenAI, Perplexity, Google, Bing, Apple, DuckDuckGo | Anthropic et Mistral : pas de liste exploitable → « non vérifiable » | Contrôler les premiers résultats en prod |
| GEO | Tableau de bord /admin/geo | P0 | 🟡 | Analytics & BI | update | Mentions ≠ citations ≠ visites ≠ leads ; 12 semaines | Mentions et citations vides sans relevés | Relevés hebdomadaires |
| GEO | Bibliothèque de requêtes GEO depuis les 23 154 mots-clés | P1 | ⏳ | GEO Domination | — | 1 050 prompts existants (services × villes × langues) | — | Ajouter potentiel commercial et secteur, puis prioriser 50 requêtes |
| GEO | Relevés hebdomadaires (ChatGPT, Gemini, Claude, Perplexity, Copilot, Le Chat, AI Overviews) | P1 | ⏳ | GEO Domination | bibliothèque | Compétence `geo-manual-check` disponible | API payantes non autorisées → relevé manuel | Premier relevé : 20 requêtes × 7 moteurs |
| GEO | Rapport GEO hebdomadaire | P1 | ⏳ | AI Director | relevés | — | — | Générer depuis /api/ai-traffic/dashboard |
| UX | Menu mobile premium (8 catégories, accordéons) | P0 | 🟡 | CRO & Acquisition | update | iPhone 14 / SE, Pixel 7, tablette : verrou du défilement, WhatsApp et cookies masqués, Échap, focus, fermeture après navigation, 0 débordement, 0 erreur console ; FR/EN/AR RTL ; liens présents dans le HTML | — | Déployer, puis vérifier sur un vrai iPhone en 4G |
| UX | Méga-menu desktop 4 × 2 catégories | P0 | 🟡 | CRO & Acquisition | update | 1024 / 1280 / 1440, FR/EN/AR : 0 débordement, menu centré, reste ouvert au survol | — | — |
| UX | Catégories et menu administrables | P0 | 🟡 | Content Authority | update | Migration de données idempotente (rejouée 2 fois sans doublon) ; Hooked OS → Catégories de services, Menus et pied de page | — | — |
| UX | Audit UX/UI global (header, footer, accueil, services, villes, formulaires, CTA, vitesse, accessibilité, réassurance) | P1 | ⏳ | CRO & Acquisition | menu déployé | — | — | Audit outillé (captures, Lighthouse local, axe) puis plan priorisé |
| Contenu | Secteurs dans le menu | P1 | ⏳ | Content Authority | — | Rubrique masquée : aucune page secteur activée | Aucune page secteur publiée | Activer les pages secteurs relues |
| Contenu | Études de cas dans le menu | P1 | ⛔ | Content Authority | preuves | Affichée seulement s'il existe une étude vérifiée | Captures et autorisations clients manquantes | Direction : preuves Galaxy Voyage |
| Observatory | Études originales (marché, coûts Ads, tarifs, web, SEO/GEO, IA, e-commerce, leads, influence) | P1 | ⏳ | Analytics & BI | sources | — | Données de coûts réels : à fournir (comptes Ads) ou sources publiques datées | Méthodologie et 1re étude (demande de recherche, Keyword Planner) |
| Autorité | Plan de diffusion médias, annuaires, partenaires | P2 | ⏳ | Authority & Backlinks | 1re étude | — | — | Liste de cibles marocaines, sans achat de liens |
| Hooked OS | 14 agents + AI Director : missions, sources, fréquence, historique, validation humaine | P1 | ⏳ | AI Director | — | Définitions existantes (.claude/agents) | Aucun agent actif en production | Fiches agent dans Hooked OS, puis activation progressive |
| Sécurité | Dépôt GitHub privé, SSH par mot de passe désactivé, phrase de passe sur la clé | P1 | ⏳ | Security & Dev | — | — | Décision de la direction | — |
