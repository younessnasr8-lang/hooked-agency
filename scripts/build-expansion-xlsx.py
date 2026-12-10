"""Excel « Expansion » : 49 sous-services, 6 villes, 18 secteurs, illustrations, couverture multilingue, plan.
Sources : reports/expansion.json, reports/commercial-value.json, reports/multilingual-coverage.json,
design/illustrations/index.json + médiathèque (psql). Usage : python3 scripts/build-expansion-xlsx.py"""
import json, os, subprocess
from collections import Counter
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.formatting.rule import FormulaRule

EX = json.load(open('reports/expansion.json'))
CV = json.load(open('reports/commercial-value.json'))
ML = json.load(open('reports/multilingual-coverage.json')) if os.path.exists('reports/multilingual-coverage.json') else None
OUT = 'reports/inventory/Hooked-Agency-Expansion-2026-12-10.xlsx'
F = 'Arial'
HF = Font(name=F, bold=True, color='FFFFFF', size=10); HFILL = PatternFill('solid', fgColor='333498')
BODY = Font(name=F, size=10); TITLE = Font(name=F, bold=True, size=14, color='0B0B2B'); SUB = Font(name=F, size=10, italic=True, color='555555')
thin = Side(style='thin', color='D0D0E0')
FILL = {'A': PatternFill('solid', fgColor='CFC3FF'), 'B': PatternFill('solid', fgColor='E3E0FA'), 'C': PatternFill('solid', fgColor='F3F2FC'),
        'Élevé': PatternFill('solid', fgColor='DCF5E3'), 'Moyen': PatternFill('solid', fgColor='FFF1D6'), 'Faible': PatternFill('solid', fgColor='EEEEEE')}
wb = Workbook(); used = set()


def sheet(name, title, note, headers, rows, widths, table=True):
    ws = wb.create_sheet(name)
    ws['A1'] = title; ws['A1'].font = TITLE
    ws['A2'] = note; ws['A2'].font = SUB
    for j, h in enumerate(headers, 1):
        c = ws.cell(4, j, h); c.font = HF; c.fill = HFILL; c.alignment = Alignment(wrap_text=True, vertical='center')
    for i, row in enumerate(rows, 5):
        for j, v in enumerate(row, 1):
            c = ws.cell(i, j, v); c.font = BODY
            c.alignment = Alignment(vertical='top', wrap_text=isinstance(v, str) and len(v) > 35)
    for j, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(j)].width = w
    ws.freeze_panes = 'B5'; ws.sheet_view.showGridLines = False
    if table and rows:
        t = ''.join(ch for ch in name if ch.isalnum())[:20]
        while t in used: t += 'x'
        used.add(t)
        tb = Table(displayName=t, ref=f'A4:{get_column_letter(len(headers))}{4 + len(rows)}')
        tb.tableStyleInfo = TableStyleInfo(name='TableStyleLight9', showRowStripes=True); ws.add_table(tb)
    return ws


def color(ws, col, last, keys):
    for k in keys:
        ws.conditional_formatting.add(f'{col}5:{col}{last}', FormulaRule(formula=[f'ISNUMBER(SEARCH("{k}",{col}5))'], fill=FILL[k]))


# 1. Sous-services
subs = EX['subservices']
rows = [[s['service'], s['titre'], s['titreEn'], s['titreAr'], s['kw'], s['fr'], s['en'], s['ar'], s['kw100'], s['kw10'], s['commercial'], s['job'],
         s['cpcMedian'], s['concurrenceAds'], s['questions'], s['demande'], s['intention'], s['cpc'], s['leads'], s['geo'], None, s['potentiel'],
         s['geoPrompt'], s['action'], s['lien'], ' · '.join(s['top'][:4]), s['note']] for s in subs]
ws = sheet('49 sous-services', '49 sous-services proposés pour les 9 services qui n’en ont aucun',
           f"Volumes : fourchettes Keyword Planner (Maroc), nombre de mots-clés par fourchette — aucun volume estimé. CPC = enchère haut de page médiane en MAD (≥ 3 enchères). Score /12 = demande 0–3 + intention 0–2 + CPC 0–2 + valeur lead du service 1–3 + GEO 1–2. Aucune page dédiée créée : ce sont des blocs de la page service.",
           ['Service', 'Sous-service FR', 'EN', 'AR', 'Mots-clés', 'FR', 'EN', 'AR', '≥100/mois', '10–100', 'Commerciaux', 'Emploi/formation', 'CPC médian (MAD)', 'Concurrence Ads (KP)',
            'Questions', 'Pts demande', 'Pts intention', 'Pts CPC', 'Pts leads', 'Pts GEO', 'Score /12', 'Potentiel commercial', 'Prompt GEO à suivre', 'Action', 'Lien', 'Mots-clés principaux', 'Note'],
           rows, [22, 30, 26, 24, 9, 6, 6, 6, 9, 8, 10, 9, 10, 12, 9, 7, 7, 7, 7, 7, 8, 11, 44, 44, 26, 70, 30])
for r in range(5, 5 + len(rows)): ws[f'U{r}'] = f'=SUM(P{r}:T{r})'
color(ws, 'V', 4 + len(rows), ['Élevé', 'Moyen', 'Faible'])

# 2. Villes
cr = [c for c in CV['cityRows'] if c['ville'] in {x['key'] for x in EX['cities']}]
COMP = {
    'casablanca': 'Élevée — annuaires (Clutch, Kerix, Sortlist, GoodFirms) en tête ; agences CAPOOD, ANIMA, Digiseo, Webeuz, Market Media',
    'rabat': 'Moyenne à élevée — annuaires (Annuaire Gratuit, Telecontact, Kerix) ; agences Wellbek, DigiVize, Masterlys, Mediating (web, 10/12)',
    'marrakech': 'Moyenne à élevée — Seocom, CreativeFriends, Akna Digital, ArfBlue, Rankly Media ; Sortlist, TechBehemoths',
    'tanger': 'Moyenne — Agence LAHZA, Scaleo, SEO Morocco, Digital Spread, RHILLANE (Tanger)',
    'agadir': 'Moyenne — Synergie Media, Energiedin, Codingart, Viralwave, Technopek, RankUp (Sortlist, Clutch, Kerix, 10/12)',
    'dakhla': 'Faible — très peu d’acteurs visibles (Mydak, Weblinking) ; quasi aucune demande en ligne',
}
PRIO = {'casablanca': '1', 'rabat': '2', 'marrakech': '3', 'tanger': '4', 'agadir': '5', 'dakhla': '6'}
ACT = {
    'casablanca': 'Siège réel (Technopark) : seule ville où le bureau est mentionné. Enrichir les 4 pages locales ; publier P2 « publicité Casablanca » ; sections Google Ads et e-commerce (B) ; fiche Google Business Profile ; profils Sortlist/Clutch/Kerix (ils dominent les résultats et les citations IA).',
    'rabat': 'Meilleurs scores (SEO 14/15, communication 13/15) : enrichir SEO, communication et site web Rabat ; sections Google Ads et publicité dans la page ville ; pas de nouvelle page.',
    'marrakech': 'Tourisme et hôtellerie, demande EN : publier P2 SEO et publicité Marrakech après relecture ; cas d’usage hôtellerie ; contenus EN prioritaires.',
    'tanger': 'Industrie, logistique, export : publier P2 communication et publicité Tanger ; angle B2B (LinkedIn, leads) ; pas d’autre page.',
    'agadir': 'Tourisme, agro-industrie : enrichir la page communication Agadir ; sections Google Ads / SEO ; pas de nouvelle page.',
    'dakhla': 'Garder la page ville avec FAQ citable (peu de sources = citation IA plus facile) ; aucune page service.',
}
rows = []
for c in EX['cities']:
    top = sorted([x for x in cr if x['ville'] == c['key']], key=lambda x: -x['score'])[:4]
    rows.append([PRIO[c['key']], c['ville'], c['profil'], c['poidsEconomique'], c['kw'], c['fr'], c['en'], c['ar'], c['kw100'], c['commercial'], c['cpcMedian'],
                 c['concurrenceAds'], COMP[c['key']], c['valeurLeadMoyenne'], c['pagesPubliees'], c['pagesBrouillon'], c['promptsGeo'], c['promptsMeilleure'],
                 ' · '.join(c['servicesDemandes'][:4]) or '—', ' · '.join(f"{x['service']} {x['score']}/15" for x in top), ACT[c['key']]])
ws = sheet('6 villes', 'Opportunités des 6 villes prioritaires — au-delà du volume',
           'Concurrence organique : relevés de la base (veille) + recherches web du 10/12/2026 (moteur autre que Google, à confirmer sur Google). Valeur lead = moyenne pondérée du potentiel des services recherchés (1–3, hypothèse). Prompts GEO = questions IA suivies ; aucun relevé IA encore effectué.',
           ['Priorité', 'Ville', 'Profil économique', 'Poids (1–3)', 'Mots-clés ville', 'FR', 'EN', 'AR', '≥100/mois', 'Commerciaux', 'CPC médian (MAD)', 'Concurrence Ads (KP)',
            'Concurrence organique observée', 'Valeur lead (1–3)', 'Pages locales publiées', 'Pages locales brouillon', 'Prompts GEO', 'Prompts « meilleure »', 'Services recherchés', 'Meilleures combinaisons', 'Plan d’action'],
           rows, [8, 12, 40, 8, 9, 6, 6, 6, 9, 10, 10, 11, 50, 9, 9, 9, 9, 9, 50, 50, 70])
# 3. Villes × services (6 villes)
order = ['casablanca', 'rabat', 'marrakech', 'tanger', 'agadir', 'dakhla']
svcs = sorted({(x['serviceId'], x['service']) for x in cr})
by = {(x['serviceId'], x['ville']): x for x in cr}
rows = []
for sid, name in svcs:
    row = [name]
    for v in order:
        x = by.get((sid, v))
        if not x: row.append('—'); continue
        p = x['page']
        tag = 'PAGE publiée' if p.startswith('publiée') else 'PAGE brouillon' if p.startswith('brouillon') else x['recommandation'][:1]
        row.append(f"{tag} · {x['score']}/15")
    rows.append(row)
ws = sheet('Villes × services', 'Matrice des 6 villes × services', 'A = page dédiée si contenu local réel ; B = section + FAQ GEO ; C = FAQ GEO ; D = rien. Détail du barème dans le classeur Inventaire, onglet « Opp. villes ».',
           ['Service'] + [o.capitalize() for o in order], rows, [30] + [18] * 6, table=False)
for k, f in [('PAGE publiée', PatternFill('solid', fgColor='DCF5E3')), ('PAGE brouillon', PatternFill('solid', fgColor='FFF1D6')), ('B ·', FILL['B']), ('A ·', FILL['A'])]:
    ws.conditional_formatting.add(f'B5:G{4 + len(rows)}', FormulaRule(formula=[f'ISNUMBER(SEARCH("{k}",B5))'], fill=f))

# 4. Secteurs
rows = [[s['secteur'], s['pageActuelle'], s['valeurLead'], s['kw'], s['fr'], s['en'], s['ar'], s['kw100'], s['commercial'], s['cpcMedian'], s['concurrenceAds'],
         s['niveauxA'], s['niveauxB'], ' · '.join(s['servicesPrioritaires']), s['contraintes'], s['recommandation'], ' · '.join(s['top'][:3])] for s in EX['sectors']]
sheet('18 secteurs', '18 secteurs : demande, valeur et recommandation',
      'Règle CLAUDE.md : pas de page parce qu’une combinaison existe. Une nouvelle page secteur exige ≥ 80 mots-clés, une valeur élevée et ≥ 2 combinaisons A/B, plus un contenu réel et des preuves.',
      ['Secteur', 'Page actuelle', 'Valeur lead (1–3)', 'Mots-clés', 'FR', 'EN', 'AR', '≥100/mois', 'Commerciaux', 'CPC médian (MAD)', 'Concurrence Ads', 'Combinaisons A', 'Combinaisons B',
       'Services prioritaires', 'Contraintes / particularités', 'Recommandation', 'Exemples KP'], rows, [30, 34, 9, 9, 6, 6, 6, 9, 10, 10, 11, 9, 9, 60, 60, 50, 70])
# 5. Matrice services × 18 secteurs
sc = {(c['serviceId'], c['secteur']): c for c in EX['sectorCells']}
skeys = [s['key'] for s in EX['sectors']]; snames = [s['secteur'] for s in EX['sectors']]
svc_list = sorted({(c['serviceId'], c['service']) for c in EX['sectorCells']})
rows = [[name] + [(lambda c: f"{c['niveau']} · {c['score']} · {c['kw']} mc" if c['kw'] else f"{c['niveau']} · {c['score']}")(sc[(sid, k)]) for k in skeys] for sid, name in svc_list]
ws = sheet('Matrice services×18 secteurs', 'Matrice complète 22 familles de services × 18 secteurs',
           'Cellule = niveau A–D · score /15 · nombre de mots-clés KP. Barème : demande 0–3, intention 0–2, CPC 0–2, valeur lead du service 1–3, valeur du secteur 1–3, GEO 0–2.',
           ['Service'] + snames, rows, [30] + [14] * len(snames), table=False)
for k in ['A', 'B', 'C']:
    ws.conditional_formatting.add(f'B5:{get_column_letter(1 + len(snames))}{4 + len(rows)}', FormulaRule(formula=[f'LEFT(B5,1)="{k}"'], fill=FILL[k]))
for row in ws.iter_rows(min_row=4, max_row=4 + len(rows)):
    for c in row: c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
ws.row_dimensions[4].height = 45
detail = [[c['service'], c['secteurNom'], c['kw'], c['kw100'], c['kw10'], c['commercial'], c['langues'], c['cpcMedian'], c['concurrenceAds'], c['demande'], c['intention'],
           c['cpc'], c['leads'], c['valeurSecteur'], c['geo'], c['score'], c['niveau'], c['exemples']] for c in sorted(EX['sectorCells'], key=lambda c: -c['score']) if c['kw']]
sheet('Détail secteurs', 'Combinaisons service × secteur avec demande observée', 'Lignes avec au moins un mot-clé Keyword Planner.',
      ['Service', 'Secteur', 'Mots-clés', '≥100', '10–100', 'Commerciaux', 'FR/EN/AR', 'CPC (MAD)', 'Concurrence Ads', 'Pts demande', 'Pts intention', 'Pts CPC', 'Pts leads', 'Pts secteur', 'Pts GEO', 'Score', 'Niveau', 'Exemples'],
      detail, [26, 30, 9, 6, 7, 10, 9, 9, 11, 7, 7, 7, 7, 7, 7, 7, 7, 80])

# 6. Illustrations (médiathèque)
q = "select m.filename, m.category, ml_fr.alt, ml_en.alt, ml_ar.alt, m.width, m.height, m.sizes_hero_avif_filename is not null, m.sizes_og_mime_type from media m " \
    "left join media_locales ml_fr on ml_fr._parent_id=m.id and ml_fr._locale='fr' left join media_locales ml_en on ml_en._parent_id=m.id and ml_en._locale='en' " \
    "left join media_locales ml_ar on ml_ar._parent_id=m.id and ml_ar._locale='ar' where m.filename like 'illus-%' order by m.category, m.filename"
out = subprocess.run(['psql', '-h', '/tmp', '-U', 'postgres', '-d', 'hooked', '-AtF', '\t', '-c', q], capture_output=True, text=True).stdout.strip().splitlines()
CAT = {'service-illustration': 'Service', 'subservice-illustration': 'Sous-service', 'city-illustration': 'Ville', 'sector-illustration': 'Secteur'}
rows = [[CAT.get(l.split('\t')[1], ''), *l.split('\t')[0:1], *l.split('\t')[2:5], f"{l.split(chr(9))[5]}×{l.split(chr(9))[6]}", 'WebP + AVIF + OG ' + ('JPEG' if 'jpeg' in l.split('\t')[8] else l.split('\t')[8]), 'Relié en brouillon'] for l in out]
sheet('Illustrations', f'Médiathèque : {len(rows)} illustrations personnalisées', 'Formats : original WebP ; tailles thumb 400, card 640, hero 1600 (WebP) ; variantes AVIF card/hero ; Open Graph 1200×630 JPEG. Pages : next/image (srcset responsive, AVIF/WebP négociés). Remplaçables par des photos dans Hooked OS.',
      ['Type', 'Fichier', 'ALT FR', 'ALT EN', 'ALT AR', 'Taille', 'Formats', 'Statut'], rows, [12, 40, 60, 60, 60, 11, 22, 16])

# 7. Couverture multilingue
if ML:
    rows = [[r['type'], r['slugFr'], r['titre'], r['statut'], r['motsIntroFr'], r['motsIntroEn'], r['motsIntroAr'], r['faqFr'], r['faqEn'], r['faqAr'], r['sousServices'],
             'OK' if not r['issues'] else 'À corriger', '; '.join(r['issues'])] for r in ML['rows']]
    ws = sheet('Couverture FR-EN-AR', f"Couverture multilingue : {ML['ok']} / {ML['total']} contenus sans anomalie", 'Dernières versions (brouillons inclus). Contrôles : champs requis, nombre d’éléments par langue, arabe réel, absence de copie non traduite, longueurs SEO, illustrations.',
               ['Type', 'Slug FR', 'Titre', 'Statut', 'Mots intro FR', 'EN', 'AR', 'FAQ FR', 'EN', 'AR', 'Sous-services', 'Résultat', 'Anomalies'], rows, [14, 40, 40, 11, 9, 6, 6, 7, 5, 5, 9, 11, 80])
    ws.conditional_formatting.add(f'L5:L{4 + len(rows)}', FormulaRule(formula=['L5="OK"'], fill=FILL['Élevé']))
    ws.conditional_formatting.add(f'L5:L{4 + len(rows)}', FormulaRule(formula=['L5<>"OK"'], fill=FILL['Moyen']))

# Synthèse
ws = wb.active; ws.title = 'Synthèse'
ws['A1'] = 'Hooked Agency — expansion : sous-services, villes, secteurs, médiathèque'; ws['A1'].font = TITLE
ws['A2'] = 'Valeurs calculées par formules à partir des onglets.'; ws['A2'].font = SUB
items = [('Sous-services proposés', "=COUNTA('49 sous-services'!B5:B53)"),
         ('dont potentiel élevé', "=COUNTIF('49 sous-services'!V5:V53,\"Élevé\")"),
         ('dont potentiel moyen', "=COUNTIF('49 sous-services'!V5:V53,\"Moyen\")"),
         ('dont potentiel faible', "=COUNTIF('49 sous-services'!V5:V53,\"Faible\")"),
         ('Villes analysées', "=COUNTA('6 villes'!B5:B10)"),
         ('Secteurs analysés', "=COUNTA('18 secteurs'!A5:A22)"),
         ('Secteurs avec page actuelle', "=COUNTIF('18 secteurs'!B5:B22,\"marketing*\")"),
         ('Illustrations en médiathèque', "=COUNTA(Illustrations!B5:B500)")]
if ML: items.append(('Contenus FR/EN/AR sans anomalie', f"=COUNTIF('Couverture FR-EN-AR'!L5:L{4 + len(ML['rows'])},\"OK\")"))
for c, h in zip('AB', ['Indicateur', 'Valeur']):
    ws[f'{c}4'] = h; ws[f'{c}4'].font = HF; ws[f'{c}4'].fill = HFILL
for i, (k, f) in enumerate(items, 5):
    ws.cell(i, 1, k).font = BODY; ws.cell(i, 2, f).font = Font(name=F, bold=True, size=10)
ws.column_dimensions['A'].width = 40; ws.column_dimensions['B'].width = 12; ws.sheet_view.showGridLines = False
wb.save(OUT); print(OUT)
