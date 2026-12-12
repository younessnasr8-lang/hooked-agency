"""Audit SEO/GEO — assemblage page par page (lecture seule).

Entrées : reports/inventory/inventory.json, reports/qa-seo.json, reports/audit/{seo-docs.json, html-signals.json,
keywords.csv, links.csv}. Sortie : reports/audit/seo-pages.json + reports/audit/seo-summary.json.

Trois notions volontairement séparées :
- conformité technique (title, meta, canonical, hreflang, H1, données structurées, indexabilité cible) ;
- potentiel de visibilité (demande mesurée par l'import Keyword Planner, fourchettes, Maroc, 10/12/2026) ;
- positionnement réel : NON MESURÉ (aucune donnée Search Console / Bing importée à ce jour).
"""
import csv, json, re, unicodedata, urllib.parse
from collections import Counter, defaultdict

inv = json.load(open('reports/inventory/inventory.json'))['urls']
qa = json.load(open('reports/qa-seo.json'))
docs = {(d['ref'], d['locale']): d for d in json.load(open('reports/audit/seo-docs.json'))}
html = {h['path']: h for h in json.load(open('reports/audit/html-signals.json'))}
kws = list(csv.DictReader(open('reports/audit/keywords.csv', encoding='utf-8')))
links = list(csv.DictReader(open('reports/audit/links.csv', encoding='utf-8')))


def norm(s):
    s = (s or '').lower().strip()
    s = ''.join(c for c in unicodedata.normalize('NFKD', s) if not unicodedata.combining(c))
    s = re.sub(r'[أإآ]', 'ا', s).replace('ة', 'ه').replace('ى', 'ي')
    return re.sub(r"[\s'’\-]+", ' ', s).strip()


def dec(p):
    return urllib.parse.unquote(p or '')


vol = lambda k: int(k['volume'] or 0)
kw_by_key = {}
for k in kws:
    key = (norm(k['keyword']), k['language'])
    if key not in kw_by_key or vol(k) > vol(kw_by_key[key]):
        kw_by_key[key] = k
mapped = defaultdict(list)
for k in kws:
    if k['target_url']:
        mapped[dec(k['target_url'])].append(k)
for v in mapped.values():
    v.sort(key=vol, reverse=True)
inbound = Counter((l['target_key'], l['language']) for l in links if l['status'] in ('auto', 'manual'))
outbound = Counter((l['source_key'], l['language']) for l in links if l['status'] in ('auto', 'manual'))
sim = defaultdict(list)
for s in qa['similarities']:
    sim[dec(s['a'])].append((dec(s['b']), s['similarity']))
    sim[dec(s['b'])].append((dec(s['a']), s['similarity']))
qa_by = {dec(r['path']): r for r in qa['results']}

TYPE_INTENT = {
    'Accueil': 'commerciale', 'Service': 'commerciale', 'Ville': 'commerciale locale',
    'Page locale (service × ville)': 'commerciale locale', 'Secteur': 'commerciale', 'Page tarif': 'transactionnelle',
    'Guide': 'informationnelle', 'Article commercial': 'commerciale (comparaison)', 'Comparatif': 'commerciale (comparaison)',
    'Outil gratuit': 'informationnelle / outil', 'Page institutionnelle': 'navigationnelle', 'Page légale': 'navigationnelle',
    'Page système': 'navigationnelle / conversion', 'Catégorie blog': 'informationnelle',
}
INTENT_FR = {'commercial': 'commerciale', 'informational': 'informationnelle', 'transactional': 'transactionnelle',
             'local-commercial': 'commerciale locale', 'navigational': 'navigationnelle'}
# Types où l'absence de mot-clé est normale (pas d'objectif de positionnement)
NO_KW_TYPES = {'Page légale', 'Page système', 'Catégorie blog'}
SCHEMA_EXPECTED = {
    'Service': {'Service', 'BreadcrumbList'}, 'Page locale (service × ville)': {'Service', 'BreadcrumbList'},
    'Ville': {'BreadcrumbList'}, 'Secteur': {'BreadcrumbList'}, 'Guide': {'BreadcrumbList'},
    'Article commercial': {'BlogPosting', 'BreadcrumbList'}, 'Comparatif': {'BreadcrumbList'},
    'Accueil': {'Organization', 'WebSite'}, 'Outil gratuit': {'BreadcrumbList'}, 'Page tarif': {'BreadcrumbList'},
}
LABELS = ['0 – 10', '10 – 100', '100 – 1 000', '1 000 – 10 000', '10 000 – 100 000']

rows = []
for u in inv:
    path = dec(u['path'])
    lang, typ, ref = u['lang'], u['type'], u['ref']
    q = qa_by.get(path)
    h = html.get(u['path']) or html.get(path) or {}
    d = docs.get((ref, lang), {})
    mk = mapped.get(path, [])
    # Mot-clé principal
    if d.get('primaryKeyword'):
        pk, pk_src = d['primaryKeyword'], 'déclaré dans le CMS'
    elif mk:
        pk, pk_src = mk[0]['keyword'], 'déduit (mot-clé affecté le plus recherché)'
    else:
        pk, pk_src = '', ('non requis' if typ in NO_KW_TYPES else 'aucun')
    sec = d.get('secondaryKeywords') or [k['keyword'] for k in mk[1:6]]
    kinfo = kw_by_key.get((norm(pk), lang)) if pk else None
    pk_vol = kinfo['volume_range'] if kinfo and kinfo['volume_range'] else ('' if not pk else 'non disponible')
    # Intention
    if d.get('intent'):
        intent, intent_src = INTENT_FR.get(d['intent'], d['intent']), 'déclarée'
    elif kinfo and kinfo['intent']:
        intent, intent_src = INTENT_FR.get(kinfo['intent'], kinfo['intent']), 'mot-clé (import)'
    else:
        intent, intent_src = TYPE_INTENT.get(typ, ''), 'déduite du type de page'
    demand = sum(vol(k) for k in mk)
    if typ in NO_KW_TYPES:
        potential = 'non applicable'
    elif not mk:
        potential = 'non mesuré (aucun mot-clé affecté)'
    elif demand >= 5000:
        potential = 'élevé'
    elif demand >= 500:
        potential = 'moyen'
    else:
        potential = 'faible'
    # Conformité technique
    tech = []
    target_index = u['indexation'] == 'index'
    if q:
        if q['issues']:
            tech += q['issues']
        tl, dl = len(q.get('title') or ''), len(q.get('description') or '')
        if not (30 <= tl <= 65):
            tech.append(f'title {tl} car.')
        if not (110 <= dl <= 165):
            tech.append(f'meta description {dl} car.')
        can = dec(urllib.parse.urlparse(q.get('canonical') or '').path)
        if can != path:
            tech.append('canonical ≠ URL')
        hl = q.get('hreflang') or {}
        if not {'fr-MA', 'en', 'ar-MA', 'x-default'} <= set(hl):
            tech.append('hreflang incomplet')
        types = set()
        for t in q.get('jsonld') or []:
            types.update(t if isinstance(t, list) else [t])
        miss = SCHEMA_EXPECTED.get(typ, set()) - types
        if miss:
            tech.append('schema manquant : ' + ', '.join(sorted(miss)))
    tech_status = 'non audité (non routé)' if not q else ('conforme' if not tech else 'à corriger')
    # Crédibilité et GEO (préparation, pas visibilité)
    geo = {}
    if h:
        geo = {
            'réponse directe en tête': 12 <= h.get('firstParagraphWords', 0) <= 90,
            'FAQ (≥ 3 questions balisées)': h.get('faqQuestions', 0) >= 3,
            'structure (≥ 3 H2)': h.get('h2', 0) >= 3,
            'listes ou tableaux': (h.get('lists', 0) + h.get('tables', 0)) > 0,
            'date de mise à jour balisée': bool(h.get('dateModified')),
            'sources externes citées': h.get('externalSources', 0) > 0,
            'entité locale (Casablanca / Maroc)': bool(h.get('mentionsCasablanca')),
        }
    geo_score = sum(geo.values()) if geo else None
    cred = []
    if h:
        # Les pourcentages visibles en QA sont les exemples non vérifiés (masqués en production) ou des exemples
        # de calcul des outils : ils ne sont pas comptés comme affirmations sans source.
        if typ in ('Guide', 'Article commercial', 'Comparatif') and not h.get('author'):
            cred.append('auteur non balisé')
        if h.get('imagesNoAlt'):
            cred.append(f"{h['imagesNoAlt']} image(s) sans ALT")
    sims = sorted(sim.get(path, []), key=lambda x: -x[1])[:3]
    rows.append({
        'path': path, 'lang': lang, 'type': typ, 'title': u['titre'], 'status': u['statut'],
        'indexation': u['indexation'], 'ref': ref, 'audited': bool(q),
        'primaryKeyword': pk, 'primarySource': pk_src, 'primaryVolume': pk_vol,
        'secondary': sec[:6], 'mappedCount': len(mk), 'demand': demand, 'potential': potential,
        'intent': intent, 'intentSource': intent_src,
        'words': q.get('words') if q else None, 'h1': q.get('h1') if q else '',
        'metaTitle': q.get('title') if q else '', 'metaDescription': q.get('description') if q else '',
        'warnings': q.get('warnings') if q else [], 'tech': tech, 'techStatus': tech_status,
        'jsonld': sorted({t for x in (q.get('jsonld') or []) for t in (x if isinstance(x, list) else [x])}) if q else [],
        'inboundLinks': inbound.get((ref, lang), 0), 'outboundLinks': outbound.get((ref, lang), 0),
        'linksInMain': h.get('internalLinksInMain'), 'externalSources': h.get('externalSources'),
        'externalDomains': h.get('externalDomains', []), 'faq': h.get('faqQuestions'),
        'firstParagraphWords': h.get('firstParagraphWords'), 'dateModified': h.get('dateModified'),
        'geo': geo, 'geoScore': geo_score, 'credibility': cred, 'similar': sims,
        'reviewStatus': d.get('reviewStatus'), 'noindexField': d.get('noindex'),
        'realRanking': 'non mesuré',
    })

# Cannibalisation
cann = []
by_pk = defaultdict(list)
for r in rows:
    if r['primaryKeyword'] and r['primarySource'].startswith('déclaré'):
        by_pk[(norm(r['primaryKeyword']), r['lang'])].append(r)
for (k, lang), rs in by_pk.items():
    if len(rs) > 1:
        cann.append({'kind': 'même mot-clé principal déclaré', 'keyword': rs[0]['primaryKeyword'], 'lang': lang,
                     'pages': [f"{x['path']} ({x['status']})" for x in rs]})
path_set = {r['path']: r for r in rows}
for r in rows:
    if not r['primaryKeyword']:
        continue
    k = kw_by_key.get((norm(r['primaryKeyword']), r['lang']))
    if k and k['target_url'] and dec(k['target_url']) != r['path'] and dec(k['target_url']) in path_set:
        cann.append({'kind': 'mot-clé principal affecté à une autre URL', 'keyword': r['primaryKeyword'], 'lang': r['lang'],
                     'pages': [f"{r['path']} (page qui le cible)", f"{dec(k['target_url'])} (URL affectée dans Mots-clés)"]})
for s in qa['similarities']:
    if s['similarity'] >= 0.6:
        a, b = path_set.get(dec(s['a'])), path_set.get(dec(s['b']))
        cann.append({'kind': f"contenus proches (similarité {s['similarity']:.2f})", 'keyword': '', 'lang': a['lang'] if a else '',
                     'pages': [f"{dec(s['a'])} ({a['status'] if a else '?'})", f"{dec(s['b'])} ({b['status'] if b else '?'})"]})

# Pages publiées très demandées sans page dédiée
missing = Counter()
missing_ex = {}
for k in kws:
    if k['mapping'] == 'missing-page':
        key = (k['cluster'] or '—', k['language'])
        missing[key] += vol(k)
        if key not in missing_ex or vol(k) > vol(missing_ex[key]):
            missing_ex[key] = k

json.dump(rows, open('reports/audit/seo-pages.json', 'w'), ensure_ascii=False, indent=1)
idx = [r for r in rows if r['indexation'] == 'index']
summary = {
    'pages_inventory': len(rows), 'audited': sum(r['audited'] for r in rows), 'indexable_target': len(idx),
    'tech_conform_indexable': sum(r['techStatus'] == 'conforme' for r in idx),
    'tech_issues': Counter(t.split(' :')[0].split(' ')[0] + (' ' + t.split(' ')[1] if t.startswith(('meta', 'schema')) else '')
                           for r in rows for t in r['tech']).most_common(),
    'primary_sources_indexable': Counter(r['primarySource'] for r in idx),
    'potential_indexable': Counter(r['potential'] for r in idx),
    'intent_sources': Counter(r['intentSource'] for r in rows),
    'geo_score_hist_indexable': Counter(r['geoScore'] for r in idx),
    'geo_checks_indexable': {k: sum(1 for r in idx if r['geo'].get(k)) for k in (idx[0]['geo'] if idx and idx[0]['geo'] else {})},
    'orphans_indexable_engine': sum(1 for r in idx if r['inboundLinks'] == 0 and r['type'] in ('Service', 'Page locale (service × ville)', 'Ville', 'Secteur')),
    'cannibalisation': len(cann),
    'cann_kinds': Counter(c['kind'].split(' (')[0] for c in cann),
    'missing_clusters': [(k[0], k[1], v, missing_ex[k]['keyword'], missing_ex[k]['volume_range']) for k, v in missing.most_common(25)],
}
json.dump({'summary': summary, 'cannibalisation': cann}, open('reports/audit/seo-summary.json', 'w'), ensure_ascii=False, indent=1, default=str)
print(json.dumps(summary, ensure_ascii=False, indent=1, default=str)[:6000])
