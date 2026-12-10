"""Classeur de finalisation avant hébergement (10/12/2026). Sources : base (exports /tmp/*.txt), reports/*.json.
Usage : python3 scripts/build-finalisation-xlsx.py"""
import json, collections
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.formatting.rule import FormulaRule

OUT = 'reports/inventory/Hooked-Agency-Finalisation-2026-12-10.xlsx'
INV = json.load(open('reports/inventory/inventory.json'))
EX = json.load(open('reports/expansion.json'))
ML = json.load(open('reports/multilingual-coverage.json'))
QA = json.load(open('reports/qa-seo.json'))['summary']
F = 'Arial'
HF = Font(name=F, bold=True, color='FFFFFF', size=10); HFILL = PatternFill('solid', fgColor='333498')
BODY = Font(name=F, size=10); TITLE = Font(name=F, bold=True, size=14, color='0B0B2B'); SUB = Font(name=F, size=10, italic=True, color='555555')
G = PatternFill('solid', fgColor='DCF5E3'); A = PatternFill('solid', fgColor='FFF1D6'); R = PatternFill('solid', fgColor='FBE0E0'); V = PatternFill('solid', fgColor='E3E0FA')
wb = Workbook(); used = set()


def sheet(name, title, note, headers, rows, widths, table=True):
    ws = wb.create_sheet(name)
    ws['A1'] = title; ws['A1'].font = TITLE; ws['A2'] = note; ws['A2'].font = SUB
    for j, h in enumerate(headers, 1):
        c = ws.cell(4, j, h); c.font = HF; c.fill = HFILL; c.alignment = Alignment(wrap_text=True, vertical='center')
    for i, row in enumerate(rows, 5):
        for j, v in enumerate(row, 1):
            c = ws.cell(i, j, v); c.font = BODY; c.alignment = Alignment(vertical='top', wrap_text=isinstance(v, str) and len(v) > 35)
    for j, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(j)].width = w
    ws.freeze_panes = 'B5'; ws.sheet_view.showGridLines = False
    if table and rows:
        t = ''.join(ch for ch in name if ch.isalnum())[:20]
        while t in used: t += 'x'
        used.add(t)
        tb = Table(displayName=t, ref=f'A4:{get_column_letter(len(headers))}{4 + len(rows)}'); tb.tableStyleInfo = TableStyleInfo(name='TableStyleLight9', showRowStripes=True); ws.add_table(tb)
    return ws


def colors(ws, col, last, pairs):
    for txt, fill in pairs:
        ws.conditional_formatting.add(f'{col}5:{col}{last}', FormulaRule(formula=[f'ISNUMBER(SEARCH("{txt}",{col}5))'], fill=fill))


rd = lambda p: [l.rstrip('\n').split('|') for l in open(p) if l.strip()]
svc = {int(r[0]): r for r in rd('/tmp/svc.txt')}
fr = rd('/tmp/subs_fr.txt'); en = {(r[0], r[1]): r for r in rd('/tmp/subs_en.txt')}; ar = {(r[0], r[1]): r for r in rd('/tmp/subs_ar.txt')}
NEW9 = {101, 114, 102, 111, 104, 112, 106, 113, 107}
INTENT = {'commercial': 'Commerciale', 'transactional': 'Transactionnelle', 'informational': 'Informationnelle'}
pot = {s['titre']: s for s in EX['subservices']}
sub_rows = []
for r in fr:
    sid, order, title, kw, intent, page, img = r
    e = en.get((sid, order), [''] * 4); a = ar.get((sid, order), [''] * 4)
    p = pot.get(title) or next((v for k, v in pot.items() if k.split(' ')[0] == title.split(' ')[0] and int(sid) == v['serviceId']), None)
    sub_rows.append([int(sid), svc[int(sid)][2], 'publiée' if svc[int(sid)][1] == 'published' else 'brouillon', int(order), title, e[2], a[2], kw, e[3], a[3], INTENT.get(intent, intent),
                     f"→ {svc[int(page)][3]}" if page else '', 'Nouveau (10/12, brouillon)' if int(sid) in NEW9 else 'Existant', p['kw'] if p and int(sid) in NEW9 else None,
                     p['potentiel'] if p and int(sid) in NEW9 else '', img or ''])
ws = sheet('Sous-services', f'{len(sub_rows)} sous-services (23 services) — FR / EN / AR', 'Chaque bloc a un mot-clé distinct par langue (contrôlé : aucun doublon) et une intention. « → » : renvoi vers le service spécialisé au lieu de le concurrencer. Les 49 nouveaux sont en brouillon avec leur service.',
           ['ID service', 'Service', 'Statut service', 'Rang', 'Sous-service FR', 'EN', 'AR', 'Mot-clé FR', 'Mot-clé EN', 'Mot-clé AR', 'Intention', 'Renvoi', 'Origine', 'Mots-clés KP', 'Potentiel', 'Illustration'],
           sub_rows, [8, 26, 11, 6, 32, 30, 28, 30, 30, 28, 15, 28, 20, 9, 10, 44])
colors(ws, 'M', 4 + len(sub_rows), [('Nouveau', V)]); colors(ws, 'O', 4 + len(sub_rows), [('Élevé', G), ('Moyen', A)])

cnt = collections.Counter(int(r[0]) for r in fr)
svc_rows = [[i, s[2], 'publiée' if s[1] == 'published' else 'brouillon', s[4], f"/fr/{s[3]}", cnt[i], 'Oui (49 ajoutés le 10/12)' if i in NEW9 else 'Existants', 'Oui' if i in {101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,117,118,119,120,121,122,123} and i != 116 else 'Non'] for i, s in sorted(svc.items())]
for r in svc_rows:
    r[7] = 'Non (hub / 360°)' if r[0] in (102, 116) else 'Oui'
ws = sheet('Services', '23 services', 'Statut = version en ligne (staging). 15 publiés, 8 brouillons.', ['ID', 'Service', 'Statut', 'Catégorie', 'URL FR', 'Sous-services', 'Origine', 'Page tarif'], svc_rows, [6, 34, 11, 12, 40, 11, 24, 16])
colors(ws, 'C', 4 + len(svc_rows), [('publiée', G), ('brouillon', A)])

missing = [
    ['Référencement local / Google Business Profile', 318, 'Élevé', 'Demande la plus forte non couverte par une page dédiée (surtout EN) ; aujourd’hui sous-service SEO', 'Créer un service dédié (brouillon) après validation ; pages locales existantes à relier'],
    ['Rédaction web / content marketing', 85, 'Moyen', 'Recherches « agence de rédaction web », « content marketing agency »', 'Service dédié possible ; aujourd’hui sous-service SEO + création de contenus'],
    ['Application mobile', 44, 'Faible', 'Hors cœur de métier marketing', 'Ne pas créer'],
    ['E-mail marketing / newsletters', 20, 'Faible', 'Couvert par Automatisation marketing', 'Garder en sous-service'],
    ['Snapchat Ads', 4, 'Faible', 'Usage réel au Maroc mais très peu recherché', 'Mention dans Acquisition & Ads'],
    ['Formation marketing digital (entreprises)', 0, 'À vérifier', 'Format proposé sur les pages tarifs ; requêtes surtout grand public', 'Bloc « formation » dans les services concernés'],
]
sheet('Expertises manquantes', 'Expertises non couvertes par un service', 'Mots-clés = Keyword Planner qualifiés (fourchettes). Aucune page créée sans validation.', ['Expertise', 'Mots-clés KP', 'Potentiel', 'Constat', 'Recommandation'], missing, [44, 12, 12, 60, 60])

gads = [
    ['Casablanca', 'Page existante (publiée)', 0, 'Élevée (siège, B2B, e-commerce)', 'Annuaires et agences nationales', '6 prompts « meilleure agence Google Ads »', 'GARDER — enrichir (bureau réel au Technopark : seule ville où c’est légitime)'],
    ['Rabat', 'Aucune', 0, 'Élevée (institutions, services, santé privée)', 'Pas de page « Google Ads Rabat » forte observée ; annuaires, freelances', '6 prompts', 'NE PAS CRÉER maintenant — section « Google Ads à Rabat » + FAQ dans la page ville'],
    ['Marrakech', 'Aucune', 0, 'Moyenne à élevée (hôtellerie, tourisme, immobilier ; EN)', 'Agences locales positionnées « international » (Rankly, WeStratèges, 212)', '6 prompts', 'NE PAS CRÉER — page sectorielle « Google Ads pour l’hôtellerie et le tourisme » plus différenciante'],
    ['Tanger', 'Aucune', 0, 'Moyenne (industrie, logistique, export B2B)', 'Peu de concurrence spécialisée observée', '6 prompts', 'NE PAS CRÉER — angle B2B / export dans la page ville et Leads B2B'],
    ['Agadir', 'Aucune', 0, 'Moyenne (tourisme, agro-industrie)', 'Agences locales généralistes', '6 prompts', 'NE PAS CRÉER — section dans la page ville'],
]
ws = sheet('Google Ads × villes', 'Pages Google Ads par ville : décision', 'Keyword Planner (Maroc) : 0 requête « Google Ads + ville » ; toute la demande Google Ads est nationale (fourchettes 10–100, enchère haut de page ≈ 76 MAD). Critère de réexamen : impressions Search Console « google ads + ville » après lancement, ou cas client local vérifié.',
           ['Ville', 'Page actuelle', 'Requêtes « Google Ads + ville » (KP)', 'Valeur d’un lead', 'Concurrence observée (web, 10/12)', 'GEO', 'Décision'], gads, [12, 22, 14, 40, 50, 22, 70])
colors(ws, 'G', 9, [('GARDER', G), ('NE PAS', A)])

cells = sorted([c for c in EX['sectorCells'] if c['kw'] and c['niveau'] in 'AB'], key=lambda c: -c['score'])
DEC = lambda c: 'Page dédiée à envisager (brouillon, contenu réel et preuves requis)' if c['niveau'] == 'A' else 'Section dans la page secteur + FAQ GEO'
sec_rows = [[c['service'], c['secteurNom'], c['niveau'], c['score'], c['kw'], c['kw10'], c['commercial'], c['langues'], c['exemples'], DEC(c)] for c in cells]
ws = sheet('Secteurs × expertises', 'Pages dédiées secteur × expertise : candidates (niveaux A et B)', 'Barème /15 (demande, intention, CPC, valeur du service, valeur du secteur, GEO). Les 18 secteurs sont dans le CMS (10 ajoutés, pages désactivées). Matrice complète : classeur Expansion.',
           ['Expertise', 'Secteur', 'Niveau', 'Score', 'Mots-clés', '10–100', 'Commerciaux', 'FR/EN/AR', 'Exemples', 'Décision'], sec_rows, [26, 32, 7, 7, 9, 8, 10, 10, 70, 50])
colors(ws, 'C', 4 + len(sec_rows), [('A', G), ('B', V)])

secs = [[r[0], r[3], r[4], 'Ajouté le 10/12' if int(r[0]) >= 57 else 'Existant', 'Désactivée' if r[2] in ('f', 'false', '') else 'Active', 'brouillon' if r[1] != 'published' else 'publié (page désactivée)', r[5]] for r in rd('/tmp/sec.txt')]
sheet('18 secteurs', '18 secteurs dans Hooked OS', 'Aucune page secteur n’est en ligne (case « Page secteur en ligne » décochée). Chaque secteur a son illustration.', ['ID', 'Secteur', 'Slug FR', 'Origine', 'Page', 'Statut', 'Illustration'], secs, [6, 34, 46, 16, 12, 22, 44])

AUTO = [
    ['Traduction automatique FR/EN/AR', 'Prêt — moteur à installer', 'LibreTranslate auto-hébergé (gratuit) sur le VPS', 'Assistant → Traduire → EN / AR', 'Champs vides uniquement, brouillon « à relire »'],
    ['Proposition des alias', 'Opérationnel', 'Natif', 'Assistant → Proposer l’alias', 'Arabe conservé, accents retirés'],
    ['Meta title / description', 'Opérationnel', 'Natif', 'Assistant → Générer title / meta', '≤ 65 / 110–165 car., appel à l’action'],
    ['Suggestions de mots-clés', 'Opérationnel', 'Natif (base Keyword Planner importée)', 'Assistant → Mots-clés', 'Clic = mot-clé principal'],
    ['Maillage interne entrant / sortant', 'Opérationnel', 'Natif', 'Liens internes + gabarits', 'Orphelines et liens cassés par langue'],
    ['Génération des FAQ', 'Opérationnel (questions)', 'Natif', 'Assistant → Questions FAQ', 'Réponses rédigées par l’équipe'],
    ['Canonical et hreflang', 'Opérationnel', 'Natif', 'Automatique', 'QA : 0 erreur sur 444 pages'],
    ['Redirections 301', 'Opérationnel', 'Natif', 'Automatique au changement d’alias publié', 'Chaînes corrigées'],
    ['Sitemap automatique', 'Opérationnel', 'Natif', '/sitemap.xml segmenté', 'Sans plafond de nombre d’URL'],
    ['Optimisation des images', 'Opérationnel', 'Natif (sharp)', 'Médiathèque', 'WebP, AVIF, OG JPEG, srcset, ALT FR/EN/AR'],
    ['Détection de la cannibalisation', 'Opérationnel', 'Natif', 'Automatisations SEO / GEO', 'Mot-clé principal identique, titles proches'],
    ['Audit SEO / GEO avant publication', 'Opérationnel (bloquant)', 'Natif', 'Assistant + hook de publication', 'Bloque : titre/alias manquant, collision d’URL'],
]
ws = sheet('Automatisations', '12 automatisations Hooked OS', 'Tableau de bord : /admin/seo-tools. Assistant dans la barre latérale des services, villes, pages locales, secteurs, pages et articles.', ['Fonctionnalité', 'État', 'Moteur', 'Accès', 'Détail'], AUTO, [36, 24, 36, 40, 50])
colors(ws, 'B', 16, [('Opérationnel', G), ('Prêt', A)])

PLAN = [
    ['Accès VPS, DNS staging, déploiement staging', 'Bloqué', 'Indispensable au lancement', 'Accès VPS'],
    ['Mesure de performance (PageSpeed sur staging)', 'Bloqué', 'Indispensable au lancement', 'Staging en ligne'],
    ['Pages légales : relecture juridique + récépissé CNDP', 'À valider', 'Indispensable au lancement', 'Juriste'],
    ['Tracking (GTM, GA4, Ads, Pixel, CAPI)', 'Partiel', 'Indispensable au lancement', 'IDs'],
    ['Nettoyage des leads de test (sauvegarde + script)', 'Prêt', 'Indispensable au lancement', 'Votre accord'],
    ['Publication des visuels (172 illustrations)', 'À valider', 'Recommandé au lancement', 'Validation visuelle'],
    ['Au moins 3 guides publiés (Academy indexable)', 'À valider', 'Recommandé au lancement', 'Relecture'],
    ['Search Console / Bing / GA4 connectés', 'Bloqué', 'Juste après le lancement', 'Site en ligne'],
    ['Growth marketing et Community management', 'À valider', 'Après validation éditoriale', 'Relecture'],
    ['6 autres services brouillons + 49 sous-services', 'À valider', 'Après validation éditoriale', 'Relecture'],
    ['5 pages locales P2', 'À valider', 'Après le lancement', 'Contenu local vérifié'],
    ['Pages secteurs (ordre : santé, B2B, e-commerce, immobilier)', 'À valider', 'Après le lancement', 'Relecture'],
    ['25 guides, 9 comparatifs, 2 articles', 'À valider', 'Progressif après le lancement', 'Relecture'],
    ['Grille tarifaire', 'À valider', 'Après le lancement (« Sur devis » suffit)', 'Montants'],
    ['Références, études de cas, équipe, avis', 'À valider', 'Après le lancement', 'Accords écrits'],
    ['Observatory public', 'À valider', 'Après le lancement', 'OBSERVATORY_PUBLIC'],
    ['Textes d’accueil / outils / libellés éditables dans le CMS', 'Manquant', 'Après le lancement', '—'],
    ['Relevés GEO (protocole manuel mensuel)', 'Manquant', 'Premier mois', '—'],
    ['Traduction automatique (LibreTranslate)', 'Prêt', 'Après le lancement (optionnel)', 'Ressources VPS'],
]
ws = sheet('Plan lancement', 'Fonctionnalités restantes : lancement ou après', 'Indispensable = bloque la mise en production.', ['Fonctionnalité', 'État', 'Priorité', 'Dépend de'], PLAN, [60, 14, 36, 24])
colors(ws, 'C', 4 + len(PLAN), [('Indispensable', R), ('Recommandé', A), ('Juste après', A)])

VPS = [
    ['Système', 'Ubuntu 24.04 LTS', 'Ubuntu 24.04 LTS', 'Script deploy/setup-vps.sh (UFW, fail2ban, SSH durci)'],
    ['vCPU', '4', '6 à 8', 'Rendu ISR, sharp (AVIF), PostgreSQL, staging + production'],
    ['RAM', '8 Go', '16 Go', 'Next.js mesuré ≈ 0,6 Go après 444 pages ; PostgreSQL 1–2 Go ; LibreTranslate 2–4 Go si activé'],
    ['Stockage', '100 Go NVMe', '200 Go NVMe', 'Base 85 Mo, médias 20 Mo aujourd’hui ; sauvegardes quotidiennes locales + copie externe'],
    ['Bande passante', '≥ 1 To / mois', '≥ 4 To / mois', 'Images servies en AVIF/WebP'],
    ['Services', 'Nginx, Node 22, PostgreSQL 16, Docker', '+ LibreTranslate, monitoring externe', 'Aucune API payante requise'],
    ['Environnements', 'staging + production', 'staging + production', 'Bases et volumes séparés ; staging en noindex + authentification'],
]
sheet('VPS', 'Configuration VPS recommandée', 'Ressources mesurées en local (build de production) ; à confirmer par PageSpeed sur le staging. Aucune commande ni dépense engagée.', ['Élément', 'Minimum', 'Recommandé', 'Justification'], VPS, [18, 34, 34, 80])

ill = collections.Counter()
for r in fr: ill['Sous-service'] += 1 if r[6] else 0
illus = [['Services', 23], ['Sous-services', sum(1 for r in fr if r[6])], ['Villes', 6], ['Secteurs', 18]]
ws = sheet('Illustrations', 'Illustrations par type', 'Version 2 « premium » : une scène par expertise (objets dessinés), une composition par sous-service, un monument par ville, une scène par secteur. WebP + AVIF + OG JPEG + ALT FR/EN/AR. Reliées en brouillon.', ['Type', 'Nombre'], illus, [20, 10])
ws['A10'] = 'Total'; ws['A10'].font = Font(name=F, bold=True); ws['B10'] = '=SUM(B5:B8)'; ws['B10'].font = Font(name=F, bold=True)

# Synthèse
U = INV['urls']
c = collections.Counter(u['type'] for u in U)
lang = collections.Counter(u['lang'] for u in U)
ws = wb.active; ws.title = 'Contrôle final'; wb.move_sheet('Contrôle final', offset=-(len(wb.sheetnames) - 1))
ws['A1'] = 'Hooked Agency — contrôle final avant hébergement (10 décembre 2026)'; ws['A1'].font = TITLE
ws['A2'] = 'Valeurs mesurées dans la base, le code et le build de production. Formules pour les totaux.'; ws['A2'].font = SUB
rows = [
    ('URL au total (FR + EN + AR)', len(U)), ('dont publiées en staging', sum(1 for u in U if u['statut'].startswith('publiée'))),
    ('URL FR', lang['fr']), ('URL EN', lang['en']), ('URL AR', lang['ar']),
    ('Services', "=COUNTA(Services!A5:A27)"), ('dont publiés', '=COUNTIF(Services!C5:C27,"publiée")'), ('dont brouillons', '=COUNTIF(Services!C5:C27,"brouillon")'),
    ('Sous-services', f"=COUNTA('Sous-services'!E5:E{4 + len(sub_rows)})"), ('dont nouveaux (10/12)', f"=COUNTIF('Sous-services'!M5:M{4 + len(sub_rows)},\"Nouveau*\")"),
    ('Pages locales service × ville (×3 langues)', c['Page locale (service × ville)']), ('Pages villes (×3)', c['Ville']), ('Secteurs dans le CMS', "=COUNTA('18 secteurs'!A5:A22)"), ('Pages secteurs en ligne', 0),
    ('Illustrations personnalisées', '=Illustrations!B10'),
    ('Couverture multilingue (contenus complets)', f"{ML['ok']} / {ML['total']}"),
    ('QA SEO : pages contrôlées / erreurs', f"{QA['pages']} / {QA['withIssues']}"),
    ('Automatisations opérationnelles', "=COUNTIF(Automatisations!B5:B16,\"Opérationnel*\")"),
    ('Fonctionnalités nécessitant une API externe', 'Aucune obligatoire. Optionnelles : GSC, GA4, Bing, PageSpeed (gratuites, accès requis) ; Ahrefs, Semrush, DataForSEO, API IA (payantes, non activées)'),
    ('Blocages avant hébergement', "=COUNTIF('Plan lancement'!C5:C23,\"Indispensable*\")"),
    ('Décision', 'GO technique pour le staging dès réception des accès VPS — NO-GO production tant que les 5 points indispensables ne sont pas levés'),
]
for col, h in zip('AB', ['Indicateur', 'Valeur']):
    ws[f'{col}4'] = h; ws[f'{col}4'].font = HF; ws[f'{col}4'].fill = HFILL
for i, (k, v) in enumerate(rows, 5):
    ws.cell(i, 1, k).font = BODY; cc = ws.cell(i, 2, v); cc.font = Font(name=F, size=10, bold=True); cc.alignment = Alignment(wrap_text=True)
ws.column_dimensions['A'].width = 46; ws.column_dimensions['B'].width = 90; ws.sheet_view.showGridLines = False
wb.save(OUT); print(OUT)
