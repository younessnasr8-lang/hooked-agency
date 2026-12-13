# Suivi global — Hooked Agency (mis à jour le 13/12/2026, 13:00)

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
| GEO | Bibliothèque de requêtes GEO | P1 | 🔵 | GEO Domination | — | 2 516 prompts en base (1 328 actifs) ; 20 requêtes prioritaires choisies (12 FR, 4 EN, 4 AR) | — | Ajouter potentiel commercial et secteur aux prompts |
| GEO | Relevés hebdomadaires 20 × 7 moteurs | P1 | 🟡 | GEO Domination | — | Protocole reproductible, modèle CSV de 140 lignes, import testé (création, doublon refusé, ligne invalide refusée) | Relevé manuel (API payantes non autorisées) : 5 à 7 h par relevé complet | Premier relevé par la direction ou l'équipe, puis import |
| GEO | Rapport GEO hebdomadaire | P1 | ⏳ | AI Director | relevés | — | — | Générer depuis /api/ai-traffic/dashboard |
| UX | Menu mobile premium (8 catégories, accordéons) | P0 | 🟡 | CRO & Acquisition | update | iPhone 14 / SE, Pixel 7, tablette : verrou du défilement, WhatsApp et cookies masqués, Échap, focus, fermeture après navigation, 0 débordement, 0 erreur console ; FR/EN/AR RTL ; liens présents dans le HTML | — | Déployer, puis vérifier sur un vrai iPhone en 4G |
| UX | Méga-menu desktop 4 × 2 catégories | P0 | 🟡 | CRO & Acquisition | update | 1024 / 1280 / 1440, FR/EN/AR : 0 débordement, menu centré, reste ouvert au survol | — | — |
| UX | Catégories et menu administrables | P0 | 🟡 | Content Authority | update | Migration de données idempotente (rejouée 2 fois sans doublon) ; Hooked OS → Catégories de services, Menus et pied de page | — | — |
| UX | Audit global automatique (345 URL FR/EN/AR) | P1 | ✅ | CRO & Acquisition | — | reports/AUDIT-SITE-2026-12-13.md : 345/345 en 200, 0 anomalie H1/canonical/hreflang/RTL/JSON-LD/alt, 0 débordement mobile | — | — |
| UX | Titles hors plage | P1 | 🟡 | Technical SEO | update | Titles des outils corrigés (plus aucune coupure au milieu d'un mot) ; il reste 2 pages légales EN de 28-29 caractères | — | Retoucher dans Hooked OS |
| UX | Cibles tactiles de moins de 24 px dans les cartes | P1 | ⏳ | CRO & Acquisition | — | 231 pages concernées | — | Agrandir la zone cliquable des cartes et des filtres |
| UX | Sélecteur de langue mobile | P0 | 🟡 | CRO & Acquisition | update | Ancien sélecteur au survol, inutilisable au doigt ; remplacé par les boutons de langue du panneau. 18 types de pages testés au clic : la langue mène à la page traduite équivalente | — | Vérifier sur un vrai iPhone |
| Contenu | Publication des contenus après le lancement | P0 | ⏳ | Content Authority | — | Bases staging et production séparées ; `sync` bloqué | Les contenus relus sur le staging ne passent plus seuls en production | Publier dans Hooked OS en production, ou par un script d'application dédié avec accord |
| Contenu | 27 articles Insights | P1 | ⏳ | Content Authority | relecture | 27 brouillons, 0 publié | Relecture | Lots de 5 |
| Contenu | Pages institutionnelles (Équipe, Références, Réalisations, Grille tarifaire, comparatifs) | P1 | ⏳ | Content Authority | direction | 8 pages publiées sur 22 | Photos, accords et tarifs à valider | — |
| Leads | Notification des nouveaux leads | P0 | ⛔ | Security & Dev | direction | Leads visibles uniquement dans Hooked OS | Boîte d'envoi (SMTP Hostinger) à saisir sur le serveur par la direction | Brancher l'envoi de l'email + test |
| Hooked OS | Refonte SaaS (clair/sombre ; 17 espaces : Direction, CRM, SEO, GEO, Keywords, Concurrents, Backlinks, Réputation, CMS, Observatory, Academy, Insights, Tools, Analytics, Agents, Automatisations, Sécurité) | P1 | ⏳ | AI Director | — | — | — | Architecture puis 1er espace (Direction et pilotage) sur le staging |
| Cahier des charges | Reprise intégrale des 5 lots et 33 sections | P0 | ⛔ | AI Director | document | Le texte complet du cahier des charges ne figure pas dans le dépôt | Document à fournir à nouveau (pièce jointe) | Import ligne par ligne dans ce tableau et dans Hooked OS |
| Contenu | Secteurs dans le menu | P1 | ⏳ | Content Authority | — | Rubrique masquée : aucune page secteur activée | Aucune page secteur publiée | Activer les pages secteurs relues |
| Contenu | Études de cas dans le menu | P1 | ⛔ | Content Authority | preuves | Affichée seulement s'il existe une étude vérifiée | Captures et autorisations clients manquantes | Direction : preuves Galaxy Voyage |
| Observatory | Études originales (marché, coûts Ads, tarifs, web, SEO/GEO, IA, e-commerce, leads, influence) | P1 | ⏳ | Analytics & BI | sources | — | Données de coûts réels : à fournir (comptes Ads) ou sources publiques datées | Méthodologie et 1re étude (demande de recherche, Keyword Planner) |
| Autorité | Plan de diffusion médias, annuaires, partenaires | P2 | ⏳ | Authority & Backlinks | 1re étude | — | — | Liste de cibles marocaines, sans achat de liens |
| Hooked OS | 14 agents + AI Director : missions, sources, fréquence, historique, validation humaine | P1 | ⏳ | AI Director | — | Définitions existantes (.claude/agents) | Aucun agent actif en production | Fiches agent dans Hooked OS, puis activation progressive |
| Sécurité | Dépôt GitHub privé, SSH par mot de passe désactivé, phrase de passe sur la clé | P1 | ⏳ | Security & Dev | — | — | Décision de la direction | — |
