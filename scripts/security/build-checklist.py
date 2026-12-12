"""SECURITY-CHECKLIST.xlsx — contrôles OWASP ASVS niveau 2 / Top 10 / API Top 10, état au 12/12/2026."""
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
OK, PART, TODO, NA = 'Conforme', 'Partiel', 'À faire', 'Non applicable'
R = [
 ('Code source et GitHub','Dépôt privé','ASVS 14.1','À faire','Dépôt public au 12/12','Passer en privé (vous)','oui'),
 ('Code source et GitHub','Aucun secret dans l\'historique Git','ASVS 2.10 / A07','Conforme','security:scan : 0 secret sur 41 commits','—','oui'),
 ('Code source et GitHub','Identifiants exposés révoqués','A07','Conforme','Rotation + 33 sessions révoquées ; ancien mot de passe refusé','—','oui'),
 ('Code source et GitHub','Protection des branches main / develop','ASVS 14.1','À faire','Selon votre offre GitHub pour un dépôt privé','Activer (revue obligatoire, push direct interdit)','non'),
 ('Code source et GitHub','Analyse Gitleaks / Semgrep / Trivy','ASVS 14.2','Conforme','Workflow « Sécurité » vert sur GitHub (12/12) : Gitleaks 0 fuite, Semgrep 0 constat bloquant après correctif AES-GCM, Trivy 0 élevée/critique','Hebdomadaire (lundi) + chaque push','oui'),
 ('Code source et GitHub','GitHub Actions durcies','A08','Conforme','Actions épinglées, permissions en lecture, persist-credentials false','—','non'),
 ('Code source et GitHub','Dépendances sans vulnérabilité élevée','A06','Conforme','npm audit : 0 critique, 0 élevée (overrides)','Revue hebdomadaire CI','oui'),
 ('Authentification','2FA obligatoire pour les administrateurs','ASVS 2.7','Conforme','TOTP, proxy, tests A07-2fa','—','oui'),
 ('Authentification','Protection force brute (compte)','ASVS 2.2.1','Conforme','5 échecs / 15 min','—','oui'),
 ('Authentification','Protection credential stuffing (IP)','ASVS 2.2.1','Conforme','10 échecs / 15 min / IP → 429','Doubler par limit_req Nginx','non'),
 ('Authentification','Stockage des mots de passe','ASVS 2.4','Conforme','PBKDF2-SHA256 600 000','—','oui'),
 ('Authentification','Pas d\'énumération de comptes','ASVS 2.5','Conforme','Test forgot-password','—','non'),
 ('Sessions','Déconnexion après inactivité','ASVS 3.3.2','Conforme','Jeton 1 h renouvelé à l\'usage','—','oui'),
 ('Sessions','Révocation à distance','ASVS 3.3.4','Conforme','Security Center','—','oui'),
 ('Sessions','Cookies Secure / HttpOnly / SameSite','ASVS 3.4','Conforme','Test A07-cookie-flags','—','oui'),
 ('Sessions','Jetons non falsifiables','ASVS 3.5','Conforme','JWT modifié / alg none refusés','—','oui'),
 ('Contrôle d\'accès','Moindre privilège testé par rôle et par API','ASVS 4.1 / API5','Conforme','roles-test 44/44','—','oui'),
 ('Contrôle d\'accès','Accès direct aux objets (BOLA / IDOR)','API1','Conforme','Lead par id refusé','—','oui'),
 ('Contrôle d\'accès','Mass assignment (rôles)','API6','Conforme','Élévation refusée','—','oui'),
 ('Contrôle d\'accès','Brouillons invisibles en anonyme','A01','Conforme','A01-anon-drafts','—','oui'),
 ('Contrôle d\'accès','CSRF','ASVS 4.2.2','Conforme','Origine étrangère refusée','—','oui'),
 ('Contrôle d\'accès','Liste d\'IP pour /admin','ASVS 4.3','Partiel','ADMIN_ALLOWED_IPS disponible','Configurer si IP fixes','non'),
 ('Validation et injections','SQL','A03','Conforme','16 variantes','—','oui'),
 ('Validation et injections','XSS','A03','Conforme','Réfléchi testé ; React échappe','—','oui'),
 ('Validation et injections','Formules CSV / Excel','A03','Conforme','Test export','—','oui'),
 ('Validation et injections','Prototype pollution','A03','Conforme','Test','—','non'),
 ('Validation et injections','Open redirect','A01','Conforme','6 variantes ; redirections CMS internes seulement','—','oui'),
 ('Validation et injections','SSRF','A10','Conforme','Aucune URL utilisateur appelée ; happy-dom corrigé','—','oui'),
 ('Fichiers','Type réel vérifié / formats limités','ASVS 12.2','Conforme','HTML, SVG, exe refusés','—','oui'),
 ('Fichiers','Taille limitée','ASVS 12.1','Conforme','413 (16 Mo médias, 8 Mo imports)','—','oui'),
 ('Fichiers','Archives dangereuses (bombe zip, zip slip)','ASVS 12.1.2','Conforme','Inspection avant décompression','—','oui'),
 ('Fichiers','Aucun fichier sensible public','ASVS 12.5','Conforme','15 chemins testés','—','oui'),
 ('API et intégrations','Plafonds de volume et profondeur','API4','Conforme','194 ms au lieu de 158 s','—','oui'),
 ('API et intégrations','Webhooks signés + anti-rejeu','API8','Conforme','HMAC + horodatage testés','Vérifier côté n8n','oui'),
 ('API et intégrations','Jetons privés côté serveur uniquement','ASVS 14.3','Conforme','Seuls NEXT_PUBLIC_* (publics) côté client','—','oui'),
 ('API et intégrations','Turnstile / anti-robots','ASVS 11.1','Partiel','Champ piège + délai ; Turnstile prêt, non configuré','Créer les clés (gratuit)','non'),
 ('Navigateur','Content-Security-Policy','ASVS 14.4.3','Partiel','Report-only + rapports au journal','Appliquer (CSP_ENFORCE) après le staging','oui'),
 ('Navigateur','HSTS','ASVS 14.4.5','Partiel','Posé en HTTPS (Next + Nginx)','Vérifier au staging','oui'),
 ('Navigateur','nosniff / Referrer / Permissions / COOP / frame-ancestors','ASVS 14.4','Conforme','Test en-têtes','—','non'),
 ('Données (CRM)','Accès par rôle aux leads','ASVS 8.1','Conforme','Tests','—','oui'),
 ('Données (CRM)','Journal des consultations et modifications','ASVS 7.2','Conforme','lead-viewed / lead-changed','—','oui'),
 ('Données (CRM)','Conservation et droits des personnes outillés','09-08','Conforme','Scripts retention / data-subject (simulation)','Valider les durées','oui'),
 ('Données (CRM)','Déclaration CNDP et relecture juridique','09-08','À faire','—','Vous + juriste','oui'),
 ('Données (CRM)','Aucun envoi de leads vers une IA externe','09-08','Conforme','Traduction limitée aux contenus éditoriaux','—','oui'),
 ('Base et workers','Compte applicatif sans privilège','ASVS 1.4','Partiel','Validé sur PostgreSQL ; Docker non testé','Tester au staging','oui'),
 ('Base et workers','Aucun port de base public, réseau interne','ASVS 14.3','Conforme','docker-compose (internal)','—','oui'),
 ('Base et workers','Secrets différents par environnement','ASVS 2.10','Conforme','init-env.sh génère par environnement','—','oui'),
 ('Base et workers','Tâches planifiées sûres','A04','Conforme','Rôle vérifié à l\'exécution ; démarrage au boot ; une exécution par job','—','non'),
 ('Sauvegardes','Sauvegarde quotidienne + intégrité','ASVS 10','Partiel','Scripts prêts, restauration testée en local','Activer sur le serveur','oui'),
 ('Sauvegardes','Copie externe chiffrée','ASVS 6','À faire','rclone crypt prêt','Choisir le stockage','oui'),
 ('Sauvegardes','Restauration testée sur le serveur (RTO)','—','À faire','Local : 1 s + 2 s ; deploy/restore-test.sh prêt (testé en local : 6 s, comptages identiques)','bash deploy/restore-test.sh staging (+ --offsite)','oui'),
 ('Hébergement','SSH par clé, root désactivé, UFW, Fail2ban','—','À faire','VPS-HARDENING.md','Au staging','oui'),
 ('Hébergement','Cloudflare Full Strict + origine protégée','—','À faire','VPS-HARDENING.md §5','Au staging','non'),
 ('Hébergement','Docker durci','—','Partiel','Configuration prête, non exécutée','Au staging','oui'),
 ('Supervision','Journal append-only + alertes','ASVS 7','Conforme','security-events ; SECURITY_WEBHOOK_URL','Configurer le webhook','non'),
 ('Supervision','Security Center (super-admin)','—','Conforme','/admin/security','—','non'),
 ('Tests','Tests de sécurité sur le staging (ZAP, Trivy image)','—','À faire','deploy/staging-security-scan.sh prêt (Trivy épinglé, ZAP passif, en-têtes)','bash deploy/staging-security-scan.sh staging','oui'),
]
wb = Workbook(); ws0 = wb.active; ws0.title = 'Synthèse'; ws = wb.create_sheet('Contrôles')
ws.append(['Domaine','Contrôle','Référence','État','Preuve','Action','Bloquant production'])
for r in R: ws.append(list(r))
F='Arial'; FILL={OK:'D9F2E3',PART:'FFF1CC',TODO:'F8C9C9',NA:'E6E6E6'}
for i,w in enumerate([24,52,16,14,60,44,12],1): ws.column_dimensions[get_column_letter(i)].width=w
for c in ws[1]: c.font=Font(name=F,bold=True,color='FFFFFF'); c.fill=PatternFill('solid',fgColor='333498')
for row in ws.iter_rows(min_row=2):
  for c in row: c.font=Font(name=F,size=10); c.alignment=Alignment(wrap_text=True,vertical='top')
  if row[3].value in FILL: row[3].fill=PatternFill('solid',fgColor=FILL[row[3].value])
dv=DataValidation(type='list',formula1=f'"{OK},{PART},{TODO},{NA}"'); ws.add_data_validation(dv); dv.add(f'D2:D{len(R)+1}')
ws.freeze_panes='C2'; ws.auto_filter.ref=f'A1:G{len(R)+1}'; n=len(R)+1
ws0['A1']='Hooked Agency — checklist de sécurité (12/12/2026)'; ws0['A1'].font=Font(name=F,bold=True,size=14)
ws0['A2']='OWASP ASVS 4.0 niveau 2, OWASP Top 10, OWASP API Security Top 10. Changez la colonne « État » au fil des actions : la synthèse se met à jour.'; ws0['A2'].font=Font(name=F,size=10,italic=True)
rows=[('Contrôles',f'=COUNTA(Contrôles!B2:B{n})')]+[(s,f'=COUNTIF(Contrôles!D2:D{n},"{s}")') for s in (OK,PART,TODO,NA)]+[('Bloquants non conformes',f'=COUNTIFS(Contrôles!G2:G{n},"oui",Contrôles!D2:D{n},"<>{OK}")'),('Production autorisée ?',f'=IF(B9=0,"GO possible","NO-GO")')]
for i,(k,v) in enumerate(rows,start=4): ws0.cell(i,1,k).font=Font(name=F,size=10); ws0.cell(i,2,v).font=Font(name=F,size=10,bold=True)
ws0.column_dimensions['A'].width=36; ws0.column_dimensions['B'].width=16
wb.save('reports/security/SECURITY-CHECKLIST.xlsx'); print('OK',len(R))
