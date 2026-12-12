"""INVENTAIRE-SEO-GEO.xlsx — audit SEO/GEO page par page (12/12/2026).

Entrées : reports/audit/seo-pages.json, seo-summary.json, keywords.csv (scripts/audit-seo-build.py).
Trois notions séparées : conformité technique · potentiel de visibilité (demande Keyword Planner) · positionnement
réel (non mesuré : aucune donnée Search Console / Bing). Usage : python3 scripts/audit-build-seo-xlsx.py
"""
import csv, json, re, urllib.parse
from collections import Counter, defaultdict
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

rows = json.load(open('reports/audit/seo-pages.json'))
S = json.load(open('reports/audit/seo-summary.json'))
kws = list(csv.DictReader(open('reports/audit/keywords.csv', encoding='utf-8')))
inv = {urllib.parse.unquote(u['path']): u for u in json.load(open('reports/inventory/inventory.json'))['urls']}
F = 'Arial'
thin = Side(style='thin', color='D0D4E4')
B = Border(left=thin, right=thin, top=thin, bottom=thin)

# Décision tarifs : demande de requêtes de prix (Keyword Planner, somme des médianes de fourchettes)
PRICE = re.compile(r'\b(prix|tarif|tarifs|co[uû]t|combien|price|prices|pricing|cost|costs|rates?|سعر|اسعار|أسعار|تكلفة|ثمن)\b', re.I)
price_demand = defaultdict(lambda: Counter())
for k in kws:
    if PRICE.search(k['keyword']):
        price_demand[k['cluster']][k['language']] += int(k['volume'] or 0)
PRICING_CLUSTERS = {
    'agence-seo': ['seo'], 'creation-site-web': ['site-web'], 'agence-meta-ads': ['meta-ads'],
    'branding-identite-visuelle': ['branding'], 'agence-e-commerce': ['e-commerce'],
    'gestion-reseaux-sociaux': ['social-media', 'community-management'], 'strategie-digitale': ['marketing-digital'],
    'data-analytics-tracking': ['data'], 'agence-intelligence-artificielle': ['ia'], 'agence-geo': ['geo'],
    'agence-google-ads': ['google-ads'], 'agence-shopify': ['shopify'], 'agence-de-communication': ['communication'],
    'production-video-ugc': ['audiovisuel'],
}
KEEP = {'agence-seo', 'creation-site-web', 'agence-meta-ads', 'branding-identite-visuelle', 'agence-e-commerce', 'gestion-reseaux-sociaux'}
NOINDEX_SLUGS_FR = set(PRICING_CLUSTERS) - KEEP
noindex_ref = set()
pricing_rows = []
for r in rows:
    if r['type'] == 'Page tarif' and r['lang'] == 'fr' and r['audited']:
        slug = r['path'].rsplit('/', 1)[-1]
        if slug in NOINDEX_SLUGS_FR:
            noindex_ref.add(r['ref'])
        cl = PRICING_CLUSTERS.get(slug, [])
        d = Counter()
        for c in cl:
            d.update(price_demand.get(c, {}))
        pricing_rows.append((slug, r['words'], d.get('fr', 0), d.get('en', 0), d.get('ar', 0),
                             'Garder indexée (demande de prix mesurable ; afficher une fourchette dès validation)' if slug in KEEP
                             else 'Noindex temporaire (demande de prix négligeable et aucun prix affiché)',
                             'P1' if slug in KEEP else 'P0'))
# note : l'audiovisuel inclut des requêtes hors cible (photographe de mariage) — demande réelle plus faible que le total


def action(r):
    t, st = r['type'], r['status']
    if r['ref'] in noindex_ref:
        return 'Noindex temporaire de la page tarif (case à ajouter dans le CMS)', 'P0'
    if r['path'] in ('/fr/contact', '/en/contact') or t in ('Page légale',) and r['lang'] == 'fr':
        pass
    if st.startswith('désactivée'):
        return 'Secteur : décider activation / fusion des doublons, enrichir avant activation', 'P1'
    if st.startswith('brouillon'):
        if t == 'Page institutionnelle':
            return 'Fournir les informations réelles (voir AUDIT-COMPLET §6), puis rédiger et publier', 'P1'
        return 'Relire (statut « à relire ») puis publier', 'P1'
    if not r['audited']:
        return 'Non routée / masquée : aucune action SEO tant que la page n\'existe pas', 'P2'
    if r['tech'] and t not in ('Page légale', 'Page système'):
        return 'Corriger : ' + '; '.join(r['tech']), 'P1'
    if r['primarySource'] == 'aucun' and t in ('Service', 'Ville', 'Page locale (service × ville)', 'Secteur', 'Accueil'):
        return 'Déclarer mot-clé principal, secondaires et intention dans le CMS', 'P1'
    if t == 'Page institutionnelle' and r['words'] and r['words'] < 300:
        return 'Ajouter du contenu réel (équipe, méthode, preuves) — pas de remplissage', 'P1'
    if r['tech']:
        return 'Ajuster title / meta (faible enjeu)', 'P2'
    return 'Ajouter date de mise à jour balisée et sources ; suivre dans GSC après mise en ligne', 'P2'


HDR = ['Langue', 'Type', 'URL', 'Titre', 'Statut', 'Indexation visée (production)', 'Mot-clé principal', 'Source du mot-clé',
       'Volume du mot-clé principal (KP, fourchette)', 'Mots-clés secondaires', 'Mots-clés affectés', 'Demande cumulée (KP, médianes)',
       'Potentiel de visibilité', 'Intention', 'Source intention', 'Mots', 'Title', 'Meta description',
       'Conformité technique', 'Points techniques', 'Avertissements QA', 'Données structurées', 'Liens entrants (moteur)',
       'Liens internes dans le contenu', 'FAQ balisées', 'Préparation GEO (/7)', 'Critères GEO manquants', 'Crédibilité',
       'Positionnement réel', 'Contenus proches (similarité)', 'Relecture', 'Action recommandée', 'Priorité']
WID = [7, 20, 44, 34, 20, 20, 30, 22, 16, 40, 10, 12, 16, 18, 16, 8, 40, 50, 16, 34, 26, 26, 10, 10, 8, 10, 40, 24, 14, 36, 11, 46, 8]
TYPE_ORDER = ['Accueil', 'Service', 'Ville', 'Page locale (service × ville)', 'Secteur', 'Page tarif', 'Comparatif',
              'Article commercial', 'Guide', 'Outil gratuit', 'Page institutionnelle', 'Page légale', 'Page système', 'Catégorie blog']
rows.sort(key=lambda r: (TYPE_ORDER.index(r['type']) if r['type'] in TYPE_ORDER else 99, r['path'][:3], r['path']))

wb = Workbook()
ws0 = wb.active
ws0.title = 'Synthèse'
ws = wb.create_sheet('Pages')
ws.append(HDR)
for r in rows:
    a, p = action(r)
    miss = [k for k, v in (r['geo'] or {}).items() if not v]
    ws.append([
        r['lang'], r['type'], r['path'], r['title'], r['status'], r['indexation'], r['primaryKeyword'], r['primarySource'],
        r['primaryVolume'], ', '.join(r['secondary']), r['mappedCount'], r['demand'], r['potential'], r['intent'],
        r['intentSource'], r['words'], r['metaTitle'], r['metaDescription'], r['techStatus'], '; '.join(r['tech']),
        '; '.join(r['warnings']), ', '.join(r['jsonld']), r['inboundLinks'], r['linksInMain'], r['faq'], r['geoScore'],
        '; '.join(miss), '; '.join(r['credibility']), r['realRanking'],
        '; '.join(f"{p_} ({s:.2f})" for p_, s in r['similar']), r['reviewStatus'] or '', a, p,
    ])
n = len(rows) + 1
for c, w in enumerate(WID, 1):
    ws.column_dimensions[get_column_letter(c)].width = w
PF = {'P0': 'F8C9C9', 'P1': 'FFE3B3', 'P2': 'E6E6E6'}
TF = {'conforme': 'D9F2E3', 'à corriger': 'FFF1CC'}
for cell in ws[1]:
    cell.font = Font(name=F, bold=True, color='FFFFFF', size=10)
    cell.fill = PatternFill('solid', fgColor='333498')
    cell.alignment = Alignment(wrap_text=True, vertical='center')
for row in ws.iter_rows(min_row=2):
    for cell in row:
        cell.font = Font(name=F, size=9)
        cell.alignment = Alignment(vertical='top', wrap_text=cell.column in (4, 10, 20, 27, 32))
    if row[32].value in PF:
        row[32].fill = PatternFill('solid', fgColor=PF[row[32].value])
    if row[18].value in TF:
        row[18].fill = PatternFill('solid', fgColor=TF[row[18].value])
ws.freeze_panes = 'D2'
ws.auto_filter.ref = f'A1:{get_column_letter(len(HDR))}{n}'

# Cannibalisation
wc = wb.create_sheet('Cannibalisation')
wc.append(['Type de conflit', 'Mot-clé', 'Langue', 'Pages concernées', 'Lecture', 'Action', 'Priorité'])
for c in S['cannibalisation']:
    pages = c['pages']
    blog = any('/blog/' in p for p in pages[:1])
    home = any(p.startswith(('/ar (', '/fr (', '/en (')) for p in pages)
    if home:
        lec, act, pr = ('Le mot-clé est affecté à l\'accueil dans Mots-clés alors qu\'une page dédiée le cible : erreur de mapping, pas de conflit réel',
                        'Réaffecter le mot-clé à la page dédiée (recalcul du mapping)', 'P1')
    elif blog:
        lec, act, pr = ('Un article cible une requête commerciale que la page service doit porter : risque réel de concurrence interne',
                        'Donner à l\'article un mot-clé informationnel (« comment… », « guide… ») et un lien vers la page service', 'P1')
    else:
        lec, act, pr = ('Deux pages de même niveau ciblent la même requête', 'Choisir la page principale ; différencier l\'autre', 'P1')
    wc.append([c['kind'], c['keyword'], c['lang'], '\n'.join(pages), lec, act, pr])
for i, w in enumerate([30, 34, 7, 70, 60, 55, 8], 1):
    wc.column_dimensions[get_column_letter(i)].width = w

# Tarifs
wt = wb.create_sheet('Pages tarifs')
wt.append(['Page tarif (FR, même décision en EN/AR)', 'Mots', 'Demande « prix » FR (KP)', 'EN', 'AR', 'Recommandation', 'Priorité'])
for pr in sorted(pricing_rows, key=lambda x: x[6]):
    wt.append(list(pr))
wt.append([])
wt.append(['Méthode : somme des médianes des fourchettes Keyword Planner (Maroc, import du 10/12/2026) des requêtes contenant prix / tarif / coût / price / cost / سعر… par famille de service. '
           'L\'audiovisuel inclut des requêtes hors cible (photographe de mariage). Aucune page tarif n\'affiche de prix : « Sur devis ».'])
for i, w in enumerate([40, 8, 18, 8, 8, 78, 8], 1):
    wt.column_dimensions[get_column_letter(i)].width = w

# Demande non couverte
wd = wb.create_sheet('Demande non couverte')
wd.append(['Cas', 'Famille', 'Langue', 'Mots-clés', 'Demande cumulée (KP, médianes)', 'Exemple le plus recherché', 'Fourchette', 'Page concernée', 'Action'])
draft_target = defaultdict(lambda: [0, 0, None])
unm = defaultdict(lambda: [0, 0, None])
for k in kws:
    t = urllib.parse.unquote(k['target_url'] or '')
    v = int(k['volume'] or 0)
    if k['mapping'] == 'missing-page' and t in inv and not inv[t]['statut'].startswith('publi'):
        a = draft_target[(t, k['cluster'], k['language'])]
    elif k['mapping'] == 'unmapped':
        a = unm[(k['cluster'] or '—', k['language'])]
    else:
        continue
    a[0] += 1
    a[1] += v
    if a[2] is None or v > int(a[2]['volume'] or 0):
        a[2] = k
for (t, cl, l), (c, v, ex) in sorted(draft_target.items(), key=lambda i: -i[1][1])[:40]:
    wd.append(['Page en brouillon', cl, l, c, v, ex['keyword'], ex['volume_range'], t, 'Publier le brouillon après relecture'])
for (cl, l), (c, v, ex) in sorted(unm.items(), key=lambda i: -i[1][1])[:30]:
    wd.append(['Non affecté', cl, l, c, v, ex['keyword'], ex['volume_range'], '', 'Vérifier la pertinence (beaucoup de requêtes hors cible) avant toute création de page'])
for i, w in enumerate([18, 20, 7, 10, 16, 40, 14, 44, 60], 1):
    wd.column_dimensions[get_column_letter(i)].width = w

# GEO site
wg = wb.create_sheet('GEO et IA (site)')
G = [
    ('robots.txt (production)', 'OAI-SearchBot, ChatGPT-User, PerplexityBot, Google-Extended, ClaudeBot, Claude-SearchBot autorisés ; GPTBot, CCBot, Applebot-Extended bloqués (entraînement)', 'Conforme', 'Choix assumé : visibilité dans les réponses IA sans contribuer à l\'entraînement. Bingbot / Googlebot autorisés (règle générale).'),
    ('llms.txt', 'Présent (3,5 Ko) : entité, NAP, services, liens', 'Conforme', 'Mettre à jour après chaque publication de service (génération automatique)'),
    ('Entité de marque cohérente (NAP)', 'Raison sociale, adresse Technopark, téléphone, e-mail identiques sur site, llms.txt, JSON-LD Organization', 'Conforme', 'Aligner la fiche Google Business Profile (accès requis)'),
    ('Réponse directe en tête de page', f"{S['summary']['geo_checks_indexable'].get('réponse directe en tête', 0)} / {S['summary']['indexable_target']} pages indexables", 'Conforme', '—'),
    ('FAQ balisées (≥ 3 questions)', f"{S['summary']['geo_checks_indexable'].get('FAQ (≥ 3 questions balisées)', 0)} / {S['summary']['indexable_target']}", 'Partiel', 'Outils, tarifs et pages système n\'en ont pas : normal pour une partie'),
    ('Date de mise à jour balisée (dateModified)', f"{S['summary']['geo_checks_indexable'].get('date de mise à jour balisée', 0)} / {S['summary']['indexable_target']}", 'Absent', 'Ajouter dateModified (WebPage/Service) : signal de fraîcheur pour Google, Bing et les moteurs IA — P1'),
    ('Sources externes citées', f"{S['summary']['geo_checks_indexable'].get('sources externes citées', 0)} / {S['summary']['indexable_target']}", 'Absent', 'Citer des sources officielles (HCP, ANRT, Google, Meta…) dans les guides et pages services — à faire pendant la relecture, sans inventer'),
    ('Mesure de la visibilité IA', '0 observation (API payantes non autorisées)', 'Non mesuré', 'Échantillon manuel mensuel de 20 prompts (gratuit) ou API après accord'),
    ('Positionnement Google / Bing', 'Aucune donnée (site non en ligne, GSC/Bing non connectés)', 'Non mesuré', 'Connecter GSC et Bing Webmaster Tools dès la mise en ligne ; IndexNow pour Bing (P2)'),
]
wg.append(['Critère', 'Constat', 'État', 'Commentaire / action'])
for g in G:
    wg.append(list(g))
for i, w in enumerate([36, 70, 14, 80], 1):
    wg.column_dimensions[get_column_letter(i)].width = w

# Méthode
wm = wb.create_sheet('Méthode')
M = [
    'Périmètre : 528 URL inventoriées (176 par langue) ; 447 auditées en rendu réel (build de production, base de test copie de la base de dev), dont 219 brouillons en aperçu.',
    '81 URL non auditées : 54 catégories de blog vides (non routées), 21 pages tarifs masquées (service en brouillon), 3 Academy (noindex < 3 guides), 3 Observatory (staging uniquement).',
    'Conformité technique : title 30–65 car., meta 110–165 car., canonical = URL, hreflang fr-MA / en / ar-MA / x-default, données structurées attendues par type, erreurs QA.',
    'Potentiel de visibilité : demande cumulée des mots-clés affectés à l\'URL dans Keyword Intelligence (import Keyword Planner, Maroc, 10/12/2026). Les volumes sont des fourchettes ; la demande cumulée additionne les valeurs médianes de fourchette. Élevé ≥ 5 000 · moyen 500–5 000 · faible < 500.',
    'Positionnement réel : NON MESURÉ. Aucune donnée Search Console / Bing / suivi de positions. Aucune position n\'est estimée.',
    'Mot-clé principal : déclaré dans le CMS, sinon « déduit » (mot-clé affecté le plus recherché), sinon « aucun ». Intention : déclarée, sinon celle du mot-clé importé, sinon déduite du type de page.',
    'Préparation GEO (/7) : réponse directe en tête, FAQ balisée, ≥ 3 H2, listes/tableaux, dateModified, sources externes, entité locale. C\'est une préparation, pas une mesure de visibilité dans ChatGPT, Gemini ou Perplexity.',
    'Crédibilité : les pourcentages visibles en QA sont des exemples non vérifiés (masqués en production par le champ verified) ou des exemples de calcul des outils ; ils ne sont pas comptés.',
    'Mapping des mots-clés : 10 922 mots-clés marqués « page manquante » pointent vers une page publiée (défaut de lecture du statut, corrigé le 12/12, recalcul non lancé). L\'audit utilise l\'état réel des URL.',
]
for m in M:
    wm.append([m])
wm.column_dimensions['A'].width = 160
for sh in (wc, wt, wd, wg, wm):
    for i, row in enumerate(sh.iter_rows()):
        for cell in row:
            cell.font = Font(name=F, size=10, bold=(i == 0 and sh is not wm), color='FFFFFF' if (i == 0 and sh is not wm) else '000000')
            cell.alignment = Alignment(wrap_text=True, vertical='top')
            if i == 0 and sh is not wm:
                cell.fill = PatternFill('solid', fgColor='333498')
    sh.freeze_panes = 'A2' if sh is not wm else None

# Synthèse avec formules
ws0['A1'] = 'Hooked Agency — inventaire SEO / GEO (audit du 12/12/2026)'
ws0['A1'].font = Font(name=F, bold=True, size=14, color='0B0B2B')
ws0['A2'] = 'Trois notions séparées : conformité technique · potentiel de visibilité (demande mesurée) · positionnement réel (non mesuré).'
ws0['A2'].font = Font(name=F, size=10, italic=True)
L = [
    ('Périmètre', None),
    ('URL inventoriées', f'=COUNTA(Pages!C2:C{n})'),
    ('URL auditées (rendu réel)', f'=COUNTA(Pages!C2:C{n})-COUNTIF(Pages!S2:S{n},"non audité*")'),
    ('URL indexables visées en production', f'=COUNTIF(Pages!F2:F{n},"index")'),
    ('Conformité technique (URL indexables)', None),
    ('Conformes', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!S2:S{n},"conforme")'),
    ('À corriger', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!S2:S{n},"à corriger")'),
    ('Potentiel de visibilité (URL indexables)', None),
    ('Élevé', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!M2:M{n},"élevé")'),
    ('Moyen', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!M2:M{n},"moyen")'),
    ('Faible', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!M2:M{n},"faible")'),
    ('Non mesuré (aucun mot-clé affecté)', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!M2:M{n},"non mesuré*")'),
    ('Non applicable (légal, système)', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!M2:M{n},"non applicable")'),
    ('Mot-clé principal (URL indexables)', None),
    ('Déclaré dans le CMS', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!H2:H{n},"déclaré*")'),
    ('Déduit du mapping', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!H2:H{n},"déduit*")'),
    ('Aucun', f'=COUNTIFS(Pages!F2:F{n},"index",Pages!H2:H{n},"aucun")'),
    ('Préparation GEO (URL indexables)', None),
    ('Score moyen /7', f'=ROUND(AVERAGEIFS(Pages!Z2:Z{n},Pages!F2:F{n},"index"),1)'),
    ('Positionnement réel', None),
    ('URL avec position mesurée', f'=COUNTIF(Pages!AC2:AC{n},"<>non mesuré")'),
    ('Actions', None),
    ('P0', f'=COUNTIF(Pages!AG2:AG{n},"P0")'),
    ('P1', f'=COUNTIF(Pages!AG2:AG{n},"P1")'),
    ('P2', f'=COUNTIF(Pages!AG2:AG{n},"P2")'),
    ('Conflits de cannibalisation détectés', f'=COUNTA(Cannibalisation!A2:A{len(S["cannibalisation"]) + 1})'),
]
for i, (k, v) in enumerate(L, start=4):
    ws0.cell(i, 1, k).font = Font(name=F, size=10, bold=v is None)
    if v is None:
        ws0.cell(i, 1).fill = PatternFill('solid', fgColor='EDE9FF')
        ws0.cell(i, 2).fill = PatternFill('solid', fgColor='EDE9FF')
    else:
        ws0.cell(i, 2, v).font = Font(name=F, size=10)
ws0.column_dimensions['A'].width = 44
ws0.column_dimensions['B'].width = 16
wb.save('reports/audit/INVENTAIRE-SEO-GEO.xlsx')
print('OK', n - 1, 'URL')
