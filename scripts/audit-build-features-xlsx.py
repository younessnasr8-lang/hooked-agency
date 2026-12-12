"""INVENTAIRE-FONCTIONNALITES.xlsx — inventaire des modules de Hooked OS et du site (audit du 12/12/2026).

Chaque ligne : statut réel constaté, données réelles en base de développement, tests effectués, preuve (capture),
dépendances, anomalies, actions restantes, priorité. Usage : python3 scripts/audit-build-features-xlsx.py
"""
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OP, OPV, PART, VPS, ABS = ('Opérationnel', 'Opérationnel — sans données réelles', 'Partiel',
                          'Prêt — dépend d\'un accès / du VPS', 'Absent')
R = [
    # Module, Fonction, Emplacement, Statut, Données réelles (base dev), Tests, Preuve, Dépendances, Anomalies, Actions, Priorité
    ('CMS et Page Builder', 'Pages institutionnelles et légales (17 blocs : hero, texte, cartes, FAQ, CTA, formulaire, équipe, références, études de cas, avis, tarifs, tableau, média, coordonnées, liens, services, villes)',
     'Contenu → Pages (Page Builder)', OP, '22 pages : 8 publiées, 14 brouillons', 'E2E (preview, blog), QA SEO 447 pages, capture', 'a02, a03, s12',
     '—', 'En-tête et fil d\'Ariane invisibles (blanc sur blanc) sur toutes les pages Page Builder depuis la v0.7 — corrigé le 12/12, 96/96 E2E', 'Relire visuellement les 8 pages publiées après correctif', 'P0'),
    ('CMS et Page Builder', 'Modèles de pages (créer une page depuis un modèle, enregistrer comme modèle)', 'Contenu → Modèles de pages', OP, '5 modèles', 'Test Hooked OS v0.14 (page fictive)', 'a04', '—', '—', '—', 'P2'),
    ('CMS et Page Builder', 'Textes du site sans code (4 ensembles, valeurs par défaut FR/EN/AR, champ vide = texte d\'origine)', 'Textes du site', OP, 'Aucun texte modifié (valeurs par défaut)', 'Cycle brouillon → publication FR/EN, rôles', 'a38', '—', '—', '—', 'P2'),
    ('CMS et Page Builder', 'Menus, sous-menus, pied de page', 'Réglages du site → Navigation', OP, 'Brouillon prêt (reproduit le menu actuel), non publié', 'Rendu identique (25 liens menu, 32 pied de page), brouillon sans effet', 'a37, s01', '—', '—', 'Publier le brouillon en local (décision du 12/12) puis contrôle visuel', 'P1'),
    ('CMS et Page Builder', 'Brouillons, versions, restauration, publication programmée, « Modifié par »', 'Toutes les collections éditoriales', OP, '—', 'Publication programmée sans aucune visite (12/12) : exécutée à l\'heure ; traducteur refusé', 'a13b (v0.15), a45', 'Serveur ou worker en marche', 'File de tâches démarrée seulement à la 1re requête — corrigé le 12/12 (src/instrumentation.ts)', '—', 'P0'),
    ('Pages commerciales', 'Services (page nationale, sous-services, FAQ, tarifs, maillage, assistant SEO)', 'Pages commerciales → Services', OP, '24 services : 15 publiés (14 avec modifications en brouillon), 9 brouillons ; 147 sous-services', 'E2E, QA SEO, captures', 'a05, a06, a07, s04', '—', 'Champ « intention de recherche » vide partout', 'Relire et publier les 9 services en brouillon', 'P1'),
    ('Pages commerciales', 'Villes (6) et services × villes (contenu local réel + case « contrôle qualité » obligatoire)', 'Pages commerciales → Villes / Services × villes', OP, '6 villes publiées ; 16 pages locales : 11 publiées, 5 brouillons', 'Hook qualité testé, QA SEO', 'a08, a10, s05, s06', '—', 'Mot-clé principal non renseigné (villes, pages locales)', 'Renseigner le mot-clé principal ; relire les 5 pages locales', 'P1'),
    ('Pages commerciales', 'Secteurs (18, page activable)', 'Pages commerciales → Secteurs', PART, '18 secteurs, tous désactivés (aperçu seulement), 116–409 mots', 'QA SEO en aperçu', 'a09', '—', 'Contenu court ; doublons de périmètre (BTP / BTP & Immobilier, E-commerce / Retail & E-commerce, Tourisme ×2)', 'Choisir les secteurs à activer, fusionner les doublons, enrichir', 'P1'),
    ('Pages commerciales', 'Pages tarifs par service (« Sur devis », fourchettes affichées seulement si validées)', '/fr/tarifs/…', OP, '14 publiées ×3 langues, 7 masquées (service en brouillon)', 'QA SEO, similarité mesurée (≈ 50 % de texte propre)', 's09', 'Grille tarifaire validée', 'Aucun prix ni fourchette ; pas de réglage noindex par page tarif', 'Ajouter une case « noindex » ; l\'appliquer aux 8 pages sans demande de prix (voir SEO)', 'P0'),
    ('Preuves', 'Études de cas (résultats chiffrés, champ verified)', 'Preuves → Études de cas', OPV, '3 exemples du seed (+156 %, +180 %, +240 %) non vérifiés : visibles en staging seulement', 'Filtre verified contrôlé dans le code', 'a11, a12', 'Données clients réelles + accord écrit', 'Les exemples s\'affichent sur le staging avec la mention « Exemple à remplacer »', 'Remplacer par de vraies études (questionnaire dans la ROADMAP) ; dépublier les exemples avant toute démo externe', 'P1'),
    ('Preuves', 'Clients / logos (autorisation et vérification)', 'Preuves → Clients (logos)', OPV, '17 logos « à vérifier » (RAM, OCP, Renault…) : masqués en production', 'Filtre verified + permission', 'a13', 'Accord écrit de chaque client', '—', 'Obtenir les accords ou retirer', 'P1'),
    ('Preuves', 'Experts / équipe', 'Preuves → Experts', PART, '8 profils publiés (prénoms, fonctions)', 'Lecture du code', 'a15', 'Accord de chaque personne', 'Aucun contrôle de validation : les 8 profils s\'afficheraient en production sur les pages services, sans accord confirmé', 'Ajouter un champ « Accord confirmé » (masqué sinon) ou dépublier jusqu\'à confirmation', 'P0'),
    ('Preuves', 'Témoignages et avis clients', 'Preuves → Témoignages / Avis', OPV, '0 témoignage, 0 avis', '—', 'a14, a16', 'Liens fiches Google / Clutch de Hooked Agency', '—', 'Importer de vrais avis (sans reprise de Hooked Digital)', 'P2'),
    ('SEO et GEO Intelligence', 'Tableau de bord SEO & GEO (données réelles de la base uniquement)', 'Hooked OS → SEO & GEO Intelligence', OP, 'Synthèse contenus, mots-clés, maillage, IA', 'E2E intelligence, capture', 'a17', '—', '—', '—', 'P2'),
    ('SEO et GEO Intelligence', '12 automatisations SEO/GEO (assistant, meta, FAQ, maillage, redirections, audit, cannibalisation…)', 'Hooked OS → Outils SEO', OP, '—', 'Test Hooked OS v0.14', 'a18', 'Moteur de traduction pour l\'une d\'elles', '—', '—', 'P2'),
    ('SEO et GEO Intelligence', 'Opportunity Engine (opportunités et plan de publication)', 'Intelligence → Opportunités', PART, '184 opportunités', 'E2E admin', 'a20', 'Mots-clés à jour', 'Calculées avec le défaut de statut « publié » (14 services publiés vus comme brouillons) : recommandations « compléter la page » erronées', 'Après correctif (12/12) : relancer le calcul (sur votre accord)', 'P0'),
    ('SEO et GEO Intelligence', 'Concurrents et observations', 'Intelligence → Concurrents', OP, '23 concurrents, 28 observations', 'Capture', 'a21', '—', '—', 'Compléter au fil de l\'eau', 'P2'),
    ('SEO et GEO Intelligence', 'Prompts IA (GEO) et observations des moteurs IA', 'Intelligence → Prompts IA / Observations IA', VPS, '1 466 prompts ; 0 observation', 'Capture', 'a22, a23', 'Clés API payantes (GEO_API_ENABLED) — non autorisées', 'Aucune mesure réelle de visibilité IA', 'Saisie manuelle mensuelle d\'un échantillon (gratuit) en attendant', 'P2'),
    ('SEO et GEO Intelligence', 'Performances Google / Bing (Search Console, Webmaster Tools) et PageSpeed', 'Intelligence → Performances / PageSpeed', VPS, '0 ligne', 'Code d\'import prêt', 'a25, a26, a27', 'Site en ligne + accès GSC/Bing (+ clé PageSpeed facultative)', 'Positionnement réel non mesurable aujourd\'hui', 'Brancher après la mise en ligne', 'P1'),
    ('Mots-clés', 'Keyword Intelligence (import, classification, mapping, export)', 'Intelligence → Mots-clés & prompts', PART, '22 954 mots-clés (Keyword Planner, Maroc, 10/12/2026, fourchettes)', 'E2E import/export, capture', 'a19', '—', 'Défaut corrigé le 12/12 : 10 922 mots-clés « page manquante » pointent vers une page publiée (1 service publié sur 15 était reconnu)', 'Relancer le mapping (sur votre accord) ; nettoyer les mots-clés hors cible', 'P0'),
    ('Maillage interne', 'Internal Linking Engine (auto / manuel / désactivé, reconstruction après publication)', 'Intelligence → Maillage interne', OP, '903 liens automatiques, 0 orphelin parmi les pages commerciales', 'E2E maillage 1/1 (invalidation du cache corrigée le 11/12)', 'a24', '—', '—', '—', 'P2'),
    ('Traductions FR/EN/AR', 'Mémoire de traduction, retraduction ciblée, comparaison, glossaire', 'Hooked OS → Traductions', PART, '6 180 champs suivis ; glossaire vide', 'Moteur simulé (11/12), capture', 'a28, a29', 'LibreTranslate (modèles bloqués par le réseau de cet environnement)', 'Glossaire de marque vide', 'Remplir le glossaire ; tester LibreTranslate sur votre machine ou après autorisation des domaines de modèles', 'P1'),
    ('CRM et pipeline', 'Leads (pipeline 8 étapes, score, attribution UTM/gclid/fbclid, prochaine action)', 'CRM → Leads', OP, '8 leads de test (conservés)', 'E2E CRM, capture', 'a30, a31', '—', 'KPI coût par lead vides (aucune dépense saisie)', 'Saisir les dépenses publicitaires réelles', 'P2'),
    ('CRM et pipeline', 'Tâches commerciales, rappels horaires (webhook)', 'CRM → Tâches commerciales', VPS, '0 tâche', 'Job horaire testé (v0.12)', 'a32', 'LEADS_WEBHOOK_URL (n8n, WhatsApp…) ou SMTP', 'Sans webhook ni SMTP : alertes visibles seulement dans le panneau CRM', 'Choisir le canal de notification', 'P1'),
    ('CRM et pipeline', 'Dépenses publicitaires (CPL, ROAS)', 'CRM → Dépenses publicitaires', OPV, '0 ligne', '—', 'a33', '—', '—', 'Saisie mensuelle ou import', 'P2'),
    ('Marketing Automation', 'Automatisations existantes : rappels CRM, webhook leads, Meta CAPI, publications programmées, automatisations SEO', 'CRM, Tâches planifiées, Outils SEO', PART, '—', 'Jobs testés', 'a45, a46', 'Webhook / SMTP / jeton CAPI', 'Pas de séquences e-mail, de nurturing ni de segmentation : pas de module dédié', 'Ne pas construire maintenant ; décider après la mise en ligne (n8n gratuit via webhook)', 'P2'),
    ('Tracking Center', 'GTM, GA4, Google Ads, Meta Pixel, codes de vérification, Consent Mode v2 ; événements generate_lead, clics téléphone/WhatsApp/e-mail, tool_use', 'Paramètres du site → Tracking & consentement', VPS, 'Aucun ID renseigné ; consentement actif', 'Bandeau testé (E2E), événements dans le code', 'a34', 'IDs de tracking, jeton CAPI', 'Pas de vue « Tracking Center » dédiée ni de contrôle de bon fonctionnement', 'Renseigner les IDs ; vérifier avec GTM Preview sur le staging', 'P1'),
    ('Security Center', 'Rôles, verrouillage, limitation de débit, garde de publication, en-têtes, sauvegardes', 'Réparti (Utilisateurs, code, scripts)', ABS + ' (fonctions présentes)', '—', 'Rôles 28/28, audit sécurité 12/12', 'a41', '—', 'Pas de tableau de bord sécurité ; voir SECURITY-AUDIT.md', 'Pas de nouveau module : traiter les points P0/P1 de SECURITY-AUDIT.md', 'P2'),
    ('Formulaires et SMTP', 'Formulaire de devis/contact (validation, honeypot, limitation, consentement, attribution → lead)', 'Site : /fr/devis, bloc Formulaire', OP, '8 leads de test', 'E2E CRM ; IP falsifiable corrigée le 12/12', 's11', '—', 'Limitation de débit contournable via X-Forwarded-For — corrigé', '—', 'P0'),
    ('Formulaires et SMTP', 'E-mails (accusé de réception, notification interne, mot de passe oublié)', '—', VPS, 'Aucun adaptateur e-mail : messages écrits dans les journaux', 'Journal serveur', '—', 'Service SMTP (dépense éventuelle à autoriser)', 'Aucune notification e-mail envoyée', 'Choisir un SMTP (offres gratuites limitées possibles)', 'P1'),
    ('Médias', 'Médiathèque (WebP, variantes AVIF, Open Graph JPEG, ALT FR/EN/AR, droits d\'utilisation)', 'Contenus → Médias', OP, '179 médias WebP', 'Captures ; formats acceptés restreints le 12/12 (plus de SVG)', 'a39, a40', '—', '—', '—', 'P2'),
    ('Utilisateurs', '7 rôles (super-admin, admin, SEO, rédacteur, traducteur, commercial, analyste), verrouillage 5 essais / 15 min, session 8 h', 'Administration → Utilisateurs', OP, '2 comptes en dev (admin, qa)', 'Rôles 28/28', 'a41, a44', '—', 'Pas de double authentification ; compte qa au mot de passe public (dépôt public) — neutralisé dans l\'export du 12/12', 'Créer les vrais comptes nominatifs sur le staging', 'P0'),
    ('Analytics et reporting', 'Indicateurs CRM, avancement avant mise en ligne, tableau Intelligence, exports CSV', 'Tableau de bord, CRM, Intelligence', PART, 'Avancement 3/14', 'Captures', 'a01, a30', 'GA4 / GSC branchés', 'Pas de rapport client ni d\'export programmé ; GA4 non lu dans le dashboard', 'Après mise en ligne : rapport mensuel simple (GSC + leads)', 'P2'),
    ('Exploitation', 'Redirections 301 automatiques (changement d\'alias, boucles et chaînes)', 'Administration → Redirections', OP, '0 redirection', 'Test v0.14', 'a42', '—', '—', '—', 'P2'),
    ('Exploitation', 'Import / export Excel-CSV, SEO en masse, journal', 'Hooked OS → Import/export, SEO en masse', OP, '—', 'Tests v0.15 (simulation → brouillons)', 'a43, a44, a46', '—', '—', '—', 'P2'),
    ('Exploitation', 'Sauvegarde, restauration, export initial, surveillance, rollback', 'deploy/*.sh', VPS, '—', 'Export → restauration → démarrage testés ; comptes neutralisés dans l\'export (12/12)', '—', 'VPS, stockage externe (non activé)', 'Export du 11/12 encore présent avec les anciens mots de passe', 'Ne pas utiliser staging-data/20261211-0826 ; refaire l\'export au moment du staging', 'P1'),
    ('Site public', 'Sitemap, robots.txt piloté (robots IA de recherche autorisés), llms.txt, hreflang, canonical, données structurées', 'Site', OP, '228 URL indexables visées', 'QA SEO 447 pages, 0 erreur', 's01–s14', '—', 'Aucune date de mise à jour balisée, aucune source externe citée', 'Voir INVENTAIRE-SEO-GEO.xlsx', 'P1'),
    ('Site public', 'Blog, Academy (25 guides), comparatifs (9), outils gratuits (16), Observatory', 'Site', PART, 'Blog : 0 article publié ; 25 guides et 9 comparatifs en brouillon ; 16 outils publiés', 'QA SEO', 's08, s10', 'Relecture', 'Blog vide en production ; 54 catégories vides non routées', 'Relire et publier par lots', 'P1'),
]

HDR = ['Module', 'Fonctionnalité', 'Emplacement', 'Statut réel', 'Données réelles (base de dev)', 'Tests effectués',
       'Preuve (capture)', 'Dépendances', 'Anomalies', 'Actions restantes', 'Priorité']
WID = [20, 52, 30, 26, 34, 34, 14, 30, 46, 44, 9]
FILL = {OP: 'D9F2E3', OPV: 'E8F4FD', PART: 'FFF1CC', VPS: 'EDE9FF', 'Absent (fonctions présentes)': 'FBE0E0'}
PFILL = {'P0': 'F8C9C9', 'P1': 'FFE3B3', 'P2': 'E6E6E6'}
thin = Side(style='thin', color='D0D4E4')
B = Border(left=thin, right=thin, top=thin, bottom=thin)
F = 'Arial'

wb = Workbook()
ws0 = wb.active
ws0.title = 'Synthèse'
ws = wb.create_sheet('Inventaire')
ws.append(HDR)
for r in R:
    ws.append(list(r))
for c, w in enumerate(WID, 1):
    ws.column_dimensions[get_column_letter(c)].width = w
for cell in ws[1]:
    cell.font = Font(name=F, bold=True, color='FFFFFF')
    cell.fill = PatternFill('solid', fgColor='333498')
    cell.alignment = Alignment(wrap_text=True, vertical='center')
    cell.border = B
for row in ws.iter_rows(min_row=2):
    for cell in row:
        cell.font = Font(name=F, size=10)
        cell.alignment = Alignment(wrap_text=True, vertical='top')
        cell.border = B
    st, pr = row[3], row[10]
    if st.value in FILL:
        st.fill = PatternFill('solid', fgColor=FILL[st.value])
    if pr.value in PFILL:
        pr.fill = PatternFill('solid', fgColor=PFILL[pr.value])
        pr.font = Font(name=F, size=10, bold=True)
ws.freeze_panes = 'C2'
ws.auto_filter.ref = f'A1:K{len(R) + 1}'
dv = DataValidation(type='list', formula1='"P0,P1,P2"', allow_blank=False)
ws.add_data_validation(dv)
dv.add(f'K2:K{len(R) + 1}')
n = len(R) + 1

# Synthèse (formules)
ws0['A1'] = 'Hooked Agency — inventaire des fonctionnalités (audit du 12/12/2026, commit de départ c54fa90)'
ws0['A1'].font = Font(name=F, bold=True, size=14, color='0B0B2B')
ws0['A2'] = 'Statuts constatés sur la base de développement et la base de test isolée. Aucune donnée inventée : « sans données réelles » = module prêt mais vide.'
ws0['A2'].font = Font(name=F, size=10, italic=True)
ws0.append([])
ws0.append(['Statut réel', 'Nombre de fonctionnalités'])
for s in [OP, OPV, PART, VPS, 'Absent (fonctions présentes)']:
    ws0.append([s, f'=COUNTIF(Inventaire!$D$2:$D${n},A{ws0.max_row + 1})'])
ws0.append(['Total', f'=SUM(B5:B{ws0.max_row})'])
ws0.append([])
ws0.append(['Priorité des actions', 'Nombre'])
pstart = ws0.max_row + 1
for p in ['P0', 'P1', 'P2']:
    ws0.append([p, f'=COUNTIF(Inventaire!$K$2:$K${n},A{ws0.max_row + 1})'])
ws0.append([])
ws0.append(['Légende des priorités'])
ws0.append(['P0', 'Bloquant ou risque (sécurité, donnée non validée visible, défaut visible) — avant toute démonstration externe ou staging'])
ws0.append(['P1', 'Nécessaire avant la mise en production'])
ws0.append(['P2', 'Amélioration ou après la mise en ligne'])
ws0.column_dimensions['A'].width = 36
ws0.column_dimensions['B'].width = 90
for row in ws0.iter_rows(min_row=4):
    for cell in row:
        if cell.value is not None:
            cell.font = Font(name=F, size=10, bold=cell.row in (4, pstart - 1, pstart + 4))
for r in (4, pstart - 1):
    for c in ('A', 'B'):
        ws0[f'{c}{r}'].fill = PatternFill('solid', fgColor='EDE9FF')
wb.save('reports/audit/INVENTAIRE-FONCTIONNALITES.xlsx')
print('OK', len(R), 'lignes')
