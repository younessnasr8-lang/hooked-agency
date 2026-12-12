"""AUDIT-CRO.xlsx — freins à l'achat par page commerciale (mesurés en mode production), pages tarifs, outils, parcours.

Entrées : reports/cro/cro-signals.json, reports/cro/tools.json, reports/cro/journey-browser.json,
reports/keywords/mapping-final.json, reports/audit/keywords.csv. Sortie : reports/commercial/AUDIT-CRO.xlsx
"""
import csv, json, re, urllib.parse
from collections import Counter, defaultdict
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

sig = json.load(open('reports/cro/cro-signals.json'))
tools = json.load(open('reports/cro/tools.json'))
journey = json.load(open('reports/cro/journey-browser.json'))
mp = {(r['path'], r['lang']): r for r in json.load(open('reports/keywords/mapping-final.json'))['rows'] if r['path']}
kws = list(csv.DictReader(open('reports/audit/keywords.csv', encoding='utf-8')))
F = 'Arial'

FREINS = [
    ('confiance', 'Manque de confiance', 'Aucune preuve vérifiée visible en production (avis, logos, études, chiffres) ; l\'entité légale et l\'adresse sont visibles'),
    ('references', 'Manque de références', 'Aucun logo client autorisé'),
    ('resultats', 'Résultats non démontrés', 'Aucune étude de cas vérifiée'),
    ('prix', 'Prix et prestations peu clairs', '« Sur devis » sans fourchette ni exemple de budget'),
    ('differenciation', 'Différenciation insuffisante', 'Pas d\'argument distinctif explicite (méthode propre, GEO, données)'),
    ('transparence', 'Manque de transparence', 'Méthode, livrables ou périmètre non détaillés'),
    ('garanties', 'Absence de garanties réalistes', 'Aucune promesse vérifiable (sans engagement, recommandation écrite avant engagement, délai de réponse)'),
    ('formulaire', 'Formulaire long', '10 champs visibles dont 5 obligatoires'),
    ('cta', 'CTA insuffisants', 'Aucun CTA visible sans défiler (ordinateur ou mobile)'),
    ('mobile', 'Expérience mobile', 'Défilement horizontal ou cibles tactiles trop petites'),
    ('reponse', 'Réponse rapide non affirmée', 'Pas de délai de réponse affiché sur la page'),
    ('objections', 'Objections non traitées', 'FAQ sans réponse sur prix, délais, engagement ou résultats'),
]


def freins(s):
    f = {}
    f['confiance'] = not (s['proofLogos'] or s['proofCaseStudies'] or s['proofTestimonials'] or s['proofStats'])
    f['references'] = s['proofLogos'] == 0
    f['resultats'] = not s['proofCaseStudies']
    f['prix'] = not s['priceShown'] and s['type'] != 'Page de conversion / hub'
    f['differenciation'] = not s['differentiation']
    f['transparence'] = not (s['method'] and s['included'])
    f['garanties'] = not s['guarantee']
    f['formulaire'] = s['formOnPage'] and s['formFields'] >= 8
    f['cta'] = s['ctaAboveFold'] == 0 or s['mobileCtaAboveFold'] == 0
    f['mobile'] = s['mobileOverflowX'] or s['mobileSmallTargets'] > 2
    f['reponse'] = not s['responseTime']
    miss = [k for k in ('prix', 'delai', 'engagement', 'resultats') if not s['objections'].get(k)]
    f['objections'] = len(miss) > 0
    return f, miss


ACTIONS = {
    'confiance': 'Afficher les preuves dès validation : 3 à 5 avis Google réels, logos autorisés, 1 étude de cas chiffrée par service prioritaire ; en attendant, mettre en avant l\'entité (SARL, RC, Technopark) près du CTA',
    'references': 'Obtenir les accords écrits des clients (BLOCKERS C3) et activer le bloc Références',
    'resultats': 'Publier les études de cas réelles (modèle MODELES-EEAT.md) ; relier chaque service à 1–2 études',
    'prix': 'Afficher une fourchette « à partir de » validée, ou des exemples de budget par format (audit, mensuel, projet)',
    'differenciation': 'Bloc « Pourquoi Hooked » spécifique au service (méthode, GEO, trilingue, reporting) au-dessus de la FAQ',
    'transparence': 'Lister livrables, étapes et ce qui n\'est pas inclus ; montrer un exemple de reporting',
    'garanties': 'Promesses vérifiables uniquement : « recommandation écrite avant engagement », « réponse sous 24 h ouvrées », « sans engagement de durée » si c\'est votre politique',
    'formulaire': 'Formulaire en 2 étapes : nom, téléphone/WhatsApp, service, message → puis budget, ville, secteur (optionnels)',
    'cta': 'CTA principal visible au premier écran (ordinateur et mobile) + barre CTA collante sur mobile',
    'mobile': 'Agrandir les cibles tactiles (44 px), supprimer le défilement horizontal',
    'reponse': 'Afficher « Réponse sous 24 h ouvrées » + bouton WhatsApp près du formulaire',
    'objections': 'Compléter la FAQ : prix (fourchette ou facteurs), délai des premiers résultats, engagement, mesure des résultats',
}

wb = Workbook()
ws0 = wb.active
ws0.title = 'Synthèse'
wp = wb.create_sheet('Pages')
H = ['Langue', 'Type', 'URL', 'Titre / H1', 'Potentiel commercial (A/B/C)', 'Mot-clé principal', 'Demande mesurée (KP)', 'Mots',
     'CTA au 1er écran (ordinateur)', 'CTA au 1er écran (mobile)', 'Formulaire sur la page', 'Champs (obligatoires)', 'WhatsApp / téléphone',
     'FAQ (questions)', 'Objections non traitées'] + [f[1] for f in FREINS] + ['Nombre de freins', 'Améliorations prioritaires', 'Priorité commerciale']
wp.append(H)
type_order = {'Accueil': 0, 'Service': 1, 'Page locale (service × ville)': 2, 'Ville': 3, 'Page tarif': 4, 'Page de conversion / hub': 5}
agg = Counter()
rows_out = []
for s in sorted(sig, key=lambda x: (type_order.get(x['type'], 9), x['lang'], x['path'])):
    f, miss = freins(s)
    m = mp.get((s['path'], s['lang']), {})
    pot = m.get('potential') or ('A' if s['type'] in ('Accueil', 'Page de conversion / hub') else 'B' if s['type'] == 'Page tarif' else 'C')
    n = sum(f.values())
    for k, v in f.items():
        agg[k] += v
    top = [k for k in ('cta', 'confiance', 'resultats', 'prix', 'reponse', 'objections', 'garanties', 'formulaire', 'differenciation', 'transparence', 'references', 'mobile') if f.get(k)][:4]
    prio = 'P0' if pot == 'A' and s['lang'] == 'fr' else 'P1' if pot in ('A', 'B') else 'P2'
    rows_out.append((s, prio))
    wp.append([s['lang'], s['type'], s['path'], (s.get('h1') or s['title'])[:90], pot, m.get('primary', ''), m.get('demand', ''), s['words'],
               s['ctaAboveFold'], s['mobileCtaAboveFold'], 'oui' if s['formOnPage'] else 'non', f"{s['formFields']} ({s['formRequired']})" if s['formOnPage'] else '—',
               'oui' if s['whatsappFloat'] and s['phoneLink'] else 'partiel', s['faqCount'], ', '.join(miss) or '—'] +
              ['oui' if f[k[0]] else '' for k in FREINS] + [n, ' · '.join(ACTIONS[k].split(' ;')[0] for k in top), prio])
PF = {'P0': 'F8C9C9', 'P1': 'FFE3B3', 'P2': 'E6E6E6'}
for i, w in enumerate([6, 22, 46, 40, 10, 34, 10, 7, 9, 9, 9, 10, 10, 8, 26] + [11] * 12 + [8, 90, 9], 1):
    wp.column_dimensions[get_column_letter(i)].width = w
for c in wp[1]:
    c.font = Font(name=F, bold=True, color='FFFFFF', size=9)
    c.fill = PatternFill('solid', fgColor='333498')
    c.alignment = Alignment(wrap_text=True, vertical='center')
for row in wp.iter_rows(min_row=2):
    for c in row:
        c.font = Font(name=F, size=9)
        c.alignment = Alignment(vertical='top', wrap_text=c.column in (4, 29))
        if c.value == 'oui' and 16 <= c.column <= 27:
            c.fill = PatternFill('solid', fgColor='FBE0E0')
    pr = row[-1]
    if pr.value in PF:
        pr.fill = PatternFill('solid', fgColor=PF[pr.value])
wp.freeze_panes = 'D2'
n_pages = len(sig)
wp.auto_filter.ref = f'A1:{get_column_letter(len(H))}{n_pages + 1}'

# Freins (vue d'ensemble, formules sur la feuille Pages)
wf = wb.create_sheet('Freins')
wf.append(['Frein à l\'achat', 'Constat mesuré', 'Pages concernées', '% des pages', 'Amélioration (réutilise l\'existant)', 'Dépend de vous', 'Priorité'])
DEP = {'confiance': 'oui — avis, accords', 'references': 'oui — accords clients', 'resultats': 'oui — données et preuves', 'prix': 'oui — fourchettes', 'garanties': 'oui — politique commerciale', 'reponse': 'oui — délai garanti'}
for i, (k, label, desc) in enumerate(FREINS):
    col = get_column_letter(16 + i)
    wf.append([label, desc, f'=COUNTIF(Pages!{col}2:{col}{n_pages + 1},"oui")', f'=C{wf.max_row + 1}/{n_pages}', ACTIONS[k], DEP.get(k, 'non'), 'P0' if k in ('confiance', 'resultats', 'cta', 'reponse', 'prix') else 'P1'])
for r in wf.iter_rows(min_row=2, min_col=4, max_col=4):
    r[0].number_format = '0%'
for i, w in enumerate([30, 60, 12, 10, 90, 22, 8], 1):
    wf.column_dimensions[get_column_letter(i)].width = w

# Pages tarifs : analyse individuelle (aucun noindex appliqué)
wt = wb.create_sheet('Pages tarifs')
PRICE = re.compile(r'\b(prix|tarif|tarifs|co[uû]t|combien|price|prices|pricing|cost|costs|rates?|سعر|اسعار|أسعار|تكلفة|ثمن)\b', re.I)
CL = {'agence-seo': ['seo'], 'creation-site-web': ['site-web'], 'agence-meta-ads': ['meta-ads'], 'branding-identite-visuelle': ['branding'], 'agence-e-commerce': ['e-commerce'],
      'gestion-reseaux-sociaux': ['social-media', 'community-management'], 'strategie-digitale': ['marketing-digital'], 'data-analytics-tracking': ['data'], 'agence-intelligence-artificielle': ['ia'],
      'agence-geo': ['geo'], 'agence-google-ads': ['google-ads'], 'agence-shopify': ['shopify'], 'agence-de-communication': ['communication'], 'production-video-ugc': ['audiovisuel']}
pd = defaultdict(int)
for k in kws:
    if PRICE.search(k['keyword']) and k['relevance'] != 'off-target':
        for slug, cls in CL.items():
            if (k['cluster'] or '').split('-')[0] in [c.split('-')[0] for c in cls] or k['cluster'] in cls:
                pd[(slug, k['language'])] += int(k['volume'] or 0)
VERDICT = {
    'creation-site-web': ('élevée', 'Garder indexée — forte demande de prix ; priorité : fourchette « à partir de » et exemples de projets'),
    'agence-meta-ads': ('élevée', 'Garder indexée — demande réelle ; séparer clairement honoraires et budget média'),
    'branding-identite-visuelle': ('moyenne', 'Garder indexée — demande « prix logo » forte mais souvent petit budget : qualifier par formats (logo seul / identité complète)'),
    'agence-seo': ('élevée', 'Garder indexée — demande et valeur élevées ; ajouter durée minimale réaliste et livrables mensuels'),
    'agence-e-commerce': ('élevée', 'Garder indexée — panier élevé ; distinguer création et accompagnement'),
    'gestion-reseaux-sociaux': ('moyenne', 'Garder indexée — demande « tarif community manager » ; formats mensuels comparables'),
    'agence-google-ads': ('élevée', 'Garder indexée malgré une faible demande mesurée : forte intention d\'achat, panier élevé ; à enrichir (honoraires vs budget)'),
    'agence-geo': ('élevée', 'Garder indexée : marché naissant (demande mesurée faible normale), différenciation forte, prospects qualifiés ; contenu à enrichir'),
    'strategie-digitale': ('élevée', 'Garder indexée — porte d\'entrée (audit) à forte valeur ; présenter l\'audit comme offre d\'appel chiffrée'),
    'agence-de-communication': ('élevée', 'Garder indexée — la demande vise surtout la page service ; ajouter des formats (campagne, RP, accompagnement)'),
    'production-video-ugc': ('moyenne', 'Garder indexée si une grille par format est possible (vidéo, UGC, shooting) ; sinon noindex temporaire envisageable'),
    'agence-shopify': ('élevée', 'Candidate à fusion avec E-commerce (même public, contenu proche) ; noindex temporaire envisageable si pas de différenciation'),
    'data-analytics-tracking': ('moyenne', 'Candidate au noindex temporaire : demande de prix quasi nulle, service souvent vendu en complément ; à garder si offre « audit tracking » chiffrée'),
    'agence-intelligence-artificielle': ('moyenne', 'Candidate au noindex temporaire tant que l\'offre IA n\'est pas packagée ; à réindexer avec 2–3 formats concrets'),
}
wt.append(['Page tarif (FR, même logique EN/AR)', 'Mots', 'Demande « prix » mesurée FR', 'EN', 'AR', 'Valeur commerciale (panier, récurrence)', 'Intention', 'Contenu', 'Capacité à générer des prospects', 'Recommandation (non appliquée)'])
for s in [x for x in sig if x['type'] == 'Page tarif' and x['lang'] == 'fr']:
    slug = s['path'].rsplit('/', 1)[-1]
    val, rec = VERDICT.get(slug, ('à qualifier', 'À analyser'))
    contenu = ', '.join(x for x, ok in (('inclus/livrables', s['included']), ('méthode', s['method']), (f"FAQ {s['faqCount']}", s['faqCount'] > 0)) if ok)
    leads = 'bonne' if s['formOnPage'] and s['ctaAboveFold'] else 'moyenne'
    wt.append([slug, s['words'], pd.get((slug, 'fr'), 0), pd.get((slug, 'en'), 0), pd.get((slug, 'ar'), 0), val, 'transactionnelle (prix, devis)', contenu, f"{leads} (formulaire {'oui' if s['formOnPage'] else 'non'}, CTA au 1er écran : {s['ctaAboveFold']})", rec])
wt.append([])
wt.append(['Une faible demande Keyword Planner ne signifie pas une faible valeur : un visiteur qui cherche le prix d\'un service à panier élevé est proche de l\'achat. Aucun noindex n\'a été appliqué : réglage par page dans la fiche service (Tarifs → « Page tarif : ne pas indexer »).'])
for i, w in enumerate([32, 7, 14, 7, 7, 18, 22, 28, 34, 100], 1):
    wt.column_dimensions[get_column_letter(i)].width = w

# Outils
wo = wb.create_sheet('Outils')
LEAD = {
    'ads-budget': ('élevé', 'Annonceur qui prépare un budget : prospect direct Google Ads'),
    'roas': ('élevé', 'Annonceur qui mesure sa rentabilité : prospect Ads / Meta'),
    'cpa-target': ('élevé', 'Direction commerciale B2B : prospect génération de leads (service lié encore en brouillon)'),
    'conversion-rate': ('élevé', 'Site qui convertit mal : prospect refonte / CRO'),
    'clv': ('élevé', 'E-commerçant qui calcule sa rentabilité client : prospect e-commerce'),
    'geo-checklist': ('élevé', 'Diagnostic GEO : prospect qualifié pour le service GEO (différenciant)'),
    'engagement-rate': ('moyen', 'Marque active sur les réseaux : prospect social media'),
    'whatsapp-link': ('moyen', 'Petites entreprises : volume, panier faible (service lié en brouillon)'),
    'serp-preview': ('moyen', 'Souvent des praticiens SEO (faire soi-même)'),
    'local-schema': ('moyen', 'Entreprises locales : prospect référencement local'),
    'keyword-density': ('faible', 'Rédacteurs / étudiants'),
    'faq-schema': ('faible', 'Profils techniques'),
    'hreflang': ('faible', 'Développeurs et SEO techniques'),
    'robots-txt': ('faible', 'Développeurs (outil corrigé le 12/12 : recherche IA et entraînement séparés)'),
    'llms-txt': ('faible', 'Profils techniques curieux du GEO'),
    'utm': ('faible', 'Marketeurs : utile pour la notoriété, peu de prospects'),
}
wo.append(['Outil', 'Clé', 'Service lié', 'Potentiel de prospects', 'Pourquoi', 'Conversion actuelle', 'Amélioration (réutilise l\'existant)', 'Priorité'])
for t in tools:
    pot, why = LEAD.get(t['key'], ('moyen', ''))
    wo.append([t['title'], t['key'], t['service'], pot, why, 'Lien vers le service + bandeau « Demander un devis » en bas de page ; événement tool_use (GA4)',
               'Après le résultat : CTA contextuel « Faire analyser votre résultat » → /devis avec le service prérempli et la source « outil » ; événement tool_result' if pot == 'élevé' else 'CTA contextuel discret vers le service lié',
               'P1' if pot == 'élevé' else 'P2'])
for i, w in enumerate([44, 16, 28, 12, 60, 50, 80, 8], 1):
    wo.column_dimensions[get_column_letter(i)].width = w

# Parcours
wj = wb.create_sheet('Parcours de conversion')
wj.append(['Étape', 'État', 'Preuve / constat (base isolée, 12/12/2026)', 'Action'])
J = [
    ('Google / moteur IA → page commerciale', 'prêt (non mesurable avant mise en ligne)', 'Pages indexables, sitemap, robots par catégorie, llms.txt ; positions non mesurées', 'GSC + Bing dès la mise en ligne'),
    ('Page commerciale → preuves', 'insuffisant', 'Aucune preuve vérifiée visible en production (avis, logos, études)', 'Fournir preuves et accords (BLOCKERS C2, C3, C8)'),
    ('Preuves → CTA', 'opérationnel', f"CTA « devis » au premier écran : {sum(1 for x in sig if x['ctaAboveFold'] > 0)}/{len(sig)} pages (ordinateur), {sum(1 for x in sig if x['mobileCtaAboveFold'] > 0)}/{len(sig)} (mobile) ; WhatsApp flottant et téléphone sur {sum(1 for x in sig if x['whatsappFloat'])} pages", 'Barre CTA collante mobile (P1)'),
    ('CTA → formulaire', 'opérationnel', f"Formulaire présent sur {sum(1 for x in sig if x['formOnPage'])}/{len(sig)} pages ; 10 champs visibles, 5 obligatoires", 'Formulaire en 2 étapes (P1)'),
]
for st in journey['steps']:
    J.append((f"Test réel : {st['name']}", 'OK' if st['ok'] else 'à revoir', st['detail'], ''))
J += [
    ('Formulaire → CRM', 'opérationnel', 'Lead créé : étape « Nouveau », score 53 (B), canal « recherche payante », UTM + gclid + page source enregistrés', '—'),
    ('CRM → notification', 'partiel', 'Webhook signé reçu (HMAC valide, anti-rejeu) ; aucun e-mail (pas de SMTP) ; Meta CAPI inactive (pas de jeton)', 'Choisir le canal (n8n → WhatsApp / e-mail) ; SMTP si accord'),
    ('Suivi des conversions', 'bloqué', 'Événement generate_lead dans le dataLayer, mais GTM / GA4 / Google Ads / Meta non configurés', 'IDs de tracking (BLOCKERS C9)'),
    ('Qualification', 'opérationnel', 'Pipeline 10 étapes, score et note automatiques, prochaine action, rappels horaires', 'Définir les critères de qualification (budget minimum, services)'),
    ('Rendez-vous', 'manquant', 'Aucune prise de rendez-vous en ligne (événement appointment_booked prévu mais non utilisé)', 'Lien de prise de rendez-vous (outil gratuit, ex. Cal.com / Google Agenda) dans la confirmation et le CRM — sans nouveau module'),
    ('Proposition', 'manuel', 'Étape « Proposition » et montant estimé dans le CRM ; aucun modèle de proposition', 'Modèle de proposition (document) par service'),
    ('Signature', 'manuel', 'Étapes « Négociation » / « Gagné », date de signature prévue', 'Signature électronique gratuite ou PDF signé ; suivi dans le CRM'),
]
for j in J:
    wj.append(list(j))
for i, w in enumerate([44, 30, 90, 70], 1):
    wj.column_dimensions[get_column_letter(i)].width = w

for sh in (wf, wt, wo, wj):
    for i, row in enumerate(sh.iter_rows()):
        for c in row:
            c.font = Font(name=F, size=10, bold=(i == 0), color='FFFFFF' if i == 0 else '000000')
            c.alignment = Alignment(wrap_text=True, vertical='top')
            if i == 0:
                c.fill = PatternFill('solid', fgColor='333498')
    sh.freeze_panes = 'A2'

ws0['A1'] = 'Hooked Agency — audit CRO des pages commerciales (12/12/2026)'
ws0['A1'].font = Font(name=F, bold=True, size=14, color='0B0B2B')
ws0['A2'] = 'Mesuré en mode production (seules les preuves vérifiées sont visibles, comme pour un prospect), ordinateur 1440 px et mobile 390 px, FR / EN / AR.'
ws0['A2'].font = Font(name=F, size=10, italic=True)
L = [('Pages commerciales mesurées', f'=COUNTA(Pages!C2:C{n_pages + 1})'), ('Priorité P0', f'=COUNTIF(Pages!AD2:AD{n_pages + 1},"P0")'), ('Priorité P1', f'=COUNTIF(Pages!AD2:AD{n_pages + 1},"P1")'), ('Priorité P2', f'=COUNTIF(Pages!AD2:AD{n_pages + 1},"P2")'),
     ('Freins moyens par page', f'=ROUND(AVERAGE(Pages!AB2:AB{n_pages + 1}),1)'), ('Pages sans CTA au 1er écran (ordinateur)', f'=COUNTIF(Pages!I2:I{n_pages + 1},0)'), ('Pages avec formulaire', f'=COUNTIF(Pages!K2:K{n_pages + 1},"oui")')]
for i, (k, v) in enumerate(L, start=4):
    ws0.cell(i, 1, k).font = Font(name=F, size=10)
    ws0.cell(i, 2, v).font = Font(name=F, size=10, bold=True)
ws0.cell(12, 1, 'Lecture : le site convertit techniquement (CTA, formulaire, CRM, notification signée), mais il manque l\'essentiel pour convaincre : des preuves vérifiées, des repères de prix et des promesses vérifiables. Ces trois freins dépendent d\'informations que vous seul pouvez fournir.').font = Font(name=F, size=10)
ws0.column_dimensions['A'].width = 48
ws0.column_dimensions['B'].width = 14
import os
os.makedirs('reports/commercial', exist_ok=True)
wb.save('reports/commercial/AUDIT-CRO.xlsx')
print('OK', n_pages, dict(agg))
