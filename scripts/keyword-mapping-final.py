"""KEYWORD-MAPPING-FINAL — un mot-clé principal par page commerciale et par langue, à partir des données recalculées.

Entrées : reports/audit/keywords.csv (export après recalcul), reports/audit/kw-pages.json, reports/inventory/inventory.json.
Sorties : reports/keywords/mapping-final.json (pour l'xlsx et l'application en brouillon dans le CMS).
Règles : aucun volume inventé (fourchettes Keyword Planner Maroc, 10/12/2026) ; aucune page créée ;
un mot-clé principal ne peut pas être le principal de deux pages de la même langue (anti-cannibalisation).
"""
import csv, json, re, unicodedata, urllib.parse
from collections import Counter, defaultdict

kws = list(csv.DictReader(open('reports/audit/keywords.csv', encoding='utf-8')))
pages = json.load(open('reports/audit/kw-pages.json'))
inv = {urllib.parse.unquote(u['path']): u for u in json.load(open('reports/inventory/inventory.json'))['urls']}
inv_by_ref = defaultdict(dict)
for p, u in inv.items():
    inv_by_ref[(u['ref'], u['lang'])] = p


def norm(s):
    s = (s or '').lower().strip()
    s = ''.join(c for c in unicodedata.normalize('NFKD', s) if not unicodedata.combining(c))
    return re.sub(r"[\s'’\-]+", ' ', s).strip()


vol = lambda k: int(k['volume'] or 0)
by_url = defaultdict(list)
by_kw = {}
for k in kws:
    if k['target_url']:
        by_url[urllib.parse.unquote(k['target_url'])].append(k)
    key = (norm(k['keyword']), k['language'])
    if key not in by_kw or vol(k) > vol(by_kw[key]):
        by_kw[key] = k

INTENT_CLASS = {'informational': 'informationnel', 'navigational': 'navigationnel', 'commercial': 'commercial', 'local-commercial': 'commercial local', 'transactional': 'transactionnel'}
COMMERCIAL_INTENTS = {'commercial', 'local-commercial', 'transactional'}
# Valeur commerciale d'un client par service (panier et récurrence) — hypothèse de travail à valider par la direction
SERVICE_VALUE = {
    'creation-site-web': 'élevée', 'agence-e-commerce': 'élevée', 'agence-shopify': 'élevée', 'agence-seo': 'élevée',
    'agence-geo': 'élevée', 'agence-google-ads': 'élevée', 'agence-meta-ads': 'élevée', 'publicite-digitale': 'élevée',
    'strategie-digitale': 'élevée', 'agence-de-communication': 'élevée', 'agence-growth-marketing': 'élevée',
    'accompagnement-marketing-360': 'élevée', 'generation-leads-b2b': 'élevée', 'agence-referencement-local': 'moyenne',
    'gestion-reseaux-sociaux': 'moyenne', 'community-management': 'moyenne', 'branding-identite-visuelle': 'moyenne',
    'production-video-ugc': 'moyenne', 'data-analytics-tracking': 'moyenne', 'agence-intelligence-artificielle': 'moyenne',
    'automatisation-marketing': 'moyenne', 'agence-linkedin-ads': 'moyenne', 'agence-tiktok-ads': 'moyenne', 'marketing-influence': 'moyenne',
}
svc_fr = {p['id']: p for p in pages if p['collection'] == 'services' and p['locale'] == 'fr'}
city_fr = {p['id']: p for p in pages if p['collection'] == 'cities' and p['locale'] == 'fr'}
CITY_NAMES = {p['id']: {l: next((x['title'] for x in pages if x['collection'] == 'cities' and x['id'] == p['id'] and x['locale'] == l), '') for l in ('fr', 'en', 'ar')} for p in city_fr.values()}

rows = []
used = defaultdict(set)  # langue -> mots-clés principaux déjà pris
order = sorted(pages, key=lambda p: {'services': 0, 'local-services': 1, 'cities': 2, 'sectors': 3}[p['collection']])
for p in order:
    c, lang = p['collection'], p['locale']
    ref = f"{c}:{p['id']}"
    path = inv_by_ref.get((ref, lang))
    status = inv.get(path, {}).get('statut', 'non routée') if path else 'non routée'
    svc_slug = svc_fr.get(p['id'], {}).get('slug') if c == 'services' else (svc_fr.get(p.get('service'), {}).get('slug') if c == 'local-services' else None)
    svc_title = svc_fr.get(p['id'], {}).get('title') if c == 'services' else (svc_fr.get(p.get('service'), {}).get('title') if c == 'local-services' else '—')
    city = CITY_NAMES.get(p['id'], {}).get(lang) if c == 'cities' else (CITY_NAMES.get(p.get('city'), {}).get(lang) if c == 'local-services' else '')
    sector = p['title'] if c == 'sectors' else ''
    cands = [k for k in by_url.get(path or '', []) if k['relevance'] in ('target', 'secondary')]
    cands.sort(key=lambda k: (k['intent'] not in COMMERCIAL_INTENTS, -vol(k), len(k['keyword'])))
    declared = (p.get('seo') or {}).get('primaryKeyword')
    # Termes obligatoires : cœur du service (slug) et/ou ville — un principal hors sujet est écarté
    slug = (p.get('slug') or '').replace('-', ' ')
    STOP = {'agence', 'agency', 'de', 'du', 'des', 'la', 'le', 'et', 'a', 'à', 'en', 'marketing', 'digital', 'digitale', 'maroc', 'morocco', 'وكالة', 'في', 'و'}
    core = [t for t in norm(slug).split() if t not in STOP and len(t) > 2]
    cityn = norm(city) if city else ''
    def relevant(kw):
        n = norm(kw)
        if c == 'cities':
            return bool(cityn) and cityn.split()[0] in n and any(t in n for t in ('agence', 'agency', 'marketing', 'digital', 'web', 'seo', 'وكالة', 'تسويق'))
        ok_core = (not core) or any(t[:5] in n for t in core)
        return ok_core and (c != 'local-services' or (bool(cityn) and cityn.split()[0] in n))
    primary, source, review = None, '', ''
    if declared and norm(declared) not in used[lang]:
        primary, source = declared, 'déclaré (CMS)'
        if not relevant(declared):
            review = 'à vérifier (orthographe arabe du slug)' if lang == 'ar' else 'à revoir : ne contient pas le cœur du service / la ville'
        kd = by_kw.get((norm(declared), lang))
        if kd and kd['intent'] == 'informational':
            review = 'à revoir : intention informationnelle (peu de prospects)'
    if not primary:
        for k in cands:
            if norm(k['keyword']) not in used[lang] and relevant(k['keyword']):
                primary, source = k['keyword'], 'mapping Keyword Planner'
                break
    if not primary:
        base = {'fr': 'agence', 'en': 'agency', 'ar': 'وكالة'}[lang]
        if c == 'cities':
            primary = {'fr': f'agence marketing digital {city}', 'en': f'digital marketing agency {city}', 'ar': f'وكالة تسويق رقمي {city}'}[lang]
        else:
            primary = slug if slug.split()[0:1] and norm(slug).split()[0] in ('agence', 'agency', 'وكالة') else f'{base} {slug}'.strip()
        source = 'proposé à partir du slug (demande non mesurée)'
    used[lang].add(norm(primary))
    k0 = by_kw.get((norm(primary), lang))
    secondaries = [k['keyword'] for k in cands if norm(k['keyword']) != norm(primary) and k['relevance'] == 'target'][:5]
    demand = sum(vol(k) for k in cands)
    price_kw = [k for k in cands if k['keyword_type'] == 'price']
    value = SERVICE_VALUE.get(svc_slug or '', 'moyenne' if c != 'sectors' else 'à qualifier')
    tier = 'élevée' if demand >= 2000 else 'moyenne' if demand >= 300 else 'faible' if demand > 0 else 'non mesurée'
    potential = {('élevée', 'élevée'): 'A', ('élevée', 'moyenne'): 'A', ('moyenne', 'élevée'): 'A', ('élevée', 'faible'): 'B', ('élevée', 'non mesurée'): 'B', ('moyenne', 'moyenne'): 'B'}.get((value, tier), 'C')
    intent = {'services': 'commercial', 'local-services': 'commercial local', 'cities': 'commercial local', 'sectors': 'commercial'}[c]
    rows.append({
        'ref': ref, 'collection': c, 'id': p['id'], 'lang': lang, 'path': path or '', 'status': status, 'title': p.get('title') or '',
        'primary': primary, 'primarySource': source, 'primaryRange': (k0 or {}).get('volume_range') or 'non mesuré',
        'primaryIntent': INTENT_CLASS.get((k0 or {}).get('intent', ''), '—'), 'secondary': secondaries, 'pageIntent': intent,
        'city': city or '', 'sector': sector, 'demand': demand, 'demandTier': tier, 'serviceValue': value, 'potential': potential,
        'service': svc_title or '—', 'priceKeywords': len(price_kw), 'mappedKeywords': len(cands),
        'conversionGoal': 'Demande de devis qualifiée (formulaire) ; WhatsApp en secondaire',
        'cta': {'fr': 'Demander un devis', 'en': 'Get a quote', 'ar': 'اطلب عرض سعر'}[lang],
        'declared': bool(declared),
        'review': review,
    })

# Catégories de mots-clés
cat = Counter()
for k in kws:
    if k['relevance'] == 'off-target':
        c = 'hors cible'
    elif k['intent'] == 'informational' or k['keyword_type'] == 'question':
        c = 'informationnel'
    elif k['intent'] == 'transactional' or k['keyword_type'] == 'price':
        c = 'transactionnel'
    elif k['intent'] == 'navigational':
        c = 'navigationnel'
    else:
        c = 'commercial'
    cat[(c, k['language'])] += 1
json.dump({'rows': rows, 'categories': [[a, b, n] for (a, b), n in sorted(cat.items())]}, open('reports/keywords/mapping-final.json', 'w'), ensure_ascii=False, indent=1)
print(len(rows), Counter(r['primarySource'] for r in rows), Counter(r['potential'] for r in rows))
