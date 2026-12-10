# Progression — 10 décembre 2026 (v0.4.0)

## Terminé
- Projet Next.js 16.5 + Payload 3.95 + PostgreSQL 16, TypeScript strict, Tailwind v4.
- CMS Hooked OS : services, villes, secteurs, services × villes, études de cas, clients, témoignages, articles,
  médias, leads, utilisateurs (7 rôles), paramètres du site. Brouillons, versions, localisation FR/EN/AR.
- Templates : homepage, page ville (maquette Casablanca/Marrakech), page service (sections activables),
  service × ville, devis, index services, index villes, 404.
- Design system fidèle aux maquettes ; arabe RTL complet ; responsive 1440 / 768 / 390.
- SEO/GEO : metadata, hreflang réciproque, sitemaps segmentés, robots.txt + robots IA pilotés par le CMS,
  llms.txt, JSON-LD (Organization, ProfessionalService, WebSite, Breadcrumb, Service, FAQ).
- Formulaire de devis → lead avec attribution (page, ville, service, UTM, gclid), anti-spam, webhook optionnel.
- Garde-fous : contenus non vérifiés invisibles en production ; services × villes non publiables sans contrôle qualité ;
  staging en noindex.
- Migration initiale, seed, Dockerfile, docker-compose, vhost Nginx, CI GitHub Actions, documentation.

- v0.2.0 : service Agence de communication, page Communication × Casablanca (brouillon), contenus enrichis
  (14 services, 6 villes), sections Pourquoi Hooked / méthode / secteurs / cas liés, maillage géographique.

- v0.3.0 : master prompt « Page architecture » — voir AUDIT-MASTER-PROMPT.md (état bloc par bloc) et CHANGELOG.
  Les 4 pages service × ville sont publiées **en staging** pour revue : à relire avant la production.

- v0.4.0 : informations entreprise, références, équipe, tarifs en brouillon, médiathèque, relecture par langue,
  Keyword Intelligence + GEO Intelligence, dashboard d’avancement. Voir CHANGELOG.

## En attente de la direction
- Téléphone officiel (identique à Google Business Profile) · droits de publication des 17 références
- Validation de la grille tarifaire · photos (équipe, bureau, villes, secteurs) · relecture FR/EN/AR
- Export Keyword Planner (Maroc puis chaque ville, FR/AR/EN, 12 mois) à importer dans « Mots-clés & prompts »

## En cours / restant
Voir TASKS.md et ROADMAP.md (semaines 2 à 8).

## Tests effectués
Voir TESTING.md (typecheck, build, migrations, prod standalone, E2E formulaire + SEO, 18 captures).

## Bugs connus / limites
- Visuels hero et villes : compositions de marque en attendant les photos.
- Menus « Agence », « Références », « Ressources » des maquettes non affichés (pages pas encore créées).
- Mot de passe oublié : pas d'adaptateur email (écrit en console).
- Image Docker non construite dans l'environnement de dev (accès Docker Hub indisponible).

## Blocages
Repo GitHub, NAP à confirmer, contenus de preuve à valider.

## Prochaines actions
Pousser sur GitHub dès réception du nom du repo, puis semaine 2.
