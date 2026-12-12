# Checklist de conversion — à vérifier avant et après la mise en ligne

Résultats mesurés le 12/12/2026 en mode production sur la base isolée. Le détail page par page est dans `AUDIT-CRO.xlsx` ; le parcours testé dans `reports/cro/journey-browser.json`.

## Page commerciale (chaque service, ville, page locale)
- [x] Un seul H1 visible au premier écran (mobile compris) — 153/153
- [x] CTA « devis » visible sans défiler sur ordinateur — 149/153
- [x] CTA visible sans défiler sur mobile — 153/153
- [x] WhatsApp flottant + lien téléphone — 153/153
- [x] Pas de défilement horizontal sur mobile — 153/153
- [ ] Au moins une preuve vérifiée (avis, étude de cas, logo autorisé) — **0/153**
- [ ] Promesse vérifiable (sans engagement, recommandation écrite avant engagement) — 4/153
- [ ] Délai de réponse affiché — 25/153
- [ ] Repère de prix (fourchette validée ou exemple de budget) — 0/153
- [ ] FAQ qui traite prix, délais, engagement et résultats — 5/153
- [x] Méthode et livrables détaillés — 74/153 (à compléter)
- [ ] Bloc « Pourquoi Hooked » spécifique au service

## Formulaire
- [x] Validation serveur, champ piège, délai minimal, limite par IP
- [x] Consentement explicite et lien vers la politique de confidentialité
- [x] Attribution : UTM, gclid, fbclid, page source (testé : lead n°14)
- [ ] Formulaire réduit à 4 champs obligatoires en 2 étapes (aujourd'hui 10 champs dont 5 obligatoires)
- [ ] Turnstile activé si du spam apparaît (gratuit)
- [ ] Message de confirmation avec la prochaine étape et le lien de rendez-vous

## Après l'envoi
- [x] Lead créé dans le CRM avec score et note (testé : 53, B)
- [x] Événement `generate_lead` dans le dataLayer (testé)
- [x] Webhook signé reçu (testé : HMAC valide, horodatage frais)
- [ ] Notification réelle reçue sur WhatsApp ou par e-mail (canal à choisir)
- [ ] Conversion remontée dans GA4, Google Ads et Meta (IDs à fournir)
- [ ] Première réponse en moins de 2 h ouvrées (indicateur CRM)
- [ ] Rendez-vous proposé (lien de réservation)
- [ ] Proposition envoyée (modèle par service), étape CRM « Proposition »
- [ ] Signature, étape CRM « Gagné », montant renseigné

## Outils gratuits (6 à fort potentiel)
- [ ] CTA contextuel après le résultat (budget Ads, ROAS, coût par lead, taux de conversion, CLV, diagnostic GEO)
- [ ] Devis prérempli avec le service et la source « outil »

## Contrôle mensuel
- [ ] Taux de conversion par page (GA4) et par service (CRM)
- [ ] Motifs de perte des leads
- [ ] Pages en positions 5 à 20 (Search Console)
