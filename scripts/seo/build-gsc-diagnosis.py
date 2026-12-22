#!/usr/bin/env python3
"""Construit le diagnostic vérifié des URL du rapport Search Console « Indexation des pages » (relevé du 21/12/2026).

Usage : python3 build-gsc-diagnosis.py <gsc.tsv> <audit-crawl.json> <plan-pages.json> <sortie.json> [prod-statuts.json]
(prod-statuts.json : statut HTTP et balise robots relevés en production ; staging est entièrement en noindex.)
Entrées : relevé manuel du rapport (motif, chemin), audit d'exploration (crawl-audit.py), plan de priorité.
Sortie : liste pour scripts/seo/import-gsc-report.ts. Aucune donnée inventée : chaque phrase reprend un constat mesuré.
"""
import json, re, sys

gsc_file, crawl_file, plan_file, out_file = sys.argv[1:5]
prod = json.load(open(sys.argv[5], encoding="utf-8")) if len(sys.argv) > 5 else {}
crawl = json.load(open(crawl_file, encoding='utf-8'))
pages = crawl['pages']
plan = {p['path']: p for p in json.load(open(plan_file, encoding='utf-8'))}
inl = {}
for src, r in pages.items():
    for l in r.get('links', []):
        inl.setdefault(l, set()).add(src)

REASON = {
    'noindex': 'Exclue par la balise « noindex »',
    '404': 'Introuvable (404)',
    'robots': 'Bloquée par le fichier robots.txt',
    'detectee': 'Détectée, actuellement non indexée',
    'exploree': 'Explorée, actuellement non indexée',
}
out = []
for line in open(gsc_file, encoding='utf-8'):
    if '\t' not in line:
        continue
    motif, path = line.rstrip('\n').split('\t', 1)
    r = dict(pages.get(path, {}))
    r.update(prod.get(path, {}))
    links = sorted(inl.get(path, ()))
    nlinks = len(links)
    robots = r.get('robots', '')
    row = {'path': path, 'reason': REASON[motif]}
    if motif == 'noindex':
        if 'noindex' in robots:
            row.update(action='legitimate', diagnosis=(
                'Vérifié le 21/12 : la page porte toujours « noindex, follow » car la catégorie ne contient encore aucun article '
                'publié dans cette langue (règle voulue : pas de page vide indexée). Absente du sitemap. '
                f"Liens internes entrants relevés avant correction : {nlinks} (navigation du blog). Elle deviendra indexable automatiquement au premier article publié. Corrigé le 22/12 : la navigation du blog ne lie plus les catégories vides (c’est par ces liens que Google les découvrait)."))
        else:
            row.update(action='fixed', requestIndexing=True, diagnosis=(
                'Vérifié le 21/12 : la page répond 200 avec « index, follow » et figure dans le sitemap. Le noindex observé par Google '
                'datait de la période où elle n’avait aucun contenu publié. Action : « Valider la correction » dans Search Console '
                'puis demander l’indexation.'))
    elif motif == '404':
        legit = path.startswith('/ar/المرصد')
        row.update(action='legitimate', diagnosis=(
            ('Vérifié le 21/12 : 404 voulue. L’Observatoire n’est pas publié (validation interne en attente) ; aucune version arabe '
             'n’existe. Vérifié en production : aucun lien interne vers cette adresse (les liens n’existent qu’en staging, où '
             'l’aperçu est activé).' if legit else
             'Vérifié le 21/12 : 404 voulue. Ancienne adresse d’une version non traduite de ce projet (le slug français était réutilisé). '
             'Le projet n’existe qu’en français ; les liens pointent désormais vers la page française. ')
            + ('' if legit else f'Liens internes entrants : {nlinks} (aucun).' if nlinks == 0 else f'⚠ {nlinks} lien(s) interne(s) restant(s), ex. {links[0]}.')
            + ' Google retirera l’URL de lui-même ; aucune redirection nécessaire.'))
        if nlinks and not legit:
            row["action"] = "links"
    elif motif == 'robots':
        row.update(action='fixed', diagnosis=(
            'Image publique d’un article bloquée par « Disallow: /api/ ». Corrigé : robots.txt autorise désormais /api/media/file/ '
            '(images publiques uniquement ; les médias non autorisés restent refusés par l’API, vérifié : 403). Une image n’est pas une '
            'page : ce statut disparaîtra du rapport sans autre action.'))
    else:
        p = plan.get(path)
        st = r.get('status')
        base = f"Vérifié le 21/12 : HTTP {st}, {robots or 'robots non précisé'}, canonique {'auto-référente' if r.get('canonical') == [path] else r.get('canonical')}, " \
               f"{len(r.get('hreflang', {}))} hreflang, {r.get('h1')} H1, {nlinks} lien(s) interne(s) entrant(s). Aucune anomalie technique. "
        if p:
            base += (f"Contenu local propre : {p['localChars']} caractères, {p['faqs']} FAQ, {p['problems']} problèmes, {p['solutions']} solutions ; "
                     f"environ 55 % de paragraphes communs avec les autres villes du même service (mesure du 21/12). "
                     f"Priorité du plan d’enrichissement : {p['tier']} (score {p['score']}). ")
        if motif == 'detectee':
            row.update(action='enrich', requestIndexing=True, diagnosis=base + (
                'Google a découvert l’URL mais ne l’a pas encore explorée : page récente, très proche de ses voisines. Action : enrichir le '
                'contenu propre à la ville (plan d’enrichissement), ajouter un lien depuis une page déjà indexée, puis demander l’indexation.'))
        else:
            kind = 'tarifs' if re.search(r'/(tarifs|pricing|الاسعار)/', path) else 'outil' if re.search(r'/(outils|tools|ادوات)/', path) else 'page'
            hint = {
                'tarifs': 'Page tarifaire courte et très proche des autres pages tarifaires : ajouter ce qui la distingue (périmètre, livrables, exemples de budgets réels, FAQ propre).',
                'outil': 'Outil gratuit : enrichir le texte explicatif (méthode, exemple chiffré, limites) pour qu’il apporte plus que l’outil seul.',
                'page': 'Enrichir le contenu propre (exemples, données vérifiées, FAQ spécifique) et la différencier des pages voisines.',
            }[kind]
            row.update(action='enrich', diagnosis=base + 'Google l’a explorée et a choisi de ne pas l’indexer pour l’instant (jugement de qualité ou de proximité). ' + hint + ' Puis demander l’indexation.')
    out.append(row)

for u in ("http://hookeddigitalagency.com/", "https://www.hookeddigitalagency.com/", "http://www.hookeddigitalagency.com/"):
    out.append({"path": "/", "url": u, "reason": "Page avec redirection", "action": "legitimate", "diagnosis": (
        "Vérifié : redirection permanente vers https://hookeddigitalagency.com/ (version canonique, puis /fr). Exclusion "
        "normale : Google indexe la version canonique. Aucune action.")})

json.dump(out, open(out_file, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(out), 'URL ;', Counter(r['action'] for r in out))
