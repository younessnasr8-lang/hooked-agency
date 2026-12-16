---
name: redaction-article-seo
description: Méthode obligatoire pour rédiger, optimiser ou relire un article Insights de Hooked Agency (FR/EN/AR), fondée sur les recommandations officielles de Google (contenu utile, E-E-A-T, IA) et sur le flux de travail Semrush en 4 étapes (recherche, plan, rédaction, révision). À charger avant toute rédaction d'article.
---

# Rédaction d'articles SEO et GEO — méthode Hooked

Références à relire en cas de doute (les consulter, ne pas les recopier) :
- Google — Créer du contenu utile, fiable et axé sur les personnes : https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=fr
- Google — Contenu généré par IA : https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=fr
- Google — Règles anti-spam (contenu à grande échelle) : https://developers.google.com/search/docs/essentials/spam-policies?hl=fr
- Semrush — Rédiger des articles SEO, le guide en 4 étapes : https://www.semrush.com/knowledge-base/fr/articles/18179951-rediger-des-articles-seo-avec-semrush-le-guide-en-4-etapes

Les règles de CLAUDE.md s'appliquent en premier (aucune donnée inventée, aucun tarif non validé, publication sur validation humaine).

## Étape 1 — Recherche (Semrush : « effectuer des recherches »)
1. Partir des mots-clés réels de Hooked OS (collection Keywords : Keyword Planner, Search Console). Jamais de volume estimé.
2. Regrouper les variantes d'une même intention en **un seul groupe = une seule URL**. Enregistrer l'article comme page cible de ces mots-clés.
3. **Contrôle anti-cannibalisation** avant d'écrire :
   - l'article vise une intention informationnelle (guide, comparatif, prix, « comment », définition) ;
   - aucune page service ne vise ce groupe dans son Title ou son H1, et l'article ne vise aucun mot-clé « agence X » / « création X » d'une page service ;
   - regarder les 10 premiers résultats Google : s'ils sont surtout des pages d'agences, la requête est commerciale → elle reste sur la page service, pas d'article.
4. Analyser les pages qui se classent : sous-sujets couverts, questions posées (« Autres questions posées », recherches associées), et surtout **ce qui manque** — l'article doit combler ces lacunes, pas les reformuler.
5. Outils Semrush payants (Keyword Magic Tool, SEO Content Template, SEO Writing Assistant, ContentShake) : **aucune utilisation sans accord écrit** (abonnement Guru requis). Sans eux, faire l'analyse manuellement et le noter dans le brief.

## Étape 2 — Plan (Semrush : « définir le plan »)
- Brief enregistré avant rédaction : mot-clé principal, variantes, intention, lecteur visé (dirigeant ou responsable marketing au Maroc), page service à relier, questions à couvrir, sources à consulter.
- Structure : un seul H1 ; **réponse directe en 2–3 phrases en tête** (utile pour Google et pour les moteurs IA) ; H2 qui répondent chacun à une vraie question ; tableau pour tout comparatif ; FAQ de 4 à 6 questions réellement posées ; CTA final vers la page service ou le devis.
- Pas de nombre de mots imposé : Google indique qu'il ne favorise pas une longueur donnée. La longueur suit le besoin du lecteur ; viser la couverture complète du sujet sans remplissage.

## Étape 3 — Rédaction
Critères Google à respecter (questions de qualité du guide « contenu utile ») :
- **Apport original** : expérience de terrain de Hooked au Maroc, méthode, exemples concrets marocains (paiement CMI, paiement à la livraison, arabe/darija, villes), comparaison réellement testée. Un article qui ne fait que résumer d'autres sources n'est pas publié.
- **Fiabilité** : chaque chiffre, prix ou fait vérifiable a une source officielle citée et datée (champ `sources`). Prix : uniquement tarifs publics officiels sourcés, ou tarifs Hooked validés. Sinon, expliquer les facteurs de coût sans montant.
- **Qui** : un auteur réel identifiable avec une page auteur (collection Experts) et un relecteur (`reviewedBy`). Jamais d'auteur inventé, de faux titre ou de portrait généré.
- **Comment** : la rédaction est assistée par IA ; un humain de Hooked relit, corrige et valide avant publication (champ `review`). Pour un comparatif, dire sur quoi il repose (documentation officielle consultée le …, tests réalisés).
- **Pourquoi** : l'article existe parce que les clients de Hooked se posent la question, pas pour capter du trafic. Pas de sujet hors expertise Hooked, pas de sujet choisi seulement parce qu'il est tendance.
- Titre clair, sans exagération ni promesse choc. Aucune faute d'orthographe. Ton : expert, direct, vouvoiement.
- Comparatifs : on compare des outils, plateformes ou options, **jamais Hooked contre des agences nommées**, aucun classement d'agences, aucun dénigrement.
- Liens internes : 2 à 5 liens HTML vers la page service, le devis et des articles proches, avec un libellé commercial naturel (jamais le mot-clé de l'article comme ancre vers la page service).

## Étape 4 — Révision (Semrush : « réviser pour optimiser »)
Checklist avant de proposer la publication :
- [ ] Title ≤ 60 caractères avec le mot-clé principal ; meta description ≤ 155 caractères, incitative.
- [ ] H1 unique ; slug court et localisé ; canonical et hreflang corrects ; Schema.org `Article` + `FAQPage` si FAQ.
- [ ] Réponse directe en tête ; chaque H2 apporte une information utile.
- [ ] Toutes les sources présentes et ouvertes ; aucun chiffre sans source ; dates de consultation notées.
- [ ] Lisibilité : phrases courtes, paragraphes de 2–4 lignes, listes et tableaux là où ils aident.
- [ ] Originalité : pas de passage recopié ou paraphrasé de près d'une autre page.
- [ ] Image propre à Hooked (pas d'image de tiers sans droit), texte alternatif descriptif.
- [ ] Auteur et relecteur réels renseignés.
- [ ] Contrôle anti-cannibalisation refait sur Hooked OS.
- [ ] Statut brouillon sur le staging ; publication en production uniquement après validation humaine.

## Après publication
- Ne jamais changer la date pour paraître récent sans mise à jour réelle ; `updatedOn` seulement si le contenu a vraiment changé.
- Suivre dans Hooked OS : impressions et positions (Search Console), citations IA (relevés GEO), leads attribués.
- Revoir l'article à 90 jours : compléter ce qui manque d'après les requêtes Search Console réelles.

## Traductions EN et AR
Rédiger en français, faire valider, puis adapter (pas traduire mot à mot) en EN et AR selon les mots-clés réels de chaque langue. Une langue sans demande mesurée n'est pas produite.
