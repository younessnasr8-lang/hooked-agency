import type { Guide } from './types'

/** Lot 4 : créer une agence (3 opportunités fusionnées), création de contenu, marketing automation, génération de leads. */
export const BATCH4: Guide[] = [
  {
    key: 'creer-agence',
    opps: [100, 132, 163],
    category: 'agency',
    services: [114, 102],
    tools: ['cpa-target', 'clv'],
    kp: '(créer|creer|ouvrir|lancer).*(agence)',
    sources: [
      {
        title: 'CRI Invest — Centres régionaux d’investissement (création d’entreprise)',
        url: 'https://www.cri-invest.ma/',
      },
      { title: 'OMPIC — Certificat négatif et dépôt de marque', url: 'https://www.ompic.ma/' },
      {
        title: 'Google Skillshop — Certifications Google Ads',
        url: 'https://skillshop.withgoogle.com/',
      },
      {
        title: 'Meta Blueprint — formations officielles',
        url: 'https://www.facebook.com/business/learn',
      },
    ],
    loc: {
      fr: {
        title: 'Créer une agence marketing, de communication ou de publicité au Maroc',
        slug: 'creer-agence-marketing-communication-maroc',
        keyword: 'créer une agence marketing digital',
        seoTitle: 'Créer une agence marketing ou de communication au Maroc',
        seoDescription:
          'Positionnement, offre, statut, organisation, outils, tarifs et premiers clients : les étapes pour créer une agence marketing ou de communication au Maroc.',
        excerpt:
          'Agence marketing digital, de communication ou de publicité : trois modèles proches mais des métiers différents. Voici comment choisir le vôtre et construire une agence viable au Maroc.',
        body: `
Créer une agence au Maroc, qu’elle soit de marketing digital, de communication ou de publicité, suppose six chantiers : choisir un positionnement précis, construire une offre productisée, créer la structure juridique, organiser l’équipe et les outils, fixer une tarification rentable, puis trouver les premiers clients avec des preuves réelles. Le principal risque n’est pas technique : c’est de tout proposer à tout le monde et de vendre du temps à perte.

## Trois métiers proches, trois modèles

- **Agence marketing digital** : acquisition et performance (SEO, Google Ads, Meta Ads, réseaux sociaux, data). Revenus souvent récurrents, indicateurs chiffrés.
- **Agence de communication** : image et message (stratégie de marque, identité visuelle, relations presse, événements, contenus). Projets et campagnes.
- **Agence de publicité** : conception et diffusion de campagnes (création, achat média, production). Liée à des budgets médias importants.

Beaucoup d’agences combinent ces métiers, mais une spécialisation de départ facilite la vente et le recrutement.

## 1. Choisir un positionnement

Un positionnement se définit par une cible et un problème : « génération de demandes pour les cliniques », « e-commerce Shopify pour les marques de cosmétiques », « communication des promoteurs immobiliers ». Plus il est précis, plus vos contenus, références et prix deviennent cohérents.

## 2. Construire une offre productisée

Transformez vos services en offres lisibles : un audit au périmètre défini, un lancement de campagne avec livrables, un accompagnement mensuel avec indicateurs. Pour chaque offre, écrivez ce qui est inclus, ce qui ne l’est pas, la durée et les livrables. C’est la base des devis et de la rentabilité.

## 3. Créer la structure juridique

Les démarches de création d’entreprise passent notamment par le certificat négatif auprès de l’OMPIC, les statuts, l’immatriculation et les identifiants fiscaux ; les Centres régionaux d’investissement accompagnent ces formalités. Le choix entre auto-entrepreneur, SARL ou SARL AU dépend de votre activité, de vos associés et de vos ambitions : faites-vous conseiller par un comptable.

## 4. Organiser l’équipe et les outils

- Rôles clés : commercial et relation client, stratégie, production (création, contenu), acquisition (Ads, SEO), reporting.
- Outils : gestion de projet, CRM, stockage partagé, suivi du temps, outils des plateformes publicitaires.
- Règles : comptes clients créés au nom des clients, accès nominatifs, procédures de validation.

## 5. Fixer une tarification rentable

Calculez votre coût réel par heure (salaires, charges, outils, locaux) et le temps passé par offre. Séparez toujours honoraires et budget média. Préférez des forfaits par livrables ou par mois avec un périmètre clair plutôt qu’une facturation floue qui génère des dépassements non payés.

## 6. Trouver les premiers clients

- Votre réseau et des clients pilotes, avec un cas client documenté et autorisé.
- Un site qui présente vos offres, votre méthode et des preuves vérifiables.
- Du contenu utile dans votre spécialité (guides, analyses).
- Les plateformes et annuaires d’agences, avec des avis réels.
- Les certifications officielles des plateformes (Google, Meta) comme gages de compétence.

## Exemple pratique

Deux associés à Tanger créent une agence spécialisée dans le tourisme. Offre : refonte de site de réservation, référencement local et campagnes saisonnières. Ils formalisent trois offres, créent une SARL avec l’aide d’un comptable, ouvrent des comptes publicitaires au nom de chaque client et publient un guide sur la visibilité des riads sur Google Maps, qui devient leur principal outil de prospection.

## Erreurs fréquentes

- Proposer tous les services dès le départ.
- Sous-estimer le temps de gestion de projet et de reporting.
- Mélanger honoraires et budget publicitaire.
- Présenter des références ou des chiffres non vérifiables.
- Gérer les comptes des clients à son propre nom.
`,
        faqs: [
          {
            question: 'Quel statut choisir pour créer une agence au Maroc ?',
            answer:
              'Cela dépend du nombre d’associés, du chiffre d’affaires prévu et de l’activité. Le statut d’auto-entrepreneur, la SARL et la SARL AU sont souvent étudiés ; un comptable vous aidera à choisir et à réaliser les formalités.',
          },
          {
            question:
              'Quelle différence entre agence de communication et agence marketing digital ?',
            answer:
              'L’agence de communication travaille surtout l’image, le message et la marque ; l’agence marketing digital se concentre sur l’acquisition et la performance mesurable en ligne. Beaucoup d’agences combinent les deux.',
          },
          {
            question: 'Faut-il des certifications pour ouvrir une agence ?',
            answer:
              'Aucune certification n’est obligatoire, mais les certifications officielles de Google ou Meta attestent de compétences sur leurs plateformes et rassurent les clients.',
          },
        ],
      },
      en: {
        title: 'Starting a marketing, communication or advertising agency in Morocco',
        slug: 'start-marketing-agency-morocco',
        keyword: 'start a marketing agency',
        seoTitle: 'Starting a marketing or advertising agency in Morocco',
        seoDescription:
          'Positioning, offer, legal structure, organisation, tools, pricing and first clients: the steps to start a digital marketing, communication or advertising agency.',
        excerpt:
          'Digital marketing, communication or advertising agency: three related models but different jobs. Here is how to choose yours and build a viable agency in Morocco.',
        body: `
Starting an agency in Morocco — digital marketing, communication or advertising — involves six workstreams: choose a precise positioning, build productised offers, set up the legal entity, organise the team and tools, set profitable pricing, then win first clients with real proof. The main risk is not technical: it is offering everything to everyone and selling time at a loss.

## Three related jobs, three models

- **Digital marketing agency**: acquisition and performance (SEO, Google Ads, Meta Ads, social media, data). Often recurring revenue and numeric KPIs.
- **Communication agency**: image and message (brand strategy, visual identity, PR, events, content). Projects and campaigns.
- **Advertising agency**: campaign creation and distribution (creative, media buying, production). Tied to large media budgets.

Many agencies combine them, but specialising at first makes selling and hiring easier.

## 1. Choose a positioning

A positioning is defined by an audience and a problem: “enquiry generation for clinics”, “Shopify e-commerce for cosmetics brands”, “communication for property developers”. The more precise it is, the more consistent your content, references and prices become.

## 2. Build productised offers

Turn services into clear offers: a scoped audit, a campaign launch with deliverables, a monthly retainer with KPIs. For each offer, write what is included and excluded, the duration and the deliverables. This underpins quotes and profitability.

## 3. Set up the legal entity

Company formation involves, among other steps, a negative certificate from OMPIC, articles of association, registration and tax identifiers; Regional Investment Centres support these formalities. Choosing between self-employed status, SARL or single-member SARL depends on your activity, partners and ambitions: get advice from an accountant.

## 4. Organise team and tools

- Key roles: sales and account management, strategy, production (creative, content), acquisition (ads, SEO), reporting.
- Tools: project management, CRM, shared storage, time tracking, ad platform tools.
- Rules: client accounts created in clients’ names, individual access, approval procedures.

## 5. Set profitable pricing

Calculate your real hourly cost (salaries, charges, tools, premises) and time spent per offer. Always separate fees from media budget. Prefer fixed packages per deliverable or per month with a clear scope over vague billing that leads to unpaid overruns.

## 6. Win the first clients

- Your network and pilot clients, with a documented, approved case study.
- A website presenting offers, method and verifiable proof.
- Useful content in your specialty (guides, analyses).
- Agency platforms and directories, with real reviews.
- Official platform certifications (Google, Meta) as proof of competence.

## Practical example

Two partners in Tangier start an agency specialised in tourism. Offer: booking-site rebuilds, local SEO and seasonal campaigns. They formalise three offers, set up an SARL with an accountant’s help, open ad accounts in each client’s name and publish a guide on riad visibility in Google Maps, which becomes their main prospecting tool.

## Common mistakes

- Offering every service from day one.
- Underestimating project management and reporting time.
- Mixing fees and ad budgets.
- Showing unverifiable references or figures.
- Running client accounts under your own name.
`,
        faqs: [
          {
            question: 'Which legal status should I choose for an agency in Morocco?',
            answer:
              'It depends on the number of partners, expected revenue and activity. Self-employed status, SARL and single-member SARL are commonly considered; an accountant will help you choose and complete the formalities.',
          },
          {
            question:
              'What is the difference between a communication agency and a digital marketing agency?',
            answer:
              'A communication agency mainly works on image, message and brand; a digital marketing agency focuses on online acquisition and measurable performance. Many agencies combine both.',
          },
          {
            question: 'Do I need certifications to open an agency?',
            answer:
              'No certification is mandatory, but official Google or Meta certifications demonstrate platform skills and reassure clients.',
          },
        ],
      },
      ar: {
        title: 'إنشاء وكالة تسويق أو تواصل أو إشهار في المغرب',
        slug: 'انشاء-وكالة-تسويق-في-المغرب',
        keyword: 'انشاء وكالة تسويق',
        seoTitle: 'إنشاء وكالة تسويق أو تواصل أو إشهار في المغرب',
        seoDescription:
          'التموقع والعرض والشكل القانوني والتنظيم والأدوات والتسعير وأول العملاء: خطوات إنشاء وكالة تسويق رقمي أو تواصل أو إشهار في المغرب.',
        excerpt:
          'وكالة تسويق رقمي أو تواصل أو إشهار: ثلاثة نماذج متقاربة لكن بمهن مختلفة. إليك كيف تختار نموذجك وتبني وكالة قابلة للاستمرار في المغرب.',
        body: `
يتطلب إنشاء وكالة في المغرب، سواء للتسويق الرقمي أو التواصل أو الإشهار، ستة أوراش: اختيار تموقع دقيق، وبناء عروض واضحة، وإحداث الإطار القانوني، وتنظيم الفريق والأدوات، وتحديد تسعير مربح، ثم إيجاد أول العملاء بأدلة حقيقية. الخطر الأكبر ليس تقنيا، بل اقتراح كل شيء على الجميع وبيع الوقت بخسارة.

## ثلاث مهن متقاربة وثلاثة نماذج

- **وكالة التسويق الرقمي**: الاكتساب والأداء (SEO وإعلانات Google وMeta ووسائل التواصل والبيانات)، مع مداخيل متكررة غالبا ومؤشرات رقمية.
- **وكالة التواصل**: الصورة والرسالة (استراتيجية العلامة والهوية البصرية والعلاقات الصحفية والفعاليات والمحتوى)، في شكل مشاريع وحملات.
- **وكالة الإشهار**: تصميم الحملات ونشرها (الإبداع وشراء الفضاءات الإعلانية والإنتاج)، وترتبط بميزانيات إعلامية مهمة.

تجمع وكالات كثيرة بين هذه المهن، لكن التخصص في البداية يسهل البيع والتوظيف.

## 1. اختر تموقعا

يُحدَّد التموقع بجمهور ومشكل: «توليد الطلبات للعيادات» أو «التجارة الإلكترونية عبر Shopify لعلامات التجميل» أو «تواصل المنعشين العقاريين». كلما كان أدق، أصبح المحتوى والمراجع والأسعار أكثر تناسقا.

## 2. ابن عروضا واضحة

حوّل خدماتك إلى عروض مفهومة: تدقيق بنطاق محدد، وإطلاق حملة بمخرجات واضحة، ومواكبة شهرية بمؤشرات. واكتب لكل عرض ما يشمله وما لا يشمله والمدة والمخرجات، فهذا أساس عروض الأسعار والمردودية.

## 3. أحدث الإطار القانوني

يمر إحداث المقاولة خصوصا عبر الشهادة السلبية لدى المكتب المغربي للملكية الصناعية والتجارية (OMPIC)، والقانون الأساسي، والتسجيل، والمعرفات الضريبية، وتواكب المراكز الجهوية للاستثمار هذه الإجراءات. ويتوقف الاختيار بين المقاول الذاتي والشركة ذات المسؤولية المحدودة أو ذات الشريك الوحيد على نشاطك وشركائك وطموحك، فاستشر محاسبا.

## 4. نظّم الفريق والأدوات

- الأدوار الأساسية: التجاري والعلاقة مع العملاء، والاستراتيجية، والإنتاج (الإبداع والمحتوى)، والاكتساب (الإعلانات وSEO)، والتقارير.
- الأدوات: تدبير المشاريع ونظام CRM والتخزين المشترك وتتبع الوقت وأدوات المنصات الإعلانية.
- القواعد: إنشاء حسابات العملاء بأسمائهم، وصلاحيات شخصية، وإجراءات للمصادقة.

## 5. حدد تسعيرا مربحا

احسب تكلفتك الحقيقية لكل ساعة (الأجور والتكاليف والأدوات والمقر) والوقت المستغرق في كل عرض. وافصل دائما بين الأتعاب والميزانية الإعلانية. وفضّل باقات حسب المخرجات أو شهرية بنطاق واضح بدل فوترة غامضة تؤدي إلى تجاوزات غير مؤداة.

## 6. اعثر على أول العملاء

- شبكتك وعملاء تجريبيون مع دراسة حالة موثقة ومأذون بها.
- موقع يعرض عروضك ومنهجيتك وأدلة قابلة للتحقق.
- محتوى مفيد في تخصصك (أدلة وتحليلات).
- منصات وأدلة الوكالات مع تقييمات حقيقية.
- الشهادات الرسمية للمنصات (Google وMeta) كدليل على الكفاءة.

## مثال عملي

شريكان في طنجة ينشئان وكالة متخصصة في السياحة. العرض: إعادة تصميم مواقع الحجز وSEO المحلي والحملات الموسمية. يضعان ثلاثة عروض، وينشئان شركة بمساعدة محاسب، ويفتحان الحسابات الإعلانية باسم كل عميل، وينشران دليلا حول ظهور الرياضات على خرائط Google يصبح أداتهما الرئيسية لاستقطاب العملاء.

## أخطاء شائعة

- اقتراح كل الخدمات منذ البداية.
- الاستهانة بوقت تدبير المشاريع والتقارير.
- الخلط بين الأتعاب والميزانية الإعلانية.
- عرض مراجع أو أرقام غير قابلة للتحقق.
- تدبير حسابات العملاء باسمك الخاص.
`,
        faqs: [
          {
            question: 'ما الشكل القانوني المناسب لإنشاء وكالة في المغرب؟',
            answer:
              'يتوقف ذلك على عدد الشركاء ورقم المعاملات المتوقع والنشاط. يُدرس غالبا نظام المقاول الذاتي والشركة ذات المسؤولية المحدودة أو ذات الشريك الوحيد، وسيساعدك محاسب على الاختيار والقيام بالإجراءات.',
          },
          {
            question: 'ما الفرق بين وكالة التواصل ووكالة التسويق الرقمي؟',
            answer:
              'تشتغل وكالة التواصل أساسا على الصورة والرسالة والعلامة، بينما تركز وكالة التسويق الرقمي على الاكتساب والأداء القابل للقياس عبر الإنترنت، وتجمع وكالات كثيرة بينهما.',
          },
          {
            question: 'هل تلزم شهادات لفتح وكالة؟',
            answer:
              'لا توجد شهادة إلزامية، لكن الشهادات الرسمية من Google أو Meta تثبت الكفاءة في منصاتهما وتطمئن العملاء.',
          },
        ],
      },
    },
  },
  {
    key: 'creation-contenu',
    opps: [151],
    category: 'content',
    services: [106, 104],
    tools: ['keyword-density', 'engagement-rate', 'serp-preview'],
    kp: '(créer|creer|création).*(contenu)|content creation|صناعة المحتوى|إنشاء محتوى',
    sources: [
      {
        title: 'Google Search Central — Créer du contenu utile, fiable et axé sur les personnes',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
      },
      {
        title: 'Meta Business — Bonnes pratiques créatives',
        url: 'https://www.facebook.com/business/help',
      },
      {
        title: 'YouTube Creators — Ressources officielles',
        url: 'https://www.youtube.com/creators/',
      },
    ],
    loc: {
      fr: {
        title: 'Créer du contenu pour son entreprise : méthode et calendrier',
        slug: 'creer-contenu-reseaux-sociaux-methode',
        keyword: 'créer du contenu',
        seoTitle: 'Créer du contenu pour son entreprise : méthode et calendrier',
        seoDescription:
          'Questions clients, piliers, formats, production par lots, réutilisation, calendrier et mesure : la méthode pour créer du contenu qui génère des demandes.',
        excerpt:
          'Créer du contenu n’est utile que s’il répond aux questions de vos clients et les rapproche d’une décision. Voici une méthode simple pour produire régulièrement sans s’épuiser.',
        body: `
Créer du contenu efficace pour une entreprise consiste à transformer les questions réelles de vos clients en contenus utiles, déclinés dans plusieurs formats, produits par lots et publiés selon un calendrier tenable. Un même sujet peut devenir un guide sur le site, une vidéo courte, un carrousel et une réponse type pour l’équipe commerciale. C’est cette réutilisation qui rend la création de contenu rentable.

## 1. Partir des questions des clients

Les meilleurs sujets viennent du terrain : questions posées au téléphone, objections en rendez-vous, messages reçus sur WhatsApp, avis clients, requêtes dans Google Search Console et Keyword Planner. Notez-les pendant un mois : vous obtiendrez souvent une cinquantaine de sujets concrets.

## 2. Classer par étape de décision

- **Découverte** : comprendre un problème (« pourquoi mon site ne génère pas de demandes ? »).
- **Comparaison** : choisir une solution (« Shopify ou WooCommerce ? »).
- **Décision** : se rassurer avant d’acheter (prix, délais, méthode, preuves).

Un bon calendrier couvre les trois étapes, avec une attention particulière aux contenus de comparaison et de décision, souvent négligés.

## 3. Définir des piliers et des formats

Choisissez trois à cinq piliers (expertise, preuves, coulisses, offres, communauté) et les formats adaptés : article ou guide pour le site, vidéo verticale courte, carrousel, story, newsletter, publication LinkedIn. Chaque format a ses codes : une vidéo verticale doit capter l’attention dès les premières secondes, un guide doit répondre directement dès son introduction.

## 4. Produire par lots

- Une session d’écriture produit plusieurs articles ou scripts.
- Une demi-journée de tournage produit des vidéos pour plusieurs semaines.
- Un modèle graphique accélère les carrousels et les visuels.
- Une validation groupée évite les allers-retours quotidiens.

## 5. Réutiliser intelligemment

Un guide de 1 000 mots peut devenir : une vidéo de 45 secondes sur l’idée principale, un carrousel de cinq étapes, une série de stories questions-réponses, un e-mail aux clients, une réponse type pour les commerciaux. Adaptez le format et le ton à chaque canal plutôt que de copier-coller.

## 6. Tenir un calendrier réaliste

Planifiez un mois à l’avance dans un tableau simple : date, canal, sujet, format, responsable, statut, lien. Gardez de la place pour l’actualité. La régularité compte plus que la fréquence : mieux vaut deux contenus utiles par semaine pendant un an qu’un contenu par jour pendant trois semaines.

## 7. Mesurer ce qui compte

- Pour le site : visites organiques, temps de lecture, demandes générées par page.
- Pour les réseaux : portée, taux d’engagement sur la portée, enregistrements, messages.
- Pour la vente : contenus envoyés par les commerciaux et utilisés en rendez-vous.

## Exemple pratique

Un installateur de panneaux solaires à Agadir note les questions des clients : rentabilité, entretien, autorisations, différence entre systèmes. Il en tire un guide sur son site, six vidéos courtes tournées sur chantier en une matinée, un carrousel « cinq questions avant d’installer » et une FAQ pour les commerciaux. Indicateur suivi : demandes d’étude reçues depuis le guide et les vidéos.

## Erreurs fréquentes

- Choisir des sujets selon l’inspiration du jour au lieu des questions clients.
- Publier les mêmes visuels sur tous les réseaux sans adaptation.
- Produire au jour le jour, sans réserve de contenus.
- Mesurer les « j’aime » plutôt que les demandes.
- Copier les contenus de concurrents.
`,
        faqs: [
          {
            question: 'Combien de contenus faut-il publier par semaine ?',
            answer:
              'Le bon rythme est celui que vous pouvez tenir avec une qualité constante. Commencez modestement, mesurez les résultats et augmentez si les contenus génèrent des demandes.',
          },
          {
            question: 'Peut-on créer du contenu avec l’intelligence artificielle ?',
            answer:
              'L’IA aide à structurer, reformuler ou décliner un contenu, mais l’expertise, les exemples réels et la relecture doivent venir de votre entreprise. Un contenu générique sans expérience réelle apporte peu aux lecteurs comme aux moteurs de recherche.',
          },
          {
            question: 'Quel format privilégier : article ou vidéo ?',
            answer:
              'Les deux se complètent : l’article est trouvé via les moteurs de recherche et sert de référence, la vidéo courte capte l’attention sur les réseaux. Un même sujet peut alimenter les deux formats.',
          },
        ],
      },
      en: {
        title: 'Creating content for your business: method and calendar',
        slug: 'business-content-creation-method',
        keyword: 'content creation',
        seoTitle: 'Creating content for your business: method and calendar',
        seoDescription:
          'Customer questions, pillars, formats, batch production, reuse, calendar and measurement: a practical method to create content that drives enquiries.',
        excerpt:
          'Content is only useful if it answers customers’ questions and brings them closer to a decision. Here is a simple method to produce consistently without burning out.',
        body: `
Effective business content turns your customers’ real questions into useful pieces, adapted into several formats, produced in batches and published on a sustainable calendar. One topic can become a website guide, a short video, a carousel and a template answer for the sales team. That reuse is what makes content creation pay off.

## 1. Start from customer questions

The best topics come from the field: questions on the phone, objections in meetings, WhatsApp messages, reviews, queries in Google Search Console and Keyword Planner. Note them for a month: you will often get around fifty concrete topics.

## 2. Sort by decision stage

- **Discovery**: understand a problem (“why doesn’t my site generate enquiries?”).
- **Comparison**: choose a solution (“Shopify or WooCommerce?”).
- **Decision**: gain confidence before buying (price, timing, method, proof).

A good calendar covers all three, with special attention to comparison and decision content, which is often neglected.

## 3. Define pillars and formats

Choose three to five pillars (expertise, proof, behind the scenes, offers, community) and suitable formats: website article or guide, short vertical video, carousel, story, newsletter, LinkedIn post. Each format has its codes: a vertical video must hook in the first seconds; a guide must answer directly in its introduction.

## 4. Produce in batches

- One writing session yields several articles or scripts.
- Half a day of filming yields videos for several weeks.
- A design template speeds up carousels and visuals.
- Grouped approvals avoid daily back-and-forth.

## 5. Reuse smartly

A 1,000-word guide can become a 45-second video on the main idea, a five-step carousel, a Q&A story series, a customer email and a template answer for sales. Adapt format and tone to each channel instead of copy-pasting.

## 6. Keep a realistic calendar

Plan a month ahead in a simple table: date, channel, topic, format, owner, status, link. Leave room for news. Consistency matters more than frequency: two useful pieces a week for a year beat one a day for three weeks.

## 7. Measure what matters

- Website: organic visits, reading time, enquiries per page.
- Social media: reach, engagement rate on reach, saves, messages.
- Sales: content sent by sales staff and used in meetings.

## Practical example

A solar panel installer in Agadir lists customer questions: payback, maintenance, permits, system differences. He turns them into a website guide, six short videos filmed on site in one morning, a “five questions before installing” carousel and an FAQ for sales staff. KPI: study requests received from the guide and videos.

## Common mistakes

- Picking topics on a whim instead of customer questions.
- Posting the same visuals on every network without adapting.
- Producing day to day with no content buffer.
- Measuring likes rather than enquiries.
- Copying competitors’ content.
`,
        faqs: [
          {
            question: 'How many pieces of content should I publish per week?',
            answer:
              'The right pace is the one you can sustain with consistent quality. Start modestly, measure results and increase if content generates enquiries.',
          },
          {
            question: 'Can AI be used to create content?',
            answer:
              'AI helps structure, rephrase or adapt content, but expertise, real examples and review must come from your business. Generic content without real experience offers little to readers or search engines.',
          },
          {
            question: 'Article or video: which format first?',
            answer:
              'They complement each other: articles are found through search and serve as references, short videos grab attention on social media. One topic can feed both.',
          },
        ],
      },
      ar: {
        title: 'صناعة المحتوى لشركتك: المنهجية وجدول النشر',
        slug: 'صناعة-المحتوى-للشركات',
        keyword: 'صناعة المحتوى',
        seoTitle: 'صناعة المحتوى لشركتك: المنهجية وجدول النشر',
        seoDescription:
          'أسئلة العملاء والمحاور والصيغ والإنتاج على دفعات وإعادة الاستعمال بين الموقع ووسائل التواصل والجدولة والقياس: منهجية لصناعة محتوى يجلب الطلبات.',
        excerpt:
          'لا يفيد المحتوى إلا إذا أجاب عن أسئلة عملائك وقرّبهم من القرار. إليك منهجية بسيطة للإنتاج بانتظام دون إرهاق.',
        body: `
تعني صناعة محتوى فعال لشركتك تحويل الأسئلة الحقيقية لعملائك إلى محتوى مفيد، بعدة صيغ، يُنتج على دفعات ويُنشر وفق جدول يمكن احترامه. يمكن أن يتحول موضوع واحد إلى دليل في الموقع وفيديو قصير وإعلان دوار وجواب نموذجي للفريق التجاري، وهذه الإعادة هي ما يجعل صناعة المحتوى مربحة.

## 1. انطلق من أسئلة العملاء

تأتي أفضل المواضيع من الميدان: الأسئلة الهاتفية، والاعتراضات في المواعيد، ورسائل واتساب، والتقييمات، والعبارات في Google Search Console وKeyword Planner. دوّنها لمدة شهر، وستحصل غالبا على حوالي خمسين موضوعا ملموسا.

## 2. صنّف حسب مرحلة القرار

- **الاكتشاف**: فهم مشكل («لماذا لا يجلب موقعي أي طلب؟»).
- **المقارنة**: اختيار حل («Shopify أم WooCommerce؟»).
- **القرار**: الاطمئنان قبل الشراء (السعر والآجال والمنهجية والأدلة).

يغطي الجدول الجيد المراحل الثلاث، مع عناية خاصة بمحتوى المقارنة والقرار الذي يُهمل غالبا.

## 3. حدد المحاور والصيغ

اختر من ثلاثة إلى خمسة محاور (الخبرة والأدلة والكواليس والعروض والمجتمع) والصيغ المناسبة: مقال أو دليل في الموقع، وفيديو عمودي قصير، وإعلان دوار، وقصة، ونشرة بريدية، ومنشور على لينكدإن. لكل صيغة قواعدها: يجب أن يجذب الفيديو العمودي الانتباه في الثواني الأولى، وأن يجيب الدليل مباشرة في مقدمته.

## 4. أنتج على دفعات

- جلسة كتابة واحدة تنتج عدة مقالات أو نصوص.
- نصف يوم تصوير ينتج فيديوهات لعدة أسابيع.
- قالب تصميم يسرّع الإعلانات الدوارة والصور.
- مصادقة جماعية تتفادى الذهاب والإياب اليومي.

## 5. أعد الاستعمال بذكاء

يمكن أن يصبح دليل من 1000 كلمة فيديو من 45 ثانية حول الفكرة الرئيسية، وإعلانا دوارا من خمس خطوات، وسلسلة قصص سؤال وجواب، ورسالة بريدية للعملاء، وجوابا نموذجيا للتجاريين. كيّف الصيغة والنبرة لكل قناة بدل النسخ واللصق.

## 6. احترم جدولا واقعيا

خطط لشهر مسبقا في جدول بسيط: التاريخ والقناة والموضوع والصيغة والمسؤول والحالة والرابط، واترك مكانا للمستجدات. الانتظام أهم من التردد: محتويان مفيدان أسبوعيا طوال سنة أفضل من محتوى يومي لثلاثة أسابيع.

## 7. قِس ما يهم

- في الموقع: الزيارات الطبيعية ومدة القراءة والطلبات لكل صفحة.
- في وسائل التواصل: الوصول ومعدل التفاعل حسب الوصول والحفظ والرسائل.
- في البيع: المحتوى الذي يرسله التجاريون ويستعملونه في المواعيد.

## مثال عملي

مركّب ألواح شمسية في أكادير يدوّن أسئلة عملائه: المردودية والصيانة والتراخيص والفرق بين الأنظمة. يحولها إلى دليل في موقعه، وست فيديوهات قصيرة صُوّرت في الورش خلال صباح واحد، وإعلان دوار «خمسة أسئلة قبل التركيب»، وأسئلة شائعة للتجاريين. والمؤشر المتابَع: طلبات الدراسة الواردة من الدليل والفيديوهات.

## أخطاء شائعة

- اختيار المواضيع حسب مزاج اليوم بدل أسئلة العملاء.
- نشر الصور نفسها في كل المنصات دون تكييف.
- الإنتاج يوما بيوم دون مخزون من المحتوى.
- قياس الإعجابات بدل الطلبات.
- نسخ محتوى المنافسين.
`,
        faqs: [
          {
            question: 'كم محتوى يجب نشره أسبوعيا؟',
            answer:
              'الوتيرة المناسبة هي التي يمكنك الحفاظ عليها بجودة ثابتة. ابدأ بتواضع، وقِس النتائج، ثم زد إذا كان المحتوى يجلب الطلبات.',
          },
          {
            question: 'هل يمكن صناعة المحتوى بالذكاء الاصطناعي؟',
            answer:
              'يساعد الذكاء الاصطناعي على هيكلة المحتوى وإعادة صياغته وتكييفه، لكن الخبرة والأمثلة الحقيقية والمراجعة يجب أن تأتي من شركتك. المحتوى العام دون تجربة حقيقية لا يفيد القراء ولا محركات البحث كثيرا.',
          },
          {
            question: 'المقال أم الفيديو أولا؟',
            answer:
              'يكمل أحدهما الآخر: يُعثر على المقال عبر محركات البحث ويكون مرجعا، بينما يجذب الفيديو القصير الانتباه في وسائل التواصل. ويمكن لموضوع واحد أن يغذي الصيغتين.',
          },
        ],
      },
    },
  },
  {
    key: 'marketing-automation',
    opps: [162],
    category: 'automation',
    services: [122],
    tools: ['utm', 'whatsapp-link', 'conversion-rate'],
    kp: 'automation|automatisation|أتمتة|اتمتة',
    sources: [
      {
        title: 'CNDP — Prospection électronique et consentement (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
      {
        title: 'WhatsApp Business Platform — Documentation',
        url: 'https://developers.facebook.com/docs/whatsapp',
      },
      {
        title: 'Google Analytics 4 — Aide (événements et conversions)',
        url: 'https://support.google.com/analytics/',
      },
    ],
    loc: {
      fr: {
        title: 'Outils de marketing automation : comparer et bien démarrer',
        slug: 'outils-marketing-automation-guide',
        keyword: 'outil marketing automation',
        seoTitle: 'Outils de marketing automation : comparer et démarrer',
        seoDescription:
          'Scénarios prioritaires, critères de choix d’un outil, CRM, e-mail, WhatsApp, consentement et mesure : comment choisir et lancer le marketing automation dans une PME.',
        excerpt:
          'Le marketing automation ne sert pas à envoyer plus d’e-mails, mais à répondre au bon moment sans oublier personne. Voici comment choisir un outil et lancer vos premiers scénarios.',
        body: `
Le marketing automation consiste à déclencher automatiquement des actions marketing et commerciales — e-mails, messages, tâches, notifications — en fonction du comportement d’un contact : demande de devis, panier abandonné, inscription, absence de réponse. Pour bien démarrer, commencez par deux ou trois scénarios à fort impact, puis choisissez l’outil qui les gère simplement, en lien avec votre CRM.

## 1. Commencer par les scénarios, pas par l’outil

Les scénarios les plus rentables pour une PME :

- **Réponse immédiate à une demande** : accusé de réception, prochaine étape, notification au commercial.
- **Relance des devis** : rappel automatique si aucun retour après quelques jours.
- **Panier abandonné** : rappel par e-mail ou message, pour les boutiques en ligne.
- **Bienvenue** : série de messages qui présente votre offre à un nouvel inscrit.
- **Réactivation** : message aux clients inactifs depuis plusieurs mois.

Écrivez chaque scénario sous forme de règle : « si … alors … après … ».

## 2. Les critères de choix d’un outil

- **Intégration** avec votre site, votre boutique et votre CRM.
- **Canaux** : e-mail, SMS, WhatsApp, notifications internes.
- **Langues** : gestion du français, de l’arabe (affichage de droite à gauche) et de l’anglais.
- **Simplicité** : un éditeur de scénarios que votre équipe peut maîtriser.
- **Données** : hébergement, sécurité, export possible, conformité.
- **Coût total** : abonnement selon le nombre de contacts, messages et utilisateurs.

## 3. Les grandes familles d’outils

- **Suites CRM + automation** : centralisent contacts, pipeline et scénarios ; adaptées au B2B.
- **Outils d’e-mail marketing** avec automatisations : adaptés aux newsletters et à l’e-commerce.
- **Automatisations e-commerce** intégrées aux plateformes (Shopify, WooCommerce).
- **Outils de connexion** entre applications pour relier formulaires, tableurs et CRM.
- **Plateforme WhatsApp Business** via un fournisseur agréé pour les messages à grande échelle.

## 4. Respecter le consentement

L’envoi de messages commerciaux électroniques suppose un consentement préalable, sauf exceptions encadrées, et la loi 09-08 impose d’informer les personnes et de permettre la désinscription. Conservez la preuve du consentement, proposez un lien de désabonnement dans chaque message et n’importez pas de fichiers achetés.

## 5. Mesurer et améliorer

Suivez pour chaque scénario : taux d’ouverture ou de lecture, taux de clic, réponses, conversions (rendez-vous, ventes) et désinscriptions. Taguez les liens avec des UTM pour voir les visites générées dans Google Analytics. Améliorez un élément à la fois : délai, objet, message, appel à l’action.

## Exemple pratique

Une école de formation à Rabat reçoit des demandes d’information par formulaire et WhatsApp. Scénarios : réponse immédiate avec la brochure et un lien de prise de rendez-vous, notification au conseiller, relance à trois jours si aucun rendez-vous, message de rappel la veille de la séance d’information. Résultat suivi : taux de demandes transformées en rendez-vous puis en inscriptions.

## Erreurs fréquentes

- Choisir un outil complexe avant d’avoir défini les scénarios.
- Automatiser des messages impersonnels qui ressemblent à du spam.
- Envoyer des messages sans consentement ni lien de désinscription.
- Oublier de vérifier les scénarios après une modification du site ou du formulaire.
- Ne pas relier l’automation au CRM, ce qui crée des doublons et des oublis.
`,
        faqs: [
          {
            question: 'Le marketing automation est-il adapté aux petites entreprises ?',
            answer:
              'Oui, à condition de commencer petit : une réponse automatique aux demandes et une relance des devis suffisent souvent à faire gagner du temps et des clients.',
          },
          {
            question: 'Peut-on automatiser des messages WhatsApp ?',
            answer:
              'Oui, via la plateforme WhatsApp Business et un fournisseur agréé, avec des modèles de messages validés et le consentement des destinataires.',
          },
          {
            question: 'Faut-il un CRM pour faire du marketing automation ?',
            answer:
              'Ce n’est pas obligatoire pour des scénarios simples, mais relier l’automation à un CRM évite les doublons, donne une vision complète de chaque contact et permet de mesurer les ventes réellement générées.',
          },
        ],
      },
      en: {
        title: 'Marketing automation tools: how to compare and get started',
        slug: 'marketing-automation-tools-guide',
        keyword: 'marketing automation tools',
        seoTitle: 'Marketing automation tools: how to compare and start',
        seoDescription:
          'Priority workflows, tool selection criteria, CRM, email, WhatsApp, consent and measurement: how to choose and launch marketing automation in an SME.',
        excerpt:
          'Marketing automation is not about sending more emails but about responding at the right time without forgetting anyone. Here is how to choose a tool and launch your first workflows.',
        body: `
Marketing automation means automatically triggering marketing and sales actions — emails, messages, tasks, notifications — based on a contact’s behaviour: a quote request, an abandoned cart, a sign-up, no reply. To start well, begin with two or three high-impact workflows, then choose the tool that handles them simply, connected to your CRM.

## 1. Start with workflows, not the tool

The most profitable workflows for an SME:

- **Instant reply to an enquiry**: acknowledgement, next step, notification to the salesperson.
- **Quote follow-up**: automatic reminder if no reply after a few days.
- **Abandoned cart**: email or message reminder for online stores.
- **Welcome**: a series introducing your offer to new subscribers.
- **Reactivation**: a message to customers inactive for several months.

Write each workflow as a rule: “if … then … after …”.

## 2. Tool selection criteria

- **Integration** with your website, store and CRM.
- **Channels**: email, SMS, WhatsApp, internal notifications.
- **Languages**: French, Arabic (right-to-left display) and English.
- **Ease of use**: a workflow editor your team can master.
- **Data**: hosting, security, export, compliance.
- **Total cost**: subscription by contacts, messages and users.

## 3. Main tool families

- **CRM + automation suites**: centralise contacts, pipeline and workflows; suited to B2B.
- **Email marketing tools** with automations: suited to newsletters and e-commerce.
- **E-commerce automations** built into platforms (Shopify, WooCommerce).
- **App connectors** linking forms, spreadsheets and CRM.
- **WhatsApp Business Platform** via an approved provider for messaging at scale.

## 4. Respect consent

Sending electronic commercial messages requires prior consent, with regulated exceptions, and Law 09-08 requires informing people and allowing them to unsubscribe. Keep proof of consent, include an unsubscribe link in every message and never import purchased lists.

## 5. Measure and improve

For each workflow, track open or read rate, click rate, replies, conversions (meetings, sales) and unsubscribes. Tag links with UTMs to see visits in Google Analytics. Improve one element at a time: delay, subject, message, call to action.

## Practical example

A training school in Rabat receives information requests by form and WhatsApp. Workflows: instant reply with the brochure and a booking link, notification to the advisor, a reminder after three days if no meeting is booked, a reminder the day before the information session. KPI: share of requests turning into meetings, then enrolments.

## Common mistakes

- Choosing a complex tool before defining workflows.
- Automating impersonal messages that look like spam.
- Sending messages without consent or an unsubscribe link.
- Not re-checking workflows after changing the site or form.
- Not connecting automation to the CRM, creating duplicates and gaps.
`,
        faqs: [
          {
            question: 'Is marketing automation suitable for small businesses?',
            answer:
              'Yes, if you start small: an automatic reply to enquiries and quote follow-ups often save time and win customers.',
          },
          {
            question: 'Can WhatsApp messages be automated?',
            answer:
              'Yes, through the WhatsApp Business Platform and an approved provider, with approved message templates and recipients’ consent.',
          },
          {
            question: 'Do I need a CRM for marketing automation?',
            answer:
              'Not for simple workflows, but connecting automation to a CRM avoids duplicates, gives a full view of each contact and shows the sales actually generated.',
          },
        ],
      },
      ar: {
        title: 'أدوات أتمتة التسويق: كيف تقارن بينها وتبدأ بشكل صحيح',
        slug: 'ادوات-اتمتة-التسويق',
        keyword: 'أتمتة التسويق',
        seoTitle: 'أدوات أتمتة التسويق: كيف تقارن بينها وتبدأ',
        seoDescription:
          'السيناريوهات ذات الأولوية ومعايير اختيار الأداة ونظام CRM والبريد وواتساب والموافقة والقياس: كيف تختار أتمتة التسويق وتطلقها في مقاولتك.',
        excerpt:
          'لا تهدف أتمتة التسويق إلى إرسال رسائل أكثر، بل إلى الرد في الوقت المناسب دون نسيان أحد. إليك كيف تختار أداة وتطلق أول سيناريوهاتك.',
        body: `
تعني أتمتة التسويق إطلاق إجراءات تسويقية وتجارية تلقائيا — رسائل بريدية ورسائل نصية ومهام وإشعارات — حسب سلوك جهة الاتصال: طلب عرض سعر، أو سلة متروكة، أو تسجيل، أو غياب الرد. للبداية الجيدة، انطلق من سيناريوهين أو ثلاثة ذات أثر كبير، ثم اختر الأداة التي تديرها ببساطة مع ربطها بنظام CRM.

## 1. ابدأ بالسيناريوهات لا بالأداة

أكثر السيناريوهات مردودية للمقاولة الصغيرة والمتوسطة:

- **الرد الفوري على الطلب**: إشعار بالاستلام والخطوة الموالية وتنبيه للتجاري.
- **متابعة عروض الأسعار**: تذكير تلقائي إذا لم يرد العميل بعد بضعة أيام.
- **السلة المتروكة**: تذكير بالبريد أو برسالة للمتاجر الإلكترونية.
- **الترحيب**: سلسلة رسائل تقدم عرضك للمسجل الجديد.
- **إعادة التنشيط**: رسالة للعملاء غير النشطين منذ عدة أشهر.

اكتب كل سيناريو في شكل قاعدة: «إذا … فإن … بعد …».

## 2. معايير اختيار الأداة

- **الربط** مع موقعك ومتجرك ونظام CRM.
- **القنوات**: البريد الإلكتروني والرسائل النصية وواتساب والإشعارات الداخلية.
- **اللغات**: الفرنسية والعربية (العرض من اليمين إلى اليسار) والإنجليزية.
- **سهولة الاستعمال**: محرر سيناريوهات يتقنه فريقك.
- **البيانات**: الاستضافة والأمان وإمكانية التصدير والامتثال.
- **التكلفة الإجمالية**: الاشتراك حسب عدد جهات الاتصال والرسائل والمستعملين.

## 3. العائلات الكبرى للأدوات

- **أنظمة CRM مع الأتمتة**: تجمع جهات الاتصال ومسار البيع والسيناريوهات، وتناسب B2B.
- **أدوات التسويق عبر البريد** مع الأتمتة: تناسب النشرات والتجارة الإلكترونية.
- **أتمتة التجارة الإلكترونية** المدمجة في المنصات (Shopify وWooCommerce).
- **أدوات الربط** بين التطبيقات لربط النماذج والجداول ونظام CRM.
- **منصة WhatsApp Business** عبر مزود معتمد للرسائل على نطاق واسع.

## 4. احترم الموافقة

يتطلب إرسال الرسائل التجارية الإلكترونية موافقة مسبقة مع استثناءات مؤطرة، ويفرض القانون 09-08 إخبار الأشخاص وتمكينهم من إلغاء الاشتراك. احتفظ بإثبات الموافقة، وضع رابط إلغاء الاشتراك في كل رسالة، ولا تستورد لوائح مشتراة.

## 5. قِس وحسّن

تابع لكل سيناريو: نسبة الفتح أو القراءة، ونسبة النقر، والردود، والتحويلات (المواعيد والمبيعات)، وإلغاءات الاشتراك. وأضف UTM إلى الروابط لرؤية الزيارات في Google Analytics. وحسّن عنصرا واحدا في كل مرة: المهلة أو الموضوع أو الرسالة أو الدعوة للعمل.

## مثال عملي

مدرسة تكوين في الرباط تتلقى طلبات معلومات عبر النموذج وواتساب. السيناريوهات: رد فوري مع الكتيب ورابط حجز موعد، وتنبيه للمستشار، وتذكير بعد ثلاثة أيام إذا لم يُحجز موعد، ورسالة تذكير قبل يوم من جلسة الإخبار. والنتيجة المتابَعة: نسبة الطلبات التي تتحول إلى مواعيد ثم إلى تسجيلات.

## أخطاء شائعة

- اختيار أداة معقدة قبل تحديد السيناريوهات.
- أتمتة رسائل جافة تشبه الرسائل المزعجة.
- الإرسال دون موافقة أو رابط لإلغاء الاشتراك.
- عدم مراجعة السيناريوهات بعد تعديل الموقع أو النموذج.
- عدم ربط الأتمتة بنظام CRM مما يخلق تكرارا وإغفالا.
`,
        faqs: [
          {
            question: 'هل تناسب أتمتة التسويق المقاولات الصغيرة؟',
            answer:
              'نعم، شرط البدء بشكل محدود: رد تلقائي على الطلبات ومتابعة عروض الأسعار يكفيان غالبا لربح الوقت والعملاء.',
          },
          {
            question: 'هل يمكن أتمتة رسائل واتساب؟',
            answer:
              'نعم، عبر منصة WhatsApp Business ومزود معتمد، باستعمال قوالب رسائل مصادق عليها وموافقة المستقبلين.',
          },
          {
            question: 'هل يلزم نظام CRM لأتمتة التسويق؟',
            answer:
              'ليس للسيناريوهات البسيطة، لكن ربط الأتمتة بنظام CRM يتفادى التكرار ويعطي رؤية كاملة لكل جهة اتصال ويبين المبيعات المحققة فعلا.',
          },
        ],
      },
    },
  },
  {
    key: 'generation-leads',
    opps: [131],
    category: 'leads',
    services: [121],
    tools: ['cpa-target', 'ads-budget', 'conversion-rate', 'utm'],
    kp: 'lead|prospect|génération de|acquisition client|عملاء محتملين',
    sources: [
      {
        title: 'Google Ads — Aide (suivi des conversions et conversions hors ligne)',
        url: 'https://support.google.com/google-ads/',
      },
      {
        title: 'LinkedIn Marketing Solutions — Lead Gen Forms',
        url: 'https://business.linkedin.com/marketing-solutions',
      },
      {
        title: 'CNDP — Prospection et données personnelles (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
    ],
    loc: {
      fr: {
        title: 'Génération de leads : les méthodes qui fonctionnent en B2B',
        slug: 'generation-leads-methodes-b2b',
        keyword: 'génération de leads',
        seoTitle: 'Génération de leads B2B : les méthodes qui fonctionnent',
        seoDescription:
          'Offre, ciblage, canaux, pages de conversion, qualification, CRM et suivi jusqu’à la signature : les méthodes de génération de leads B2B qui produisent des clients.',
        excerpt:
          'Générer des leads est facile ; générer des leads qui deviennent des clients l’est beaucoup moins. Voici un système complet, de la cible à la signature.',
        body: `
La génération de leads B2B consiste à attirer des entreprises qui ont un besoin réel, obtenir leurs coordonnées avec leur accord, les qualifier, puis les accompagner jusqu’à la signature. Un système efficace relie cinq briques : une cible précise, une offre d’entrée claire, des canaux adaptés, une conversion sans friction et un suivi commercial outillé par un CRM. Juger la génération de leads au seul coût par lead est l’erreur la plus coûteuse.

## 1. Définir le client idéal

Décrivez précisément les entreprises que vous voulez : secteur, taille, zone, maturité, problème déclencheur, et les fonctions qui décident (direction, achats, technique). Cette description sert à cibler les campagnes, rédiger les messages et qualifier les demandes.

## 2. Créer une offre d’entrée

Un « contactez-nous » attire peu. Proposez une première étape utile et concrète : diagnostic, audit, estimation chiffrée, démonstration, échantillon, guide pratique. Elle doit apporter de la valeur même si le prospect ne signe pas tout de suite.

## 3. Choisir les canaux selon l’intention

- **Intention forte** : Google Ads et SEO sur les requêtes de recherche de prestataires (« fournisseur », « agence », « prix », « devis »).
- **Ciblage par fonction** : LinkedIn Ads et contenus des dirigeants.
- **Relation** : salons, événements, partenariats, recommandations.
- **Prospection directe** : e-mail et téléphone ciblés, dans le respect de la loi 09-08.
- **Contenu** : guides, comparatifs et outils qui attirent les décideurs en phase de recherche.

## 4. Convertir sans friction

- Page de destination dédiée à chaque offre, avec bénéfices, preuves vérifiables et réponses aux objections.
- Formulaire court, avec deux ou trois questions de qualification (taille, délai, besoin).
- Alternatives : téléphone, WhatsApp, prise de rendez-vous en ligne.
- Réponse rapide : la probabilité de contact diminue nettement quand on tarde à rappeler.

## 5. Qualifier et suivre

Chaque demande entre dans un CRM avec sa source, son score et son statut. Définissez ensemble, marketing et commerciaux, ce qu’est un lead qualifié (besoin, budget, délai, décideur). Mettez en place des relances planifiées, car beaucoup de ventes B2B se concluent après plusieurs échanges.

## 6. Mesurer jusqu’à la signature

Suivez par canal : nombre de leads, taux de qualification, rendez-vous, propositions, signatures, valeur des contrats et coût par client. Importez si possible les conversions hors ligne (rendez-vous, signatures) dans Google Ads ou LinkedIn pour que les plateformes optimisent sur la qualité, pas seulement sur le volume.

## Exemple pratique

Une société de nettoyage industriel à Tanger cible les usines de la zone franche. Offre d’entrée : visite et devis sous 48 heures. Canaux : Google Ads sur les requêtes de nettoyage industriel, LinkedIn auprès des responsables maintenance, partenariats avec des bureaux d’études. Formulaire : surface, fréquence, délai. Suivi : chaque demande est notée dans le CRM, relancée à J+2 et J+7, et les signatures sont importées dans Google Ads.

## Erreurs fréquentes

- Acheter des fichiers d’e-mails et prospecter sans consentement.
- Optimiser les campagnes sur le volume de formulaires sans regarder la qualification.
- Laisser les leads sans réponse pendant plusieurs jours.
- Ne pas définir avec les commerciaux ce qu’est un bon lead.
- Arrêter le suivi après une seule relance.
`,
        faqs: [
          {
            question: 'Qu’est-ce qu’un lead qualifié ?',
            answer:
              'C’est un contact qui correspond à votre cible et présente un besoin réel, un budget plausible, un délai et un interlocuteur capable de décider ou d’influencer la décision. La définition doit être partagée entre marketing et commerciaux.',
          },
          {
            question: 'Quel est le meilleur canal de génération de leads B2B ?',
            answer:
              'Les requêtes à forte intention sur Google (Ads et SEO) donnent souvent les leads les plus mûrs ; LinkedIn permet de cibler les fonctions décisionnaires. Le meilleur mix dépend de votre cible et se mesure jusqu’à la signature.',
          },
          {
            question: 'Combien coûte un lead B2B ?',
            answer:
              'Il n’existe pas de prix standard : il dépend du secteur, de la concurrence et de la qualité visée. Calculez plutôt le coût par lead acceptable à partir de la valeur d’un client, de votre marge et de votre taux de signature.',
          },
        ],
      },
      en: {
        title: 'Lead generation in marketing: methods that work for B2B',
        slug: 'lead-generation-in-marketing',
        keyword: 'lead generation in marketing',
        seoTitle: 'Lead generation in marketing: B2B methods that work',
        seoDescription:
          'Offer, targeting, channels, conversion pages, qualification, CRM and follow-up to signature: B2B lead generation methods that turn enquiries into clients.',
        excerpt:
          'Generating leads is easy; generating leads that become clients is much harder. Here is a complete system, from target to signature.',
        body: `
B2B lead generation means attracting companies with a real need, obtaining their details with consent, qualifying them, then guiding them to signature. An effective system links five blocks: a precise target, a clear entry offer, suitable channels, frictionless conversion and sales follow-up equipped with a CRM. Judging lead generation on cost per lead alone is the most expensive mistake.

## 1. Define the ideal client

Describe exactly the companies you want: industry, size, area, maturity, trigger problem, and the functions that decide (management, procurement, technical). This description drives campaign targeting, messaging and qualification.

## 2. Create an entry offer

A “contact us” attracts little. Offer a useful, concrete first step: diagnosis, audit, costed estimate, demo, sample, practical guide. It must deliver value even if the prospect does not sign straight away.

## 3. Choose channels by intent

- **High intent**: Google Ads and SEO on supplier-search queries (“supplier”, “agency”, “price”, “quote”).
- **Job-function targeting**: LinkedIn Ads and executive content.
- **Relationships**: trade shows, events, partnerships, referrals.
- **Direct outreach**: targeted email and phone, in line with Law 09-08.
- **Content**: guides, comparisons and tools that attract decision-makers while they research.

## 4. Convert without friction

- A dedicated landing page per offer, with benefits, verifiable proof and answers to objections.
- A short form with two or three qualifying questions (size, timeline, need).
- Alternatives: phone, WhatsApp, online booking.
- Fast response: the chance of reaching a lead drops sharply when callbacks are delayed.

## 5. Qualify and follow up

Every enquiry enters a CRM with its source, score and status. Agree between marketing and sales on what a qualified lead is (need, budget, timeline, decision-maker). Set scheduled follow-ups, as many B2B sales close after several exchanges.

## 6. Measure to signature

Track by channel: leads, qualification rate, meetings, proposals, signatures, contract value and cost per client. Where possible, import offline conversions (meetings, signatures) into Google Ads or LinkedIn so platforms optimise for quality, not just volume.

## Practical example

An industrial cleaning company in Tangier targets factories in the free zone. Entry offer: site visit and quote within 48 hours. Channels: Google Ads on industrial-cleaning queries, LinkedIn aimed at maintenance managers, partnerships with engineering firms. Form: surface, frequency, timeline. Follow-up: each enquiry is scored in the CRM, followed up on day 2 and day 7, and signatures are imported into Google Ads.

## Common mistakes

- Buying email lists and prospecting without consent.
- Optimising campaigns for form volume without checking qualification.
- Leaving leads unanswered for days.
- Not agreeing with sales on what a good lead is.
- Stopping after a single follow-up.
`,
        faqs: [
          {
            question: 'What is a qualified lead?',
            answer:
              'A contact that fits your target and has a real need, a plausible budget, a timeline and someone able to decide or influence the decision. Marketing and sales must share the definition.',
          },
          {
            question: 'What is the best B2B lead generation channel?',
            answer:
              'High-intent Google queries (Ads and SEO) often deliver the most mature leads; LinkedIn targets decision-making roles. The best mix depends on your target and is measured through to signature.',
          },
          {
            question: 'How much does a B2B lead cost?',
            answer:
              'There is no standard price: it depends on industry, competition and target quality. Instead, calculate your acceptable cost per lead from client value, margin and close rate.',
          },
        ],
      },
      ar: {
        title: 'توليد العملاء المحتملين: مناهج ناجحة في التسويق بين الشركات',
        slug: 'توليد-العملاء-المحتملين-b2b',
        keyword: 'توليد العملاء المحتملين',
        seoTitle: 'توليد العملاء المحتملين B2B: المناهج الناجحة',
        seoDescription:
          'العرض والاستهداف والقنوات وصفحات التحويل والتأهيل ونظام CRM والمتابعة حتى التوقيع: مناهج توليد العملاء المحتملين بين الشركات التي تتحول إلى عقود.',
        excerpt:
          'توليد العملاء المحتملين سهل، أما توليد عملاء يتحولون إلى زبائن فأصعب بكثير. إليك نظاما كاملا من الاستهداف إلى التوقيع.',
        body: `
يعني توليد العملاء المحتملين في B2B جذب شركات لها حاجة حقيقية، والحصول على معلوماتها بموافقتها، وتأهيلها، ثم مرافقتها حتى التوقيع. يربط النظام الفعال خمس لبنات: جمهور دقيق، وعرض أولي واضح، وقنوات مناسبة، وتحويل دون عوائق، ومتابعة تجارية مدعومة بنظام CRM. والحكم على توليد العملاء بتكلفة العميل المحتمل وحدها هو الخطأ الأكثر كلفة.

## 1. حدد العميل المثالي

صف بدقة الشركات التي تريدها: القطاع والحجم والمنطقة ودرجة النضج والمشكل المحفز، والوظائف التي تقرر (الإدارة والمشتريات والتقنيون). يفيد هذا الوصف في استهداف الحملات وكتابة الرسائل وتأهيل الطلبات.

## 2. أنشئ عرضا أوليا

عبارة «اتصلوا بنا» لا تجذب كثيرا. اقترح خطوة أولى مفيدة وملموسة: تشخيص أو تدقيق أو تقدير مرقم أو عرض توضيحي أو عينة أو دليل عملي. يجب أن تقدم قيمة حتى لو لم يوقع العميل فورا.

## 3. اختر القنوات حسب النية

- **نية قوية**: إعلانات Google وSEO على عبارات البحث عن مقدمي الخدمات («مورد» و«وكالة» و«سعر» و«عرض سعر»).
- **الاستهداف حسب الوظيفة**: إعلانات لينكدإن ومحتوى المسيرين.
- **العلاقات**: المعارض والفعاليات والشراكات والتوصيات.
- **الاستقطاب المباشر**: بريد إلكتروني وهاتف موجهان مع احترام القانون 09-08.
- **المحتوى**: أدلة ومقارنات وأدوات تجذب أصحاب القرار أثناء بحثهم.

## 4. حوّل دون عوائق

- صفحة هبوط مخصصة لكل عرض، بالفوائد والأدلة القابلة للتحقق والأجوبة عن الاعتراضات.
- نموذج قصير بسؤالين أو ثلاثة للتأهيل (الحجم والأجل والحاجة).
- بدائل: الهاتف وواتساب وحجز موعد عبر الإنترنت.
- رد سريع: تتراجع فرص التواصل بوضوح كلما تأخر الاتصال.

## 5. أهّل وتابع

يدخل كل طلب إلى نظام CRM بمصدره ونقطته وحالته. اتفق مع الفريق التجاري على تعريف العميل المؤهل (الحاجة والميزانية والأجل وصاحب القرار)، وضع متابعات مبرمجة لأن كثيرا من صفقات B2B تُبرم بعد عدة اتصالات.

## 6. قِس حتى التوقيع

تابع حسب القناة: عدد العملاء المحتملين ونسبة التأهيل والمواعيد والعروض والتوقيعات وقيمة العقود وتكلفة العميل. واستورد إن أمكن التحويلات غير الرقمية (المواعيد والتوقيعات) إلى إعلانات Google أو لينكدإن حتى تحسّن المنصات حسب الجودة لا الحجم فقط.

## مثال عملي

شركة تنظيف صناعي في طنجة تستهدف مصانع المنطقة الحرة. العرض الأولي: زيارة وعرض سعر خلال 48 ساعة. القنوات: إعلانات Google على عبارات التنظيف الصناعي، ولينكدإن لمسؤولي الصيانة، وشراكات مع مكاتب الدراسات. النموذج: المساحة والتردد والأجل. المتابعة: يُقيَّم كل طلب في نظام CRM، ويُتابع بعد يومين ثم بعد أسبوع، وتُستورد التوقيعات إلى إعلانات Google.

## أخطاء شائعة

- شراء لوائح بريدية والاستقطاب دون موافقة.
- تحسين الحملات حسب عدد النماذج دون النظر إلى التأهيل.
- ترك العملاء المحتملين دون رد لعدة أيام.
- عدم الاتفاق مع الفريق التجاري على تعريف العميل الجيد.
- التوقف بعد متابعة واحدة.
`,
        faqs: [
          {
            question: 'ما هو العميل المحتمل المؤهل؟',
            answer:
              'هو جهة اتصال تطابق جمهورك ولها حاجة حقيقية وميزانية معقولة وأجل ومحاور قادر على القرار أو التأثير فيه، ويجب أن يتقاسم التسويق والفريق التجاري هذا التعريف.',
          },
          {
            question: 'ما هي أفضل قناة لتوليد العملاء في B2B؟',
            answer:
              'غالبا ما تعطي العبارات ذات النية القوية على Google (الإعلانات وSEO) أكثر العملاء نضجا، بينما يتيح لينكدإن استهداف وظائف القرار. ويتوقف المزيج الأفضل على جمهورك ويُقاس حتى التوقيع.',
          },
          {
            question: 'كم تبلغ تكلفة العميل المحتمل في B2B؟',
            answer:
              'لا يوجد سعر معياري، فهي تتوقف على القطاع والمنافسة والجودة المستهدفة. احسب بدلا من ذلك التكلفة المقبولة انطلاقا من قيمة العميل وهامشك ونسبة التوقيع.',
          },
        ],
      },
    },
  },
]
