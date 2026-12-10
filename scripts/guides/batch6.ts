import type { Guide } from './types'

/** Lot 6 : relations presse, branding, influence, Facebook pour les entreprises, publicité en ligne. */
export const BATCH6: Guide[] = [
  {
    key: 'relations-presse',
    opps: [119],
    category: 'communication',
    services: [114],
    tools: ['geo-checklist', 'utm'],
    kp: 'relations? presse|press relations|pr in marketing|العلاقات الصحفية',
    sources: [
      { title: 'MAP — Agence Marocaine de Presse', url: 'https://www.mapexpress.ma/' },
      {
        title: 'Google Search Central — Qualifier les liens (sponsored)',
        url: 'https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links',
      },
      {
        title: 'Google News — Aide pour les éditeurs',
        url: 'https://support.google.com/news/publisher-center/',
      },
    ],
    loc: {
      fr: {
        title: 'Relations presse en marketing : comment elles soutiennent la croissance',
        slug: 'relations-presse-marketing-croissance',
        keyword: 'relations presse',
        seoTitle: 'Relations presse : comment elles soutiennent la croissance',
        seoDescription:
          'Angles d’actualité, communiqué, dossier de presse, liste de journalistes, suivi, mesure et effets sur le SEO et le GEO : la méthode pour des relations presse utiles.',
        excerpt:
          'Une citation dans un média reconnu renforce la confiance des clients, le référencement et la visibilité dans les assistants IA. Voici comment obtenir des retombées sans les acheter.',
        body: `
Les relations presse consistent à proposer aux journalistes des informations qui intéressent leurs lecteurs, pour obtenir des articles, interviews ou citations dans des médias reconnus. En marketing, elles apportent ce que la publicité ne peut pas acheter : la crédibilité d’un tiers. Elles renforcent aussi la notoriété, le référencement (liens et mentions) et la probabilité d’être cité par les assistants IA, qui s’appuient sur des sources publiques fiables.

## 1. Trouver de vrais angles

Un journaliste ne publie pas une publicité : il cherche une information. Les angles qui fonctionnent :

- **Données** : une étude, un baromètre, des chiffres sourcés sur votre marché.
- **Nouveauté réelle** : lancement, implantation, investissement, partenariat.
- **Expertise** : un éclairage sur l’actualité de votre secteur.
- **Histoire humaine** : parcours de fondateur, savoir-faire, impact local.
- **Événement** : salon, conférence, opération à destination du public.

## 2. Préparer les supports

- Un communiqué court : titre informatif, l’essentiel dans le premier paragraphe, une citation, des chiffres sourcés, un contact.
- Un dossier de presse en ligne : présentation de l’entreprise, dirigeants, chiffres clés vérifiables, photos libres de droits en haute définition, logos.
- Une page « presse » sur le site, avec les communiqués et les retombées.

## 3. Constituer une liste ciblée

Identifiez les médias lus par vos clients : presse économique, médias régionaux, sites spécialisés de votre secteur, émissions, podcasts, newsletters. Pour chaque média, repérez le journaliste qui couvre votre sujet. Une liste de vingt contacts pertinents vaut mieux qu’un envoi massif.

## 4. Contacter et suivre

Personnalisez chaque envoi en expliquant pourquoi le sujet intéresse ce média précis. Proposez une exclusivité si l’information le justifie, restez disponible pour des interviews et répondez vite aux questions. Une relance courte quelques jours après est acceptable ; l’insistance ne l’est pas.

## 5. Distinguer gagné et payé

Les articles sponsorisés et publireportages sont de la publicité : ils doivent être présentés comme tels, et les liens qu’ils contiennent doivent être qualifiés en « sponsored » pour respecter les règles de Google. Ils peuvent avoir leur place dans un plan média, mais ne remplacent pas les retombées gagnées.

## 6. Mesurer les retombées

- Nombre et qualité des articles et citations.
- Messages clés repris ou non.
- Visites et demandes générées (liens tagués avec des UTM quand c’est possible).
- Liens obtenus vers votre site.
- Recherches sur votre marque dans Search Console après une parution.

## 7. Préparer les porte-parole

Désignez une ou deux personnes autorisées à parler au nom de l’entreprise. Préparez avec elles trois messages clés, des chiffres sourcés, des exemples concrets et des réponses aux questions sensibles. Une interview réussie est courte, précise et sans jargon ; un porte-parole qui ne sait pas répondre peut dire qu’il reviendra vers le journaliste avec l’information exacte.

## Exemple pratique

Une entreprise de logistique à Tanger publie chaque année une analyse des délais de livraison observés sur ses propres envois, avec une méthodologie expliquée. Elle l’envoie à cinq médias économiques et à deux sites spécialisés, propose son directeur pour une interview, et publie l’étude complète sur son site. Les articles citent l’entreprise, renvoient vers l’étude et alimentent ses commerciaux en arguments.

## Erreurs fréquentes

- Envoyer un communiqué publicitaire sans information.
- Diffuser des chiffres non sourcés ou invérifiables.
- Arroser des centaines de journalistes sans ciblage.
- Présenter un article payé comme une retombée gagnée.
`,
        faqs: [
          {
            question: 'Les relations presse sont-elles utiles pour une PME ?',
            answer:
              'Oui, si l’entreprise a des informations réellement intéressantes : données, nouveautés, expertise. Les médias régionaux et spécialisés sont souvent plus accessibles et plus pertinents que les grands médias nationaux.',
          },
          {
            question: 'Quelle différence entre communiqué de presse et publireportage ?',
            answer:
              'Le communiqué propose une information que le journaliste décide ou non de traiter ; le publireportage est un espace payé, qui doit être identifié comme publicité.',
          },
          {
            question: 'Les articles de presse aident-ils le référencement ?',
            answer:
              'Ils peuvent apporter des liens et des mentions de qualité, augmenter les recherches sur votre marque et renforcer la confiance. Les liens d’articles payés doivent être qualifiés en « sponsored ».',
          },
        ],
      },
      en: {
        title: 'PR in marketing: how press relations support growth',
        slug: 'pr-in-marketing-guide',
        keyword: 'pr in marketing',
        seoTitle: 'PR in marketing: how press relations support growth',
        seoDescription:
          'News angles, press release, press kit, journalist list, follow-up, measurement and effects on SEO and GEO: a method for press relations that actually help.',
        excerpt:
          'A mention in a respected outlet builds customer trust, SEO and visibility in AI assistants. Here is how to earn coverage without buying it.',
        body: `
Press relations means offering journalists information their readers care about, to earn articles, interviews or quotes in respected media. In marketing, PR brings what advertising cannot buy: third-party credibility. It also strengthens awareness, SEO (links and mentions) and the likelihood of being cited by AI assistants, which rely on reliable public sources.

## 1. Find real angles

A journalist does not publish ads; they look for news. Angles that work:

- **Data**: a study, a barometer, sourced figures about your market.
- **Real news**: launch, new site, investment, partnership.
- **Expertise**: insight on current events in your industry.
- **Human story**: founder journey, craft, local impact.
- **Event**: trade show, conference, public initiative.

## 2. Prepare materials

- A short release: informative headline, the essentials in the first paragraph, a quote, sourced figures, a contact.
- An online press kit: company overview, executives, verifiable key figures, high-resolution royalty-free photos, logos.
- A press page on your site with releases and coverage.

## 3. Build a targeted list

Identify outlets your customers read: business press, regional media, specialised sites, broadcasts, podcasts, newsletters. For each, find the journalist covering your topic. Twenty relevant contacts beat a mass mailing.

## 4. Pitch and follow up

Personalise each pitch, explaining why the topic matters to that outlet. Offer an exclusive when justified, be available for interviews and answer questions fast. One short follow-up a few days later is fine; insistence is not.

## 5. Separate earned from paid

Sponsored articles and advertorials are advertising: they must be labelled as such, and their links should carry a “sponsored” attribute to comply with Google’s rules. They can belong in a media plan but do not replace earned coverage.

## 6. Measure coverage

- Number and quality of articles and quotes.
- Whether key messages were picked up.
- Visits and enquiries generated (UTM-tagged links where possible).
- Links earned to your site.
- Brand searches in Search Console after publication.

## 7. Prepare spokespeople

Designate one or two people authorised to speak for the company. Prepare three key messages with them, sourced figures, concrete examples and answers to sensitive questions. A good interview is short, precise and jargon-free; a spokesperson who does not know an answer can promise to come back with the exact information.

## Practical example

A logistics company in Tangier publishes an annual analysis of delivery times observed on its own shipments, with an explained methodology. It sends it to five business outlets and two specialised sites, offers its director for interviews and publishes the full study on its site. Articles cite the company, link to the study and give its sales team strong arguments.

## Common mistakes

- Sending a promotional release with no news.
- Sharing unsourced or unverifiable figures.
- Blasting hundreds of journalists without targeting.
- Presenting a paid article as earned coverage.
`,
        faqs: [
          {
            question: 'Is PR useful for an SME?',
            answer:
              'Yes, if the company has genuinely interesting information: data, news, expertise. Regional and specialised media are often more accessible and relevant than large national outlets.',
          },
          {
            question: 'What is the difference between a press release and an advertorial?',
            answer:
              'A release offers information a journalist may or may not cover; an advertorial is paid space that must be labelled as advertising.',
          },
          {
            question: 'Do press articles help SEO?',
            answer:
              'They can bring quality links and mentions, increase brand searches and build trust. Links in paid articles should be marked “sponsored”.',
          },
        ],
      },
      ar: {
        title: 'العلاقات الصحفية في التسويق: كيف تدعم النمو',
        slug: 'العلاقات-الصحفية-في-التسويق',
        keyword: 'العلاقات الصحفية',
        seoTitle: 'العلاقات الصحفية في التسويق: كيف تدعم النمو',
        seoDescription:
          'زوايا الخبر والبلاغ الصحفي والملف الصحفي ولائحة الصحفيين والمتابعة والقياس وأثرها على SEO وGEO: منهجية لعلاقات صحفية مفيدة فعلا.',
        excerpt:
          'ذكرك في منبر إعلامي معروف يعزز ثقة العملاء وSEO والظهور في مساعدات الذكاء الاصطناعي. إليك كيف تحصل على تغطية دون شرائها.',
        body: `
تعني العلاقات الصحفية اقتراح معلومات تهم قراء الصحفيين للحصول على مقالات أو حوارات أو استشهادات في منابر معروفة. وفي التسويق تمنح ما لا يستطيع الإعلان شراءه: مصداقية طرف ثالث. كما تعزز الشهرة وSEO (الروابط والإشارات) واحتمال الاستشهاد بك في مساعدات الذكاء الاصطناعي التي تعتمد على مصادر عامة موثوقة.

## 1. ابحث عن زوايا حقيقية

الصحفي لا ينشر إعلانا بل يبحث عن خبر. الزوايا الناجحة:

- **البيانات**: دراسة أو مؤشر أو أرقام موثقة عن سوقك.
- **جديد حقيقي**: إطلاق أو افتتاح أو استثمار أو شراكة.
- **الخبرة**: إضاءة على مستجدات قطاعك.
- **قصة إنسانية**: مسار المؤسس أو الحرفة أو الأثر المحلي.
- **حدث**: معرض أو مؤتمر أو مبادرة موجهة للعموم.

## 2. حضّر الوثائق

- بلاغ قصير: عنوان إخباري، والأساس في الفقرة الأولى، وتصريح، وأرقام موثقة، وجهة اتصال.
- ملف صحفي على الإنترنت: تقديم الشركة والمسيرين والأرقام الأساسية القابلة للتحقق وصور عالية الدقة بدون حقوق والشعارات.
- صفحة «الصحافة» في الموقع بالبلاغات والتغطيات.

## 3. كوّن لائحة موجهة

حدد المنابر التي يقرؤها عملاؤك: الصحافة الاقتصادية والإعلام الجهوي والمواقع المتخصصة في قطاعك والبرامج والبودكاست والنشرات. وفي كل منبر، حدد الصحفي الذي يغطي موضوعك. عشرون جهة اتصال ملائمة أفضل من إرسال جماعي.

## 4. تواصل وتابع

خصص كل رسالة وشرح لماذا يهم الموضوع هذا المنبر بالذات. اقترح حصرية إذا كان الخبر يستحق ذلك، وكن متاحا للحوارات وأجب عن الأسئلة بسرعة. متابعة قصيرة بعد بضعة أيام مقبولة، أما الإلحاح فلا.

## 5. ميّز بين المكتسب والمدفوع

المقالات الممولة والروبورتاجات الإشهارية إعلانات، ويجب تقديمها على هذا الأساس، ووسم روابطها بسمة «sponsored» احتراما لقواعد Google. قد يكون لها مكان في المخطط الإعلامي لكنها لا تعوض التغطية المكتسبة.

## 6. قِس التغطية

- عدد المقالات والاستشهادات وجودتها.
- هل تم نقل الرسائل الأساسية أم لا.
- الزيارات والطلبات المحققة (روابط موسومة بـ UTM عند الإمكان).
- الروابط المحصلة نحو موقعك.
- عمليات البحث عن علامتك في Search Console بعد النشر.

## 7. حضّر المتحدثين باسم الشركة

عيّن شخصا أو شخصين مأذونا لهما بالحديث باسم الشركة، وحضّر معهما ثلاث رسائل أساسية وأرقاما موثقة وأمثلة ملموسة وأجوبة عن الأسئلة الحساسة. الحوار الناجح قصير ودقيق ودون مصطلحات معقدة، ويمكن للمتحدث الذي لا يعرف الجواب أن يعد الصحفي بالعودة إليه بالمعلومة الدقيقة.

## مثال عملي

شركة لوجستيك في طنجة تنشر سنويا تحليلا لآجال التوصيل الملاحظة في شحناتها، مع شرح المنهجية. ترسله إلى خمسة منابر اقتصادية وموقعين متخصصين، وتقترح مديرها لحوارات، وتنشر الدراسة كاملة في موقعها. تستشهد المقالات بالشركة وتحيل إلى الدراسة وتمنح فريقها التجاري حججا قوية.

## أخطاء شائعة

- إرسال بلاغ إشهاري دون خبر.
- نشر أرقام غير موثقة أو غير قابلة للتحقق.
- مراسلة مئات الصحفيين دون استهداف.
- تقديم مقال مدفوع على أنه تغطية مكتسبة.
`,
        faqs: [
          {
            question: 'هل العلاقات الصحفية مفيدة للمقاولة الصغيرة والمتوسطة؟',
            answer:
              'نعم إذا كانت لدى الشركة معلومات مهمة فعلا: بيانات أو مستجدات أو خبرة. وغالبا ما يكون الإعلام الجهوي والمتخصص أسهل وأنسب من المنابر الوطنية الكبرى.',
          },
          {
            question: 'ما الفرق بين البلاغ الصحفي والروبورتاج الإشهاري؟',
            answer:
              'يقترح البلاغ معلومة يقرر الصحفي تناولها أو لا، بينما الروبورتاج الإشهاري فضاء مدفوع يجب تمييزه كإعلان.',
          },
          {
            question: 'هل تساعد المقالات الصحفية في SEO؟',
            answer:
              'يمكن أن تجلب روابط وإشارات جيدة، وترفع عمليات البحث عن علامتك، وتعزز الثقة. ويجب وسم روابط المقالات المدفوعة بسمة «sponsored».',
          },
        ],
      },
    },
  },
  {
    key: 'branding',
    opps: [161],
    category: 'branding',
    services: [113],
    tools: ['geo-checklist'],
    kp: 'branding|marque|identité visuelle|brand|هوية',
    sources: [
      { title: 'OMPIC — Protection des marques au Maroc', url: 'https://www.ompic.ma/' },
      { title: 'Google Business Profile — Aide', url: 'https://support.google.com/business/' },
      {
        title: 'W3C — Accessibilité des couleurs et contrastes (WCAG)',
        url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
      },
    ],
    loc: {
      fr: {
        title: 'Le branding en marketing : construire une marque digne de confiance',
        slug: 'branding-marketing-marque-confiance',
        keyword: 'branding marketing',
        seoTitle: 'Branding en marketing : construire une marque de confiance',
        seoDescription:
          'Positionnement, promesse, personnalité, identité visuelle, ton, cohérence sur tous les points de contact et mesure : la méthode pour construire une marque solide.',
        excerpt:
          'Une marque n’est pas un logo : c’est ce que les clients retiennent de vous. Voici comment définir, exprimer et entretenir une marque cohérente et crédible.',
        body: `
Le branding consiste à définir et exprimer de façon cohérente ce que votre entreprise représente : à qui elle s’adresse, ce qu’elle promet, comment elle parle et à quoi elle ressemble. Une marque forte facilite chaque action marketing : les publicités sont reconnues plus vite, les prix sont mieux acceptés, les recommandations circulent. Le logo n’en est qu’une expression ; la marque se construit dans chaque interaction.

## 1. Le positionnement

Répondez à trois questions en une phrase chacune :

- **Pour qui** : la cible prioritaire et son problème principal.
- **Quoi** : la catégorie dans laquelle vous voulez être choisi.
- **Pourquoi vous** : la différence réelle et démontrable par rapport aux alternatives.

Un positionnement crédible repose sur des preuves : méthode, savoir-faire, résultats vérifiables, engagement de service.

## 2. La promesse et les valeurs

La promesse est ce que le client peut attendre à chaque fois : rapidité, fiabilité, sur-mesure, accessibilité. Les valeurs ne servent que si elles se traduisent en comportements visibles (délai de réponse, transparence des prix, qualité des finitions). Évitez les mots génériques que tous vos concurrents utilisent.

## 3. La personnalité et le ton

Définissez trois traits de personnalité et leurs conséquences sur l’écriture : tutoiement ou vouvoiement, phrases courtes ou détaillées, humour ou sobriété, usage de la darija sur les réseaux. Dans un contexte trilingue, précisez le ton dans chaque langue pour éviter des traductions littérales qui sonnent faux.

## 4. L’identité visuelle

- Logo et déclinaisons (voir notre guide de création de logo).
- Palette de couleurs avec codes et règles de contraste pour la lisibilité.
- Typographies pour le latin et pour l’arabe, harmonisées.
- Style photo et illustration, gabarits pour les réseaux et les documents.

Rassemblez ces règles dans une charte courte, utilisable par l’équipe et les prestataires.

## 5. La cohérence sur tous les points de contact

Site, fiche Google, réseaux sociaux, devis, factures, signature e-mail, véhicules, accueil téléphonique, emballages : chaque point de contact doit refléter la même promesse et le même style. Les incohérences (ancien logo sur la fiche Google, ton différent selon les canaux) brouillent la perception et la confiance, y compris auprès des moteurs de recherche et des assistants IA qui croisent les informations publiques.

## 6. Mesurer la marque

- Recherches sur le nom de la marque (Search Console, Keyword Planner).
- Part des visites directes et des recommandations.
- Avis et notes, et les mots qui reviennent dans les avis.
- Taux de conversion des campagnes : une marque connue convertit mieux.

## Exemple pratique

Une marque de thé marocaine haut de gamme se positionne sur la traçabilité de ses mélanges. Promesse : origine et préparation expliquées pour chaque produit. Ton : sobre, précis, chaleureux. Identité : palette inspirée des matières naturelles, typographies latine et arabe harmonisées, photos des étapes de préparation. Cohérence : même fiche produit en ligne, sur l’emballage et dans les réponses du service client.

## Erreurs fréquentes

- Réduire le branding au logo.
- Choisir un positionnement que l’entreprise ne peut pas tenir.
- Changer d’identité trop souvent.
- Laisser coexister d’anciennes versions de la marque en ligne.
- Copier les codes d’un concurrent.
`,
        faqs: [
          {
            question: 'Quelle différence entre marque et logo ?',
            answer:
              'Le logo est un signe visuel ; la marque est l’ensemble de ce que les clients associent à votre entreprise : promesse, expérience, ton, réputation. Le logo exprime la marque sans la résumer.',
          },
          {
            question: 'Quand faut-il revoir son branding ?',
            answer:
              'Lors d’un changement de cible ou d’offre, d’une fusion, d’une expansion vers de nouveaux marchés, ou si l’image actuelle ne correspond plus à la réalité de l’entreprise. Une refonte doit être justifiée, car la constance construit la reconnaissance.',
          },
          {
            question: 'Le branding a-t-il un effet sur le référencement ?',
            answer:
              'Indirectement : une marque connue génère plus de recherches sur son nom, plus de mentions et de liens, et de meilleurs taux de clic, ce qui soutient la visibilité sur Google et dans les assistants IA.',
          },
        ],
      },
      en: {
        title: 'Branding in marketing: building a brand people trust',
        slug: 'branding-in-marketing-guide',
        keyword: 'branding in marketing',
        seoTitle: 'Branding in marketing: building a brand people trust',
        seoDescription:
          'Positioning, promise, personality, visual identity, tone of voice, consistency across touchpoints and measurement: the method to build a strong, credible brand.',
        excerpt:
          'A brand is not a logo: it is what customers remember about you. Here is how to define, express and maintain a consistent, credible brand.',
        body: `
Branding means defining and consistently expressing what your company stands for: who it serves, what it promises, how it speaks and what it looks like. A strong brand makes every marketing action easier: ads are recognised faster, prices are better accepted, referrals spread. The logo is just one expression; the brand is built in every interaction.

## 1. Positioning

Answer three questions in one sentence each:

- **For whom**: the priority audience and its main problem.
- **What**: the category in which you want to be chosen.
- **Why you**: the real, demonstrable difference versus alternatives.

Credible positioning rests on proof: method, craft, verifiable results, service commitments.

## 2. Promise and values

The promise is what customers can expect every time: speed, reliability, tailoring, accessibility. Values only matter if they turn into visible behaviour (response time, price transparency, finish quality). Avoid generic words every competitor uses.

## 3. Personality and tone

Define three personality traits and their effect on writing: formal or informal address, short or detailed sentences, humour or restraint, use of Darija on social media. In a trilingual context, set the tone for each language to avoid literal translations that sound wrong.

## 4. Visual identity

- Logo and variations (see our logo design guide).
- Colour palette with codes and contrast rules for readability.
- Typefaces for Latin and Arabic scripts, harmonised.
- Photo and illustration style, templates for social media and documents.

Gather these rules in a short guideline the team and suppliers can use.

## 5. Consistency across touchpoints

Website, Google profile, social media, quotes, invoices, email signatures, vehicles, phone greeting, packaging: every touchpoint should reflect the same promise and style. Inconsistencies (an old logo on the Google profile, a different tone per channel) blur perception and trust — including for search engines and AI assistants that cross-check public information.

## 6. Measuring the brand

- Searches for the brand name (Search Console, Keyword Planner).
- Share of direct visits and referrals.
- Reviews and ratings, and recurring words in reviews.
- Campaign conversion rates: a known brand converts better.

## Practical example

A premium Moroccan tea brand positions itself on blend traceability. Promise: origin and preparation explained for every product. Tone: restrained, precise, warm. Identity: a palette inspired by natural materials, harmonised Latin and Arabic typefaces, photos of preparation steps. Consistency: the same product sheet online, on packaging and in customer-service replies.

## Common mistakes

- Reducing branding to the logo.
- Choosing a positioning the company cannot deliver.
- Changing identity too often.
- Leaving old brand versions online.
- Copying a competitor’s codes.
`,
        faqs: [
          {
            question: 'What is the difference between a brand and a logo?',
            answer:
              'A logo is a visual sign; a brand is everything customers associate with your company: promise, experience, tone, reputation. The logo expresses the brand without summing it up.',
          },
          {
            question: 'When should I revisit my branding?',
            answer:
              'When your audience or offer changes, after a merger, when expanding into new markets, or if your image no longer matches reality. A rebrand must be justified, since consistency builds recognition.',
          },
          {
            question: 'Does branding affect SEO?',
            answer:
              'Indirectly: a known brand gets more name searches, more mentions and links and better click-through rates, which support visibility on Google and in AI assistants.',
          },
        ],
      },
      ar: {
        title: 'بناء العلامة التجارية في التسويق: علامة تحظى بالثقة',
        slug: 'بناء-العلامة-التجارية-في-التسويق',
        keyword: 'العلامة التجارية',
        seoTitle: 'بناء العلامة التجارية في التسويق: علامة تحظى بالثقة',
        seoDescription:
          'التموقع والوعد والشخصية والهوية البصرية والنبرة والتناسق في كل نقاط الاتصال والقياس: منهجية بناء علامة تجارية قوية وذات مصداقية.',
        excerpt:
          'العلامة ليست شعارا، بل ما يتذكره العملاء عنك. إليك كيف تحدد علامة متناسقة وذات مصداقية وتعبر عنها وتحافظ عليها.',
        body: `
يعني بناء العلامة التجارية تحديد ما تمثله شركتك والتعبير عنه بتناسق: لمن تتوجه، وماذا تعد، وكيف تتحدث، وكيف تبدو. العلامة القوية تسهل كل عمل تسويقي: يُتعرَّف على الإعلانات أسرع، وتُتقبَّل الأسعار أفضل، وتنتشر التوصيات. الشعار مجرد تعبير واحد، أما العلامة فتُبنى في كل تفاعل.

## 1. التموقع

أجب عن ثلاثة أسئلة بجملة لكل منها:

- **لمن**: الجمهور ذو الأولوية ومشكله الأساسي.
- **ماذا**: الفئة التي تريد أن يُختار فيها نشاطك.
- **لماذا أنت**: الفرق الحقيقي القابل للإثبات مقارنة بالبدائل.

يعتمد التموقع الموثوق على الأدلة: المنهجية والحرفة والنتائج القابلة للتحقق والتزامات الخدمة.

## 2. الوعد والقيم

الوعد هو ما يمكن للعميل انتظاره في كل مرة: السرعة أو الموثوقية أو التخصيص أو سهولة الوصول. ولا تفيد القيم إلا إذا تحولت إلى سلوكات ظاهرة (مدة الرد ووضوح الأسعار وجودة التشطيب). وتجنب الكلمات العامة التي يستعملها كل منافسيك.

## 3. الشخصية والنبرة

حدد ثلاث سمات للشخصية وأثرها على الكتابة: المخاطبة الرسمية أو الودية، والجمل القصيرة أو المفصلة، والدعابة أو الرصانة، واستعمال الدارجة في وسائل التواصل. وفي سياق متعدد اللغات، حدد النبرة لكل لغة لتجنب الترجمات الحرفية التي تبدو غير طبيعية.

## 4. الهوية البصرية

- الشعار ونسخه (انظر دليل إنشاء الشعار).
- لوحة الألوان برموزها وقواعد التباين للوضوح.
- خطوط للحروف اللاتينية والعربية منسجمة فيما بينها.
- أسلوب الصور والرسوم وقوالب لوسائل التواصل والوثائق.

اجمع هذه القواعد في دليل قصير يستعمله الفريق ومقدمو الخدمات.

## 5. التناسق في كل نقاط الاتصال

الموقع وملف Google ووسائل التواصل وعروض الأسعار والفواتير وتوقيع البريد والسيارات والاستقبال الهاتفي والتغليف: يجب أن تعكس كل نقطة اتصال الوعد نفسه والأسلوب نفسه. عدم التناسق (شعار قديم في ملف Google أو نبرة مختلفة حسب القناة) يشوش الصورة والثقة، بما في ذلك لدى محركات البحث ومساعدات الذكاء الاصطناعي التي تقارن المعلومات العامة.

## 6. قياس العلامة

- عمليات البحث باسم العلامة (Search Console وKeyword Planner).
- نسبة الزيارات المباشرة والتوصيات.
- التقييمات والنقط والكلمات المتكررة فيها.
- معدلات تحويل الحملات، فالعلامة المعروفة تحوّل أفضل.

## مثال عملي

علامة شاي مغربية راقية تتموقع على تتبع مصدر خلطاتها. الوعد: شرح المصدر وطريقة التحضير لكل منتج. النبرة: رصينة ودقيقة ودافئة. الهوية: ألوان مستوحاة من المواد الطبيعية، وخطوط لاتينية وعربية منسجمة، وصور لمراحل التحضير. والتناسق: صفحة المنتج نفسها على الإنترنت وعلى التغليف وفي ردود خدمة العملاء.

## أخطاء شائعة

- اختزال العلامة في الشعار.
- اختيار تموقع لا تستطيع الشركة الوفاء به.
- تغيير الهوية كثيرا.
- ترك نسخ قديمة من العلامة على الإنترنت.
- نسخ رموز أحد المنافسين.
`,
        faqs: [
          {
            question: 'ما الفرق بين العلامة والشعار؟',
            answer:
              'الشعار علامة بصرية، أما العلامة فهي كل ما يربطه العملاء بشركتك: الوعد والتجربة والنبرة والسمعة. الشعار يعبر عن العلامة دون أن يختزلها.',
          },
          {
            question: 'متى يجب مراجعة العلامة؟',
            answer:
              'عند تغير الجمهور أو العرض، أو بعد اندماج، أو عند التوسع نحو أسواق جديدة، أو إذا لم تعد الصورة الحالية تعكس الواقع. ويجب تبرير إعادة البناء لأن الاستمرارية تبني التعرف.',
          },
          {
            question: 'هل للعلامة أثر على SEO؟',
            answer:
              'بشكل غير مباشر: العلامة المعروفة تجلب عمليات بحث أكثر باسمها وإشارات وروابط أكثر ونسب نقر أفضل، مما يدعم الظهور على Google وفي مساعدات الذكاء الاصطناعي.',
          },
        ],
      },
    },
  },
  {
    key: 'influence',
    opps: [158],
    category: 'social',
    services: [120],
    tools: ['engagement-rate', 'utm', 'roas'],
    kp: 'influen|مؤثر',
    sources: [
      {
        title: 'Meta — Règles sur le contenu de marque',
        url: 'https://www.facebook.com/business/help',
      },
      {
        title: 'TikTok — Politique relative au contenu de marque',
        url: 'https://www.tiktok.com/business/',
      },
      {
        title: 'CNDP — Données personnelles et campagnes (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
    ],
    loc: {
      fr: {
        title: 'Marketing d’influence : mener des campagnes mesurables',
        slug: 'marketing-influence-campagnes-mesurables',
        keyword: 'marketing d influence',
        seoTitle: 'Marketing d’influence : des campagnes mesurables',
        seoDescription:
          'Objectifs, choix des créateurs, audiences, brief, contrat, mention du partenariat, codes et liens suivis : comment réussir une campagne d’influence mesurable.',
        excerpt:
          'Une campagne d’influence réussie ne se juge pas au nombre d’abonnés du créateur, mais aux ventes ou demandes qu’elle génère. Voici la méthode pour la piloter.',
        body: `
Le marketing d’influence consiste à collaborer avec des créateurs de contenu dont l’audience correspond à votre cible, pour présenter votre marque de façon authentique. Une campagne mesurable suit cinq étapes : un objectif chiffré, des créateurs choisis sur la qualité de leur audience, un brief clair, un contrat qui encadre la mention du partenariat et les droits, et un suivi par liens et codes propres à chaque créateur.

## 1. Fixer l’objectif

- **Notoriété** : portée, vues, recherches sur la marque.
- **Considération** : visites du site, abonnements, messages.
- **Conversion** : ventes ou demandes attribuées via codes et liens.
- **Contenu** : vidéos réutilisables dans vos publicités, avec les droits nécessaires.

## 2. Choisir les créateurs

Le nombre d’abonnés compte moins que la correspondance avec votre cible. Vérifiez :

- La localisation et la langue de l’audience (Maroc, ville, francophone, arabophone).
- La régularité des interactions et la qualité des commentaires.
- L’historique des partenariats : un créateur qui recommande tout perd en crédibilité.
- La cohérence entre ses valeurs et votre marque.

Demandez les statistiques de l’audience issues des outils des plateformes, et calculez le taux d’engagement sur la portée de plusieurs publications récentes. Les micro-créateurs spécialisés sont souvent plus pertinents pour une cible locale.

## 3. Rédiger un brief clair

Le brief précise le message clé, les points à mentionner, les interdits, le format, les dates, l’appel à l’action, le lien ou code à utiliser et le processus de validation. Laissez de la liberté créative : le contenu doit ressembler au créateur, sinon il ne fonctionne pas.

## 4. Encadrer par un contrat

- Livrables, dates, rémunération (financière ou en produits).
- **Mention claire du partenariat** à l’aide des outils de contenu de marque des plateformes et d’une mention explicite : la publicité doit être identifiable.
- Droits d’utilisation des contenus (durée, supports, publicité).
- Exclusivité éventuelle et clauses en cas de polémique.

## 5. Suivre les résultats

Attribuez à chaque créateur un lien tagué avec des UTM et, si possible, un code promotionnel unique. Suivez portée, vues, clics, ventes ou demandes, et calculez le retour sur dépense. Republiez les meilleurs contenus en publicité, avec l’autorisation prévue au contrat.

## 6. Fixer le budget et la rémunération

La rémunération dépend de la taille et de l’engagement de l’audience, du nombre de contenus, des droits de réutilisation et de l’exclusivité. Comparez les propositions en coût par contenu livré et, après la campagne, en coût par vente ou par demande. Pour démarrer, testez avec quelques créateurs, puis concentrez le budget sur ceux qui produisent des résultats mesurés.

## 7. Construire des relations durables

Les collaborations répétées avec les mêmes créateurs sont souvent plus crédibles qu’une apparition unique : l’audience voit le produit utilisé dans la durée. Partagez avec eux les résultats, associez-les aux lancements et respectez les délais de paiement.

## Exemple pratique

Une marque de prêt-à-porter à Casablanca lance une collection. Elle sélectionne six micro-créatrices de mode dont l’audience est majoritairement marocaine, avec un engagement régulier. Brief : essayage authentique, mention du partenariat, code personnel. Résultat suivi : ventes par code, visites par lien UTM, et réutilisation des deux vidéos les plus performantes en publicité Instagram.

## Erreurs fréquentes

- Choisir un créateur uniquement pour son nombre d’abonnés.
- Ne pas vérifier l’origine géographique de l’audience.
- Imposer un script rigide.
- Oublier la mention du partenariat.
- Ne pas prévoir les droits de réutilisation des contenus.
`,
        faqs: [
          {
            question: 'Faut-il choisir un grand influenceur ou plusieurs micro-créateurs ?',
            answer:
              'Pour une cible locale ou spécialisée, plusieurs micro-créateurs pertinents donnent souvent plus d’interactions et de conversions qu’une seule grande audience générale. L’objectif et le budget orientent le choix.',
          },
          {
            question: 'Comment savoir si l’audience d’un influenceur est réelle ?',
            answer:
              'Demandez les statistiques officielles des plateformes (localisation, âge, portée), observez la qualité des commentaires et calculez le taux d’engagement sur plusieurs publications récentes.',
          },
          {
            question: 'Le partenariat doit-il être signalé ?',
            answer:
              'Oui. Utilisez les outils de contenu de marque des plateformes et une mention claire : vos clients doivent pouvoir identifier qu’il s’agit d’une collaboration commerciale.',
          },
        ],
      },
      en: {
        title: 'Influencers in marketing: how to run measurable campaigns',
        slug: 'influencers-in-marketing-guide',
        keyword: 'influencers in marketing',
        seoTitle: 'Influencers in marketing: how to run measurable campaigns',
        seoDescription:
          'Goals, creator selection, audience checks, brief, contract, partnership disclosure, codes and tracked links: how to run an influencer campaign you can measure.',
        excerpt:
          'A successful influencer campaign is judged not on follower count but on the sales or enquiries it generates. Here is how to manage it.',
        body: `
Influencer marketing means working with content creators whose audience matches your target to present your brand authentically. A measurable campaign follows five steps: a numeric goal, creators chosen for audience quality, a clear brief, a contract covering disclosure and rights, and tracking through links and codes unique to each creator.

## 1. Set the goal

- **Awareness**: reach, views, brand searches.
- **Consideration**: site visits, follows, messages.
- **Conversion**: sales or enquiries attributed via codes and links.
- **Content**: reusable videos for your ads, with the necessary rights.

## 2. Choose creators

Follower count matters less than audience fit. Check:

- Audience location and language (Morocco, city, French- or Arabic-speaking).
- Consistent engagement and quality comments.
- Partnership history: a creator who recommends everything loses credibility.
- Fit between their values and your brand.

Ask for platform-provided audience statistics and calculate engagement rate on reach across several recent posts. Specialised micro-creators are often more relevant for a local audience.

## 3. Write a clear brief

The brief sets the key message, points to mention, no-gos, format, dates, call to action, link or code, and approval process. Leave creative freedom: content must feel like the creator or it will not work.

## 4. Frame it with a contract

- Deliverables, dates, payment (cash or products).
- **Clear disclosure** using platforms’ branded-content tools and an explicit mention: advertising must be identifiable.
- Content usage rights (duration, media, advertising).
- Any exclusivity and clauses in case of controversy.

## 5. Track results

Give each creator a UTM-tagged link and, where possible, a unique promo code. Track reach, views, clicks, sales or enquiries, and calculate return on spend. Re-run the best content as ads, with the permission set in the contract.

## 6. Set budget and payment

Payment depends on audience size and engagement, number of pieces, reuse rights and exclusivity. Compare proposals on cost per delivered piece and, after the campaign, on cost per sale or enquiry. To start, test with a few creators, then focus budget on those delivering measured results.

## 7. Build lasting relationships

Repeated collaborations with the same creators are often more credible than one-off appearances: audiences see the product used over time. Share results with creators, involve them in launches and pay on time.

## Practical example

A ready-to-wear brand in Casablanca launches a collection. It selects six fashion micro-creators with mostly Moroccan audiences and steady engagement. Brief: authentic try-on, disclosure, personal code. Tracking: sales per code, visits per UTM link, and reuse of the two best-performing videos as Instagram ads.

## Common mistakes

- Choosing a creator on follower count alone.
- Not checking where the audience is located.
- Imposing a rigid script.
- Forgetting disclosure.
- Not securing reuse rights for content.
`,
        faqs: [
          {
            question: 'One big influencer or several micro-creators?',
            answer:
              'For a local or specialised audience, several relevant micro-creators often deliver more engagement and conversions than one large general audience. Goal and budget guide the choice.',
          },
          {
            question: 'How can I tell if an influencer’s audience is real?',
            answer:
              'Ask for official platform statistics (location, age, reach), look at comment quality and calculate engagement rate over several recent posts.',
          },
          {
            question: 'Must the partnership be disclosed?',
            answer:
              'Yes. Use the platforms’ branded-content tools and a clear mention so customers can tell it is a commercial collaboration.',
          },
        ],
      },
      ar: {
        title: 'التسويق عبر المؤثرين: كيف تدير حملات قابلة للقياس',
        slug: 'التسويق-عبر-المؤثرين',
        keyword: 'التسويق عبر المؤثرين',
        seoTitle: 'التسويق عبر المؤثرين: حملات قابلة للقياس',
        seoDescription:
          'الأهداف واختيار صناع المحتوى والتحقق من الجمهور والملخص والعقد والتصريح بالشراكة والرموز والروابط المتتبعة: كيف تنجح حملة مؤثرين قابلة للقياس.',
        excerpt:
          'لا يُحكم على حملة المؤثرين بعدد متابعي صانع المحتوى، بل بالمبيعات أو الطلبات التي تحققها. إليك منهجية إدارتها.',
        body: `
يعني التسويق عبر المؤثرين التعاون مع صناع محتوى يطابق جمهورهم فئتك المستهدفة لتقديم علامتك بطريقة صادقة. تمر الحملة القابلة للقياس بخمس مراحل: هدف مرقم، وصناع محتوى مختارون حسب جودة جمهورهم، وملخص واضح، وعقد يؤطر التصريح بالشراكة والحقوق، وتتبع بروابط ورموز خاصة بكل صانع محتوى.

## 1. حدد الهدف

- **الشهرة**: الوصول والمشاهدات وعمليات البحث عن العلامة.
- **الاهتمام**: زيارات الموقع والمتابعات والرسائل.
- **التحويل**: المبيعات أو الطلبات المنسوبة عبر الرموز والروابط.
- **المحتوى**: فيديوهات يمكن إعادة استعمالها في إعلاناتك مع الحقوق اللازمة.

## 2. اختر صناع المحتوى

عدد المتابعين أقل أهمية من ملاءمة الجمهور. تحقق من:

- موقع الجمهور ولغته (المغرب، المدينة، الناطقون بالفرنسية أو العربية).
- انتظام التفاعل وجودة التعليقات.
- تاريخ الشراكات: صانع المحتوى الذي يوصي بكل شيء يفقد مصداقيته.
- الانسجام بين قيمه وعلامتك.

اطلب إحصائيات الجمهور من أدوات المنصات، واحسب معدل التفاعل حسب الوصول في عدة منشورات حديثة. وغالبا ما يكون صناع المحتوى الصغار المتخصصون أنسب لجمهور محلي.

## 3. اكتب ملخصا واضحا

يحدد الملخص الرسالة الأساسية والنقاط الواجب ذكرها والممنوعات والصيغة والتواريخ والدعوة للعمل والرابط أو الرمز ومسار المصادقة. واترك حرية إبداعية، فالمحتوى يجب أن يشبه صانعه وإلا فلن ينجح.

## 4. أطّر بعقد

- المخرجات والتواريخ والمقابل (مالي أو منتجات).
- **تصريح واضح بالشراكة** باستعمال أدوات المحتوى الممول في المنصات وإشارة صريحة، فالإعلان يجب أن يكون معروفا.
- حقوق استعمال المحتوى (المدة والوسائط والإعلان).
- الحصرية عند الاقتضاء وبنود في حالة الجدل.

## 5. تتبع النتائج

امنح كل صانع محتوى رابطا موسوما بـ UTM ورمز تخفيض خاصا إن أمكن. وتابع الوصول والمشاهدات والنقرات والمبيعات أو الطلبات، واحسب العائد على الإنفاق. وأعد نشر أفضل المحتويات كإعلانات بالإذن المنصوص عليه في العقد.

## 6. حدد الميزانية والمقابل

يتوقف المقابل على حجم الجمهور وتفاعله وعدد المحتويات وحقوق إعادة الاستعمال والحصرية. قارن العروض حسب تكلفة كل محتوى مسلَّم، وبعد الحملة حسب تكلفة البيع أو الطلب. وللبداية، اختبر مع عدد قليل من صناع المحتوى، ثم ركز الميزانية على من يحقق نتائج مقاسة.

## 7. ابن علاقات دائمة

التعاون المتكرر مع صناع المحتوى أنفسهم غالبا ما يكون أكثر مصداقية من ظهور واحد، لأن الجمهور يرى المنتج مستعملا على المدى الطويل. شارك معهم النتائج، وأشركهم في الإطلاقات، واحترم آجال الأداء.

## مثال عملي

علامة ملابس جاهزة في الدار البيضاء تطلق تشكيلة جديدة. تختار ست صانعات محتوى صغيرات في الموضة، جمهورهن مغربي في أغلبه وتفاعلهن منتظم. الملخص: تجربة صادقة للملابس وتصريح بالشراكة ورمز شخصي. والمتابعة: المبيعات حسب الرمز والزيارات حسب رابط UTM وإعادة استعمال أفضل فيديوهين كإعلانات على إنستغرام.

## أخطاء شائعة

- اختيار صانع محتوى بسبب عدد متابعيه فقط.
- عدم التحقق من الموقع الجغرافي للجمهور.
- فرض نص جامد.
- نسيان التصريح بالشراكة.
- عدم ضمان حقوق إعادة استعمال المحتوى.
`,
        faqs: [
          {
            question: 'مؤثر كبير أم عدة صناع محتوى صغار؟',
            answer:
              'بالنسبة لجمهور محلي أو متخصص، غالبا ما يحقق عدة صناع محتوى ملائمين تفاعلا وتحويلات أكثر من جمهور واحد كبير وعام، ويوجه الهدف والميزانية الاختيار.',
          },
          {
            question: 'كيف أعرف أن جمهور المؤثر حقيقي؟',
            answer:
              'اطلب الإحصائيات الرسمية للمنصات (الموقع والسن والوصول)، ولاحظ جودة التعليقات، واحسب معدل التفاعل في عدة منشورات حديثة.',
          },
          {
            question: 'هل يجب التصريح بالشراكة؟',
            answer:
              'نعم، استعمل أدوات المحتوى الممول في المنصات وإشارة واضحة حتى يعرف العملاء أنه تعاون تجاري.',
          },
        ],
      },
    },
  },
  {
    key: 'facebook-entreprise',
    opps: [159],
    category: 'social',
    services: [104],
    tools: ['engagement-rate', 'whatsapp-link', 'utm'],
    kp: 'facebook (page|marketing|pour entreprise|business)|social media marketing in facebook|صفحة فيسبوك',
    sources: [
      {
        title: 'Meta Business — Centre d’aide (pages Facebook)',
        url: 'https://www.facebook.com/business/help',
      },
      { title: 'Meta Business Suite', url: 'https://business.facebook.com/' },
      { title: 'WhatsApp Business — Présentation', url: 'https://business.whatsapp.com/' },
    ],
    loc: {
      fr: {
        title: 'Facebook pour les entreprises : page, groupes, Messenger et Marketplace',
        slug: 'facebook-entreprise-page-groupes-messenger',
        keyword: 'facebook pour entreprise',
        seoTitle: 'Facebook pour les entreprises : le guide pratique',
        seoDescription:
          'Page professionnelle, Meta Business Suite, publications, groupes, Messenger, WhatsApp, Marketplace et avis : utiliser Facebook pour développer une entreprise.',
        excerpt:
          'Facebook reste un canal important au Maroc pour la relation client et la visibilité locale. Voici comment configurer et animer une présence professionnelle utile, sans dépendre uniquement de la publicité.',
        body: `
Utiliser Facebook pour une entreprise, c’est d’abord disposer d’une page professionnelle complète, gérée depuis Meta Business Suite, puis s’en servir comme canal de relation client (Messenger, WhatsApp, avis), de visibilité locale (publications, groupes, événements) et, selon l’activité, de vente (Marketplace, boutique). La publicité Facebook est traitée dans notre guide dédié ; ce guide couvre la présence organique.

## 1. Configurer correctement la page

- Nom exact de l’entreprise, catégorie précise, description claire.
- Adresse, zone desservie, horaires, téléphone, site web : identiques à votre fiche Google.
- Photo de profil (logo) et couverture à jour.
- Bouton d’action adapté : envoyer un message, appeler, WhatsApp, réserver.
- Accès gérés dans le portefeuille Business avec des rôles nominatifs ; ne partagez jamais les identifiants personnels.

## 2. Publier utile et régulier

Les publications qui fonctionnent sur une page d’entreprise répondent aux questions des clients, montrent les coulisses, présentent des réalisations réelles et annoncent les nouveautés. Privilégiez la vidéo courte et les photos authentiques. Programmez à l’avance depuis Meta Business Suite et consultez les statistiques pour repérer les formats qui suscitent des messages.

## 3. Utiliser Messenger et WhatsApp comme service client

- Réponses rapides préparées pour les questions fréquentes (prix, horaires, livraison).
- Message d’accueil et indication du délai de réponse.
- Liaison du compte WhatsApp Business à la page pour centraliser les conversations.
- Transfert des demandes qualifiées vers votre CRM.

## 4. Les groupes

Les groupes locaux (quartiers, villes, communautés professionnelles) peuvent être une source de visibilité, à condition de respecter leurs règles et d’apporter des réponses utiles plutôt que de la publicité. Une entreprise peut aussi animer son propre groupe (clients, utilisateurs, passionnés) si elle peut le modérer régulièrement.

## 5. Marketplace et boutique

Pour certaines activités (ameublement, véhicules, immobilier, produits d’occasion ou artisanaux), Marketplace génère des contacts locaux. Respectez les règles de commerce de Meta et répondez vite : la réactivité influence les ventes. La boutique Facebook et Instagram peut afficher un catalogue synchronisé avec votre site.

## 6. Gérer les avis et la réputation

Activez les recommandations si elles sont pertinentes, répondez à tous les avis avec courtoisie, et traitez les critiques en privé après une première réponse publique. Ne supprimez pas les critiques légitimes : la manière de répondre rassure les futurs clients.

## 7. Mesurer

Suivez la portée, les interactions, les messages reçus, les clics vers le site (liens tagués avec des UTM) et les demandes issues de Messenger et WhatsApp. Le nombre d’abonnés de la page est un indicateur secondaire.

## Exemple pratique

Un magasin de meubles à Fès configure sa page avec horaires, carte et bouton WhatsApp. Il publie deux fois par semaine des vidéos d’aménagement réelles chez des clients, avec leur accord, met ses pièces phares sur Marketplace et répond aux messages en moins d’une heure en journée grâce à des réponses préparées. Indicateur suivi : visites en magasin annoncées par message.

## Erreurs fréquentes

- Gérer l’entreprise depuis un profil personnel plutôt qu’une page.
- Informations différentes entre Facebook, Google et le site.
- Messages sans réponse pendant plusieurs jours.
- Publier uniquement des promotions.
- Acheter des « j’aime ».
`,
        faqs: [
          {
            question: 'Facebook est-il encore utile pour une entreprise au Maroc ?',
            answer:
              'Oui, notamment pour la relation client par message, la visibilité locale et certaines ventes via Marketplace. Son intérêt dépend de votre cible : vérifiez où se trouvent réellement vos clients.',
          },
          {
            question: 'Faut-il une page ou un profil pour son entreprise ?',
            answer:
              'Une page professionnelle. Elle donne accès aux statistiques, à Meta Business Suite, à la publicité et à la gestion des accès par plusieurs personnes.',
          },
          {
            question: 'Comment relier WhatsApp à sa page Facebook ?',
            answer:
              'Depuis les paramètres de la page, ajoutez votre numéro WhatsApp Business et un bouton d’action WhatsApp ; les visiteurs peuvent alors vous écrire directement.',
          },
        ],
      },
      en: {
        title: 'Social media marketing on Facebook: a practical playbook',
        slug: 'facebook-social-media-marketing-playbook',
        keyword: 'social media marketing in facebook',
        seoTitle: 'Social media marketing on Facebook: a practical playbook',
        seoDescription:
          'Business page, Meta Business Suite, posts, groups, Messenger, WhatsApp, Marketplace, reviews and insights: how to use Facebook organically to grow a business.',
        excerpt:
          'Facebook remains an important channel in Morocco for customer relations and local visibility. Here is how to set up and run a useful business presence without relying on ads alone.',
        body: `
Using Facebook for a business starts with a complete business page managed from Meta Business Suite, then using it as a customer-relations channel (Messenger, WhatsApp, reviews), a local visibility channel (posts, groups, events) and, depending on the activity, a sales channel (Marketplace, shop). Facebook advertising is covered in our dedicated guide; this playbook covers organic presence.

## 1. Set up the page properly

- Exact business name, precise category, clear description.
- Address, service area, hours, phone, website: identical to your Google profile.
- Up-to-date profile picture (logo) and cover.
- A suitable action button: send message, call, WhatsApp, book.
- Access managed in Business portfolio with individual roles; never share personal credentials.

## 2. Post useful content regularly

Posts that work on a business page answer customer questions, show behind the scenes, present real projects and announce news. Favour short video and authentic photos. Schedule ahead in Meta Business Suite and check insights to spot formats that trigger messages.

## 3. Use Messenger and WhatsApp for customer service

- Saved replies for frequent questions (prices, hours, delivery).
- Greeting message and stated response time.
- Link your WhatsApp Business account to the page to centralise conversations.
- Pass qualified enquiries to your CRM.

## 4. Groups

Local groups (neighbourhoods, cities, professional communities) can bring visibility if you follow their rules and give helpful answers rather than ads. A business can also run its own group (customers, users, enthusiasts) if it can moderate it regularly.

## 5. Marketplace and shop

For some activities (furniture, vehicles, property, second-hand or handmade goods), Marketplace generates local contacts. Follow Meta’s commerce rules and reply fast: responsiveness drives sales. The Facebook and Instagram shop can display a catalogue synced with your website.

## 6. Manage reviews and reputation

Enable recommendations if relevant, reply courteously to every review, and handle criticism privately after a first public reply. Do not delete legitimate criticism: how you respond reassures future customers.

## 7. Measure

Track reach, interactions, messages received, clicks to the site (UTM-tagged links) and enquiries from Messenger and WhatsApp. Page follower count is a secondary indicator.

## Practical example

A furniture store in Fez sets up its page with hours, map and a WhatsApp button. It posts real home-styling videos at customers’ homes twice a week, with their consent, lists key pieces on Marketplace and answers messages within an hour during the day using saved replies. KPI: store visits announced by message.

## Common mistakes

- Running the business from a personal profile instead of a page.
- Different details on Facebook, Google and the website.
- Messages left unanswered for days.
- Posting only promotions.
- Buying likes.
`,
        faqs: [
          {
            question: 'Is Facebook still useful for a business in Morocco?',
            answer:
              'Yes, especially for customer messaging, local visibility and some Marketplace sales. Its value depends on your audience: check where your customers actually are.',
          },
          {
            question: 'Page or profile for my business?',
            answer:
              'A business page. It gives access to insights, Meta Business Suite, advertising and multi-person access management.',
          },
          {
            question: 'How do I connect WhatsApp to my Facebook page?',
            answer:
              'In the page settings, add your WhatsApp Business number and a WhatsApp action button; visitors can then message you directly.',
          },
        ],
      },
      ar: {
        title: 'فيسبوك للشركات: الصفحة والمجموعات وماسنجر وMarketplace',
        slug: 'فيسبوك-للشركات-دليل-عملي',
        keyword: 'صفحة فيسبوك للشركات',
        seoTitle: 'فيسبوك للشركات: الصفحة والمجموعات وماسنجر',
        seoDescription:
          'الصفحة المهنية وMeta Business Suite والمنشورات والمجموعات وماسنجر وواتساب وMarketplace والتقييمات والإحصائيات: كيف تستعمل فيسبوك لتطوير شركتك.',
        excerpt:
          'يبقى فيسبوك قناة مهمة في المغرب للعلاقة مع العملاء والظهور المحلي. إليك كيف تعدّ حضورا مهنيا مفيدا وتنشطه دون الاعتماد على الإعلان وحده.',
        body: `
يبدأ استعمال فيسبوك للشركة بصفحة مهنية كاملة تُدار من Meta Business Suite، ثم استعمالها قناة للعلاقة مع العملاء (ماسنجر وواتساب والتقييمات)، وللظهور المحلي (المنشورات والمجموعات والفعاليات)، وحسب النشاط للبيع (Marketplace والمتجر). أما إعلانات فيسبوك فلها دليل خاص، وهذا الدليل يغطي الحضور الطبيعي.

## 1. اضبط الصفحة جيدا

- الاسم الدقيق للشركة وفئة محددة ووصف واضح.
- العنوان ومنطقة الخدمة والمواعيد والهاتف والموقع، مطابقة لملفك على Google.
- صورة ملف (الشعار) وغلاف محدثان.
- زر إجراء مناسب: إرسال رسالة أو اتصال أو واتساب أو حجز.
- صلاحيات تُدار في حافظة الأعمال بأدوار شخصية، ولا تشارك أبدا بيانات الدخول الشخصية.

## 2. انشر محتوى مفيدا بانتظام

المنشورات الناجحة في صفحة الشركة تجيب عن أسئلة العملاء وتعرض الكواليس والإنجازات الحقيقية وتعلن المستجدات. فضّل الفيديو القصير والصور الحقيقية، وبرمج مسبقا من Meta Business Suite، وراجع الإحصائيات لمعرفة الصيغ التي تجلب الرسائل.

## 3. استعمل ماسنجر وواتساب لخدمة العملاء

- ردود سريعة جاهزة للأسئلة المتكررة (الأسعار والمواعيد والتوصيل).
- رسالة ترحيب وإشارة إلى مدة الرد.
- ربط حساب WhatsApp Business بالصفحة لتجميع المحادثات.
- نقل الطلبات المؤهلة إلى نظام CRM.

## 4. المجموعات

يمكن للمجموعات المحلية (الأحياء والمدن والمجتمعات المهنية) أن تمنح ظهورا، شرط احترام قواعدها وتقديم أجوبة مفيدة بدل الإعلانات. ويمكن للشركة أيضا تنشيط مجموعتها الخاصة (العملاء والمستعملون والمهتمون) إذا كانت قادرة على الإشراف عليها بانتظام.

## 5. Marketplace والمتجر

بالنسبة لبعض الأنشطة (الأثاث والسيارات والعقار والمنتجات المستعملة أو الحرفية) يجلب Marketplace اتصالات محلية. احترم قواعد التجارة لدى Meta وأجب بسرعة، فسرعة الرد تؤثر في المبيعات. ويمكن لمتجر فيسبوك وإنستغرام عرض كتالوج متزامن مع موقعك.

## 6. دبّر التقييمات والسمعة

فعّل التوصيات إذا كانت مناسبة، وأجب عن كل التقييمات بلباقة، وعالج الانتقادات في الخاص بعد رد علني أول. ولا تحذف الانتقادات المشروعة، فطريقة الرد تطمئن العملاء المقبلين.

## 7. قِس

تابع الوصول والتفاعلات والرسائل المستلمة والنقرات نحو الموقع (روابط موسومة بـ UTM) والطلبات القادمة من ماسنجر وواتساب. أما عدد متابعي الصفحة فمؤشر ثانوي.

## مثال عملي

محل أثاث في فاس يضبط صفحته بالمواعيد والخريطة وزر واتساب. ينشر مرتين في الأسبوع فيديوهات تأثيث حقيقية في منازل العملاء بموافقتهم، ويعرض قطعه الأساسية في Marketplace، ويرد على الرسائل في أقل من ساعة خلال النهار بفضل الردود الجاهزة. والمؤشر المتابَع: زيارات المحل المعلن عنها عبر الرسائل.

## أخطاء شائعة

- تسيير الشركة من حساب شخصي بدل صفحة.
- معلومات مختلفة بين فيسبوك وGoogle والموقع.
- رسائل دون رد لعدة أيام.
- نشر العروض الترويجية فقط.
- شراء الإعجابات.
`,
        faqs: [
          {
            question: 'هل ما يزال فيسبوك مفيدا للشركات في المغرب؟',
            answer:
              'نعم، خصوصا للعلاقة مع العملاء عبر الرسائل والظهور المحلي وبعض المبيعات عبر Marketplace. وتتوقف فائدته على جمهورك، فتحقق من المكان الذي يوجد فيه عملاؤك فعلا.',
          },
          {
            question: 'صفحة أم حساب شخصي للشركة؟',
            answer:
              'صفحة مهنية، فهي تتيح الإحصائيات وMeta Business Suite والإعلانات وتدبير الصلاحيات لعدة أشخاص.',
          },
          {
            question: 'كيف أربط واتساب بصفحة فيسبوك؟',
            answer:
              'من إعدادات الصفحة، أضف رقم WhatsApp Business وزر إجراء واتساب، فيمكن للزوار مراسلتك مباشرة.',
          },
        ],
      },
    },
  },
  {
    key: 'publicite-en-ligne',
    opps: [160],
    category: 'google-ads',
    services: [102, 110, 111],
    tools: ['ads-budget', 'roas', 'cpa-target', 'utm'],
    kp: '(publicité|advertising|اعلان|إعلان).*(en ligne|online|digital|رقمي)|online advertising',
    sources: [
      { title: 'Google Ads — Centre d’aide', url: 'https://support.google.com/google-ads/' },
      {
        title: 'Meta Business — Centre d’aide Ads Manager',
        url: 'https://www.facebook.com/business/help',
      },
      {
        title: 'LinkedIn Marketing Solutions',
        url: 'https://business.linkedin.com/marketing-solutions',
      },
      { title: 'TikTok for Business', url: 'https://www.tiktok.com/business/' },
    ],
    loc: {
      fr: {
        title: 'Publicité en ligne : canaux, formats et budgets en marketing digital',
        slug: 'publicite-en-ligne-canaux-budgets',
        keyword: 'publicité en ligne',
        seoTitle: 'Publicité en ligne : canaux, formats et budgets',
        seoDescription:
          'Recherche, réseaux sociaux, display, vidéo, Shopping : quel canal publicitaire choisir selon l’objectif, comment répartir le budget et piloter la rentabilité.',
        excerpt:
          'Google, Meta, TikTok, LinkedIn, YouTube : chaque canal publicitaire répond à une intention différente. Voici comment choisir, répartir le budget et mesurer.',
        body: `
La publicité en ligne regroupe plusieurs familles de canaux qui ne servent pas le même objectif : la **recherche** (Google Ads) capte une demande existante, les **réseaux sociaux** (Meta, TikTok, LinkedIn) créent ou ciblent une demande, le **display et la vidéo** (YouTube, réseau Display) installent la notoriété, et le **Shopping** met les produits en avant au moment de l’achat. Bien choisir, c’est partir de l’intention de votre client, puis répartir le budget selon votre coût par demande ou par vente acceptable.

## Les canaux et leur rôle

- **Google Ads – Recherche** : annonces textuelles sur les requêtes ; idéal pour les services demandés activement (« plombier Casablanca », « agence SEO »).
- **Google Ads – Shopping et Performance Max** : produits avec image et prix, couverture de plusieurs réseaux Google.
- **YouTube** : vidéo pour la notoriété et la considération, ciblage par centres d’intérêt et intentions.
- **Meta (Facebook, Instagram)** : découverte, génération de prospects, conversations Messenger et WhatsApp.
- **TikTok** : vidéos verticales natives, audiences jeunes, forte exigence créative.
- **LinkedIn** : ciblage par fonction, secteur et taille d’entreprise ; adapté au B2B à forte valeur.

## Choisir selon l’objectif

- **Obtenir des demandes rapidement** : Recherche Google sur les requêtes à forte intention, puis remarketing.
- **Vendre des produits** : Shopping et Performance Max, complétés par Meta pour la découverte.
- **Se faire connaître** : vidéo YouTube, Meta, TikTok.
- **Toucher des décideurs** : LinkedIn et Recherche sur les requêtes professionnelles.

## Répartir le budget

Commencez par le canal le plus proche de l’intention d’achat, avec un budget suffisant pour obtenir des données exploitables. Ajoutez ensuite les canaux de découverte. Calculez à l’avance le coût par lead ou par vente acceptable à partir de votre marge, et estimez le budget nécessaire avec votre coût par clic et votre taux de conversion. Distinguez toujours le budget média, payé aux plateformes, des honoraires de gestion.

## Les prérequis communs

- Comptes publicitaires au nom de l’entreprise.
- Suivi des conversions fiable (Google Analytics 4, balises Google Ads, pixel et API Conversions de Meta) avec gestion du consentement.
- Pages de destination rapides et cohérentes avec les annonces.
- Liens tagués avec des UTM pour comparer les canaux.

## Formats créatifs

Recherche : titres et descriptions qui reprennent la requête et un bénéfice clair. Réseaux sociaux : vidéos verticales courtes, preuves réelles, offre explicite. Display : visuels simples avec message unique. Testez plusieurs angles et gardez ceux qui produisent des demandes, pas seulement des clics.

## Piloter la rentabilité

Comparez les canaux sur le coût par demande qualifiée et par vente, pas sur le coût par clic. Gardez en tête que les canaux de découverte alimentent souvent les recherches de marque et les conversions attribuées à d’autres canaux. Revoyez la répartition chaque mois à partir des résultats réels.

## Exemple pratique

Une école de langues à Rabat dispose d’un budget limité. Priorité : Recherche Google sur les requêtes de cours par langue et par ville, avec suivi des demandes d’inscription. Ensuite : Meta pour des vidéos de cours réels auprès des étudiants et jeunes actifs de la ville, et remarketing des visiteurs. Indicateur mensuel : coût par inscription, par canal.

## Erreurs fréquentes

- Choisir un canal parce qu’il est à la mode plutôt que selon l’intention.
- Disperser un petit budget sur trop de canaux.
- Juger les campagnes au coût par clic.
- Lancer sans suivi des conversions.
`,
        faqs: [
          {
            question: 'Quel canal publicitaire choisir pour commencer ?',
            answer:
              'Généralement celui qui est le plus proche de l’intention d’achat de vos clients : la Recherche Google pour les services recherchés activement, Shopping pour l’e-commerce, LinkedIn pour le B2B à forte valeur. La découverte vient ensuite.',
          },
          {
            question: 'Quel budget prévoir pour la publicité en ligne ?',
            answer:
              'Il se calcule à partir de vos objectifs : nombre de demandes visé, coût par clic observé, taux de conversion et coût par lead acceptable. Notre calculateur de budget aide à l’estimer.',
          },
          {
            question: 'Le budget publicitaire comprend-il les honoraires de l’agence ?',
            answer:
              'Non. Le budget média est payé directement aux plateformes ; les honoraires rémunèrent la stratégie, la création et la gestion. Les deux doivent apparaître séparément.',
          },
        ],
      },
      en: {
        title: 'Online advertising in digital marketing: channels and budgets',
        slug: 'online-advertising-digital-marketing',
        keyword: 'online advertising in digital marketing',
        seoTitle: 'Online advertising: channels, formats and budgets',
        seoDescription:
          'Search, social, display, video, Shopping: which ad channel to choose for each goal, how to split the budget and how to manage profitability.',
        excerpt:
          'Google, Meta, TikTok, LinkedIn, YouTube: each ad channel serves a different intent. Here is how to choose, split the budget and measure.',
        body: `
Online advertising covers several families of channels with different goals: **search** (Google Ads) captures existing demand, **social** (Meta, TikTok, LinkedIn) creates or targets demand, **display and video** (YouTube, Display Network) build awareness, and **Shopping** showcases products at the moment of purchase. Choosing well means starting from your customer’s intent, then splitting the budget according to your acceptable cost per enquiry or sale.

## Channels and their role

- **Google Ads – Search**: text ads on queries; ideal for actively searched services (“plumber Casablanca”, “SEO agency”).
- **Google Ads – Shopping and Performance Max**: products with image and price, coverage across Google networks.
- **YouTube**: video for awareness and consideration, targeting by interests and intent.
- **Meta (Facebook, Instagram)**: discovery, lead generation, Messenger and WhatsApp conversations.
- **TikTok**: native vertical video, younger audiences, high creative demands.
- **LinkedIn**: targeting by job function, industry and company size; suited to high-value B2B.

## Choose by goal

- **Get enquiries fast**: Google Search on high-intent queries, then remarketing.
- **Sell products**: Shopping and Performance Max, with Meta for discovery.
- **Build awareness**: YouTube video, Meta, TikTok.
- **Reach decision-makers**: LinkedIn and Search on professional queries.

## Split the budget

Start with the channel closest to purchase intent, with enough budget to get usable data. Then add discovery channels. Calculate your acceptable cost per lead or sale from your margin in advance, and estimate the required budget from your cost per click and conversion rate. Always separate media budget, paid to platforms, from management fees.

## Common prerequisites

- Ad accounts in the company’s name.
- Reliable conversion tracking (Google Analytics 4, Google Ads tags, Meta pixel and Conversions API) with consent management.
- Fast landing pages consistent with the ads.
- UTM-tagged links to compare channels.

## Creative formats

Search: headlines and descriptions echoing the query and a clear benefit. Social: short vertical videos, real proof, explicit offer. Display: simple visuals with one message. Test several angles and keep those that produce enquiries, not just clicks.

## Manage profitability

Compare channels on cost per qualified enquiry and per sale, not cost per click. Remember discovery channels often feed brand searches and conversions credited to other channels. Review the split monthly based on real results.

## Practical example

A language school in Rabat has a limited budget. Priority: Google Search on course queries by language and city, with enrolment enquiries tracked. Next: Meta with videos of real classes aimed at students and young professionals in the city, plus visitor remarketing. Monthly KPI: cost per enrolment by channel.

## Common mistakes

- Choosing a channel because it is trendy rather than by intent.
- Spreading a small budget over too many channels.
- Judging campaigns on cost per click.
- Launching without conversion tracking.
`,
        faqs: [
          {
            question: 'Which ad channel should I start with?',
            answer:
              'Usually the one closest to your customers’ purchase intent: Google Search for actively searched services, Shopping for e-commerce, LinkedIn for high-value B2B. Discovery comes next.',
          },
          {
            question: 'How much should I budget for online ads?',
            answer:
              'Work it out from your goals: target enquiries, observed cost per click, conversion rate and acceptable cost per lead. Our budget calculator helps estimate it.',
          },
          {
            question: 'Does the ad budget include agency fees?',
            answer:
              'No. Media budget is paid directly to platforms; fees pay for strategy, creative and management. Both should appear separately.',
          },
        ],
      },
      ar: {
        title: 'الإعلان عبر الإنترنت: القنوات والصيغ والميزانيات',
        slug: 'الاعلان-عبر-الانترنت-القنوات-والميزانيات',
        keyword: 'الإعلان عبر الإنترنت',
        seoTitle: 'الإعلان عبر الإنترنت: القنوات والصيغ والميزانيات',
        seoDescription:
          'البحث ووسائل التواصل والإعلانات المصورة والفيديو وShopping: أي قناة إعلانية تختار حسب الهدف، وكيف توزع الميزانية وتدير المردودية.',
        excerpt:
          'Google وMeta وتيك توك ولينكدإن ويوتيوب: كل قناة إعلانية تستجيب لنية مختلفة. إليك كيف تختار وتوزع الميزانية وتقيس.',
        body: `
يجمع الإعلان عبر الإنترنت عدة عائلات من القنوات بأهداف مختلفة: **البحث** (إعلانات Google) يلتقط طلبا قائما، و**وسائل التواصل** (Meta وتيك توك ولينكدإن) تخلق الطلب أو تستهدفه، و**الإعلانات المصورة والفيديو** (يوتيوب وشبكة العرض) تبني الشهرة، و**Shopping** يبرز المنتجات لحظة الشراء. الاختيار الجيد ينطلق من نية عميلك، ثم يوزع الميزانية حسب تكلفة الطلب أو البيع المقبولة.

## القنوات ودورها

- **إعلانات Google – البحث**: إعلانات نصية على العبارات، مثالية للخدمات المطلوبة بنشاط («سباك الدار البيضاء» أو «وكالة سيو»).
- **إعلانات Google – Shopping وPerformance Max**: منتجات بالصورة والسعر وتغطية لعدة شبكات من Google.
- **يوتيوب**: الفيديو للشهرة والاهتمام مع استهداف حسب الاهتمامات والنوايا.
- **Meta (فيسبوك وإنستغرام)**: الاكتشاف وتوليد العملاء المحتملين ومحادثات ماسنجر وواتساب.
- **تيك توك**: فيديوهات عمودية أصلية وجمهور شاب ومتطلبات إبداعية عالية.
- **لينكدإن**: استهداف حسب الوظيفة والقطاع وحجم الشركة، ويناسب B2B ذا القيمة العالية.

## اختر حسب الهدف

- **الحصول على طلبات بسرعة**: البحث في Google على العبارات ذات النية القوية ثم إعادة الاستهداف.
- **بيع المنتجات**: Shopping وPerformance Max مع Meta للاكتشاف.
- **التعريف بالعلامة**: فيديو يوتيوب وMeta وتيك توك.
- **الوصول إلى أصحاب القرار**: لينكدإن والبحث على العبارات المهنية.

## وزّع الميزانية

ابدأ بالقناة الأقرب إلى نية الشراء بميزانية كافية للحصول على بيانات قابلة للاستغلال، ثم أضف قنوات الاكتشاف. احسب مسبقا تكلفة العميل المحتمل أو البيع المقبولة انطلاقا من هامشك، وقدّر الميزانية اللازمة بتكلفة النقرة ومعدل التحويل. وافصل دائما بين الميزانية الإعلانية المدفوعة للمنصات وأتعاب الإدارة.

## المتطلبات المشتركة

- حسابات إعلانية باسم الشركة.
- تتبع موثوق للتحويلات (Google Analytics 4 ووسوم إعلانات Google وبكسل Meta وواجهة التحويلات) مع تدبير الموافقة.
- صفحات هبوط سريعة ومنسجمة مع الإعلانات.
- روابط موسومة بـ UTM لمقارنة القنوات.

## الصيغ الإبداعية

في البحث: عناوين وأوصاف تستعيد العبارة وفائدة واضحة. وفي وسائل التواصل: فيديوهات عمودية قصيرة وأدلة حقيقية وعرض صريح. وفي الإعلانات المصورة: صور بسيطة برسالة واحدة. اختبر عدة زوايا واحتفظ بتلك التي تجلب الطلبات لا النقرات فقط.

## أدر المردودية

قارن القنوات حسب تكلفة الطلب المؤهل والبيع لا حسب تكلفة النقرة. وتذكر أن قنوات الاكتشاف تغذي غالبا عمليات البحث باسم العلامة وتحويلات تُنسب لقنوات أخرى. وراجع التوزيع كل شهر انطلاقا من النتائج الحقيقية.

## مثال عملي

مدرسة لغات في الرباط بميزانية محدودة. الأولوية: البحث في Google على عبارات الدروس حسب اللغة والمدينة مع تتبع طلبات التسجيل. ثم Meta بفيديوهات من حصص حقيقية تستهدف الطلبة والشباب العاملين في المدينة، مع إعادة استهداف الزوار. والمؤشر الشهري: تكلفة التسجيل حسب القناة.

## أخطاء شائعة

- اختيار قناة لأنها رائجة بدل الاعتماد على النية.
- تشتيت ميزانية صغيرة على قنوات كثيرة.
- الحكم على الحملات بتكلفة النقرة.
- الإطلاق دون تتبع التحويلات.
`,
        faqs: [
          {
            question: 'بأي قناة إعلانية أبدأ؟',
            answer:
              'غالبا بالقناة الأقرب إلى نية الشراء لدى عملائك: البحث في Google للخدمات المطلوبة بنشاط، وShopping للتجارة الإلكترونية، ولينكدإن لـ B2B ذي القيمة العالية، ثم يأتي الاكتشاف.',
          },
          {
            question: 'ما الميزانية اللازمة للإعلان عبر الإنترنت؟',
            answer:
              'تُحسب انطلاقا من أهدافك: عدد الطلبات المستهدف وتكلفة النقرة الملاحظة ومعدل التحويل وتكلفة العميل المقبولة، وتساعدك حاسبة الميزانية على تقديرها.',
          },
          {
            question: 'هل تشمل الميزانية الإعلانية أتعاب الوكالة؟',
            answer:
              'لا، فالميزانية الإعلانية تُدفع مباشرة للمنصات، والأتعاب مقابل الاستراتيجية والإبداع والإدارة، ويجب أن يظهرا منفصلين.',
          },
        ],
      },
    },
  },
]
