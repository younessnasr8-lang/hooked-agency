import type { Guide } from './types'

/** Lot 3 : campagne Facebook Ads, fondamentaux SEO, backlinks, B2B vs B2C. */
export const BATCH3: Guide[] = [
  {
    key: 'facebook-ads',
    opps: [45],
    category: 'meta-ads',
    services: [111],
    tools: ['ads-budget', 'roas', 'cpa-target', 'utm'],
    kp: '(facebook|meta).*(ads|publicit|pub)|(اعلان|إعلان).*(فيسبوك|فيس)',
    sources: [
      {
        title: 'Meta Business — Centre d’aide Ads Manager',
        url: 'https://www.facebook.com/business/help',
      },
      {
        title: 'Meta — API Conversions (documentation)',
        url: 'https://developers.facebook.com/docs/marketing-api/conversions-api',
      },
      {
        title: 'Meta Blueprint — formations officielles',
        url: 'https://www.facebook.com/business/learn',
      },
    ],
    loc: {
      fr: {
        title: 'Créer une campagne Facebook Ads efficace : le guide complet',
        slug: 'creer-campagne-facebook-ads-guide',
        keyword: 'créer facebook ads',
        seoTitle: 'Créer une campagne Facebook Ads efficace : guide complet',
        seoDescription:
          'Objectif, pixel et API Conversions, audiences, créations, budget, phase d’apprentissage et mesure : comment créer une campagne Facebook et Instagram Ads rentable.',
        excerpt:
          'Une campagne Facebook Ads rentable se prépare avant d’ouvrir le gestionnaire de publicités : mesure, offre, créations et budget cohérent avec votre coût par lead acceptable.',
        body: `
Créer une campagne Facebook Ads efficace suit six étapes : installer la mesure (pixel et API Conversions), choisir le bon objectif, définir l’audience, produire plusieurs créations, fixer un budget compatible avec la phase d’apprentissage, puis analyser les résultats sur le coût par demande ou par vente. Les campagnes Facebook et Instagram se gèrent dans le même gestionnaire de publicités Meta.

## 1. Préparer la mesure avant tout

Sans mesure fiable, l’algorithme optimise à l’aveugle. Installez le pixel Meta sur le site et, idéalement, l’API Conversions côté serveur, qui transmet les événements même lorsque le navigateur les bloque. Définissez les événements importants : formulaire envoyé, clic WhatsApp, achat. Respectez le consentement des visiteurs : les balises publicitaires ne se déclenchent qu’après accord.

## 2. Choisir l’objectif de campagne

Le gestionnaire propose six objectifs : notoriété, trafic, interactions, prospects, promotion d’application et ventes. Choisissez celui qui correspond au résultat attendu :

- **Prospects** pour obtenir des demandes via un formulaire instantané ou votre site.
- **Ventes** pour une boutique en ligne avec suivi des achats.
- **Interactions** pour générer des conversations Messenger, Instagram ou WhatsApp.

Choisir « trafic » pour obtenir des clients donne souvent des clics bon marché mais peu de demandes.

## 3. Définir l’audience

- Zone géographique précise (villes ou rayon autour de votre adresse).
- Langue et âge cohérents avec votre clientèle.
- Audiences personnalisées : visiteurs du site, clients existants (fichier importé conformément à la loi 09-08), personnes ayant interagi avec votre page.
- Audiences similaires construites à partir de vos meilleurs clients.

Avec un budget modeste, évitez de trop fragmenter : quelques ensembles de publicités bien alimentés apprennent mieux que dix ensembles sous-financés. Certaines catégories sensibles (immobilier, emploi, crédit) peuvent être soumises à des restrictions de ciblage : vérifiez les règles applicables.

## 4. Produire plusieurs créations

La création est le premier levier de performance. Préparez au moins trois angles différents :

- **Problème / solution** : la difficulté du client et votre réponse.
- **Preuve** : résultat réel, avis authentique, démonstration.
- **Offre** : ce que le client obtient et comment l’obtenir.

Déclinez-les en vidéo verticale courte, en image carrée et en carrousel. Les trois premières secondes d’une vidéo décident si elle sera regardée.

## 5. Fixer un budget réaliste

L’algorithme a besoin d’un volume suffisant de conversions pour sortir de la phase d’apprentissage ; Meta indique qu’il faut environ une cinquantaine d’événements d’optimisation par semaine pour un ensemble de publicités. Si votre budget ne le permet pas sur l’événement final (achat), optimisez sur un événement plus fréquent (ajout au panier, formulaire). Utilisez notre calculateur de coût par lead pour savoir combien vous pouvez payer une demande.

## 6. Analyser et optimiser

Attendez d’avoir assez de données avant de modifier une campagne : chaque modification importante relance l’apprentissage. Regardez ensuite :

- Coût par résultat (demande, conversation, achat).
- Taux de clic et coût par clic, pour juger les créations.
- Taux de conversion de la page de destination.
- Qualité des demandes reçues, en lien avec votre CRM.

Coupez les créations faibles, dupliquez les angles gagnants, et testez une variable à la fois.

## Exemple pratique

Une salle de sport à Marrakech veut des inscriptions d’essai. Mesure : pixel et API Conversions sur le formulaire d’essai. Objectif : prospects. Audience : rayon de quelques kilomètres, 20–45 ans, plus les visiteurs du site. Créations : vidéo de visite des locaux, témoignage réel d’un adhérent filmé avec son accord, offre de séance d’essai. Pilotage sur le coût par essai réservé et le taux de présence à la séance.

## Erreurs fréquentes

- Lancer des publicités sans pixel ni suivi des conversions.
- Booster des publications au hasard au lieu de structurer une campagne.
- Modifier les campagnes tous les jours.
- Juger une campagne au nombre de « j’aime ».
- Laisser le compte publicitaire au nom d’un prestataire.
`,
        faqs: [
          {
            question: 'Quel budget minimum pour une campagne Facebook Ads ?',
            answer:
              'Il n’y a pas de minimum universel pertinent : le budget doit permettre d’obtenir assez de résultats pour que l’algorithme apprenne. Partez de votre coût par lead acceptable et du nombre de demandes visé pour l’estimer.',
          },
          {
            question: 'Faut-il utiliser le formulaire instantané ou renvoyer vers le site ?',
            answer:
              'Le formulaire instantané génère souvent plus de demandes à moindre coût, mais parfois moins qualifiées. Le site permet de mieux convaincre. Testez les deux et comparez la qualité des leads dans votre CRM.',
          },
          {
            question: 'Pourquoi installer l’API Conversions en plus du pixel ?',
            answer:
              'Parce qu’une partie des événements mesurés par le navigateur peut être perdue (bloqueurs, restrictions). L’API Conversions transmet les événements depuis le serveur et améliore la qualité des données utilisées pour optimiser.',
          },
        ],
      },
      en: {
        title: 'Creating an effective Facebook Ads campaign: the complete guide',
        slug: 'create-facebook-ads-campaign-guide',
        keyword: 'facebook ads campaign',
        seoTitle: 'Creating an effective Facebook Ads campaign: full guide',
        seoDescription:
          'Objective, pixel and Conversions API, audiences, creatives, budget, learning phase and measurement: how to build a profitable Facebook and Instagram ad campaign.',
        excerpt:
          'A profitable Facebook Ads campaign is prepared before opening Ads Manager: tracking, offer, creatives and a budget consistent with your acceptable cost per lead.',
        body: `
Creating an effective Facebook Ads campaign follows six steps: set up measurement (pixel and Conversions API), choose the right objective, define the audience, produce several creatives, set a budget compatible with the learning phase, then analyse results on cost per enquiry or per sale. Facebook and Instagram campaigns are managed in the same Meta Ads Manager.

## 1. Set up measurement first

Without reliable tracking, the algorithm optimises blindly. Install the Meta pixel on your site and, ideally, the server-side Conversions API, which sends events even when the browser blocks them. Define key events: form submitted, WhatsApp click, purchase. Respect visitor consent: ad tags fire only after agreement.

## 2. Choose the campaign objective

Ads Manager offers six objectives: awareness, traffic, engagement, leads, app promotion and sales. Pick the one matching the expected result:

- **Leads** to get enquiries through an instant form or your site.
- **Sales** for an online store with purchase tracking.
- **Engagement** to generate Messenger, Instagram or WhatsApp conversations.

Choosing “traffic” to win customers often brings cheap clicks but few enquiries.

## 3. Define the audience

- Precise location (cities or a radius around your address).
- Language and age consistent with your customers.
- Custom audiences: site visitors, existing customers (uploaded in line with Law 09-08), people who engaged with your page.
- Lookalike audiences built from your best customers.

On a modest budget, avoid over-fragmenting: a few well-funded ad sets learn better than ten underfunded ones. Some sensitive categories (housing, employment, credit) may face targeting restrictions: check the applicable rules.

## 4. Produce several creatives

Creative is the first performance lever. Prepare at least three angles:

- **Problem / solution**: the customer’s pain and your answer.
- **Proof**: real result, authentic review, demonstration.
- **Offer**: what the customer gets and how.

Produce short vertical video, square image and carousel versions. The first three seconds of a video decide whether it gets watched.

## 5. Set a realistic budget

The algorithm needs enough conversions to exit the learning phase; Meta indicates roughly fifty optimisation events per week per ad set. If your budget cannot reach that on the final event (purchase), optimise for a more frequent event (add to cart, form). Use our cost-per-lead calculator to know what you can pay per enquiry.

## 6. Analyse and optimise

Wait for enough data before editing a campaign: each significant change restarts learning. Then look at:

- Cost per result (enquiry, conversation, purchase).
- Click-through rate and cost per click, to judge creatives.
- Landing page conversion rate.
- Quality of enquiries, linked to your CRM.

Cut weak creatives, duplicate winning angles and test one variable at a time.

## Practical example

A gym in Marrakesh wants trial sign-ups. Tracking: pixel and Conversions API on the trial form. Objective: leads. Audience: a few-kilometre radius, ages 20–45, plus site visitors. Creatives: a video tour, a real member testimonial filmed with consent, a free-trial offer. Managed on cost per booked trial and attendance rate.

## Common mistakes

- Running ads without a pixel or conversion tracking.
- Boosting random posts instead of structuring a campaign.
- Editing campaigns every day.
- Judging a campaign by likes.
- Leaving the ad account in a provider’s name.
`,
        faqs: [
          {
            question: 'What is the minimum budget for Facebook Ads?',
            answer:
              'There is no meaningful universal minimum: the budget must deliver enough results for the algorithm to learn. Start from your acceptable cost per lead and target number of enquiries to estimate it.',
          },
          {
            question: 'Instant form or website landing page?',
            answer:
              'Instant forms often generate more, cheaper enquiries, sometimes less qualified. A website lets you persuade better. Test both and compare lead quality in your CRM.',
          },
          {
            question: 'Why add the Conversions API to the pixel?',
            answer:
              'Because part of the browser-measured events can be lost (blockers, restrictions). The Conversions API sends events from the server and improves the data used for optimisation.',
          },
        ],
      },
      ar: {
        title: 'إنشاء حملة إعلانية ناجحة على فيسبوك: الدليل الكامل',
        slug: 'انشاء-حملة-اعلانية-فيسبوك',
        keyword: 'اعلان ممول فيسبوك',
        seoTitle: 'إنشاء حملة إعلانية ناجحة على فيسبوك: الدليل الكامل',
        seoDescription:
          'الهدف والبكسل وواجهة التحويلات والجماهير والإبداعات والميزانية ومرحلة التعلم والقياس: كيف تنشئ حملة إعلانية مربحة على فيسبوك وإنستغرام.',
        excerpt:
          'تُحضَّر الحملة الإعلانية المربحة على فيسبوك قبل فتح مدير الإعلانات: القياس والعرض والإبداعات وميزانية تتوافق مع تكلفة العميل المقبولة.',
        body: `
يمر إنشاء حملة ناجحة على فيسبوك بست خطوات: إعداد القياس (البكسل وواجهة برمجة التحويلات)، واختيار الهدف المناسب، وتحديد الجمهور، وإنتاج عدة إبداعات، وتحديد ميزانية تتوافق مع مرحلة التعلم، ثم تحليل النتائج حسب تكلفة الطلب أو البيع. تُدار حملات فيسبوك وإنستغرام في مدير الإعلانات نفسه لدى Meta.

## 1. أعدّ القياس قبل كل شيء

بدون قياس موثوق تعمل الخوارزمية دون رؤية. ثبّت بكسل Meta في الموقع، ويُفضَّل إضافة واجهة برمجة التحويلات من جهة الخادم، فهي ترسل الأحداث حتى عندما يحجبها المتصفح. حدد الأحداث المهمة: إرسال النموذج والنقر على واتساب والشراء. واحترم موافقة الزوار، فالوسوم الإعلانية لا تشتغل إلا بعد الموافقة.

## 2. اختر هدف الحملة

يقترح مدير الإعلانات ستة أهداف: الوعي، والزيارات، والتفاعل، والعملاء المحتملون، والترويج للتطبيق، والمبيعات. اختر الهدف المطابق للنتيجة المنتظرة:

- **العملاء المحتملون** للحصول على طلبات عبر نموذج فوري أو موقعك.
- **المبيعات** لمتجر إلكتروني مع تتبع المشتريات.
- **التفاعل** لإطلاق محادثات على ماسنجر أو إنستغرام أو واتساب.

اختيار «الزيارات» للحصول على عملاء يجلب غالبا نقرات رخيصة وطلبات قليلة.

## 3. حدد الجمهور

- منطقة جغرافية دقيقة (مدن أو شعاع حول عنوانك).
- لغة وسن يتوافقان مع عملائك.
- جماهير مخصصة: زوار الموقع، والعملاء الحاليون (ملف مستورد وفق القانون 09-08)، ومن تفاعل مع صفحتك.
- جماهير مشابهة مبنية على أفضل عملائك.

بميزانية متواضعة، تجنب التقسيم المفرط، فبضع مجموعات إعلانية ممولة جيدا تتعلم أفضل من عشر مجموعات ضعيفة التمويل. وقد تخضع بعض الفئات الحساسة (العقار والتشغيل والقروض) لقيود في الاستهداف، فتحقق من القواعد المطبقة.

## 4. أنتج عدة إبداعات

الإبداع هو الرافعة الأولى للأداء. حضّر ثلاث زوايا مختلفة على الأقل:

- **المشكل والحل**: صعوبة العميل وجوابك عنها.
- **الدليل**: نتيجة حقيقية أو تقييم صادق أو عرض توضيحي.
- **العرض**: ما يحصل عليه العميل وكيف.

اصنع منها فيديو عموديا قصيرا وصورة مربعة وإعلانا دوارا. الثواني الثلاث الأولى من الفيديو تحدد هل سيُشاهَد أم لا.

## 5. حدد ميزانية واقعية

تحتاج الخوارزمية إلى عدد كاف من التحويلات للخروج من مرحلة التعلم، وتشير Meta إلى حوالي خمسين حدثا أسبوعيا لكل مجموعة إعلانية. إذا لم تسمح ميزانيتك بذلك على الحدث النهائي (الشراء)، فاعتمد حدثا أكثر تكرارا (الإضافة إلى السلة أو النموذج). واستعمل حاسبة تكلفة العميل المحتمل لمعرفة المبلغ الذي يمكنك دفعه مقابل كل طلب.

## 6. حلل وحسّن

انتظر بيانات كافية قبل تعديل الحملة، فكل تعديل مهم يعيد مرحلة التعلم. ثم راقب:

- التكلفة لكل نتيجة (طلب أو محادثة أو شراء).
- نسبة النقر وتكلفة النقرة للحكم على الإبداعات.
- معدل تحويل صفحة الهبوط.
- جودة الطلبات المستلمة بالربط مع نظام CRM.

أوقف الإبداعات الضعيفة، وكرر الزوايا الناجحة، واختبر متغيرا واحدا في كل مرة.

## مثال عملي

قاعة رياضة في مراكش تريد تسجيلات للحصة التجريبية. القياس: البكسل وواجهة التحويلات على نموذج التجربة. الهدف: العملاء المحتملون. الجمهور: شعاع بضعة كيلومترات، من 20 إلى 45 سنة، إضافة إلى زوار الموقع. الإبداعات: فيديو جولة في القاعة، وشهادة حقيقية لمشترك صُوّرت بموافقته، وعرض حصة تجريبية. والمتابعة حسب تكلفة كل حصة محجوزة ونسبة الحضور.

## أخطاء شائعة

- إطلاق إعلانات دون بكسل أو تتبع للتحويلات.
- ترويج منشورات عشوائية بدل هيكلة حملة.
- تعديل الحملات كل يوم.
- الحكم على الحملة بعدد الإعجابات.
- ترك الحساب الإعلاني باسم مقدم الخدمة.
`,
        faqs: [
          {
            question: 'ما هي الميزانية الدنيا لحملة فيسبوك؟',
            answer:
              'لا توجد ميزانية دنيا صالحة للجميع، فالمهم أن تسمح الميزانية بنتائج كافية لتتعلم الخوارزمية. انطلق من تكلفة العميل المقبولة وعدد الطلبات المستهدف لتقديرها.',
          },
          {
            question: 'النموذج الفوري أم صفحة الموقع؟',
            answer:
              'يجلب النموذج الفوري غالبا طلبات أكثر وبتكلفة أقل، لكنها أحيانا أقل تأهيلا، بينما يتيح الموقع إقناعا أفضل. اختبر الاثنين وقارن جودة الطلبات في نظام CRM.',
          },
          {
            question: 'لماذا نضيف واجهة التحويلات إلى البكسل؟',
            answer:
              'لأن جزءا من الأحداث المقاسة في المتصفح قد يضيع بسبب برامج الحجب والقيود. ترسل واجهة التحويلات الأحداث من الخادم وتحسن جودة البيانات المستعملة في التحسين.',
          },
        ],
      },
    },
  },
  {
    key: 'seo-fondamentaux',
    opps: [54],
    category: 'seo',
    services: [103],
    tools: ['serp-preview', 'robots-txt', 'hreflang', 'faq-schema', 'keyword-density'],
    kp: '(seo|référencement|سيو|محركات البحث)',
    sources: [
      {
        title: 'Google Search Central — Guide de démarrage SEO',
        url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
      },
      {
        title: 'Google Search Central — Fonctionnement de la recherche Google',
        url: 'https://developers.google.com/search/docs/fundamentals/how-search-works',
      },
      { title: 'Google Search Console — Aide', url: 'https://support.google.com/webmasters/' },
      { title: 'web.dev — Core Web Vitals', url: 'https://web.dev/articles/vitals' },
    ],
    loc: {
      fr: {
        title: 'SEO d’un site web : les fondamentaux pour être visible sur Google',
        slug: 'seo-site-web-fondamentaux',
        keyword: 'seo d un site web',
        seoTitle: 'SEO d’un site web : les fondamentaux pour Google',
        seoDescription:
          'Exploration, indexation, mots-clés, contenus, balises, maillage, vitesse, SEO local et suivi dans Search Console : les fondamentaux du référencement d’un site web.',
        excerpt:
          'Le SEO n’est pas une astuce technique : c’est l’art de rendre un site compréhensible par Google et utile pour les personnes qui cherchent. Voici les fondamentaux, dans l’ordre.',
        body: `
Le SEO d’un site web repose sur trois conditions successives : Google doit pouvoir **explorer** les pages, les **indexer**, puis les juger assez **pertinentes et fiables** pour les classer face aux autres résultats. Les fondamentaux couvrent donc la technique (accès et vitesse), le contenu (répondre aux recherches réelles) et la popularité (liens et mentions), le tout suivi dans Google Search Console.

## 1. Permettre l’exploration et l’indexation

- Un fichier robots.txt qui n’empêche pas l’accès aux pages importantes.
- Un sitemap XML déclaré dans Search Console.
- Des URL propres, stables et sans doublons (une seule version : avec ou sans www, en https).
- Une balise canonical sur chaque page et des hreflang si le site est multilingue.
- Aucune page importante en « noindex » par erreur après une mise en ligne.

## 2. Partir des recherches réelles

Le travail de mots-clés consiste à relier chaque page à une intention de recherche : informationnelle (comprendre), commerciale (comparer) ou transactionnelle (acheter, demander un devis). Utilisez Google Keyword Planner et les suggestions de Google pour identifier les formulations de vos clients, dans chaque langue. Une page = un sujet principal ; deux pages qui visent la même requête se concurrencent (cannibalisation).

## 3. Écrire des contenus utiles

Google cherche à classer les contenus utiles, fiables et rédigés pour les personnes. Concrètement :

- Répondre directement à la question dès le début de la page.
- Couvrir les sous-questions que se pose le visiteur.
- Apporter de l’expérience réelle : exemples, méthodes, cas concrets.
- Indiquer qui écrit et sur quelles sources reposent les informations.
- Mettre à jour les contenus qui vieillissent.

## 4. Soigner les balises essentielles

- **Title** unique et descriptif, avec le sujet principal au début.
- **Meta description** qui donne envie de cliquer (elle n’influence pas directement le classement mais le taux de clic).
- **Un seul H1** et des intertitres H2/H3 structurés.
- **Texte alternatif** pertinent sur les images.
- **Données structurées** adaptées (Organization, LocalBusiness, Article, FAQ, Product).

## 5. Organiser le maillage interne

Les liens internes aident Google à comprendre la structure du site et l’importance relative des pages. Reliez les pages services entre elles, les guides aux services concernés, les pages villes aux services. Utilisez des ancres descriptives plutôt que « cliquez ici », et vérifiez qu’aucune page importante n’est orpheline.

## 6. Garantir une bonne expérience

Un site lent ou instable sur mobile perd des visiteurs et des positions. Les Core Web Vitals mesurent le temps d’affichage du contenu principal, la réactivité aux interactions et la stabilité visuelle. Compressez les images, limitez les scripts tiers et utilisez un hébergement adapté.

## 7. Travailler la popularité et le local

Les liens provenant de sites fiables et pertinents (presse, partenaires, associations professionnelles, annuaires sérieux) renforcent la crédibilité. Pour une activité locale, la fiche Google Business Profile, la cohérence du nom, de l’adresse et du téléphone partout, et les avis authentiques comptent beaucoup.

## 8. Mesurer et corriger

Dans Search Console, suivez les impressions, les clics, la position moyenne, les pages indexées et les erreurs d’exploration. Comparez les requêtes réelles avec les pages qui devraient se positionner, et ajustez contenus et liens.

## Exemple pratique

Un cabinet comptable à Casablanca n’apparaît que sur son nom. Audit : toutes les prestations sont regroupées sur une seule page. Action : une page par prestation (création d’entreprise, tenue comptable, déclarations fiscales), chacune avec une FAQ issue des questions des clients, des liens entre elles, une fiche Google complétée et des articles pratiques reliés aux prestations. Suivi mensuel des requêtes dans Search Console.

## Erreurs fréquentes

- Publier des pages quasi identiques pour chaque ville.
- Bloquer le site en noindex après la mise en ligne.
- Acheter des liens en masse : c’est contraire aux règles de Google.
- Rédiger pour les robots en répétant le mot-clé.
- Ne jamais consulter Search Console.
`,
        faqs: [
          {
            question: 'Combien de temps faut-il pour voir les effets du SEO ?',
            answer:
              'Les premiers effets apparaissent souvent en quelques semaines à quelques mois, selon la concurrence, l’état initial du site et la régularité du travail. Le SEO se construit dans la durée ; personne ne peut garantir une position.',
          },
          {
            question: 'Le SEO est-il gratuit ?',
            answer:
              'Les clics issus des résultats naturels ne sont pas payés à Google, mais le SEO demande du temps : production de contenus, corrections techniques, obtention de liens. C’est un investissement, interne ou confié à un prestataire.',
          },
          {
            question: 'Quelle différence entre SEO et Google Ads ?',
            answer:
              'Google Ads achète de la visibilité immédiate, facturée au clic, qui s’arrête quand le budget s’arrête. Le SEO construit une visibilité durable dans les résultats naturels. Les deux se complètent souvent.',
          },
        ],
      },
      en: {
        title: 'Website SEO: the fundamentals to get visible on Google',
        slug: 'website-seo-fundamentals',
        keyword: 'seo search optimization',
        seoTitle: 'Website SEO: the fundamentals to rank on Google',
        seoDescription:
          'Crawling, indexing, keywords, content, tags, internal links, speed, local SEO and Search Console tracking: the fundamentals of search engine optimisation.',
        excerpt:
          'SEO is not a technical trick: it is making a site understandable to Google and useful to searchers. Here are the fundamentals, in order.',
        body: `
Website SEO rests on three successive conditions: Google must be able to **crawl** pages, **index** them, then judge them **relevant and trustworthy** enough to rank against other results. The fundamentals therefore cover technology (access and speed), content (answering real searches) and popularity (links and mentions), all tracked in Google Search Console.

## 1. Enable crawling and indexing

- A robots.txt file that does not block important pages.
- An XML sitemap submitted in Search Console.
- Clean, stable URLs without duplicates (one version: with or without www, on https).
- A canonical tag on each page and hreflang if the site is multilingual.
- No important page left on “noindex” by mistake after launch.

## 2. Start from real searches

Keyword work links each page to a search intent: informational (understand), commercial (compare) or transactional (buy, request a quote). Use Google Keyword Planner and Google suggestions to find your customers’ wording in each language. One page = one main topic; two pages targeting the same query compete (cannibalisation).

## 3. Write helpful content

Google aims to rank helpful, reliable, people-first content. In practice:

- Answer the question directly at the top of the page.
- Cover the sub-questions visitors have.
- Bring real experience: examples, methods, concrete cases.
- Show who writes and which sources the information relies on.
- Update content that ages.

## 4. Get the essential tags right

- **Title**: unique and descriptive, main topic first.
- **Meta description**: makes people want to click (it does not directly affect ranking but does affect click-through).
- **One H1** and structured H2/H3 subheadings.
- **Alt text** on images.
- Relevant **structured data** (Organization, LocalBusiness, Article, FAQ, Product).

## 5. Organise internal linking

Internal links help Google understand site structure and relative page importance. Link service pages together, guides to related services, city pages to services. Use descriptive anchors rather than “click here” and make sure no important page is orphaned.

## 6. Ensure a good experience

A slow or unstable mobile site loses visitors and rankings. Core Web Vitals measure how fast the main content appears, responsiveness to interactions and visual stability. Compress images, limit third-party scripts and use suitable hosting.

## 7. Build popularity and local presence

Links from reliable, relevant sites (press, partners, professional associations, serious directories) strengthen credibility. For a local business, a complete Google Business Profile, consistent name, address and phone everywhere, and authentic reviews matter a lot.

## 8. Measure and fix

In Search Console, track impressions, clicks, average position, indexed pages and crawl errors. Compare actual queries with the pages that should rank, then adjust content and links.

## Practical example

An accounting firm in Casablanca only ranks for its own name. Audit: every service sits on a single page. Action: one page per service (company formation, bookkeeping, tax returns), each with an FAQ drawn from client questions, links between them, a completed Google profile and practical articles linked to the services. Monthly query review in Search Console.

## Common mistakes

- Publishing near-identical pages for every city.
- Leaving the site on noindex after launch.
- Buying links in bulk: it breaks Google’s rules.
- Writing for robots by repeating the keyword.
- Never opening Search Console.
`,
        faqs: [
          {
            question: 'How long does SEO take to work?',
            answer:
              'First effects often appear within weeks to a few months, depending on competition, the site’s starting point and consistency of work. SEO builds over time; nobody can guarantee a ranking.',
          },
          {
            question: 'Is SEO free?',
            answer:
              'Organic clicks are not paid to Google, but SEO takes time: content production, technical fixes, earning links. It is an investment, in-house or outsourced.',
          },
          {
            question: 'What is the difference between SEO and Google Ads?',
            answer:
              'Google Ads buys immediate, pay-per-click visibility that stops when the budget stops. SEO builds lasting visibility in organic results. They often complement each other.',
          },
        ],
      },
      ar: {
        title: 'تحسين محركات البحث لموقعك: الأساسيات للظهور على Google',
        slug: 'اساسيات-تحسين-محركات-البحث',
        keyword: 'تحسين محركات البحث',
        seoTitle: 'تحسين محركات البحث SEO: الأساسيات للظهور على Google',
        seoDescription:
          'الزحف والفهرسة والكلمات المفتاحية والمحتوى والوسوم والروابط الداخلية والسرعة وSEO المحلي والمتابعة في Search Console: أساسيات تحسين موقعك.',
        excerpt:
          'SEO ليس حيلة تقنية، بل فن جعل الموقع مفهوما لـ Google ومفيدا للباحثين. إليك الأساسيات بالترتيب.',
        body: `
يقوم تحسين محركات البحث (SEO) على ثلاثة شروط متتالية: يجب أن يستطيع Google **الزحف** إلى الصفحات، ثم **فهرستها**، ثم يعتبرها **ملائمة وموثوقة** بما يكفي لترتيبها أمام النتائج الأخرى. لذلك تشمل الأساسيات الجانب التقني (الوصول والسرعة)، والمحتوى (الإجابة عن عمليات البحث الحقيقية)، والشعبية (الروابط والإشارات)، مع متابعة كل ذلك في Google Search Console.

## 1. اسمح بالزحف والفهرسة

- ملف robots.txt لا يمنع الوصول إلى الصفحات المهمة.
- خريطة موقع XML مصرح بها في Search Console.
- روابط نظيفة وثابتة ودون تكرار (نسخة واحدة: مع www أو بدونها، وبـ https).
- وسم canonical في كل صفحة ووسوم hreflang إذا كان الموقع متعدد اللغات.
- عدم ترك أي صفحة مهمة في وضع «noindex» خطأ بعد الإطلاق.

## 2. انطلق من عمليات البحث الحقيقية

يربط العمل على الكلمات المفتاحية كل صفحة بنية بحث: معلوماتية (الفهم) أو تجارية (المقارنة) أو تحويلية (الشراء أو طلب عرض سعر). استعمل Google Keyword Planner واقتراحات Google لمعرفة صيغ عملائك بكل لغة. صفحة واحدة لموضوع رئيسي واحد، فصفحتان تستهدفان العبارة نفسها تتنافسان فيما بينهما.

## 3. اكتب محتوى مفيدا

يسعى Google إلى ترتيب المحتوى المفيد والموثوق والمكتوب للناس. عمليا:

- أجب مباشرة عن السؤال في بداية الصفحة.
- غطِّ الأسئلة الفرعية التي يطرحها الزائر.
- قدم تجربة حقيقية: أمثلة ومناهج وحالات ملموسة.
- بيّن من يكتب وعلى أي مصادر تعتمد المعلومات.
- حدّث المحتوى الذي يتقادم.

## 4. اعتن بالوسوم الأساسية

- **عنوان** فريد ووصفي يبدأ بالموضوع الرئيسي.
- **وصف** يشجع على النقر (لا يؤثر مباشرة في الترتيب لكنه يؤثر في نسبة النقر).
- **عنوان H1 واحد** وعناوين فرعية H2 وH3 منظمة.
- **نص بديل** مناسب للصور.
- **بيانات منظمة** ملائمة (Organization وLocalBusiness وArticle وFAQ وProduct).

## 5. نظّم الروابط الداخلية

تساعد الروابط الداخلية Google على فهم بنية الموقع وأهمية الصفحات. اربط صفحات الخدمات فيما بينها، والأدلة بالخدمات المعنية، وصفحات المدن بالخدمات. استعمل نصوص روابط وصفية بدل «انقر هنا»، وتأكد من عدم وجود صفحة مهمة دون روابط تشير إليها.

## 6. اضمن تجربة جيدة

الموقع البطيء أو غير المستقر على الهاتف يخسر الزوار والمراتب. تقيس مؤشرات Core Web Vitals سرعة ظهور المحتوى الرئيسي والاستجابة للتفاعل والثبات البصري. اضغط الصور وقلل السكريبتات الخارجية واختر استضافة مناسبة.

## 7. اشتغل على الشعبية والحضور المحلي

الروابط القادمة من مواقع موثوقة وذات صلة (الصحافة والشركاء والجمعيات المهنية والأدلة الجادة) تعزز المصداقية. وبالنسبة للنشاط المحلي، فإن ملف Google Business Profile وتوحيد الاسم والعنوان والهاتف في كل مكان والتقييمات الحقيقية عوامل مهمة.

## 8. قِس وصحّح

تابع في Search Console مرات الظهور والنقرات ومتوسط الترتيب والصفحات المفهرسة وأخطاء الزحف. قارن العبارات الحقيقية بالصفحات التي يُفترض أن تظهر، ثم عدّل المحتوى والروابط.

## مثال عملي

مكتب محاسبة في الدار البيضاء لا يظهر إلا عند البحث باسمه. التدقيق: كل الخدمات في صفحة واحدة. الإجراء: صفحة لكل خدمة (إحداث الشركات ومسك المحاسبة والتصريحات الضريبية) مع أسئلة شائعة مستمدة من أسئلة العملاء، وروابط بينها، وإكمال ملف Google، ومقالات عملية مرتبطة بالخدمات. ومتابعة شهرية للعبارات في Search Console.

## أخطاء شائعة

- نشر صفحات شبه متطابقة لكل مدينة.
- ترك الموقع في وضع noindex بعد الإطلاق.
- شراء الروابط بكثرة، وهو مخالف لقواعد Google.
- الكتابة للروبوتات بتكرار الكلمة المفتاحية.
- عدم فتح Search Console أبدا.
`,
        faqs: [
          {
            question: 'كم يستغرق ظهور نتائج SEO؟',
            answer:
              'تظهر الآثار الأولى غالبا بعد أسابيع إلى بضعة أشهر حسب المنافسة وحالة الموقع وانتظام العمل. يُبنى SEO على المدى الطويل، ولا يمكن لأحد ضمان ترتيب معين.',
          },
          {
            question: 'هل SEO مجاني؟',
            answer:
              'النقرات من النتائج الطبيعية لا تُدفع لـ Google، لكن SEO يتطلب وقتا: إنتاج المحتوى والتصحيحات التقنية والحصول على الروابط. إنه استثمار داخلي أو مع مقدم خدمة.',
          },
          {
            question: 'ما الفرق بين SEO وإعلانات Google؟',
            answer:
              'تشتري إعلانات Google ظهورا فوريا يُدفع حسب النقرة ويتوقف بتوقف الميزانية، بينما يبني SEO ظهورا دائما في النتائج الطبيعية. وغالبا ما يكمل أحدهما الآخر.',
          },
        ],
      },
    },
  },
  {
    key: 'backlinks',
    opps: [22],
    category: 'seo',
    services: [103],
    tools: ['geo-checklist', 'keyword-density'],
    kp: 'backlink|netlinking',
    sources: [
      {
        title: 'Google Search Console — Rapport Liens',
        url: 'https://support.google.com/webmasters/answer/9049606',
      },
      {
        title: 'Google Search Central — Règles relatives au spam (schémas de liens)',
        url: 'https://developers.google.com/search/docs/essentials/spam-policies',
      },
      {
        title: 'Google Search Central — Qualifier les liens sortants (nofollow, sponsored, ugc)',
        url: 'https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links',
      },
    ],
    loc: {
      fr: {
        title: 'Vérifier ses backlinks : méthode, outils et décisions à prendre',
        slug: 'verifier-backlinks-methode',
        keyword: 'audit netlinking',
        seoTitle: 'Vérifier ses backlinks : méthode, outils et décisions',
        seoDescription:
          'Search Console, outils tiers, qualité des domaines, ancres, liens toxiques, désaveu et stratégie de netlinking : comment analyser vos backlinks et agir.',
        excerpt:
          'Analyser ses backlinks sert à deux choses : comprendre d’où vient votre autorité et repérer les opportunités. Voici comment faire, sans tomber dans la panique des « liens toxiques ».',
        body: `
Vérifier ses backlinks consiste à lister les sites qui renvoient vers le vôtre, évaluer leur pertinence et leur fiabilité, puis en tirer des décisions : renforcer ce qui fonctionne, récupérer les liens perdus, et ignorer la plupart des liens de faible qualité, que Google sait déjà neutraliser. La source de départ gratuite est le rapport Liens de Google Search Console.

## 1. Récupérer la liste des liens

- **Google Search Console** : rapport « Liens », qui indique les principaux sites référents, les pages les plus liées et les textes d’ancre. C’est la vision de Google, mais sous forme d’échantillon.
- **Outils tiers** (Ahrefs, Semrush, Majestic…) : bases plus détaillées, historique, liens perdus, comparaison avec les concurrents. Leurs indicateurs d’autorité sont propres à chaque outil et ne sont pas des métriques Google.

Exportez les données dans un tableur pour les analyser.

## 2. Évaluer chaque domaine référent

Posez quatre questions :

- **Pertinence** : le site parle-t-il de votre secteur, de votre ville ou de votre clientèle ?
- **Fiabilité** : est-ce un vrai site avec du trafic, une équipe, un contenu éditorial ?
- **Contexte** : le lien est-il placé dans un contenu utile ou dans une liste automatique ?
- **Attribut** : lien normal, « nofollow », « sponsored » ou « ugc » ?

Un lien d’un média régional ou d’une association professionnelle marocaine vaut plus que des dizaines de liens d’annuaires génériques.

## 3. Analyser les ancres

Un profil naturel comporte surtout des ancres de marque (votre nom), des URL nues et des ancres génériques. Une forte proportion d’ancres exactes commerciales (« agence SEO Casablanca » répété) peut signaler des liens artificiels.

## 4. Repérer les vrais problèmes

Les règles de Google interdisent les schémas de liens : achat de liens qui transmettent du classement, échanges excessifs, réseaux de sites créés pour faire des liens. Si vous avez acheté des liens par le passé, demandez leur retrait ou leur qualification en « sponsored ». Google indique que la plupart des sites n’ont pas besoin de l’outil de désaveu : il est surtout utile en cas d’action manuelle ou de liens artificiels massifs dont vous êtes responsable.

## 5. Récupérer les liens perdus et cassés

Repérez les liens qui pointent vers des pages supprimées (erreur 404) et redirigez ces URL vers la page la plus proche. Contactez les sites qui ont retiré un lien précieux après une refonte.

## 6. Construire de nouveaux liens durables

- Publier des contenus qui méritent d’être cités : études, données locales, guides pratiques.
- Relations presse et interventions d’experts.
- Partenariats réels : fournisseurs, clients, événements, associations.
- Annuaires professionnels sérieux et chambres de commerce.
- Comparaison avec les liens des concurrents pour identifier les sources accessibles.

## Exemple pratique

Une agence de voyage à Marrakech exporte ses liens depuis Search Console : beaucoup d’annuaires sans trafic, deux articles de blogs de voyage et un lien d’un office de tourisme. Décisions : ne rien désavouer, rediriger trois anciennes pages d’offres supprimées, proposer aux blogueurs une mise à jour de leur article, et publier un guide des circuits dans le désert avec des informations pratiques vérifiées, à présenter à des médias spécialisés.

## Erreurs fréquentes

- Désavouer en masse des liens sans raison : on peut se priver de liens utiles.
- Acheter des « packs de backlinks ».
- Suivre aveuglément un score d’autorité d’outil tiers.
- Ignorer les redirections après une refonte.
`,
        faqs: [
          {
            question: 'Comment voir ses backlinks gratuitement ?',
            answer:
              'Le rapport Liens de Google Search Console est gratuit et montre les principaux sites qui pointent vers le vôtre. Des outils tiers offrent plus de détails, souvent dans des versions payantes.',
          },
          {
            question: 'Faut-il désavouer les liens de mauvaise qualité ?',
            answer:
              'Généralement non : Google ignore déjà la plupart des liens de faible qualité. Le désaveu est utile surtout en cas d’action manuelle ou de liens artificiels créés à votre initiative.',
          },
          {
            question: 'Acheter des backlinks est-il risqué ?',
            answer:
              'Oui. Les liens achetés qui transmettent du classement sont contraires aux règles de Google et peuvent entraîner une perte de visibilité. Les liens sponsorisés doivent être qualifiés avec l’attribut « sponsored ».',
          },
        ],
      },
      en: {
        title: 'How to check your backlinks and what to do with the results',
        slug: 'how-to-check-backlinks',
        keyword: 'checking backlinks',
        seoTitle: 'How to check your backlinks and act on the results',
        seoDescription:
          'Search Console, third-party tools, domain quality, anchors, toxic links, disavow and link building: how to analyse your backlinks and decide what to do.',
        excerpt:
          'Checking backlinks serves two purposes: understanding where your authority comes from and spotting opportunities. Here is how, without panicking about “toxic links”.',
        body: `
Checking your backlinks means listing the sites that link to yours, assessing their relevance and reliability, then deciding: reinforce what works, recover lost links, and ignore most low-quality links, which Google already knows how to discount. The free starting point is the Links report in Google Search Console.

## 1. Get the list of links

- **Google Search Console**: the “Links” report shows top linking sites, most-linked pages and anchor text. It is Google’s view, as a sample.
- **Third-party tools** (Ahrefs, Semrush, Majestic…): more detailed databases, history, lost links and competitor comparison. Their authority scores are tool-specific, not Google metrics.

Export the data to a spreadsheet for analysis.

## 2. Assess each referring domain

Ask four questions:

- **Relevance**: does the site cover your industry, city or audience?
- **Reliability**: is it a real site with traffic, a team, editorial content?
- **Context**: is the link inside useful content or an automated list?
- **Attribute**: normal link, “nofollow”, “sponsored” or “ugc”?

A link from a regional newspaper or a Moroccan professional association is worth more than dozens of generic directory links.

## 3. Analyse anchors

A natural profile has mostly brand anchors (your name), bare URLs and generic anchors. A high share of exact commercial anchors (“SEO agency Casablanca” repeated) can signal artificial links.

## 4. Spot the real problems

Google’s rules forbid link schemes: buying links that pass ranking, excessive exchanges, networks of sites built for links. If you bought links in the past, ask for removal or a “sponsored” attribute. Google states most sites do not need the disavow tool: it is mainly useful for a manual action or large-scale artificial links you are responsible for.

## 5. Recover lost and broken links

Find links pointing to deleted pages (404) and redirect those URLs to the closest page. Contact sites that removed a valuable link after a redesign.

## 6. Build lasting new links

- Publish content worth citing: studies, local data, practical guides.
- Press relations and expert contributions.
- Real partnerships: suppliers, clients, events, associations.
- Serious professional directories and chambers of commerce.
- Compare with competitors’ links to find accessible sources.

## Practical example

A travel agency in Marrakesh exports its links from Search Console: many directories with no traffic, two travel-blog articles and a link from a tourism office. Decisions: disavow nothing, redirect three deleted offer pages, offer the bloggers an update for their article, and publish a desert-tour guide with verified practical information to pitch to specialised media.

## Common mistakes

- Mass-disavowing links without reason: you may lose useful links.
- Buying “backlink packs”.
- Blindly following a third-party authority score.
- Ignoring redirects after a redesign.
`,
        faqs: [
          {
            question: 'How can I see my backlinks for free?',
            answer:
              'The Links report in Google Search Console is free and shows the main sites linking to yours. Third-party tools provide more detail, often in paid plans.',
          },
          {
            question: 'Should I disavow low-quality links?',
            answer:
              'Usually not: Google already ignores most low-quality links. Disavowing is mainly useful for a manual action or artificial links you created.',
          },
          {
            question: 'Is buying backlinks risky?',
            answer:
              'Yes. Paid links that pass ranking break Google’s rules and can cost visibility. Sponsored links should carry the “sponsored” attribute.',
          },
        ],
      },
      ar: {
        title: 'كيف تتحقق من الروابط الخلفية لموقعك وماذا تفعل بالنتائج',
        slug: 'التحقق-من-الروابط-الخلفية',
        keyword: 'الروابط الخلفية',
        seoTitle: 'كيف تتحقق من الروابط الخلفية لموقعك وتتصرف',
        seoDescription:
          'Search Console والأدوات الخارجية وجودة النطاقات ونصوص الروابط والروابط الضارة والتبرؤ وبناء الروابط: كيف تحلل روابطك الخلفية وتتخذ القرار.',
        excerpt:
          'يفيد تحليل الروابط الخلفية في أمرين: فهم مصدر سلطة موقعك واكتشاف الفرص. إليك الطريقة دون هلع من «الروابط الضارة».',
        body: `
يعني التحقق من الروابط الخلفية جرد المواقع التي تشير إلى موقعك، وتقييم ملاءمتها وموثوقيتها، ثم اتخاذ القرارات: تعزيز ما ينجح، واسترجاع الروابط المفقودة، وتجاهل أغلب الروابط الضعيفة التي يعرف Google كيف يحيدها. ونقطة الانطلاق المجانية هي تقرير الروابط في Google Search Console.

## 1. احصل على لائحة الروابط

- **Google Search Console**: يعرض تقرير «الروابط» أهم المواقع المُحيلة والصفحات الأكثر ربطا ونصوص الروابط. إنها رؤية Google لكن في شكل عينة.
- **الأدوات الخارجية** (Ahrefs وSemrush وMajestic…): قواعد بيانات أكثر تفصيلا وتاريخ وروابط مفقودة ومقارنة مع المنافسين. ومؤشرات السلطة فيها خاصة بكل أداة وليست مقاييس من Google.

صدّر البيانات إلى جدول لتحليلها.

## 2. قيّم كل نطاق مُحيل

اطرح أربعة أسئلة:

- **الملاءمة**: هل يتحدث الموقع عن قطاعك أو مدينتك أو جمهورك؟
- **الموثوقية**: هل هو موقع حقيقي له زوار وفريق ومحتوى تحريري؟
- **السياق**: هل الرابط داخل محتوى مفيد أم في لائحة آلية؟
- **السمة**: رابط عادي أم «nofollow» أم «sponsored» أم «ugc»؟

رابط من جريدة جهوية أو جمعية مهنية مغربية أفضل من عشرات الروابط من أدلة عامة.

## 3. حلل نصوص الروابط

يتكون الملف الطبيعي أساسا من نصوص تحمل اسم العلامة، وروابط مجردة، ونصوص عامة. أما النسبة المرتفعة من النصوص التجارية المطابقة (تكرار «وكالة سيو الدار البيضاء») فقد تدل على روابط مصطنعة.

## 4. اكتشف المشاكل الحقيقية

تمنع قواعد Google مخططات الروابط: شراء روابط تنقل الترتيب، والتبادل المفرط، وشبكات المواقع المنشأة من أجل الروابط. إذا اشتريت روابط في الماضي، فاطلب حذفها أو إضافة سمة «sponsored». ويشير Google إلى أن أغلب المواقع لا تحتاج إلى أداة التبرؤ، فهي مفيدة أساسا عند وجود إجراء يدوي أو روابط مصطنعة كثيرة أنت مسؤول عنها.

## 5. استرجع الروابط المفقودة والمعطلة

حدد الروابط التي تشير إلى صفحات محذوفة (خطأ 404) ووجّه تلك الروابط إلى أقرب صفحة. وتواصل مع المواقع التي حذفت رابطا مهما بعد إعادة تصميم موقعها.

## 6. ابن روابط جديدة دائمة

- انشر محتوى يستحق الاستشهاد: دراسات وبيانات محلية وأدلة عملية.
- العلاقات الصحفية ومداخلات الخبراء.
- شراكات حقيقية مع الموردين والعملاء والفعاليات والجمعيات.
- الأدلة المهنية الجادة وغرف التجارة.
- المقارنة مع روابط المنافسين لاكتشاف المصادر المتاحة.

## مثال عملي

وكالة أسفار في مراكش تصدّر روابطها من Search Console: أدلة كثيرة دون زوار، ومقالان في مدونات سفر، ورابط من مكتب للسياحة. القرارات: عدم التبرؤ من أي رابط، وإعادة توجيه ثلاث صفحات عروض محذوفة، واقتراح تحديث المقال على أصحاب المدونات، ونشر دليل لجولات الصحراء بمعلومات عملية موثقة لعرضه على وسائل إعلام متخصصة.

## أخطاء شائعة

- التبرؤ الجماعي من الروابط دون سبب، فقد تخسر روابط مفيدة.
- شراء «باقات روابط».
- اتباع مؤشر سلطة من أداة خارجية دون تفكير.
- إهمال إعادة التوجيه بعد إعادة تصميم الموقع.
`,
        faqs: [
          {
            question: 'كيف أرى الروابط الخلفية مجانا؟',
            answer:
              'تقرير الروابط في Google Search Console مجاني ويعرض أهم المواقع التي تشير إلى موقعك، بينما تقدم الأدوات الخارجية تفاصيل أكثر غالبا في نسخ مدفوعة.',
          },
          {
            question: 'هل يجب التبرؤ من الروابط الضعيفة؟',
            answer:
              'غالبا لا، فـ Google يتجاهل أصلا أغلب الروابط الضعيفة. التبرؤ مفيد أساسا عند وجود إجراء يدوي أو روابط مصطنعة أنشأتها بنفسك.',
          },
          {
            question: 'هل شراء الروابط الخلفية خطير؟',
            answer:
              'نعم، فالروابط المدفوعة التي تنقل الترتيب مخالفة لقواعد Google وقد تؤدي إلى فقدان الظهور. ويجب وسم الروابط المموّلة بسمة «sponsored».',
          },
        ],
      },
    },
  },
  {
    key: 'b2b-b2c',
    opps: [69],
    category: 'leads',
    services: [121, 101],
    tools: ['cpa-target', 'clv', 'conversion-rate'],
    kp: 'b2b|btob|b2c|btoc',
    sources: [
      {
        title: 'LinkedIn Marketing Solutions — Ressources B2B',
        url: 'https://business.linkedin.com/marketing-solutions',
      },
      {
        title: 'Google Ads — Aide (conversions hors ligne)',
        url: 'https://support.google.com/google-ads/',
      },
      {
        title: 'CNDP — Prospection et données personnelles (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
    ],
    loc: {
      fr: {
        title: 'B2B ou B2C : différences, marketing et canaux adaptés',
        slug: 'b2b-ou-b2c-differences-marketing',
        keyword: 'b2b ou b2c',
        seoTitle: 'B2B ou B2C : différences, marketing et canaux adaptés',
        seoDescription:
          'Cycle de vente, décideurs, messages, canaux, contenus et indicateurs : les vraies différences entre marketing B2B et B2C, avec des exemples au Maroc.',
        excerpt:
          'Vendre à des entreprises ou à des particuliers change tout : la durée de décision, le nombre de personnes impliquées, les canaux et les indicateurs. Voici comment adapter votre marketing.',
        body: `
Le B2B (business to business) désigne la vente à des entreprises ; le B2C (business to consumer), la vente à des particuliers. En marketing, la différence principale tient au processus de décision : en B2B, plusieurs personnes décident sur une durée plus longue avec des critères rationnels et des risques importants ; en B2C, une personne décide souvent seule, plus vite, avec une part émotionnelle plus forte. Ce point change les messages, les canaux et les indicateurs.

## Les différences essentielles

- **Cycle de vente** : souvent plusieurs semaines ou mois en B2B, parfois quelques minutes en B2C.
- **Décideurs** : un comité (direction, finance, technique, utilisateurs) en B2B, un individu ou un foyer en B2C.
- **Panier** : élevé et récurrent en B2B, plus faible mais plus fréquent en B2C.
- **Relation** : contrat et accompagnement long en B2B, expérience d’achat et fidélisation en B2C.
- **Volume** : peu de clients potentiels en B2B, marché large en B2C.

## Adapter les messages

En B2B, parlez de résultats, de risques maîtrisés et de retour sur investissement : délais, conformité, intégration, références vérifiables, accompagnement. Donnez des arguments que votre interlocuteur pourra défendre en interne. En B2C, mettez en avant le bénéfice immédiat, l’expérience, la confiance (avis, garanties réelles) et la simplicité d’achat.

## Choisir les canaux

**En B2B** :

- SEO sur les requêtes de recherche de prestataires et les problématiques métier.
- LinkedIn (contenus des dirigeants, publicité ciblée par fonction et secteur).
- Google Ads sur les requêtes à forte intention.
- E-mail et séquences de suivi, salons, événements, partenariats.

**En B2C** :

- Instagram, Facebook et TikTok pour la découverte.
- Google Ads et Google Shopping pour les recherches d’achat.
- Fiche Google Business Profile et avis pour les commerces locaux.
- WhatsApp pour la conversation et la conversion.

## Les contenus qui fonctionnent

En B2B : guides de choix, études de cas détaillées, comparatifs, webinaires, simulateurs de coût. En B2C : vidéos courtes, démonstrations, avis clients, contenus inspirants, offres saisonnières.

## Mesurer différemment

En B2C, on suit le coût par vente, le panier moyen et le taux de réachat. En B2B, le coût par lead ne suffit pas : suivez le taux de qualification, le nombre de rendez-vous, le taux de signature et la valeur des contrats, en reliant votre CRM à vos campagnes. Un lead B2B peu cher mais jamais qualifié coûte en réalité très cher.

## Le cas des activités mixtes

Beaucoup d’entreprises marocaines vendent aux deux : un fournisseur de matériel aux particuliers et aux installateurs, une agence de voyages aux familles et aux entreprises (séminaires). Séparez alors les parcours : pages, offres, formulaires et campagnes distincts, avec des questions de qualification qui orientent chaque demande vers la bonne équipe.

## Exemple pratique

Un fabricant de mobilier à Casablanca vend aux particuliers et aux entreprises (bureaux, hôtels). Côté B2C : boutique en ligne, Instagram, Google Shopping, suivi du coût par vente. Côté B2B : page « mobilier de bureau » avec catalogue et références vérifiables, campagnes LinkedIn auprès des responsables des services généraux, formulaire de demande de devis avec surface et délai, suivi des devis et signatures dans le CRM.

## Erreurs fréquentes

- Utiliser les mêmes messages pour un acheteur professionnel et un particulier.
- Juger le B2B sur le coût par lead sans regarder la qualification.
- Prospecter par e-mail sans respecter la loi 09-08.
- Négliger le suivi : en B2B, la vente se fait souvent après plusieurs contacts.
`,
        faqs: [
          {
            question: 'Que signifient B2B et B2C ?',
            answer:
              'B2B (business to business) désigne la vente d’une entreprise à d’autres entreprises ; B2C (business to consumer), la vente d’une entreprise à des particuliers.',
          },
          {
            question: 'Quel est le meilleur canal pour le marketing B2B au Maroc ?',
            answer:
              'Il n’existe pas de canal unique. Le SEO, Google Ads sur les requêtes à forte intention, LinkedIn et le suivi commercial par e-mail et téléphone se combinent souvent. Le bon mix dépend de votre cible et de la durée de votre cycle de vente.',
          },
          {
            question: 'Comment mesurer un lead B2B ?',
            answer:
              'Au-delà du coût par lead, suivez le taux de qualification, les rendez-vous obtenus, le taux de signature et la valeur des contrats, grâce à un CRM relié à vos campagnes.',
          },
        ],
      },
      en: {
        title: 'B2B vs B2C: differences, marketing and the right channels',
        slug: 'b2b-vs-b2c-marketing-differences',
        keyword: 'b2b vs b2c',
        seoTitle: 'B2B vs B2C: differences, marketing and the right channels',
        seoDescription:
          'Sales cycle, decision-makers, messages, channels, content and KPIs: the real differences between B2B and B2C marketing, with examples from Morocco.',
        excerpt:
          'Selling to businesses or to consumers changes everything: decision time, people involved, channels and KPIs. Here is how to adapt your marketing.',
        body: `
B2B (business to business) means selling to companies; B2C (business to consumer), selling to individuals. In marketing, the main difference lies in decision-making: in B2B several people decide over a longer period on rational criteria with significant risks; in B2C one person often decides alone, faster, with a stronger emotional component. That changes messages, channels and KPIs.

## Key differences

- **Sales cycle**: often weeks or months in B2B, sometimes minutes in B2C.
- **Decision-makers**: a committee (management, finance, technical, users) in B2B, an individual or household in B2C.
- **Basket**: high and recurring in B2B, lower but more frequent in B2C.
- **Relationship**: contracts and long-term support in B2B, buying experience and loyalty in B2C.
- **Volume**: few potential customers in B2B, a broad market in B2C.

## Adapt your messages

In B2B, talk about results, controlled risk and return on investment: timelines, compliance, integration, verifiable references, support. Give arguments your contact can defend internally. In B2C, highlight immediate benefit, experience, trust (reviews, real guarantees) and ease of purchase.

## Choose channels

**B2B**:

- SEO on supplier-search queries and business problems.
- LinkedIn (executive content, ads targeted by job function and industry).
- Google Ads on high-intent queries.
- Email and follow-up sequences, trade shows, events, partnerships.

**B2C**:

- Instagram, Facebook and TikTok for discovery.
- Google Ads and Shopping for purchase searches.
- Google Business Profile and reviews for local shops.
- WhatsApp for conversation and conversion.

## Content that works

B2B: buying guides, detailed case studies, comparisons, webinars, cost simulators. B2C: short videos, demos, customer reviews, inspirational content, seasonal offers.

## Measure differently

In B2C you track cost per sale, average order value and repeat rate. In B2B, cost per lead is not enough: track qualification rate, meetings, close rate and contract value, linking your CRM to campaigns. A cheap B2B lead that never qualifies is actually very expensive.

## Mixed businesses

Many Moroccan companies sell to both: an equipment supplier to consumers and installers, a travel agency to families and companies (seminars). Separate the journeys: distinct pages, offers, forms and campaigns, with qualifying questions routing each enquiry to the right team.

## Practical example

A furniture maker in Casablanca sells to consumers and businesses (offices, hotels). B2C: online store, Instagram, Google Shopping, cost-per-sale tracking. B2B: an “office furniture” page with catalogue and verifiable references, LinkedIn campaigns aimed at facilities managers, a quote form asking for floor area and deadline, quotes and signatures tracked in the CRM.

## Common mistakes

- Using the same messages for a professional buyer and a consumer.
- Judging B2B on cost per lead without looking at qualification.
- Prospecting by email without respecting Law 09-08.
- Neglecting follow-up: B2B sales often close after several contacts.
`,
        faqs: [
          {
            question: 'What do B2B and B2C mean?',
            answer:
              'B2B (business to business) is a company selling to other companies; B2C (business to consumer) is a company selling to individuals.',
          },
          {
            question: 'What is the best B2B marketing channel in Morocco?',
            answer:
              'There is no single channel. SEO, Google Ads on high-intent queries, LinkedIn and sales follow-up by email and phone are often combined. The right mix depends on your audience and sales-cycle length.',
          },
          {
            question: 'How should a B2B lead be measured?',
            answer:
              'Beyond cost per lead, track qualification rate, meetings, close rate and contract value, using a CRM connected to your campaigns.',
          },
        ],
      },
      ar: {
        title: 'B2B أم B2C: الفروق والتسويق والقنوات المناسبة',
        slug: 'الفرق-بين-b2b-و-b2c',
        keyword: 'b2b و b2c',
        seoTitle: 'B2B أم B2C: الفروق والتسويق والقنوات المناسبة',
        seoDescription:
          'دورة البيع وأصحاب القرار والرسائل والقنوات والمحتوى والمؤشرات: الفروق الحقيقية بين التسويق للشركات والتسويق للأفراد مع أمثلة من المغرب.',
        excerpt:
          'البيع للشركات أو للأفراد يغير كل شيء: مدة القرار وعدد المتدخلين والقنوات والمؤشرات. إليك كيف تكيف تسويقك.',
        body: `
يعني B2B البيع لشركات أخرى، بينما يعني B2C البيع للأفراد. والفرق الأساسي في التسويق هو طريقة اتخاذ القرار: في B2B يقرر عدة أشخاص على مدى أطول وفق معايير عقلانية ومخاطر مهمة، وفي B2C يقرر الشخص غالبا وحده وبسرعة أكبر مع حضور أقوى للجانب العاطفي. وهذا يغير الرسائل والقنوات والمؤشرات.

## الفروق الأساسية

- **دورة البيع**: أسابيع أو أشهر غالبا في B2B، وأحيانا دقائق في B2C.
- **أصحاب القرار**: لجنة (الإدارة والمالية والتقنيون والمستعملون) في B2B، وفرد أو أسرة في B2C.
- **قيمة الشراء**: مرتفعة ومتكررة في B2B، وأقل لكن أكثر تكرارا في B2C.
- **العلاقة**: عقد ومواكبة طويلة في B2B، وتجربة شراء وولاء في B2C.
- **الحجم**: عدد قليل من العملاء المحتملين في B2B، وسوق واسعة في B2C.

## كيّف رسائلك

في B2B، تحدث عن النتائج والمخاطر المتحكم فيها والعائد على الاستثمار: الآجال والامتثال والاندماج والمراجع القابلة للتحقق والمواكبة، وقدم حججا يستطيع محاورك الدفاع عنها داخل شركته. وفي B2C، أبرز الفائدة الفورية والتجربة والثقة (تقييمات وضمانات حقيقية) وسهولة الشراء.

## اختر القنوات

**في B2B**:

- SEO على عبارات البحث عن مقدمي الخدمات وإشكاليات المهنة.
- لينكدإن (محتوى المسيرين وإعلانات موجهة حسب الوظيفة والقطاع).
- إعلانات Google على العبارات ذات النية القوية.
- البريد الإلكتروني وسلاسل المتابعة والمعارض والفعاليات والشراكات.

**في B2C**:

- إنستغرام وفيسبوك وتيك توك للاكتشاف.
- إعلانات Google وGoogle Shopping لعمليات البحث بغرض الشراء.
- ملف Google Business Profile والتقييمات للمحلات المحلية.
- واتساب للمحادثة والتحويل.

## المحتوى الذي ينجح

في B2B: أدلة الاختيار ودراسات حالة مفصلة ومقارنات وندوات رقمية ومحاكيات للتكلفة. وفي B2C: فيديوهات قصيرة وعروض توضيحية وتقييمات العملاء ومحتوى ملهم وعروض موسمية.

## قِس بطريقة مختلفة

في B2C نتابع تكلفة البيع ومتوسط السلة ونسبة إعادة الشراء. أما في B2B فلا تكفي تكلفة العميل المحتمل، بل يجب تتبع نسبة التأهيل وعدد المواعيد ونسبة التوقيع وقيمة العقود، مع ربط نظام CRM بالحملات. العميل المحتمل الرخيص الذي لا يتأهل أبدا مكلف جدا في الحقيقة.

## حالة الأنشطة المختلطة

تبيع شركات مغربية كثيرة للطرفين: مورد معدات للأفراد والمركّبين، أو وكالة أسفار للأسر والشركات (الندوات). في هذه الحالة افصل المسارات: صفحات وعروض ونماذج وحملات مختلفة، مع أسئلة تأهيل توجه كل طلب إلى الفريق المناسب.

## مثال عملي

مصنع أثاث في الدار البيضاء يبيع للأفراد والشركات (المكاتب والفنادق). في B2C: متجر إلكتروني وإنستغرام وGoogle Shopping وتتبع تكلفة البيع. وفي B2B: صفحة «أثاث المكاتب» مع كتالوج ومراجع قابلة للتحقق، وحملات على لينكدإن تستهدف مسؤولي المصالح العامة، ونموذج طلب عرض سعر يسأل عن المساحة والأجل، وتتبع العروض والتوقيعات في نظام CRM.

## أخطاء شائعة

- استعمال الرسائل نفسها لمشترٍ مهني ولفرد.
- الحكم على B2B بتكلفة العميل المحتمل دون النظر إلى التأهيل.
- الاستقطاب عبر البريد الإلكتروني دون احترام القانون 09-08.
- إهمال المتابعة، ففي B2B يتم البيع غالبا بعد عدة اتصالات.
`,
        faqs: [
          {
            question: 'ماذا يعني B2B وB2C؟',
            answer: 'يعني B2B بيع شركة لشركات أخرى، ويعني B2C بيع شركة للأفراد.',
          },
          {
            question: 'ما هي أفضل قناة لتسويق B2B في المغرب؟',
            answer:
              'لا توجد قناة واحدة، فغالبا ما يُجمع بين SEO وإعلانات Google على العبارات ذات النية القوية ولينكدإن والمتابعة التجارية بالبريد والهاتف. ويتوقف المزيج المناسب على جمهورك ومدة دورة البيع.',
          },
          {
            question: 'كيف نقيس العميل المحتمل في B2B؟',
            answer:
              'إضافة إلى تكلفة العميل المحتمل، تابع نسبة التأهيل والمواعيد المحصلة ونسبة التوقيع وقيمة العقود، باستعمال نظام CRM مرتبط بالحملات.',
          },
        ],
      },
    },
  },
]
