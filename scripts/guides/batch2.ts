import type { Guide } from './types'

/** Lot 2 : photo professionnelle, gestion des réseaux sociaux, community manager, forfaits social media. */
export const BATCH2: Guide[] = [
  {
    key: 'photo-pro',
    opps: [120, 178],
    category: 'content',
    services: [106],
    tools: ['engagement-rate'],
    kp: 'photo|photograph|تصوير',
    sources: [
      {
        title: 'Google Business Profile — Conseils pour les photos',
        url: 'https://support.google.com/business/',
      },
      {
        title: 'Google Search Central — Bonnes pratiques pour les images',
        url: 'https://developers.google.com/search/docs/appearance/google-images',
      },
      {
        title: 'CNDP — Droit à l’image et données personnelles (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
    ],
    loc: {
      fr: {
        title: 'Réussir ses photos professionnelles d’entreprise : le guide pratique',
        slug: 'photos-professionnelles-entreprise-guide',
        keyword: 'photo professionnelle',
        seoTitle: 'Photos professionnelles d’entreprise : le guide pratique',
        seoDescription:
          'Liste de plans, lumière, portraits d’équipe, photos produits, droits à l’image et usages web : comment réussir les photos professionnelles de votre entreprise.',
        excerpt:
          'Des photos réelles et soignées rassurent plus que n’importe quelle image de banque. Voici comment préparer, réaliser et exploiter un shooting d’entreprise.',
        body: `
Des photos professionnelles d’entreprise réussies se préparent avant le shooting : une liste de plans liée à vos usages (site, Google, réseaux, presse), des lieux rangés et éclairés, des personnes informées et consentantes, puis une livraison dans les bons formats. Les visiteurs repèrent immédiatement les photos de banque d’images ; des photos réelles de votre équipe, de vos locaux et de vos produits sont une preuve de sérieux.

## 1. Partir des usages, pas du photographe

Listez d’abord où les photos seront utilisées : en-tête du site, pages services, fiche Google Business Profile, LinkedIn, Instagram, catalogue, dossier de presse. Chaque usage impose un format (horizontal, carré, vertical 9:16) et un style. Cette liste devient la « shot list » transmise au photographe.

## 2. Construire la liste de plans

- **Portraits** : dirigeants et équipe, sur fond cohérent, en version formelle et en situation de travail.
- **Lieux** : façade avec enseigne lisible, accueil, espaces de travail, salle de réunion.
- **Activité** : vos équipes en action (atelier, consultation, chantier, cuisine).
- **Produits** : packshots sur fond neutre et photos en situation d’usage.
- **Détails** : matières, outils, gestes de savoir-faire qui différencient votre entreprise.

## 3. Préparer le jour J

- Rangez et nettoyez les lieux ; retirez les éléments confidentiels visibles (écrans, documents).
- Prévoyez les créneaux où la lumière naturelle est la plus douce.
- Informez l’équipe des tenues souhaitées (couleurs unies, logo visible si pertinent).
- Désignez une personne qui accompagne le photographe et valide les plans au fil de la séance.

## 4. Respecter le droit à l’image

Toute personne reconnaissable doit avoir donné son accord pour la diffusion. Faites signer une autorisation écrite précisant les usages (site, réseaux, publicité) et la durée. Pour les clients ou patients, soyez particulièrement prudents : un accord explicite est indispensable, et certains secteurs (santé notamment) imposent une discrétion accrue. Les photos de personnes sont des données personnelles au sens de la loi 09-08.

## 5. Obtenir les bons fichiers et les bons droits

- Fichiers haute définition pour l’impression, versions allégées pour le web.
- Recadrages aux formats utiles (16:9, 1:1, 4:5, 9:16).
- Contrat précisant la cession des droits d’exploitation à votre entreprise, les supports et la durée.

## 6. Exploiter les photos sur le web

- Compressez les images (format WebP ou AVIF) pour ne pas ralentir le site.
- Nommez les fichiers de façon descriptive et rédigez un texte alternatif utile.
- Ajoutez régulièrement des photos récentes à la fiche Google Business Profile.
- Réutilisez les photos dans les pages services, les propositions commerciales et les publications.

## Exemple pratique

Un cabinet d’architecture à Tanger organise une demi-journée de shooting. Liste : portraits des trois associés, équipe autour d’une maquette, plans de deux projets livrés (avec accord des propriétaires), détails de matériaux, façade de l’agence. Livraison : 60 photos retouchées en trois formats. Usages : refonte de la page « À propos », 10 photos ajoutées à la fiche Google, série de publications LinkedIn sur les projets.

## Erreurs fréquentes

- Utiliser des photos de banque d’images pour montrer « l’équipe ».
- Photographier sans autorisation écrite des personnes visibles.
- Recevoir des fichiers trop lourds qui ralentissent le site.
- Ne pas prévoir de formats verticaux pour les stories et les vidéos courtes.
- Garder des photos datées de plusieurs années qui ne correspondent plus à la réalité.
`,
        faqs: [
          {
            question: 'Combien de photos prévoir pour un site d’entreprise ?',
            answer:
              'Cela dépend du nombre de pages et d’usages. Une liste de plans par page (en-tête, services, équipe, lieux) permet d’estimer le volume ; prévoyez aussi des photos pour la fiche Google et les réseaux sociaux.',
          },
          {
            question: 'Peut-on utiliser des photos prises au smartphone ?',
            answer:
              'Pour les réseaux sociaux et la fiche Google, des photos bien cadrées et bien éclairées au smartphone peuvent suffire. Pour le site, les portraits et les visuels principaux, un photographe professionnel apporte une qualité et une cohérence difficiles à obtenir autrement.',
          },
          {
            question: 'Faut-il une autorisation pour publier une photo d’employé ?',
            answer:
              'Oui. Toute personne reconnaissable doit autoriser la diffusion de son image, idéalement par écrit, en précisant les usages et la durée.',
          },
        ],
      },
      en: {
        title: 'Professional business photography: a practical guide',
        slug: 'professional-business-photography-guide',
        keyword: 'professional photo',
        seoTitle: 'Professional business photography: a practical guide',
        seoDescription:
          'Shot list, light, team portraits, product photos, image rights and web use: how to get professional photos of your business right, step by step.',
        excerpt:
          'Real, well-crafted photos build more trust than any stock image. Here is how to prepare, run and use a business photo shoot.',
        body: `
Good professional business photos are prepared before the shoot: a shot list tied to your uses (website, Google, social media, press), tidy and well-lit locations, informed and consenting people, then delivery in the right formats. Visitors spot stock images instantly; real photos of your team, premises and products are proof of credibility.

## 1. Start from the uses, not the photographer

First list where the photos will be used: website header, service pages, Google Business Profile, LinkedIn, Instagram, catalogue, press kit. Each use requires a format (landscape, square, vertical 9:16) and a style. This list becomes the shot list you give the photographer.

## 2. Build the shot list

- **Portraits**: managers and team, on a consistent background, formal and at work.
- **Places**: storefront with readable signage, reception, workspaces, meeting room.
- **Activity**: your teams in action (workshop, consultation, site, kitchen).
- **Products**: packshots on neutral backgrounds and in-use photos.
- **Details**: materials, tools, craft gestures that set your business apart.

## 3. Prepare the day

- Tidy and clean the premises; remove visible confidential items (screens, documents).
- Plan slots when natural light is softest.
- Tell the team which outfits to wear (plain colours, logo visible where relevant).
- Assign someone to accompany the photographer and approve shots as you go.

## 4. Respect image rights

Anyone recognisable must agree to publication. Get a signed release stating the uses (website, social media, advertising) and duration. Be especially careful with customers or patients: explicit consent is essential, and some sectors such as healthcare call for extra discretion. Photos of people are personal data under Moroccan Law 09-08.

## 5. Get the right files and rights

- High-resolution files for print, lighter versions for the web.
- Crops in useful formats (16:9, 1:1, 4:5, 9:16).
- A contract assigning usage rights to your company, with media and duration.

## 6. Use the photos online

- Compress images (WebP or AVIF) so the site stays fast.
- Use descriptive file names and helpful alt text.
- Add recent photos to your Google Business Profile regularly.
- Reuse photos in service pages, proposals and posts.

## Practical example

An architecture firm in Tangier holds a half-day shoot. List: portraits of the three partners, team around a model, two delivered projects (with owners’ consent), material details, office front. Delivery: 60 retouched photos in three formats. Uses: rebuilt About page, 10 photos added to the Google profile, a LinkedIn series about projects.

## Common mistakes

- Using stock photos to show “the team”.
- Shooting people without written consent.
- Receiving heavy files that slow the website.
- Forgetting vertical formats for stories and short videos.
- Keeping years-old photos that no longer reflect reality.
`,
        faqs: [
          {
            question: 'How many photos does a business website need?',
            answer:
              'It depends on the number of pages and uses. A shot list per page (header, services, team, premises) helps estimate the volume; also plan photos for your Google profile and social media.',
          },
          {
            question: 'Can smartphone photos be enough?',
            answer:
              'For social media and your Google profile, well-framed, well-lit smartphone photos can work. For the website, portraits and main visuals, a professional photographer brings quality and consistency that are hard to match.',
          },
          {
            question: 'Do I need consent to publish a photo of an employee?',
            answer:
              'Yes. Anyone recognisable must authorise publication of their image, ideally in writing, stating the uses and duration.',
          },
        ],
      },
      ar: {
        title: 'أساسيات التصوير الاحترافي للشركات: دليل عملي',
        slug: 'اساسيات-التصوير-الاحترافي',
        keyword: 'تعليم فن التصوير',
        seoTitle: 'أساسيات التصوير الاحترافي للشركات: دليل عملي',
        seoDescription:
          'قائمة اللقطات والإضاءة وصور الفريق والمنتجات وحق الصورة والاستعمال على الإنترنت: كيف تنجح الصور الاحترافية لشركتك خطوة بخطوة.',
        excerpt:
          'الصور الحقيقية المتقنة تبني ثقة أكبر من أي صورة جاهزة. إليك كيف تحضّر جلسة تصوير لشركتك وتنفذها وتستغلها.',
        body: `
تُحضَّر الصور الاحترافية الناجحة قبل جلسة التصوير: قائمة لقطات مرتبطة باستعمالاتك (الموقع وGoogle ووسائل التواصل والصحافة)، وأماكن مرتبة ومضاءة جيدا، وأشخاص على علم وموافقون، ثم تسليم بالصيغ المناسبة. يكتشف الزوار الصور الجاهزة فورا، بينما الصور الحقيقية لفريقك ومقرك ومنتجاتك دليل على الجدية.

## 1. انطلق من الاستعمالات لا من المصور

حدد أولا أين ستُستعمل الصور: واجهة الموقع وصفحات الخدمات وملف Google Business Profile ولينكدإن وإنستغرام والكتالوج والملف الصحفي. كل استعمال يفرض صيغة (أفقية أو مربعة أو عمودية 9:16) وأسلوبا. تصبح هذه اللائحة قائمة اللقطات التي تسلمها للمصور.

## 2. أعدّ قائمة اللقطات

- **صور شخصية**: المسيرون والفريق على خلفية متناسقة، بشكل رسمي وفي وضعية عمل.
- **الأماكن**: الواجهة مع لافتة واضحة والاستقبال وفضاءات العمل وقاعة الاجتماعات.
- **النشاط**: فريقك أثناء العمل (ورشة، استشارة، ورش بناء، مطبخ).
- **المنتجات**: صور على خلفية محايدة وصور أثناء الاستعمال.
- **التفاصيل**: المواد والأدوات وحركات الحرفة التي تميز شركتك.

## 3. حضّر يوم التصوير

- رتب الأماكن ونظفها، وأزل العناصر السرية الظاهرة (الشاشات والوثائق).
- اختر الأوقات التي يكون فيها الضوء الطبيعي أنعم.
- أخبر الفريق باللباس المطلوب (ألوان موحدة، والشعار ظاهر عند الحاجة).
- عيّن شخصا يرافق المصور ويصادق على اللقطات أثناء الجلسة.

## 4. احترم حق الصورة

يجب أن يوافق كل شخص يمكن التعرف عليه على نشر صورته. احصل على إذن مكتوب يحدد الاستعمالات (الموقع ووسائل التواصل والإعلان) والمدة. وكن حذرا بشكل خاص مع العملاء والمرضى، فالموافقة الصريحة ضرورية، وبعض القطاعات مثل الصحة تتطلب تحفظا أكبر. صور الأشخاص معطيات شخصية بمفهوم القانون 09-08.

## 5. احصل على الملفات والحقوق المناسبة

- ملفات عالية الدقة للطباعة ونسخ خفيفة للإنترنت.
- قص الصور بالصيغ المفيدة (16:9 و1:1 و4:5 و9:16).
- عقد يحدد التنازل عن حقوق الاستغلال لشركتك والوسائط والمدة.

## 6. استغل الصور على الإنترنت

- اضغط الصور (صيغة WebP أو AVIF) كي لا يبطؤ الموقع.
- سمّ الملفات بأسماء وصفية واكتب نصا بديلا مفيدا.
- أضف صورا حديثة بانتظام إلى ملف Google Business Profile.
- أعد استعمال الصور في صفحات الخدمات والعروض التجارية والمنشورات.

## مثال عملي

مكتب هندسة معمارية في طنجة ينظم نصف يوم تصوير. القائمة: صور الشركاء الثلاثة، والفريق حول مجسم، ومشروعان مُسلَّمان بموافقة أصحابهما، وتفاصيل المواد، وواجهة المكتب. التسليم: 60 صورة معالجة بثلاث صيغ. الاستعمالات: تجديد صفحة «من نحن»، وإضافة 10 صور إلى ملف Google، وسلسلة منشورات على لينكدإن حول المشاريع.

## أخطاء شائعة

- استعمال صور جاهزة لتمثيل «الفريق».
- تصوير أشخاص دون إذن مكتوب.
- استلام ملفات ثقيلة تبطئ الموقع.
- نسيان الصيغ العمودية للقصص والفيديوهات القصيرة.
- الإبقاء على صور قديمة لم تعد تعكس الواقع.
`,
        faqs: [
          {
            question: 'كم صورة يحتاج موقع شركة؟',
            answer:
              'يتوقف ذلك على عدد الصفحات والاستعمالات. تساعد قائمة لقطات لكل صفحة (الواجهة والخدمات والفريق والمقر) على تقدير العدد، مع التخطيط لصور ملف Google ووسائل التواصل.',
          },
          {
            question: 'هل تكفي صور الهاتف؟',
            answer:
              'بالنسبة لوسائل التواصل وملف Google، قد تكفي صور هاتف جيدة التأطير والإضاءة. أما الموقع والصور الشخصية والصور الرئيسية فيمنحها مصور محترف جودة وتناسقا يصعب بلوغهما بطريقة أخرى.',
          },
          {
            question: 'هل يلزم إذن لنشر صورة موظف؟',
            answer:
              'نعم، يجب أن يأذن كل شخص يمكن التعرف عليه بنشر صورته، ويفضل أن يكون الإذن مكتوبا ويحدد الاستعمالات والمدة.',
          },
        ],
      },
    },
  },
  {
    key: 'gestion-reseaux-sociaux',
    opps: [68, 191, 15],
    category: 'social',
    services: [104, 119],
    tools: ['engagement-rate', 'utm', 'whatsapp-link'],
    kp: '(gestion|gérer|manage|management|ادارة|إدارة).*(réseaux|social|التواصل)',
    sources: [
      { title: 'Meta Business — Centre d’aide', url: 'https://www.facebook.com/business/help' },
      {
        title: 'LinkedIn Marketing Solutions',
        url: 'https://business.linkedin.com/marketing-solutions',
      },
      { title: 'TikTok for Business', url: 'https://www.tiktok.com/business/' },
    ],
    loc: {
      fr: {
        title: 'Gérer les réseaux sociaux d’une entreprise : la méthode pas à pas',
        slug: 'gerer-reseaux-sociaux-entreprise-methode',
        keyword: 'gestion réseaux sociaux entreprise',
        seoTitle: 'Gérer les réseaux sociaux d’une entreprise : la méthode',
        seoDescription:
          'Objectifs, plateformes, ligne éditoriale, calendrier, modération, publicité et indicateurs : la méthode pour gérer les réseaux sociaux de votre entreprise.',
        excerpt:
          'Publier tous les jours ne suffit pas. Gérer les réseaux sociaux d’une entreprise, c’est relier chaque publication à un objectif et mesurer ce qu’elle produit.',
        body: `
Gérer les réseaux sociaux d’une entreprise repose sur six éléments : des objectifs mesurables, deux ou trois plateformes choisies selon votre cible, une ligne éditoriale, un calendrier tenu dans la durée, une modération réactive et un suivi d’indicateurs utiles. La publicité vient amplifier ce qui fonctionne déjà, elle ne remplace pas une présence organique cohérente.

## 1. Fixer des objectifs mesurables

« Être présent » n’est pas un objectif. Choisissez-en un ou deux :

- **Notoriété** : portée et nombre de personnes touchées dans votre zone.
- **Considération** : visites du site, messages reçus, enregistrements.
- **Conversion** : demandes de devis, réservations, ventes attribuées.
- **Service client** : délai de réponse aux messages et commentaires.

## 2. Choisir les plateformes selon la cible

- **Instagram et Facebook** : grand public, restauration, mode, beauté, tourisme, immobilier.
- **TikTok** : audiences jeunes et contenus vidéo très courts et spontanés.
- **LinkedIn** : B2B, recrutement, marque employeur, dirigeants.
- **YouTube** : tutoriels, démonstrations, contenus longs qui se cherchent.

Mieux vaut deux comptes bien tenus que cinq comptes abandonnés.

## 3. Définir la ligne éditoriale

Formalisez trois à cinq piliers de contenu, par exemple : expertise (conseils), preuves (réalisations, avis réels), coulisses (équipe, savoir-faire), offre (produits, services), communauté (événements, partenaires). Précisez le ton, les langues (français, darija, arabe, anglais) et les règles visuelles.

## 4. Construire un calendrier réaliste

Planifiez un mois à l’avance avec un rythme que vous pouvez tenir. La régularité compte plus que le volume. Préparez les contenus par lots (une demi-journée de tournage peut alimenter plusieurs semaines) et gardez de la place pour l’actualité.

## 5. Modérer et répondre

Les réseaux sociaux sont aussi un canal de service client. Fixez un délai de réponse cible, préparez des réponses types pour les questions fréquentes (prix, horaires, livraison) et une procédure pour les avis négatifs : répondre publiquement avec calme, proposer de poursuivre en message privé, régler le problème.

## 6. Amplifier avec la publicité

Une petite partie du budget en publicité permet de toucher votre zone géographique et vos cibles avec les contenus qui fonctionnent déjà. Utilisez des liens UTM pour suivre les visites et demandes générées par chaque campagne.

## 7. Mesurer chaque mois

- Taux d’engagement par publication (sur la portée plutôt que sur les abonnés).
- Messages et demandes reçus.
- Visites du site depuis chaque réseau.
- Contenus les plus performants, pour en produire davantage.

## Exemple pratique

Un restaurant à Agadir publie trois fois par semaine sur Instagram : un plat (offre), une scène de cuisine (coulisses), un avis client réel republié avec accord (preuve). Les stories annoncent le menu du jour. Le bouton WhatsApp de la bio est relié à un message préparé pour réserver. Une campagne locale de faible budget met en avant les meilleures vidéos auprès des habitants et touristes de la ville. Indicateur suivi : réservations reçues par WhatsApp.

## Erreurs fréquentes

- Ouvrir des comptes sur toutes les plateformes sans pouvoir les alimenter.
- Publier uniquement des promotions.
- Ignorer les messages ou supprimer les commentaires négatifs.
- Suivre le nombre d’abonnés plutôt que les demandes générées.
- Acheter des abonnés : cela fausse les statistiques et nuit à la crédibilité.
`,
        faqs: [
          {
            question: 'À quelle fréquence faut-il publier ?',
            answer:
              'Il n’existe pas de fréquence idéale universelle. Choisissez un rythme que vous pouvez tenir sur la durée avec une qualité constante, puis ajustez selon les résultats observés.',
          },
          {
            question: 'Faut-il être présent sur TikTok ?',
            answer:
              'Si votre cible y est active et que vous pouvez produire régulièrement des vidéos courtes et naturelles, oui. Sinon, mieux vaut concentrer vos efforts sur les plateformes où se trouvent vos clients.',
          },
          {
            question: 'Comment mesurer le retour sur investissement des réseaux sociaux ?',
            answer:
              'Reliez chaque objectif à un indicateur suivi : messages reçus, visites du site taguées avec des UTM, demandes de devis ou ventes attribuées. Le nombre d’abonnés seul ne mesure pas la rentabilité.',
          },
        ],
      },
      en: {
        title: 'How to manage social media for a business: a step-by-step guide',
        slug: 'how-to-manage-social-media-business',
        keyword: 'social media management how to',
        seoTitle: 'How to manage social media for a business, step by step',
        seoDescription:
          'Goals, platform choice, editorial line, calendar, moderation, advertising and KPIs: the complete method to manage your business social media accounts.',
        excerpt:
          'Posting every day is not enough. Managing business social media means tying each post to a goal and measuring what it produces.',
        body: `
Managing social media for a business rests on six elements: measurable goals, two or three platforms chosen for your audience, an editorial line, a calendar kept over time, responsive moderation and useful KPIs. Advertising amplifies what already works; it does not replace a consistent organic presence.

## 1. Set measurable goals

“Being present” is not a goal. Pick one or two:

- **Awareness**: reach and people reached in your area.
- **Consideration**: website visits, messages received, saves.
- **Conversion**: quote requests, bookings, attributed sales.
- **Customer service**: response time to messages and comments.

## 2. Choose platforms for your audience

- **Instagram and Facebook**: consumers, food, fashion, beauty, tourism, real estate.
- **TikTok**: younger audiences and very short, spontaneous video.
- **LinkedIn**: B2B, recruitment, employer brand, executives.
- **YouTube**: tutorials, demos, longer content people search for.

Two well-run accounts beat five abandoned ones.

## 3. Define the editorial line

Set three to five content pillars, for example: expertise (tips), proof (projects, real reviews), behind the scenes (team, craft), offer (products, services), community (events, partners). Specify tone, languages (French, Darija, Arabic, English) and visual rules.

## 4. Build a realistic calendar

Plan a month ahead at a pace you can sustain. Consistency matters more than volume. Batch production (half a day of filming can feed several weeks) and leave room for news.

## 5. Moderate and reply

Social media is also a customer-service channel. Set a target response time, prepare answers to frequent questions (prices, hours, delivery) and a procedure for negative reviews: reply publicly and calmly, offer to continue in private messages, solve the problem.

## 6. Amplify with advertising

A small share of budget on ads lets you reach your area and audiences with content that already performs. Use UTM links to track visits and enquiries from each campaign.

## 7. Measure every month

- Engagement rate per post (on reach rather than followers).
- Messages and enquiries received.
- Website visits from each network.
- Best-performing content, so you can make more of it.

## Practical example

A restaurant in Agadir posts three times a week on Instagram: a dish (offer), a kitchen scene (behind the scenes), a real customer review reposted with permission (proof). Stories announce the daily menu. The WhatsApp button in the bio opens a pre-written booking message. A small local campaign promotes the best videos to residents and tourists. KPI: bookings received via WhatsApp.

## Common mistakes

- Opening accounts everywhere without the capacity to feed them.
- Posting only promotions.
- Ignoring messages or deleting negative comments.
- Tracking followers instead of enquiries.
- Buying followers: it skews statistics and hurts credibility.
`,
        faqs: [
          {
            question: 'How often should a business post?',
            answer:
              'There is no universal ideal frequency. Pick a pace you can sustain with consistent quality, then adjust based on observed results.',
          },
          {
            question: 'Should my business be on TikTok?',
            answer:
              'If your audience is active there and you can regularly produce short, natural videos, yes. Otherwise, focus on the platforms where your customers are.',
          },
          {
            question: 'How do I measure social media ROI?',
            answer:
              'Link each goal to a tracked KPI: messages received, UTM-tagged website visits, quote requests or attributed sales. Follower count alone does not measure profitability.',
          },
        ],
      },
      ar: {
        title: 'إدارة حسابات مواقع التواصل الاجتماعي: دليل عملي للشركات',
        slug: 'ادارة-حسابات-التواصل-الاجتماعي',
        keyword: 'ادارة حسابات مواقع التواصل الاجتماعي',
        seoTitle: 'إدارة حسابات مواقع التواصل الاجتماعي للشركات',
        seoDescription:
          'الأهداف واختيار المنصات والخط التحريري والجدولة والإشراف والإعلان والمؤشرات: المنهجية الكاملة لإدارة حسابات شركتك على مواقع التواصل.',
        excerpt:
          'النشر اليومي لا يكفي. إدارة حسابات الشركة على مواقع التواصل تعني ربط كل منشور بهدف وقياس ما يحققه.',
        body: `
تقوم إدارة حسابات الشركة على مواقع التواصل على ستة عناصر: أهداف قابلة للقياس، ومنصتان أو ثلاث مختارة حسب جمهورك، وخط تحريري، وجدول نشر يُحترم على المدى الطويل، وإشراف سريع على التفاعلات، ومؤشرات مفيدة. الإعلان يضخم ما ينجح أصلا ولا يعوض حضورا طبيعيا متناسقا.

## 1. حدد أهدافا قابلة للقياس

«التواجد» ليس هدفا. اختر هدفا أو هدفين:

- **الشهرة**: الوصول وعدد الأشخاص في منطقتك.
- **الاهتمام**: زيارات الموقع والرسائل والحفظ.
- **التحويل**: طلبات عروض الأسعار والحجوزات والمبيعات المنسوبة.
- **خدمة العملاء**: مدة الرد على الرسائل والتعليقات.

## 2. اختر المنصات حسب الجمهور

- **إنستغرام وفيسبوك**: الجمهور العام والمطاعم والأزياء والتجميل والسياحة والعقار.
- **تيك توك**: الجمهور الشاب والفيديوهات القصيرة والعفوية.
- **لينكدإن**: الشركات والتوظيف وعلامة المشغل والمسيرون.
- **يوتيوب**: الدروس والعروض والمحتوى الطويل الذي يُبحث عنه.

حسابان جيدان أفضل من خمسة حسابات مهملة.

## 3. حدد الخط التحريري

ضع من ثلاثة إلى خمسة محاور للمحتوى، مثلا: الخبرة (نصائح)، والأدلة (إنجازات وتقييمات حقيقية)، والكواليس (الفريق والحرفة)، والعرض (المنتجات والخدمات)، والمجتمع (الأحداث والشركاء). وحدد النبرة واللغات (الفرنسية والدارجة والعربية والإنجليزية) والقواعد البصرية.

## 4. ابن جدول نشر واقعيا

خطط لشهر مسبقا بوتيرة يمكنك الحفاظ عليها، فالانتظام أهم من الكمية. حضّر المحتوى على دفعات (نصف يوم تصوير قد يكفي لعدة أسابيع)، واترك مكانا للمستجدات.

## 5. أشرف على التفاعلات وأجب

مواقع التواصل قناة لخدمة العملاء أيضا. حدد مدة رد مستهدفة، وحضّر أجوبة نموذجية للأسئلة المتكررة (الأسعار والمواعيد والتوصيل)، وإجراء للتعامل مع التقييمات السلبية: رد علني هادئ، ثم اقتراح المتابعة في رسالة خاصة، ثم حل المشكل.

## 6. ضخّم بالإعلان

جزء صغير من الميزانية في الإعلانات يتيح الوصول إلى منطقتك وجمهورك بالمحتوى الذي ينجح أصلا. استعمل روابط UTM لتتبع الزيارات والطلبات الناتجة عن كل حملة.

## 7. قِس كل شهر

- معدل التفاعل لكل منشور (حسب الوصول بدل عدد المتابعين).
- الرسائل والطلبات المستلمة.
- زيارات الموقع من كل منصة.
- المحتوى الأفضل أداء لإنتاج المزيد منه.

## مثال عملي

مطعم في أكادير ينشر ثلاث مرات أسبوعيا على إنستغرام: طبق (العرض)، ومشهد من المطبخ (الكواليس)، وتقييم حقيقي لعميل يُعاد نشره بموافقته (الدليل). تعلن القصص عن قائمة اليوم، وزر واتساب في التعريف يفتح رسالة حجز جاهزة. وحملة محلية بميزانية صغيرة تروج لأفضل الفيديوهات لدى السكان والسياح. المؤشر المتابَع: الحجوزات عبر واتساب.

## أخطاء شائعة

- فتح حسابات في كل المنصات دون قدرة على تغذيتها.
- نشر العروض الترويجية فقط.
- تجاهل الرسائل أو حذف التعليقات السلبية.
- متابعة عدد المتابعين بدل الطلبات المحققة.
- شراء المتابعين، فهو يفسد الإحصائيات ويضر بالمصداقية.
`,
        faqs: [
          {
            question: 'كم مرة يجب النشر؟',
            answer:
              'لا يوجد تردد مثالي للجميع. اختر وتيرة يمكنك الحفاظ عليها بجودة ثابتة، ثم عدّلها حسب النتائج الملاحظة.',
          },
          {
            question: 'هل يجب التواجد على تيك توك؟',
            answer:
              'نعم إذا كان جمهورك نشطا عليه وكنت قادرا على إنتاج فيديوهات قصيرة وطبيعية بانتظام، وإلا فركز جهودك على المنصات التي يوجد فيها عملاؤك.',
          },
          {
            question: 'كيف أقيس مردودية مواقع التواصل؟',
            answer:
              'اربط كل هدف بمؤشر متابَع: الرسائل المستلمة، وزيارات الموقع الموسومة بـ UTM، وطلبات عروض الأسعار أو المبيعات المنسوبة. عدد المتابعين وحده لا يقيس المردودية.',
          },
        ],
      },
    },
  },
  {
    key: 'community-manager',
    opps: [87],
    category: 'social',
    services: [119, 104],
    tools: ['engagement-rate'],
    kp: 'community manag|مسير صفحات|إدارة المجتمع',
    sources: [
      {
        title: 'Meta Business — Centre d’aide (gestion des pages et de la messagerie)',
        url: 'https://www.facebook.com/business/help',
      },
      {
        title: 'Meta Blueprint — formations officielles',
        url: 'https://www.facebook.com/business/learn',
      },
      {
        title: 'LinkedIn Marketing Solutions',
        url: 'https://business.linkedin.com/marketing-solutions',
      },
    ],
    loc: {
      fr: {
        title: 'C’est quoi un community manager ? Missions, compétences et choix',
        slug: 'community-manager-definition-missions',
        keyword: 'c quoi un community manager',
        seoTitle: 'Community manager : définition, missions et compétences',
        seoDescription:
          'Rôle, missions quotidiennes, compétences, outils et différences avec le social media manager : tout savoir sur le community manager et comment bien le choisir.',
        excerpt:
          'Le community manager anime et protège la communauté d’une marque en ligne. Voici ce qu’il fait réellement, ce qu’on peut attendre de lui et comment choisir entre interne, freelance et agence.',
        body: `
Un community manager est la personne qui anime, modère et développe la communauté d’une marque sur les réseaux sociaux et les espaces d’échange en ligne. Il publie, répond aux messages et commentaires, gère les avis, détecte les tendances et remonte les retours clients à l’entreprise. C’est un rôle de terrain, distinct de celui du social media manager, plus orienté stratégie et performance.

## Les missions d’un community manager

- **Publication** : préparer et programmer les contenus selon le calendrier éditorial.
- **Animation** : susciter les échanges, organiser des questions-réponses, des jeux conformes aux règles des plateformes.
- **Modération** : répondre aux commentaires et messages, masquer le spam, escalader les cas sensibles.
- **Gestion des avis** : répondre aux avis Google et Facebook, positifs comme négatifs.
- **Veille** : suivre ce qui se dit de la marque et des concurrents, repérer les sujets d’actualité.
- **Reporting** : synthèse mensuelle des indicateurs et des retours clients.

## Community manager ou social media manager ?

Le social media manager définit la stratégie : objectifs, plateformes, budget publicitaire, indicateurs. Le community manager l’exécute au quotidien et entretient la relation avec la communauté. Dans les petites structures, une même personne cumule souvent les deux rôles ; il faut alors veiller à ce que la stratégie ne soit pas sacrifiée à l’urgence quotidienne.

## Les compétences à rechercher

- Excellente expression écrite dans les langues de vos clients (français, arabe, darija, anglais).
- Sens du service client et sang-froid face aux critiques.
- Bases en création visuelle et vidéo courte.
- Connaissance des outils de planification et des statistiques natives des plateformes.
- Compréhension de votre secteur et de vos offres.

## Les outils du quotidien

Meta Business Suite pour Facebook et Instagram, les outils natifs de LinkedIn et TikTok, un outil de planification multi-réseaux, un outil de création graphique, un tableur ou tableau de bord pour le reporting, et une messagerie partagée pour WhatsApp Business si vous l’utilisez comme canal client.

## Interne, freelance ou agence ?

- **En interne** : connaissance fine de l’entreprise et réactivité, mais une seule personne et un risque de dépendance.
- **Freelance** : souple et souvent spécialisé, mais disponibilité variable selon ses autres clients.
- **Agence** : équipe complète (stratégie, création, publicité, reporting) et continuité, à condition d’avoir un interlocuteur dédié et des délais de réponse définis.

Quel que soit le choix, gardez la propriété des comptes et donnez des accès nominatifs, que vous pouvez retirer.

## Comment évaluer son travail

Fixez des indicateurs liés à vos objectifs : délai moyen de réponse, taux d’engagement par publication, messages et demandes reçus, avis traités, croissance qualitative de l’audience. Un bon community manager ne se juge pas au nombre de publications mais à la qualité de la relation et aux demandes générées.

## Exemple pratique

Une clinique esthétique à Casablanca reçoit beaucoup de messages sur Instagram. Le community manager met en place des réponses types validées par l’équipe médicale (sans conseil médical en ligne), oriente les demandes vers un formulaire de rendez-vous, répond aux avis Google sous 48 heures et transmet chaque mois les questions les plus fréquentes, qui alimentent ensuite la FAQ du site.

## Erreurs fréquentes

- Confier les réseaux sociaux à un stagiaire sans cadre ni validation.
- Laisser le community manager sans accès aux informations (prix, disponibilités).
- Ne pas définir de règles pour les sujets sensibles.
- Partager les identifiants du compte propriétaire.
`,
        faqs: [
          {
            question: 'Quelle est la différence entre community manager et social media manager ?',
            answer:
              'Le social media manager définit la stratégie, le budget et les indicateurs ; le community manager anime la communauté au quotidien, publie, modère et répond. Dans une petite entreprise, une même personne peut tenir les deux rôles.',
          },
          {
            question: 'Un community manager doit-il gérer la publicité ?',
            answer:
              'Il peut en assurer une partie simple (boost de publications), mais les campagnes publicitaires structurées relèvent plutôt d’un spécialiste acquisition, car elles demandent ciblage, tests et suivi des conversions.',
          },
          {
            question: 'Comment savoir si un community manager est efficace ?',
            answer:
              'Regardez le délai de réponse, la qualité des échanges, le taux d’engagement par publication et surtout les demandes ou ventes générées, plutôt que le seul nombre d’abonnés.',
          },
        ],
      },
      en: {
        title: 'What is a community manager? Role, skills and how to choose one',
        slug: 'what-is-a-community-manager',
        keyword: 'community manager role',
        seoTitle: 'What is a community manager? Role, skills, choices',
        seoDescription:
          'Role, daily tasks, skills, tools and the difference with a social media manager: everything to know about community managers and how to choose one.',
        excerpt:
          'A community manager runs and protects a brand’s online community. Here is what they actually do, what to expect and how to choose between in-house, freelance and agency.',
        body: `
A community manager is the person who runs, moderates and grows a brand’s community on social media and other online spaces. They post, reply to messages and comments, handle reviews, spot trends and feed customer insights back to the business. It is a hands-on role, distinct from the social media manager, who is more focused on strategy and performance.

## What a community manager does

- **Publishing**: prepare and schedule content according to the editorial calendar.
- **Engagement**: spark conversations, run Q&As and contests that follow platform rules.
- **Moderation**: reply to comments and messages, hide spam, escalate sensitive cases.
- **Review management**: answer Google and Facebook reviews, positive and negative.
- **Monitoring**: track what is said about the brand and competitors, spot topical subjects.
- **Reporting**: a monthly summary of KPIs and customer feedback.

## Community manager or social media manager?

The social media manager sets strategy: goals, platforms, ad budget, KPIs. The community manager executes it daily and nurtures the relationship with the community. In small companies one person often does both; make sure strategy is not sacrificed to daily urgency.

## Skills to look for

- Excellent writing in your customers’ languages (French, Arabic, Darija, English).
- Customer-service mindset and composure under criticism.
- Basic visual and short-video creation skills.
- Knowledge of scheduling tools and native platform analytics.
- Understanding of your industry and offers.

## Everyday tools

Meta Business Suite for Facebook and Instagram, native LinkedIn and TikTok tools, a multi-network scheduler, a design tool, a spreadsheet or dashboard for reporting, and a shared inbox for WhatsApp Business if you use it as a customer channel.

## In-house, freelance or agency?

- **In-house**: deep knowledge of the business and responsiveness, but a single person and dependency risk.
- **Freelance**: flexible and often specialised, but availability varies with other clients.
- **Agency**: a full team (strategy, creative, ads, reporting) and continuity, provided you have a dedicated contact and defined response times.

Whatever you choose, keep ownership of the accounts and grant individual access you can revoke.

## How to assess their work

Set KPIs tied to your goals: average response time, engagement rate per post, messages and enquiries received, reviews handled, quality audience growth. A good community manager is judged on relationship quality and enquiries generated, not on post count.

## Practical example

An aesthetic clinic in Casablanca receives many Instagram messages. The community manager sets up template replies approved by the medical team (no medical advice online), directs enquiries to an appointment form, answers Google reviews within 48 hours and shares the most frequent questions each month, which then feed the website FAQ.

## Common mistakes

- Handing social media to an intern without a framework or approvals.
- Leaving the community manager without information (prices, availability).
- Not setting rules for sensitive topics.
- Sharing the owner account’s credentials.
`,
        faqs: [
          {
            question:
              'What is the difference between a community manager and a social media manager?',
            answer:
              'The social media manager sets strategy, budget and KPIs; the community manager runs the community day to day, posting, moderating and replying. In a small business one person may do both.',
          },
          {
            question: 'Should a community manager run ads?',
            answer:
              'They can handle simple tasks such as boosting posts, but structured ad campaigns are better handled by an acquisition specialist, as they require targeting, testing and conversion tracking.',
          },
          {
            question: 'How do I know if a community manager is effective?',
            answer:
              'Look at response time, conversation quality, engagement rate per post and above all enquiries or sales generated, rather than follower count alone.',
          },
        ],
      },
      ar: {
        title: 'ما هو مسير المجتمعات الرقمية؟ المهام والمهارات وكيفية الاختيار',
        slug: 'ما-هو-مسير-المجتمعات-الرقمية',
        keyword: 'community manager',
        seoTitle: 'مسير المجتمعات الرقمية: التعريف والمهام والمهارات',
        seoDescription:
          'الدور والمهام اليومية والمهارات والأدوات والفرق مع مسير وسائل التواصل: كل ما يجب معرفته عن مسير المجتمعات الرقمية وكيفية اختياره.',
        excerpt:
          'مسير المجتمعات الرقمية ينشّط مجتمع العلامة على الإنترنت ويحميه. إليك ما يقوم به فعلا وما يمكن انتظاره منه وكيف تختار بين موظف ومستقل ووكالة.',
        body: `
مسير المجتمعات الرقمية (community manager) هو الشخص الذي ينشّط مجتمع العلامة على وسائل التواصل وفضاءات النقاش الرقمية ويشرف عليه ويطوره. ينشر المحتوى، ويجيب عن الرسائل والتعليقات، ويدبر التقييمات، ويرصد التوجهات، وينقل ملاحظات العملاء إلى الشركة. إنه دور ميداني يختلف عن دور مسير وسائل التواصل (social media manager) الأكثر اهتماما بالاستراتيجية والأداء.

## مهام مسير المجتمعات الرقمية

- **النشر**: تحضير المحتوى وبرمجته حسب الجدول التحريري.
- **التنشيط**: إثارة النقاش وتنظيم جلسات أسئلة وأجوبة ومسابقات تحترم قواعد المنصات.
- **الإشراف**: الرد على التعليقات والرسائل وإخفاء الرسائل المزعجة وإحالة الحالات الحساسة.
- **تدبير التقييمات**: الرد على تقييمات Google وفيسبوك الإيجابية والسلبية.
- **الرصد**: متابعة ما يقال عن العلامة والمنافسين ورصد المواضيع الراهنة.
- **التقارير**: ملخص شهري للمؤشرات وملاحظات العملاء.

## مسير المجتمعات أم مسير وسائل التواصل؟

يحدد مسير وسائل التواصل الاستراتيجية: الأهداف والمنصات والميزانية الإعلانية والمؤشرات. أما مسير المجتمعات فينفذها يوميا ويرعى العلاقة مع الجمهور. في المقاولات الصغيرة يجمع شخص واحد الدورين غالبا، وهنا يجب الحرص على ألا تضيع الاستراتيجية بسبب ضغط اليومي.

## المهارات المطلوبة

- كتابة ممتازة بلغات عملائك (الفرنسية والعربية والدارجة والإنجليزية).
- روح خدمة العملاء وهدوء أمام الانتقادات.
- أساسيات التصميم البصري والفيديو القصير.
- معرفة أدوات البرمجة وإحصائيات المنصات.
- فهم قطاعك وعروضك.

## الأدوات اليومية

Meta Business Suite لفيسبوك وإنستغرام، والأدوات الأصلية للينكدإن وتيك توك، وأداة برمجة متعددة المنصات، وأداة تصميم، وجدول أو لوحة قيادة للتقارير، وصندوق رسائل مشترك لواتساب بيزنس إذا كنت تستعمله قناة للعملاء.

## موظف أم مستقل أم وكالة؟

- **موظف داخلي**: معرفة دقيقة بالشركة وسرعة في التفاعل، لكنه شخص واحد مع خطر الاعتماد عليه.
- **مستقل**: مرونة وتخصص غالبا، لكن توفره يتغير حسب عملائه الآخرين.
- **وكالة**: فريق كامل (استراتيجية وإبداع وإعلان وتقارير) واستمرارية، شرط وجود محاور مخصص ومدد رد محددة.

مهما كان اختيارك، احتفظ بملكية الحسابات وامنح صلاحيات شخصية يمكنك سحبها.

## كيف تقيّم عمله

حدد مؤشرات مرتبطة بأهدافك: متوسط مدة الرد، ومعدل التفاعل لكل منشور، والرسائل والطلبات المستلمة، والتقييمات المعالجة، ونمو الجمهور النوعي. لا يُقاس مسير المجتمعات بعدد المنشورات بل بجودة العلاقة والطلبات المحققة.

## مثال عملي

عيادة تجميل في الدار البيضاء تتلقى رسائل كثيرة على إنستغرام. يضع مسير المجتمعات أجوبة نموذجية يصادق عليها الفريق الطبي دون تقديم استشارة طبية عبر الإنترنت، ويوجه الطلبات إلى نموذج حجز موعد، ويرد على تقييمات Google خلال 48 ساعة، وينقل كل شهر الأسئلة الأكثر تكرارا التي تغذي بعد ذلك الأسئلة الشائعة في الموقع.

## أخطاء شائعة

- تسليم وسائل التواصل لمتدرب دون إطار أو مصادقة.
- ترك مسير المجتمعات دون معلومات (الأسعار والتوفر).
- عدم وضع قواعد للمواضيع الحساسة.
- مشاركة بيانات دخول حساب المالك.
`,
        faqs: [
          {
            question: 'ما الفرق بين مسير المجتمعات ومسير وسائل التواصل؟',
            answer:
              'يحدد مسير وسائل التواصل الاستراتيجية والميزانية والمؤشرات، بينما ينشط مسير المجتمعات الجمهور يوميا بالنشر والإشراف والرد. وفي المقاولة الصغيرة قد يجمع شخص واحد الدورين.',
          },
          {
            question: 'هل يدير مسير المجتمعات الإعلانات؟',
            answer:
              'يمكنه القيام بمهام بسيطة مثل ترويج المنشورات، أما الحملات الإعلانية المنظمة فيتكفل بها غالبا مختص في الاكتساب لأنها تتطلب الاستهداف والاختبار وتتبع التحويلات.',
          },
          {
            question: 'كيف أعرف أن مسير المجتمعات فعال؟',
            answer:
              'انظر إلى مدة الرد وجودة النقاش ومعدل التفاعل لكل منشور، وقبل كل شيء الطلبات أو المبيعات المحققة، بدل الاكتفاء بعدد المتابعين.',
          },
        ],
      },
    },
  },
  {
    key: 'forfaits-reseaux-sociaux',
    opps: [190],
    category: 'social',
    services: [104, 119],
    tools: ['engagement-rate', 'cpa-target'],
    kp: '(باقات|forfait|offre|package|pack).*(réseaux|social|التواصل)|community management (pack|price)',
    sources: [
      {
        title: 'Meta Business — Centre d’aide (publicité et facturation)',
        url: 'https://www.facebook.com/business/help',
      },
      { title: 'TikTok for Business', url: 'https://www.tiktok.com/business/' },
      {
        title: 'LinkedIn Marketing Solutions',
        url: 'https://business.linkedin.com/marketing-solutions',
      },
    ],
    loc: {
      fr: {
        title: 'Forfaits de gestion des réseaux sociaux : ce qu’ils incluent et comment choisir',
        slug: 'forfaits-gestion-reseaux-sociaux-choisir',
        keyword: 'forfait gestion réseaux sociaux',
        seoTitle: 'Forfaits gestion des réseaux sociaux : bien les comparer',
        seoDescription:
          'Contenus, plateformes, modération, publicité, reporting, droits et engagement : les éléments à vérifier pour comparer les forfaits de gestion des réseaux sociaux.',
        excerpt:
          'Deux forfaits au même prix peuvent couvrir des prestations très différentes. Voici la grille pour comparer les offres de gestion des réseaux sociaux poste par poste.',
        body: `
Un forfait de gestion des réseaux sociaux se compare sur sept postes : les plateformes couvertes, le volume et le type de contenus, la production (photo, vidéo), la modération, la publicité, le reporting et les conditions contractuelles. Comparer uniquement le nombre de publications par mois conduit souvent à choisir une offre bon marché qui ne produit aucun résultat mesurable.

## 1. Les plateformes couvertes

Vérifiez quelles plateformes sont incluses (Instagram, Facebook, TikTok, LinkedIn) et si une publication est adaptée à chaque réseau ou simplement dupliquée. Un même visuel publié partout sans adaptation de format ni de texte donne rarement de bons résultats.

## 2. Le volume et le type de contenus

- Nombre de publications, stories, vidéos courtes (Reels, TikTok) par mois.
- Part de contenus originaux par rapport aux visuels génériques.
- Langues de rédaction incluses (français, arabe, darija, anglais).
- Nombre d’allers-retours de validation prévus.

## 3. La production

Les photos et vidéos sont-elles fournies par vous, réalisées par l’agence lors d’un tournage, ou issues de banques d’images ? Un tournage mensuel ou trimestriel change complètement la qualité et l’authenticité des contenus. Demandez combien de contenus un tournage permet de produire.

## 4. La modération et la relation client

- Plages horaires de réponse aux messages et commentaires.
- Délai de réponse garanti contractuellement.
- Gestion des avis Google et Facebook incluse ou non.
- Procédure d’escalade pour les sujets sensibles.

## 5. La publicité

Distinguez toujours deux montants : les **honoraires** de gestion des campagnes et le **budget média** payé directement aux plateformes. Vérifiez qui paie les plateformes (idéalement votre carte, sur votre compte publicitaire), le nombre de campagnes incluses et le suivi des conversions.

## 6. Le reporting

Exigez un rapport mensuel avec des indicateurs liés à vos objectifs : portée, taux d’engagement sur la portée, messages reçus, visites du site, demandes ou ventes attribuées, et des recommandations pour le mois suivant. Un rapport qui ne contient que des captures d’écran de statistiques n’aide pas à décider.

## 7. Les conditions contractuelles

- Durée d’engagement et préavis.
- Propriété des comptes, des contenus produits et des fichiers sources.
- Accès nominatifs retirables à tout moment.
- Ce qui se passe en fin de contrat (remise des fichiers, des accès, des audiences publicitaires).

## Grille de comparaison rapide

Pour chaque offre, notez : plateformes, publications adaptées par réseau, vidéos originales, tournage inclus, modération et délai, gestion des avis, campagnes et budget média séparé, contenu du rapport, durée d’engagement, propriété des contenus. Deux offres deviennent alors comparables.

## Exemple pratique

Une agence immobilière à Rabat compare deux forfaits. Le premier prévoit de nombreuses publications avec des visuels génériques et aucune modération. Le second en prévoit moins, mais inclut une demi-journée de tournage mensuelle pour filmer les biens, des réponses aux messages en semaine, deux campagnes locales et un rapport mensuel des demandes de visite. Le second est retenu car il est relié à l’objectif : obtenir des visites.

## Pièges à éviter

- Comparer le nombre de publications sans regarder leur qualité.
- Mélanger honoraires et budget publicitaire dans un seul montant.
- Laisser l’agence créer les comptes publicitaires à son nom.
- S’engager longtemps sans période d’essai ni indicateurs.
`,
        faqs: [
          {
            question: 'Le budget publicitaire est-il inclus dans un forfait réseaux sociaux ?',
            answer:
              'Pas toujours. Demandez une offre qui sépare clairement les honoraires de gestion et le budget média payé aux plateformes, idéalement directement depuis votre propre compte publicitaire.',
          },
          {
            question: 'Combien de publications par mois faut-il dans un forfait ?',
            answer:
              'Le bon volume est celui que vous pouvez soutenir avec des contenus de qualité et adaptés à chaque réseau. Quelques publications utiles et régulières valent mieux qu’un grand nombre de visuels génériques.',
          },
          {
            question: 'À qui appartiennent les contenus créés par l’agence ?',
            answer:
              'Cela doit être précisé dans le contrat. Prévoyez que les contenus, fichiers sources et comptes restent la propriété de votre entreprise à la fin de la collaboration.',
          },
        ],
      },
      en: {
        title: 'Social media management packages: what they include and how to choose',
        slug: 'social-media-management-packages-guide',
        keyword: 'social media management packages',
        seoTitle: 'Social media management packages: how to compare them',
        seoDescription:
          'Content, platforms, moderation, advertising, reporting, rights and commitment: what to check when comparing social media management packages.',
        excerpt:
          'Two packages at the same price can cover very different services. Here is a grid to compare social media management offers line by line.',
        body: `
Social media management packages should be compared on seven items: platforms covered, content volume and type, production (photo, video), moderation, advertising, reporting and contract terms. Comparing only the number of posts per month often leads to a cheap offer that produces no measurable result.

## 1. Platforms covered

Check which platforms are included (Instagram, Facebook, TikTok, LinkedIn) and whether posts are adapted to each network or simply duplicated. The same visual posted everywhere without adapting format or copy rarely performs.

## 2. Content volume and type

- Number of posts, stories and short videos (Reels, TikTok) per month.
- Share of original content versus generic visuals.
- Languages included (French, Arabic, Darija, English).
- Number of approval rounds.

## 3. Production

Are photos and videos supplied by you, shot by the agency, or taken from stock libraries? A monthly or quarterly shoot transforms content quality and authenticity. Ask how much content one shoot produces.

## 4. Moderation and customer relations

- Hours during which messages and comments are answered.
- Contractual response time.
- Whether Google and Facebook review management is included.
- Escalation procedure for sensitive topics.

## 5. Advertising

Always separate two amounts: campaign management **fees** and the **media budget** paid directly to platforms. Check who pays the platforms (ideally your card, on your ad account), how many campaigns are included and how conversions are tracked.

## 6. Reporting

Require a monthly report with KPIs tied to your goals: reach, engagement rate on reach, messages received, website visits, attributed enquiries or sales, plus recommendations for the next month. A report made only of analytics screenshots does not help decisions.

## 7. Contract terms

- Commitment period and notice.
- Ownership of accounts, content and source files.
- Individual access you can revoke at any time.
- What happens at the end of the contract (handover of files, access, ad audiences).

## Quick comparison grid

For each offer, note: platforms, posts adapted per network, original videos, shoot included, moderation and response time, review management, campaigns and separate media budget, report content, commitment, content ownership. The offers then become comparable.

## Practical example

A real-estate agency in Rabat compares two packages. The first has many posts with generic visuals and no moderation. The second has fewer posts but includes a monthly half-day shoot of properties, weekday message replies, two local campaigns and a monthly report on viewing requests. The second is chosen because it is tied to the goal: getting viewings.

## Pitfalls

- Comparing post counts without looking at quality.
- Mixing fees and ad budget into one figure.
- Letting the agency create ad accounts in its own name.
- Signing a long commitment without a trial period or KPIs.
`,
        faqs: [
          {
            question: 'Is ad spend included in a social media package?',
            answer:
              'Not always. Ask for an offer that clearly separates management fees from the media budget paid to platforms, ideally directly from your own ad account.',
          },
          {
            question: 'How many posts per month should a package include?',
            answer:
              'The right volume is the one you can sustain with quality content adapted to each network. A few useful, regular posts beat many generic visuals.',
          },
          {
            question: 'Who owns the content the agency creates?',
            answer:
              'It must be stated in the contract. Make sure content, source files and accounts remain your company’s property when the engagement ends.',
          },
        ],
      },
      ar: {
        title: 'باقات إدارة حسابات التواصل الاجتماعي: ماذا تشمل وكيف تختار',
        slug: 'باقات-ادارة-حسابات-التواصل',
        keyword: 'باقات إدارة حسابات التواصل الاجتماعي',
        seoTitle: 'باقات إدارة حسابات التواصل الاجتماعي: كيف تقارن بينها',
        seoDescription:
          'المحتوى والمنصات والإشراف والإعلان والتقارير والحقوق ومدة الالتزام: ما يجب التحقق منه عند مقارنة باقات إدارة حسابات التواصل الاجتماعي.',
        excerpt:
          'قد تغطي باقتان بنفس السعر خدمات مختلفة تماما. إليك جدولا لمقارنة عروض إدارة حسابات التواصل بندا ببند.',
        body: `
تُقارن باقات إدارة حسابات التواصل الاجتماعي على سبعة بنود: المنصات المشمولة، وحجم المحتوى ونوعه، والإنتاج (الصور والفيديو)، والإشراف، والإعلان، والتقارير، وشروط العقد. الاكتفاء بمقارنة عدد المنشورات الشهرية يقود غالبا إلى اختيار عرض رخيص لا يحقق أي نتيجة قابلة للقياس.

## 1. المنصات المشمولة

تحقق من المنصات المشمولة (إنستغرام وفيسبوك وتيك توك ولينكدإن)، وهل يُكيَّف كل منشور مع كل منصة أم يُكرَّر فقط. الصورة نفسها المنشورة في كل مكان دون تكييف الصيغة أو النص نادرا ما تحقق نتائج جيدة.

## 2. حجم المحتوى ونوعه

- عدد المنشورات والقصص والفيديوهات القصيرة (Reels وتيك توك) شهريا.
- نسبة المحتوى الأصلي مقارنة بالصور العامة.
- لغات الكتابة المشمولة (الفرنسية والعربية والدارجة والإنجليزية).
- عدد جولات المراجعة والمصادقة.

## 3. الإنتاج

هل تقدم أنت الصور والفيديوهات، أم تصورها الوكالة، أم تؤخذ من بنوك الصور؟ جلسة تصوير شهرية أو فصلية تغير تماما جودة المحتوى ومصداقيته. اسأل عن عدد المحتويات التي تنتجها جلسة واحدة.

## 4. الإشراف والعلاقة مع العملاء

- أوقات الرد على الرسائل والتعليقات.
- مدة الرد المضمونة في العقد.
- هل يشمل العرض تدبير تقييمات Google وفيسبوك.
- إجراء الإحالة في المواضيع الحساسة.

## 5. الإعلان

افصل دائما بين مبلغين: **أتعاب** إدارة الحملات و**الميزانية الإعلانية** المدفوعة مباشرة للمنصات. تحقق ممن يدفع للمنصات (ويفضل أن يكون ذلك ببطاقتك وعلى حسابك الإعلاني)، وعدد الحملات المشمولة، وطريقة تتبع التحويلات.

## 6. التقارير

اطلب تقريرا شهريا بمؤشرات مرتبطة بأهدافك: الوصول، ومعدل التفاعل حسب الوصول، والرسائل المستلمة، وزيارات الموقع، والطلبات أو المبيعات المنسوبة، مع توصيات للشهر الموالي. التقرير المكون من لقطات شاشة للإحصائيات فقط لا يساعد على اتخاذ القرار.

## 7. شروط العقد

- مدة الالتزام والإشعار المسبق.
- ملكية الحسابات والمحتوى والملفات الأصلية.
- صلاحيات شخصية يمكنك سحبها في أي وقت.
- ما يحدث عند نهاية العقد (تسليم الملفات والصلاحيات والجماهير الإعلانية).

## جدول مقارنة سريع

دوّن لكل عرض: المنصات، والمنشورات المكيفة لكل منصة، والفيديوهات الأصلية، وجلسة التصوير، والإشراف ومدة الرد، وتدبير التقييمات، والحملات مع فصل الميزانية الإعلانية، ومحتوى التقرير، ومدة الالتزام، وملكية المحتوى. عندها تصبح العروض قابلة للمقارنة.

## مثال عملي

وكالة عقارية في الرباط تقارن بين باقتين. الأولى تتضمن منشورات كثيرة بصور عامة ودون إشراف. والثانية منشورات أقل، لكنها تشمل نصف يوم تصوير شهريا للعقارات، والرد على الرسائل خلال أيام الأسبوع، وحملتين محليتين، وتقريرا شهريا عن طلبات الزيارة. تختار الوكالة الباقة الثانية لأنها مرتبطة بهدفها: الحصول على زيارات.

## أخطاء يجب تجنبها

- مقارنة عدد المنشورات دون النظر إلى جودتها.
- الخلط بين الأتعاب والميزانية الإعلانية في مبلغ واحد.
- ترك الوكالة تنشئ الحسابات الإعلانية باسمها.
- الالتزام لمدة طويلة دون فترة تجريبية أو مؤشرات.
`,
        faqs: [
          {
            question: 'هل تشمل باقة التواصل الاجتماعي الميزانية الإعلانية؟',
            answer:
              'ليس دائما. اطلب عرضا يفصل بوضوح بين أتعاب الإدارة والميزانية المدفوعة للمنصات، ويفضل أن تُدفع مباشرة من حسابك الإعلاني.',
          },
          {
            question: 'كم منشورا شهريا يجب أن تتضمن الباقة؟',
            answer:
              'العدد المناسب هو الذي يمكن الحفاظ عليه بمحتوى جيد ومكيف لكل منصة. بضعة منشورات مفيدة ومنتظمة أفضل من صور عامة كثيرة.',
          },
          {
            question: 'لمن يعود المحتوى الذي تنتجه الوكالة؟',
            answer:
              'يجب تحديد ذلك في العقد. احرص على أن يبقى المحتوى والملفات الأصلية والحسابات ملكا لشركتك عند نهاية التعاون.',
          },
        ],
      },
    },
  },
]
