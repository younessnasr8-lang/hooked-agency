"""KEYWORD-MAPPING-FINAL.xlsx — mapping par page commerciale + catégories + cannibalisation vérifiée."""
import json
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

d = json.load(open('reports/keywords/mapping-final.json'))
can = json.load(open('reports/keywords/cannibalisation-recheck.json'))
F = 'Arial'
wb = Workbook()
ws0 = wb.active
ws0.title = 'Synthèse'
wm = wb.create_sheet('Mapping par page')
H = ['Langue', 'Type', 'URL', 'Statut', 'Titre', 'Mot-clé principal', 'Source du choix', 'Fourchette du principal (KP)', 'Intention du principal', 'Mots-clés secondaires',
     'Intention de la page', 'Ville ciblée', 'Secteur ciblé', 'Demande mesurée (somme des médianes KP)', 'Niveau de demande', 'Valeur commerciale du service', 'Potentiel commercial',
     'Service associé', 'Objectif de conversion', 'CTA principal', 'Mots-clés « prix »', 'Contrôle', 'Renseigné dans le CMS']
wm.append(H)
TYPE = {'services': 'Service', 'local-services': 'Page locale', 'cities': 'Ville', 'sectors': 'Secteur'}
for r in sorted(d['rows'], key=lambda r: ({'services': 0, 'local-services': 1, 'cities': 2, 'sectors': 3}[r['collection']], r['lang'], r['title'])):
    wm.append([r['lang'], TYPE[r['collection']], r['path'] or '(non routée)', r['status'], r['title'], r['primary'], r['primarySource'], r['primaryRange'], r['primaryIntent'],
               ', '.join(r['secondary']), r['pageIntent'], r['city'], r['sector'], r['demand'], r['demandTier'], r['serviceValue'], r['potential'], r['service'],
               r['conversionGoal'], r['cta'], r['priceKeywords'], r.get('review') or 'OK', 'déjà déclaré' if r['declared'] else 'brouillon (12/12)'])
n = len(d['rows']) + 1
for i, w in enumerate([6, 11, 44, 16, 30, 34, 26, 14, 14, 60, 14, 14, 18, 12, 11, 12, 9, 28, 30, 16, 9, 30, 16], 1):
    wm.column_dimensions[get_column_letter(i)].width = w
PF = {'A': 'D9F2E3', 'B': 'FFF1CC', 'C': 'E6E6E6'}
for c in wm[1]:
    c.font = Font(name=F, bold=True, color='FFFFFF', size=9)
    c.fill = PatternFill('solid', fgColor='333498')
    c.alignment = Alignment(wrap_text=True, vertical='center')
for row in wm.iter_rows(min_row=2):
    for c in row:
        c.font = Font(name=F, size=9)
        c.alignment = Alignment(vertical='top', wrap_text=c.column == 10)
    if row[16].value in PF:
        row[16].fill = PatternFill('solid', fgColor=PF[row[16].value])
wm.freeze_panes = 'F2'
wm.auto_filter.ref = f'A1:W{n}'

wc = wb.create_sheet('Catégories de mots-clés')
wc.append(['Catégorie', 'Langue', 'Mots-clés', 'Usage'])
USE = {'commercial': 'Pages services, villes, pages locales', 'transactionnel': 'Pages tarifs, devis, formulaires', 'informationnel': 'Guides et articles (Academy, blog) — jamais en principal d\'une page service',
       'navigationnel': 'Marque, pages institutionnelles', 'hors cible': 'Ignorés (emploi, formation, gratuit, autres pays…) — aucune page'}
for a, b, nn in d['categories']:
    wc.append([a, b, nn, USE.get(a, '')])
for i, w in enumerate([18, 8, 12, 80], 1):
    wc.column_dimensions[get_column_letter(i)].width = w

wk = wb.create_sheet('Cannibalisation (vérifiée)')
wk.append(['Langue', 'Mot-clé', 'Page qui le cible', 'Autre page', 'URL cible après recalcul', 'Intention', 'Verdict', 'Action'])
for lang, kw, page, other, now, intent in can:
    if '/blog/' in page and intent != 'informational':
        v, a = 'Risque latent (article en brouillon)', 'Avant publication : mot-clé informationnel pour l\'article (« comment… », « guide… ») + lien vers la page service'
    elif '/blog/' in page:
        v, a = 'Résolu par l\'intention (informationnelle)', 'Garder l\'article sur ce mot-clé ; lien vers la page service'
    elif now in ('/ar', '/fr', '/en'):
        v, a = 'Limite du mapping (affecté à l\'accueil)', 'Réaffecter manuellement le mot-clé à la page dédiée dans Keyword Intelligence (note de verrouillage)'
    else:
        v, a = 'Choix à faire entre deux pages', 'Désigner la page principale ; l\'autre vise une variante (ex. « mensuel », « forfait »)'
    wk.append([lang, kw, page, other, now, intent, v, a])
for i, w in enumerate([6, 34, 48, 40, 40, 12, 34, 80], 1):
    wk.column_dimensions[get_column_letter(i)].width = w
for sh in (wc, wk):
    for i, row in enumerate(sh.iter_rows()):
        for c in row:
            c.font = Font(name=F, size=10, bold=(i == 0), color='FFFFFF' if i == 0 else '000000')
            c.alignment = Alignment(wrap_text=True, vertical='top')
            if i == 0:
                c.fill = PatternFill('solid', fgColor='333498')
    sh.freeze_panes = 'A2'

ws0['A1'] = 'Hooked Agency — mapping final des mots-clés par page commerciale (12/12/2026)'
ws0['A1'].font = Font(name=F, bold=True, size=14)
ws0['A2'] = 'Source : Keyword Planner Maroc (fourchettes, import du 10/12/2026), recalculé le 12/12. Aucun volume inventé. Aucune page créée.'
ws0['A2'].font = Font(name=F, size=10, italic=True)
L = [('Pages commerciales × langue', f'=COUNTA(\'Mapping par page\'!C2:C{n})'), ('Potentiel A', f'=COUNTIF(\'Mapping par page\'!Q2:Q{n},"A")'), ('Potentiel B', f'=COUNTIF(\'Mapping par page\'!Q2:Q{n},"B")'),
     ('Potentiel C', f'=COUNTIF(\'Mapping par page\'!Q2:Q{n},"C")'), ('Principal issu du mapping Keyword Planner', f'=COUNTIF(\'Mapping par page\'!G2:G{n},"mapping*")'),
     ('Principal déjà déclaré', f'=COUNTIF(\'Mapping par page\'!G2:G{n},"déclaré*")'), ('Principal proposé (demande non mesurée)', f'=COUNTIF(\'Mapping par page\'!G2:G{n},"proposé*")'),
     ('Lignes à revoir / vérifier', f'=COUNTIF(\'Mapping par page\'!V2:V{n},"à*")'), ('Renseignées en brouillon le 12/12', f'=COUNTIF(\'Mapping par page\'!W2:W{n},"brouillon*")')]
for i, (k, v) in enumerate(L, start=4):
    ws0.cell(i, 1, k).font = Font(name=F, size=10)
    ws0.cell(i, 2, v).font = Font(name=F, size=10, bold=True)
ws0.cell(14, 1, 'Potentiel commercial = demande mesurée × valeur commerciale du service (panier, récurrence). La valeur par service est une hypothèse de travail à valider par la direction.').font = Font(name=F, size=10)
ws0.column_dimensions['A'].width = 48
ws0.column_dimensions['B'].width = 12
wb.save('reports/commercial/KEYWORD-MAPPING-FINAL.xlsx')
print('OK', n - 1)
