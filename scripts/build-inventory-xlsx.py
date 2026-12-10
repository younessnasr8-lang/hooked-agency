"""Construit l'inventaire Excel à partir de reports/inventory/inventory.json, reports/qa-seo.json et
reports/commercial-value.json. Usage : python3 scripts/build-inventory-xlsx.py"""
import json
from collections import Counter, defaultdict
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.formatting.rule import CellIsRule, FormulaRule

INV = json.load(open('reports/inventory/inventory.json'))
QA = json.load(open('reports/qa-seo.json'))
CV = json.load(open('reports/commercial-value.json'))
qa = {r['path']: r for r in QA['results']}
OUT = 'reports/inventory/Hooked-Agency-Inventaire-2026-12-10.xlsx'

F = 'Arial'
BLUE = '333498'; MID = '0B0B2B'; LAV = 'EDE9FF'; ICE = 'F7F8FC'
H_FONT = Font(name=F, bold=True, color='FFFFFF', size=10)
H_FILL = PatternFill('solid', fgColor=BLUE)
BODY = Font(name=F, size=10)
TITLE = Font(name=F, bold=True, size=14, color=MID)
SUB = Font(name=F, size=10, italic=True, color='555555')
thin = Side(style='thin', color='D0D0E0')
GREEN = PatternFill('solid', fgColor='DCF5E3'); AMBER = PatternFill('solid', fgColor='FFF1D6')
RED = PatternFill('solid', fgColor='FBE0E0'); GREY = PatternFill('solid', fgColor='EEEEEE'); VIOLET = PatternFill('solid', fgColor=LAV)

wb = Workbook()
used_tables = set()


def sheet(name, title, note, headers, rows, widths=None, table=True):
    ws = wb.create_sheet(name)
    ws['A1'] = title; ws['A1'].font = TITLE
    ws['A2'] = note; ws['A2'].font = SUB
    r0 = 4
    for j, h in enumerate(headers, 1):
        c = ws.cell(r0, j, h); c.font = H_FONT; c.fill = H_FILL
        c.alignment = Alignment(vertical='center', wrap_text=True)
    for i, row in enumerate(rows, r0 + 1):
        for j, v in enumerate(row, 1):
            c = ws.cell(i, j, v); c.font = BODY
            c.alignment = Alignment(vertical='top', wrap_text=isinstance(v, str) and len(v) > 40)
    for j, w in enumerate(widths or [18] * len(headers), 1):
        ws.column_dimensions[get_column_letter(j)].width = w
    ws.freeze_panes = ws.cell(r0 + 1, 1)
    if table and rows:
        ref = f'A{r0}:{get_column_letter(len(headers))}{r0 + len(rows)}'
        tname = ''.join(ch for ch in name if ch.isalnum())[:20] or 'T'
        while tname in used_tables: tname += 'x'
        used_tables.add(tname)
        t = Table(displayName=tname, ref=ref)
        t.tableStyleInfo = TableStyleInfo(name='TableStyleLight9', showRowStripes=True)
        ws.add_table(t)
    ws.sheet_view.showGridLines = False
    return ws


def status_colors(ws, col, first, last):
    rng = f'{col}{first}:{col}{last}'
    for txt, fill in [('publiée', GREEN), ('Terminé', GREEN), ('Opérationnel', GREEN), ('brouillon', AMBER),
                      ('À valider', AMBER), ('Partiel', AMBER), ('Manquant', RED), ('Bloqué', RED),
                      ('masquée', GREY), ('désactivée', GREY), ('staging', VIOLET)]:
        ws.conditional_formatting.add(rng, FormulaRule(formula=[f'ISNUMBER(SEARCH("{txt}",{col}{first}))'], fill=fill))


# ------------------------------------------------------------------ Pages
urls = INV['urls']
page_rows = []
for u in urls:
    q = qa.get(u['path'])
    page_rows.append([
        u['path'], u['lang'].upper(), u['type'], u['titre'], u['statut'], u['indexation'],
        'oui' if q else 'non', q.get('title', '') if q else '', len(q.get('title', '')) if q else None,
        len(q.get('description', '')) if q else None, q.get('words') if q else None,
        '; '.join(q['issues']) if q and q['issues'] else '', '; '.join(q['warnings']) if q and q['warnings'] else '',
        u['illustration'], u['ref'],
    ])
order = ['Accueil', 'Page système', 'Page institutionnelle', 'Page légale', 'Service', 'Page tarif', 'Ville',
         'Page locale (service × ville)', 'Secteur', 'Comparatif', 'Article commercial', 'Guide', 'Catégorie blog', 'Outil gratuit']
page_rows.sort(key=lambda r: (order.index(r[2]), r[1] != 'FR', r[1], r[0]))
ws_p = sheet('Pages', f'Inventaire des URL — {len(urls)} URL (FR/EN/AR)',
             f'Source : CMS (brouillons inclus) + code. Colonne « Dans le QA » = périmètre du contrôle SEO du {QA["summary"]["checkedAt"][:16].replace("T", " ")} UTC ({QA["summary"]["pages"]} pages). Indexation : intention en production ; le staging est entièrement en noindex.',
             ['URL', 'Langue', 'Type', 'Titre (CMS)', 'Statut', 'Indexation prévue', 'Dans le QA', 'Title rendu', 'Long. title',
              'Long. meta', 'Mots', 'Erreurs QA', 'Avertissements QA', 'Illustration', 'Réf. CMS'],
             page_rows, [46, 7, 22, 40, 26, 24, 9, 44, 8, 8, 7, 30, 34, 22, 18])
N_P = len(page_rows) + 4
status_colors(ws_p, 'E', 5, N_P)

# ------------------------------------------------------------------ Services
svc = INV['services']
locals_by_svc = defaultdict(list)
for x in INV['locals']: locals_by_svc[x['service']].append(x)
sect_by_svc = defaultdict(list)
for s in INV['sectors']:
    for sid in s['recommendedServices']: sect_by_svc[sid].append(s['slug'].replace('marketing-digital-', ''))
CAT = {'strategy': 'Marketing et stratégie', 'seo': 'Référencement et visibilité', 'ads': 'Publicité digitale',
       'social': 'Réseaux sociaux', 'web': 'Développement web', 'brand': 'Branding et audiovisuel', 'ai': 'IA et technologie'}
svc_rows = []
for s in sorted(svc, key=lambda s: (s['status'] != 'published', s['id'])):
    lp = locals_by_svc[s['id']]
    svc_rows.append([
        s['id'], s['title']['fr'], s['title']['en'], s['title']['ar'], CAT.get(s['category'], s['category']),
        'publiée' if s['status'] == 'published' else 'brouillon', f"/fr/{s['slug']['fr']}", f"/en/{s['slug']['en']}", f"/ar/{s['slug']['ar']}",
        len(s['subServices']), s['deliverables'], s['methodology'], s['faqs'],
        'oui' if s['hasPricingPage'] else 'non', sum(1 for x in lp if x['status'] == 'published'),
        sum(1 for x in lp if x['status'] != 'published'), ', '.join(sect_by_svc[s['id']]) or '—',
        'Nouvelle expertise (10/12) — brouillon à valider' if s['id'] == 123 else '',
    ])
ws_s = sheet('Services', f'Services — {len(svc)} au total : {sum(1 for s in svc if s["status"] == "published")} publiés, {sum(1 for s in svc if s["status"] != "published")} brouillons',
             'Le décompte « 14 publiés / 8 brouillons » cité dans la demande ne correspond pas à la base : 15 publiés et 7 brouillons avant ajout de Growth marketing (23e service, brouillon).',
             ['ID', 'Nom FR', 'Nom EN', 'Nom AR', 'Catégorie', 'Statut', 'URL FR', 'URL EN', 'URL AR', 'Sous-services', 'Livrables', 'Étapes méthode',
              'FAQ propres', 'Page tarif', 'Pages locales publiées', 'Pages locales brouillon', 'Secteurs liés', 'Note'],
             svc_rows, [6, 30, 28, 26, 22, 11, 32, 32, 32, 10, 9, 9, 8, 9, 10, 10, 40, 30])
status_colors(ws_s, 'F', 5, len(svc_rows) + 4)

# ------------------------------------------------------------------ Sous-services
title_of = {s['id']: s['title']['fr'] for s in svc}
slug_of = {s['id']: s['slug']['fr'] for s in svc}
sub_rows = []
for s in sorted(svc, key=lambda s: s['id']):
    for x in s['subServices']:
        sub_rows.append([s['title']['fr'], 'publiée' if s['status'] == 'published' else 'brouillon', x['title'], 'Existant',
                         f"/fr/{slug_of[x['page']]}" if x['page'] else '— (section de la page)', ''])
MISSING = {
    101: [('Audit marketing digital', 'Porte d’entrée du diagnostic'), ('Plan marketing annuel', ''), ('Personas et parcours client', ''), ('Benchmark concurrentiel', ''), ('Plan média', '→ /fr/publicite-digitale')],
    114: [('Stratégie de communication', ''), ('Relations presse', 'Demande KP observée (FR/EN)'), ('Communication corporate et institutionnelle', ''), ('Supports print et PLV', ''), ('Campagnes 360°', '→ /fr/accompagnement-marketing-360')],
    102: [('Google Ads', '→ /fr/agence-google-ads'), ('Meta Ads', '→ /fr/agence-meta-ads'), ('TikTok Ads', '→ /fr/agence-tiktok-ads (brouillon)'), ('LinkedIn Ads', '→ /fr/agence-linkedin-ads (brouillon)'), ('Display et YouTube', ''), ('Retargeting', '')],
    111: [('Facebook Ads', ''), ('Instagram Ads', ''), ('Lead Ads (formulaires instantanés)', ''), ('Catalogue et Advantage+ Shopping', ''), ('Publicités Click-to-WhatsApp', 'Usage très répandu au Maroc'), ('Conversions API', '→ /fr/data-analytics-tracking')],
    104: [('Stratégie social media', ''), ('Community management', '→ /fr/community-management (brouillon)'), ('Création de contenus', '→ /fr/production-video-ugc'), ('Social Ads', '→ /fr/agence-meta-ads'), ('Influence', '→ /fr/marketing-influence (brouillon)'), ('Reporting social', '')],
    112: [('Création de boutique Shopify', ''), ('Migration vers Shopify', ''), ('Thème sur mesure', ''), ('Paiement et livraison au Maroc', 'CMI, paiement à la livraison, transporteurs'), ('SEO Shopify', '→ /fr/agence-seo'), ('Maintenance Shopify', '')],
    106: [('Vidéo corporate', ''), ('Reels et TikTok', ''), ('Vidéos UGC', ''), ('Motion design', ''), ('Photo produit', 'Guide « photos professionnelles » en brouillon')],
    113: [('Création de logo', 'Forte demande KP FR/AR (souvent orientée particuliers)'), ('Charte graphique', ''), ('Naming', ''), ('Plateforme de marque', ''), ('Refonte de marque', '')],
    107: [('Audit de tracking', ''), ('GA4 et Google Tag Manager', ''), ('Conversions côté serveur (CAPI, Enhanced Conversions)', ''), ('Tableaux de bord Looker Studio', ''), ('Attribution et conversions hors ligne', '')],
}
for sid, items in MISSING.items():
    for t, n in items:
        sub_rows.append([title_of[sid], 'publiée' if next(s for s in svc if s['id'] == sid)['status'] == 'published' else 'brouillon', t, 'Manquant — proposé, à valider', '', n])
ws_ss = sheet('Sous-services', f'Sous-services — {sum(1 for r in sub_rows if r[3] == "Existant")} existants sur {sum(1 for s in svc if s["subServices"])} services ; {len(MISSING)} services sans sous-services',
              'Existant = saisi dans le CMS (FR/EN/AR identiques en nombre). Manquant = proposition éditoriale Hooked, non créée, à valider. Aucune page n’est créée par sous-service.',
              ['Service', 'Statut service', 'Sous-service', 'État', 'Page liée', 'Note'], sub_rows, [30, 12, 42, 26, 36, 46])
status_colors(ws_ss, 'D', 5, len(sub_rows) + 4)
ws_ss.conditional_formatting.add(f'D5:D{len(sub_rows) + 4}', FormulaRule(formula=['ISNUMBER(SEARCH("Existant",D5))'], fill=GREEN))

# ------------------------------------------------------------------ Matrice services × villes
cities = [c for c in CV['cities']]
cell_by = {(r['serviceId'], r['ville']): r for r in CV['cityRows']}
ord_ids = [s['id'] for s in sorted(svc, key=lambda s: (s['status'] != 'published', s['id']))]
mx_rows = []
for sid in ord_ids:
    row = [title_of[sid], 'publiée' if next(s for s in svc if s['id'] == sid)['status'] == 'published' else 'brouillon']
    for c in cities:
        r = cell_by.get((sid, c['key']))
        if not r: row.append('—'); continue
        p = r['page']
        tag = 'PAGE publiée' if p.startswith('publiée') else 'PAGE brouillon' if p.startswith('brouillon') else r['recommandation'][:1]
        row.append(f"{tag} · {r['score']}/15")
    mx_rows.append(row)
ws_m = sheet('Matrice services×villes', 'Matrice services × villes (23 × 7)',
             'Cellule = page existante (publiée / brouillon) ou niveau d’opportunité A–D, puis score /15. A = page dédiée si contenu local réel ; B = section + FAQ GEO ; C = FAQ GEO ; D = rien. « — » = service hors barème. Fès : aucune page ville. Détail et barème : onglet « Opp. villes ».',
             ['Service', 'Statut'] + [c['key'].capitalize() for c in cities], mx_rows, [30, 11] + [17] * len(cities), table=False)
last = len(mx_rows) + 4
rng = f'C5:{get_column_letter(2 + len(cities))}{last}'
for txt, fill in [('PAGE publiée', GREEN), ('PAGE brouillon', AMBER), ('A ·', VIOLET), ('B ·', PatternFill('solid', fgColor='E3E0FA')), ('C ·', PatternFill('solid', fgColor='F3F2FC'))]:
    ws_m.conditional_formatting.add(rng, FormulaRule(formula=[f'ISNUMBER(SEARCH("{txt}",C5))'], fill=fill))
for row in ws_m.iter_rows(min_row=4, max_row=last):
    for c in row: c.border = Border(top=thin, bottom=thin, left=thin, right=thin)

city_rows = [[r['service'], r['serviceStatus'], r['ville'], r['kw'], r['kw100'], r['kw10'], r['commerciaux'], r['emploiFormation'],
              r['cpcMedianMAD'], r['cpcSource'], r['promptsGeo'], r['promptsMeilleure'], r['demande'], r['intention'], r['cpc'], r['leads'],
              r['poidsVille'], r['geo'], r['score'], r['page'], r['recommandation'], r['exemples']]
             for r in sorted(CV['cityRows'], key=lambda r: -r['score'])]
ws_ov = sheet('Opp. villes', 'Opportunités service × ville — au-delà du volume',
              f'Barème /15 : demande KP 0–3 · part d’intention commerciale 0–2 (requêtes emploi/formation exclues) · valeur CPC 0–2 (enchère haut de page médiane vs médiane globale {CV["allCpcMedian"]} MAD ; ≥ 3 enchères requises) · potentiel de leads 1–3 et poids de la ville 1–3 (hypothèses qualitatives Hooked, à valider) · GEO 0–2 (prompts IA suivis ; aucun relevé IA encore disponible).',
              ['Service', 'Statut service', 'Ville', 'Mots-clés', '≥100/mois', '10–100', 'Commerciaux', 'Emploi/formation', 'CPC médian (MAD)', 'Source CPC',
               'Prompts GEO', 'Prompts « meilleure »', 'Pts demande', 'Pts intention', 'Pts CPC', 'Pts leads', 'Pts ville', 'Pts GEO', 'Score /15', 'Page', 'Recommandation', 'Exemples KP'],
              city_rows, [26, 11, 12, 9, 9, 8, 10, 10, 10, 14, 9, 10, 8, 8, 7, 7, 7, 7, 8, 38, 40, 60])
for r in range(5, len(city_rows) + 5):
    ws_ov[f'S{r}'] = f'=SUM(M{r}:R{r})'

# ------------------------------------------------------------------ Matrice services × secteurs
sectors = CV['sectors']
sec_rel = {(sid, s['slug'].replace('marketing-digital-', '')): True for s in INV['sectors'] for sid in s['recommendedServices']}
key_to_slug = {'immobilier': 'immobilier-btp', 'sante': 'sante-beaute', 'b2b': 'services-b2b', 'tourisme': 'hotellerie-tourisme',
               'automobile': 'automobile', 'retail': 'retail-ecommerce', 'education': 'education-formation', 'restauration': 'restauration'}
sx = {(r['serviceId'], r['secteur']): r for r in CV['sectorRows']}
ms_rows = []
for sid in ord_ids:
    row = [title_of[sid], 'publiée' if next(s for s in svc if s['id'] == sid)['status'] == 'published' else 'brouillon']
    for x in sectors:
        r = sx.get((sid, x['key']))
        linked = sec_rel.get((sid, key_to_slug[x['key']]))
        lab = ('✓ lié · ' if linked else '') + (f"{r['recommandation'][:1]} · {r['score']}/15" if r else '—')
        row.append(lab)
    ms_rows.append(row)
ws_ms = sheet('Matrice services×secteurs', 'Matrice services × secteurs (23 × 8)',
              '« ✓ lié » = service recommandé sur la page secteur dans le CMS. Les 8 pages secteurs sont désactivées (aperçu seulement). Niveau A–D et score /15 : onglet « Opp. secteurs ».',
              ['Service', 'Statut'] + [x['key'].capitalize() for x in sectors], ms_rows, [30, 11] + [17] * len(sectors), table=False)
last = len(ms_rows) + 4
rng = f'C5:{get_column_letter(2 + len(sectors))}{last}'
for txt, fill in [('A ·', VIOLET), ('B ·', PatternFill('solid', fgColor='E3E0FA')), ('✓', GREEN)]:
    ws_ms.conditional_formatting.add(rng, FormulaRule(formula=[f'ISNUMBER(SEARCH("{txt}",C5))'], fill=fill))
for row in ws_ms.iter_rows(min_row=4, max_row=last):
    for c in row: c.border = Border(top=thin, bottom=thin, left=thin, right=thin)

sec_rows = [[r['service'], r['secteur'], r['kw'], r['kw100'], r['kw10'], r['commerciaux'], r['langues'], r['cpcMedianMAD'], r['promptsGeoSecteur'],
             r['demande'], r['intention'], r['cpc'], r['leads'], r['valeurSecteur'], r['geo'], r['score'], r['recommandation'], r['exemples']]
            for r in sorted(CV['sectorRows'], key=lambda r: -r['score'])]
ws_os = sheet('Opp. secteurs', 'Opportunités service × secteur — au-delà du volume',
              'Même barème que les villes ; « valeur secteur » 1–3 = panier et récurrence typiques du secteur (hypothèse qualitative Hooked, à valider).',
              ['Service', 'Secteur', 'Mots-clés', '≥100/mois', '10–100', 'Commerciaux', 'Langues', 'CPC médian (MAD)', 'Prompts GEO secteur',
               'Pts demande', 'Pts intention', 'Pts CPC', 'Pts leads', 'Pts secteur', 'Pts GEO', 'Score /15', 'Recommandation', 'Exemples KP'],
              sec_rows, [26, 13, 9, 9, 8, 10, 9, 10, 10, 8, 8, 7, 7, 8, 7, 8, 48, 60])
for r in range(5, len(sec_rows) + 5):
    ws_os[f'P{r}'] = f'=SUM(J{r}:O{r})'

svc_opp = [[r['service'], r['statut'], r['kw'], r['kwFr'], r['kwEn'], r['kwAr'], r['kw100'], r['commerciaux'], r['emploiFormation'],
            r['cpcMedianMAD'], r['cpcN'], r['promptsGeo'], r['potentielLeads'], r['justification']] for r in CV['svcRows']]
sheet('Opp. services', 'Demande et valeur par service (toutes villes)',
      'Mots-clés Keyword Planner qualifiés (fourchettes Maroc). CPC = enchère haut de page médiane (MAD), affichée seulement si ≥ 3 enchères disponibles.',
      ['Service', 'Statut', 'Mots-clés', 'FR', 'EN', 'AR', '≥100/mois', 'Commerciaux', 'Emploi/formation', 'CPC médian (MAD)', 'Nb enchères', 'Prompts GEO', 'Potentiel leads (1–3)', 'Justification (hypothèse)'],
      svc_opp, [28, 11, 9, 7, 7, 7, 9, 10, 10, 10, 9, 9, 10, 60])

# ------------------------------------------------------------------ Guides et comparatifs
pw = lambda p: (qa.get(p) or {}).get('words')
g_rows = []
for p in sorted(INV['posts'], key=lambda p: (p['kind'] != 'commercial', p['id'])):
    g_rows.append([p['kind'] == 'guide' and 'Guide' or 'Article commercial', p['title'], 'brouillon' if p['status'] != 'published' else 'publiée',
                   f"/fr/blog/{p['slug']['fr']}", f"/en/blog/{p['slug']['en']}", f"/ar/blog/{p['slug']['ar']}",
                   pw(f"/fr/blog/{p['slug']['fr']}"), pw(f"/en/blog/{p['slug']['en']}"), pw(f"/ar/blog/{p['slug']['ar']}")])
for p in [p for p in INV['pages'] if p['type'] == 'comparison']:
    g_rows.append(['Comparatif', p['title'], 'brouillon' if p['status'] != 'published' else 'publiée', f"/fr/{p['slug']['fr']}",
                   f"/en/{p['slug']['en']}", f"/ar/{p['slug']['ar']}", pw(f"/fr/{p['slug']['fr']}"), pw(f"/en/{p['slug']['en']}"), pw(f"/ar/{p['slug']['ar']}")])
c = Counter(r[0] for r in g_rows)
ws_g = sheet('Guides et comparatifs', f"Contenus éditoriaux — {c['Guide']} guides, {c['Comparatif']} comparatifs, {c['Article commercial']} articles commerciaux (× 3 langues)",
             'Tous en brouillon. Mots = texte principal rendu (QA). Le comparatif « choisir une agence SEO » doit être publié avec l’article « comment choisir une agence marketing digital ».',
             ['Type', 'Titre FR', 'Statut', 'URL FR', 'URL EN', 'URL AR', 'Mots FR', 'Mots EN', 'Mots AR'], g_rows, [16, 60, 11, 50, 50, 50, 8, 8, 8])
status_colors(ws_g, 'C', 5, len(g_rows) + 4)

# ------------------------------------------------------------------ Outils
FUNCS = {'ads-budget': 'adsBudget : clics = leads ÷ taux de conversion ; budget = clics × CPC', 'roas': 'roas : ROAS = CA ÷ dépense ; ROI = (marge − dépense) ÷ dépense',
         'cpa-target': 'cpaTarget : coût par lead maximal = panier × marge × taux de closing', 'utm': 'buildUtm : URL + paramètres UTM (refuse les URL non http/https)',
         'serp-preview': 'lengthStatus / SERP_LIMITS : longueur title / meta vs limites d’affichage', 'hreflang': 'Générateur de balises hreflang + x-default',
         'faq-schema': 'Générateur JSON-LD FAQPage', 'local-schema': 'Générateur JSON-LD LocalBusiness', 'whatsapp-link': 'whatsappLink : lien wa.me (8–15 chiffres) + message encodé',
         'conversion-rate': 'conversion : taux = conversions ÷ visites', 'keyword-density': 'density : nombre de mots, occurrences, densité %',
         'robots-txt': 'Générateur robots.txt (dont robots IA)', 'llms-txt': 'Générateur llms.txt', 'engagement-rate': 'engagement : (interactions ÷ portée ou abonnés) × 100',
         'clv': 'clv : valeur vie client = panier × fréquence × durée × marge', 'geo-checklist': 'geoScore : score de préparation GEO sur check-list'}
CATT = {'ads': 'Publicité', 'seo': 'SEO', 'geo': 'GEO', 'social': 'Réseaux sociaux', 'business': 'Business'}
t_rows = [[t['fr']['title'], CATT[t['category']], t['fr']['description'], FUNCS.get(t['key'], ''), f"/fr/outils/{t['fr']['slug']}",
           f"/en/tools/{t['enSlug']}", f"/ar/ادوات/{t['arSlug']}", f"/fr/{slug_of_svc}" if (slug_of_svc := t.get('service')) else '—',
           'publiée', 'Calcul dans le navigateur, aucune donnée collectée']
          for t in INV['tools']]
ws_t = sheet('Outils gratuits', '16 outils gratuits FR/EN/AR (+ hub /fr/outils)',
             'Tous publiés en staging. 12 tests unitaires couvrent les calculs (entrées invalides et division par zéro → « — »). Aucun chiffre de référence inventé : l’utilisateur saisit ses données.',
             ['Outil', 'Catégorie', 'Description', 'Fonction / calcul', 'URL FR', 'URL EN', 'URL AR', 'Service lié', 'Statut', 'Données'], t_rows,
             [34, 14, 60, 50, 44, 44, 40, 30, 10, 30])

# ------------------------------------------------------------------ Modules du dashboard
cnt = INV['counts']
MODS = [
    ('Tableau de bord « Readiness » (accueil admin)', 'Opérationnel', 'Points bloquants : relecture par langue, téléphone, logos, équipe, tarifs, preuves, photos, mots-clés, prompts', '/admin'),
    ('SEO & GEO Intelligence', 'Opérationnel', 'KPI contenus, mots-clés, opportunités, maillage, état des 15 connecteurs', '/admin/intelligence'),
    ('Connecteurs GSC / GA4 / Bing / PageSpeed', 'Bloqué', 'Code prêt ; accès et staging en ligne requis (0 import Search Console, 0 audit PSI)', '/admin/intelligence'),
    ('Connecteurs payants (Ahrefs, Semrush, DataForSEO, API IA)', 'Bloqué', 'En attente d’autorisation de dépense (GEO_API_ENABLED)', '/admin/intelligence'),
    ('Keyword Intelligence (import Keyword Planner)', 'Opérationnel', f"{cnt['keywords']} mots-clés importés et classés", '/admin/collections/keywords'),
    ('Opportunity Engine', 'Opérationnel', f"{cnt['seo-opportunities']} opportunités avec briefs", '/admin/collections/seo-opportunities'),
    ('Suivi GEO : prompts IA', 'Partiel', f"{cnt['ai-prompts']} prompts suivis ; {cnt['ai-observations']} relevé IA (manuel ou API à lancer)", '/admin/collections/ai-prompts'),
    ('Veille concurrentielle', 'Opérationnel', f"{cnt['competitors']} concurrents, {cnt['competitor-observations']} observations", '/admin/collections/competitors'),
    ('Moteur de maillage interne', 'Opérationnel', f"{cnt['internal-links']} liens gérés (auto / suggéré / manuel), analyse orphelines et liens cassés", '/admin/collections/internal-links'),
    ('CRM : leads, pipeline, score, attribution', 'Opérationnel', f"{cnt['leads']} leads = tests E2E (e2e@example.com) à purger avant production", '/admin/collections/leads'),
    ('CRM : tâches et relances', 'Partiel', f"{cnt['lead-tasks']} tâche ; relances automatiques en attente du webhook", '/admin/collections/lead-tasks'),
    ('CRM : dépenses Ads et rapport ROI', 'Partiel', f"{cnt['ad-spend']} saisie ; fonctionne dès les premières dépenses saisies", '/admin/collections/ad-spend'),
    ('E-mails automatiques (accusé, notification)', 'Bloqué', 'SMTP ou service d’envoi à autoriser', '—'),
    ('Page Builder + modèles', 'Opérationnel', f"18 blocs, {cnt['page-templates']} modèles, duplication, aperçu live, versions", '/admin/collections/pages'),
    ('FAQ centrales', 'Opérationnel', f"{cnt['faqs']} FAQ × 3 langues", '/admin/collections/faqs'),
    ('Blog Hooked Insights', 'Opérationnel', f"{cnt['post-categories']} catégories ; 27 articles en brouillon", '/admin/collections/posts'),
    ('Offres tarifaires', 'À valider', f"{cnt['pricing-offers']} offre : grille à valider (« Sur devis » affiché)", '/admin/collections/pricing-offers'),
    ('Preuves : clients, études de cas, témoignages, avis', 'À valider', f"{cnt['clients']} clients, {cnt['case-studies']} études de cas non vérifiés ; {cnt['testimonials']} témoignage ; {cnt['reviews']} avis", '/admin/collections/clients'),
    ('Équipe (experts)', 'À valider', f"{cnt['experts']} profils à confirmer", '/admin/collections/experts'),
    ('Médiathèque', 'Manquant', f"{cnt['media']} image : aucune photo ni illustration personnalisée", '/admin/collections/media'),
    ('Redirections', 'Opérationnel', f"{cnt['redirects']} redirection (aucune nécessaire pour l’instant)", '/admin/collections/redirects'),
    ('Utilisateurs et rôles', 'Opérationnel', f"7 rôles ; {cnt['users']} comptes (admin + QA)", '/admin/collections/users'),
    ('Paramètres du site (NAP, tracking, robots IA)', 'Partiel', 'IDs GTM / GA4 / Ads / Pixel / CAPI à fournir', '/admin/globals/site-settings'),
    ('Garde anti-dépublication', 'Opérationnel', 'Bloque la perte d’une page publiée ; vérification npm run check:published', '—'),
    ('Mot de passe oublié', 'Bloqué', 'Pas d’adaptateur e-mail (écrit en console)', '/admin/forgot'),
]
ws_d = sheet('Modules dashboard', 'Modules de Hooked OS (admin)', 'Statut vérifié dans le code et la base le 10/12/2026. Les liens supposent le staging : https://staging.hookeddigitalagency.com',
             ['Module', 'Statut', 'Détail / données réelles', 'Chemin admin'], [list(m) for m in MODS], [46, 14, 80, 40])
status_colors(ws_d, 'B', 5, len(MODS) + 4)

# ------------------------------------------------------------------ Illustrations
ill = Counter((u['type'], u['illustration']) for u in urls)
types = sorted({u['type'] for u in urls}, key=lambda t: order.index(t))
i_rows = [[t, sum(v for (tt, i), v in ill.items() if tt == t), ill.get((t, 'image CMS'), 0),
           sum(v for (tt, i), v in ill.items() if tt == t and i != 'image CMS'),
           'Interface de l’outil' if t == 'Outil gratuit' else 'Composition de marque générique (dégradé + ruban)'] for t in types]
ws_i = sheet('Illustrations', 'Illustrations personnalisées : 0 page sur ' + str(len(urls)),
             'La médiathèque est vide (0 image). Toutes les pages utilisent le visuel de marque générique (HeroVisual) ou l’interface de l’outil. Détail par URL : onglet « Pages », colonne « Illustration ».',
             ['Type de page', 'URL', 'Avec illustration personnalisée', 'Sans', 'Visuel actuel'], i_rows, [30, 8, 16, 8, 50])
n = len(i_rows) + 4
ws_i[f'A{n + 1}'] = 'Total'; ws_i[f'A{n + 1}'].font = Font(name=F, bold=True)
for col in 'BCD':
    ws_i[f'{col}{n + 1}'] = f'=SUM({col}5:{col}{n})'; ws_i[f'{col}{n + 1}'].font = Font(name=F, bold=True)

# ------------------------------------------------------------------ Avancement
AV = [
    ('Socle', 'Next.js 16 + Payload 3 + PostgreSQL, TypeScript strict, FR/EN/AR + RTL', 'Terminé', ''),
    ('Socle', 'Design system, templates (accueil, service, ville, local, secteur, tarif, outil, blog, Page Builder)', 'Terminé', ''),
    ('Socle', 'SEO technique : metadata, canonical, hreflang, sitemaps segmentés, robots + robots IA, llms.txt, JSON-LD', 'Terminé', 'QA : 0 erreur sur les pages publiées'),
    ('Socle', 'Consentement (Consent Mode v2), tracking GTM/GA4/Ads/Pixel/CAPI', 'Partiel', 'Code prêt ; IDs à fournir'),
    ('Socle', 'Déploiement VPS (durcissement, sauvegardes, rollback, healthz)', 'Bloqué', 'Accès VPS ; reporté à la fin (décision client)'),
    ('Contenus', 'Page d’accueil FR/EN/AR', 'Terminé', 'Formulations « technologies » à confirmer'),
    ('Contenus', '15 services publiés (staging)', 'Terminé', ''),
    ('Contenus', '8 services en brouillon (7 + Growth marketing)', 'À valider', ''),
    ('Contenus', 'Sous-services pour 9 services', 'Manquant', 'Propositions dans l’onglet Sous-services'),
    ('Contenus', '6 villes + 11 pages locales publiées', 'Terminé', ''),
    ('Contenus', '5 pages locales P2', 'À valider', 'Case « Contenu local vérifié » requise'),
    ('Contenus', '8 pages secteurs', 'À valider', 'Désactivées ; priorité santé, immobilier, B2B, retail'),
    ('Contenus', '25 guides + 2 articles commerciaux', 'À valider', ''),
    ('Contenus', '9 comparatifs', 'À valider', 'Publier avec l’article « choisir une agence »'),
    ('Contenus', '19 pages tarifs publiées « Sur devis » (+1 Growth en attente)', 'À valider', 'Montants à valider'),
    ('Contenus', 'Pages institutionnelles (5 brouillons : équipe, références, réalisations, études de cas, grille tarifaire)', 'À valider', 'Accords clients et équipe'),
    ('Contenus', 'Pages légales (4)', 'À valider', 'Relecture juridique, CNDP'),
    ('Contenus', 'Textes d’accueil, outils, extras tarifs, Academy, libellés UI éditables dans le CMS', 'Manquant', 'Encore dans le code'),
    ('Contenus', 'Illustrations / photos personnalisées', 'Manquant', '0 image en médiathèque'),
    ('Outils', '16 outils gratuits + tests unitaires', 'Terminé', ''),
    ('Outils', 'Hooked Academy (5 parcours)', 'Partiel', 'noindex tant que < 3 guides publiés'),
    ('Outils', 'Hooked Observatory', 'À valider', 'OBSERVATORY_PUBLIC'),
    ('Dashboard', 'CRM (pipeline, score, attribution, rapport)', 'Terminé', 'Relances : webhook ; e-mails : SMTP'),
    ('Dashboard', 'SEO & GEO Intelligence, Keyword / Opportunity Engine, veille', 'Terminé', ''),
    ('Dashboard', 'Connecteurs GSC / GA4 / Bing / PSI', 'Bloqué', 'Accès + staging'),
    ('Dashboard', 'Relevés GEO (observations IA)', 'Manquant', '0 relevé ; manuel ou API payante'),
    ('Dashboard', 'Moteur de maillage, FAQ centrales, Page Builder, garde anti-dépublication', 'Terminé', ''),
    ('Preuves', 'Références, études de cas, témoignages, avis Hooked Agency', 'À valider', 'Accords écrits ; aucun transfert Hooked Digital'),
    ('Qualité', 'Tests E2E Playwright, unitaires, typecheck, build', 'Terminé', ''),
    ('Qualité', 'Mesure de performance (Lighthouse / PSI)', 'Bloqué', 'Lighthouse refusé localement ; PSI sur staging'),
]
ws_a = sheet('Avancement', 'Tableau de bord d’avancement', 'Statuts : Terminé · Partiel · Manquant · À valider · Bloqué (accès ou dépense).',
             ['Domaine', 'Fonctionnalité', 'Statut', 'Commentaire'], [list(a) for a in AV], [14, 90, 13, 50])
status_colors(ws_a, 'C', 5, len(AV) + 4)

# ------------------------------------------------------------------ Synthèse (formules)
ws = wb.active; ws.title = 'Synthèse'
wb.move_sheet('Synthèse', offset=-(len(wb.sheetnames) - 1))
ws['A1'] = 'Hooked Agency — inventaire du projet au 10 décembre 2026'; ws['A1'].font = TITLE
ws['A2'] = 'Chiffres calculés par formules à partir des onglets. Rien n’est publié ni déployé : brouillons en attente de validation.'; ws['A2'].font = SUB
PN = f"Pages!$C$5:$C${N_P}"; PS = f"Pages!$E$5:$E${N_P}"; PL = f"Pages!$B$5:$B${N_P}"; PQ = f"Pages!$G$5:$G${N_P}"
rows = [('URL au total (FR/EN/AR)', f'=COUNTA(Pages!$A$5:$A${N_P})'),
        ('dont publiées (staging)', f'=COUNTIF({PS},"publiée*")'),
        ('dont brouillons', f'=COUNTIF({PS},"brouillon*")'),
        ('dont désactivées / masquées / staging', f'=COUNTIF({PS},"désactivée*")+COUNTIF({PS},"masquée*")+COUNTIF({PS},"staging")'),
        ('URL dans le contrôle SEO', f'=COUNTIF({PQ},"oui")'),
        ('URL avec erreur QA', f'=COUNTIFS({PQ},"oui",Pages!$L$5:$L${N_P},"?*")'),
        ('URL FR', f'=COUNTIF({PL},"FR")'), ('URL EN', f'=COUNTIF({PL},"EN")'), ('URL AR', f'=COUNTIF({PL},"AR")'),
        ('Services', f"=COUNTA(Services!$A$5:$A${len(svc_rows) + 4})"),
        ('Services publiés', f"=COUNTIF(Services!$F$5:$F${len(svc_rows) + 4},\"publiée\")"),
        ('Services en brouillon', f"=COUNTIF(Services!$F$5:$F${len(svc_rows) + 4},\"brouillon\")"),
        ('Sous-services existants', f"=COUNTIF('Sous-services'!$D$5:$D${len(sub_rows) + 4},\"Existant\")"),
        ('Sous-services proposés (manquants)', f"=COUNTIF('Sous-services'!$D$5:$D${len(sub_rows) + 4},\"Manquant*\")"),
        ('Guides', f"=COUNTIF('Guides et comparatifs'!$A$5:$A${len(g_rows) + 4},\"Guide\")"),
        ('Comparatifs', f"=COUNTIF('Guides et comparatifs'!$A$5:$A${len(g_rows) + 4},\"Comparatif\")"),
        ('Articles commerciaux', f"=COUNTIF('Guides et comparatifs'!$A$5:$A${len(g_rows) + 4},\"Article commercial\")"),
        ('Outils gratuits', f"=COUNTA('Outils gratuits'!$A$5:$A${len(t_rows) + 4})"),
        ('Pages avec illustration personnalisée', f"=Illustrations!C{n + 1}")]
ws['A4'] = 'Indicateur'; ws['B4'] = 'Valeur'
for c in (ws['A4'], ws['B4']): c.font = H_FONT; c.fill = H_FILL
for i, (k, f) in enumerate(rows, 5):
    ws.cell(i, 1, k).font = BODY; ws.cell(i, 2, f).font = Font(name=F, size=10, bold=True)
    ws.cell(i, 2).number_format = '#,##0'
r = len(rows) + 6
ws.cell(r, 1, 'Par type de page').font = Font(name=F, bold=True, size=11, color=MID)
hdr = ['Type', 'Total', 'Publiées', 'Brouillons', 'Autres']
for j, h in enumerate(hdr, 1):
    c = ws.cell(r + 1, j, h); c.font = H_FONT; c.fill = H_FILL
for i, t in enumerate(order, r + 2):
    ws.cell(i, 1, t).font = BODY
    ws.cell(i, 2, f'=COUNTIF({PN},A{i})'); ws.cell(i, 3, f'=COUNTIFS({PN},A{i},{PS},"publiée*")')
    ws.cell(i, 4, f'=COUNTIFS({PN},A{i},{PS},"brouillon*")'); ws.cell(i, 5, f'=B{i}-C{i}-D{i}')
    for j in range(2, 6): ws.cell(i, j).font = BODY
re_ = r + 2 + len(order)
ws.cell(re_, 1, 'Total').font = Font(name=F, bold=True)
for j, col in enumerate('BCDE', 2):
    ws.cell(re_, j, f'=SUM({col}{r + 2}:{col}{re_ - 1})').font = Font(name=F, bold=True)
r2 = re_ + 2
ws.cell(r2, 1, 'Avancement').font = Font(name=F, bold=True, size=11, color=MID)
for j, h in enumerate(['Statut', 'Fonctionnalités'], 1):
    c = ws.cell(r2 + 1, j, h); c.font = H_FONT; c.fill = H_FILL
for i, s in enumerate(['Terminé', 'Partiel', 'Manquant', 'À valider', 'Bloqué'], r2 + 2):
    ws.cell(i, 1, s).font = BODY
    ws.cell(i, 2, f'=COUNTIF(Avancement!$C$5:$C${len(AV) + 4},A{i})').font = BODY
ws.column_dimensions['A'].width = 44
for col in 'BCDE': ws.column_dimensions[col].width = 14
ws.sheet_view.showGridLines = False

wb.save(OUT)
print(OUT)
