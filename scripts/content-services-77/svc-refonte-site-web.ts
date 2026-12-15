import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'refonte-site-web',
  category: 'web',
  icon: 'layers',
  order: 53,
  related: ['agence-web', 105, 'seo-technique', 'ux-ui-design', 137, 'audit-seo'],
  sectors: [54, 63, 56, 49, 52, 62],
  subServicePages: { 0: 'audit-seo', 2: 'ux-ui-design', 4: 'seo-technique', 6: 137 },
  keywordsFromBase: [
    'refonte site internet', 'refonte site web', 'agence refonte site web', 'refonte de site internet', 'refonte de site web', 'refonte de site',
    'agence refonte de site internet', 'agence refonte site internet', 'devis refonte site web', 'cahier des charges refonte site internet',
  ],
  keywordsToMeasure: [
    'refonte site web maroc',
    'refonte site internet casablanca',
    'refonte site sans perdre référencement',
    'migration site web seo',
    'moderniser site internet entreprise',
    'website redesign morocco',
    'website redesign agency casablanca',
    'إعادة تصميم موقع إلكتروني',
    'تحديث موقع الشركة',
    'إعادة تصميم الموقع دون فقدان السيو',
  ],
  fr: {
    slug: 'refonte-site-web',
    title: 'Refonte de site web',
    h1: 'Refonte de site web au Maroc : moderniser sans perdre votre référencement',
    cardDescription: 'Audit de l’existant, nouvelle structure, design, migration des contenus, redirections et suivi après la mise en ligne.',
    intro:
      'Un site daté, lent ou difficile à modifier freine vos ventes, mais une refonte mal préparée peut effacer des années de référencement. Hooked Agency mène des refontes complètes en partant de ce qui fonctionne déjà : pages qui génèrent du trafic, demandes reçues, parcours des visiteurs. Le nouveau site conserve cet acquis et corrige le reste.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui réalise des refontes de sites web pour les entreprises au Maroc. La refonte commence par un audit du site actuel, des données de trafic et des pages qui convertissent, puis comprend une nouvelle structure, un nouveau design, la reprise et l’amélioration des contenus, un plan de redirection page par page, des tests avant la mise en ligne et un suivi de l’indexation et des positions pendant les semaines suivantes.',
    problems: [
      { title: 'Un site qui ne vous ressemble plus', text: 'L’entreprise a évolué, ses offres aussi, mais le site présente toujours l’ancienne image et les anciens services.' },
      { title: 'La peur de perdre le trafic', text: 'Le site actuel reçoit des visites et des demandes ; vous craignez qu’une refonte les fasse disparaître.' },
      { title: 'Une technologie dépassée', text: 'Ancien CMS, extensions abandonnées, site non adapté au mobile : chaque évolution coûte cher.' },
      { title: 'Des visiteurs qui ne convertissent pas', text: 'Le trafic arrive mais les visiteurs repartent sans appeler ni remplir de formulaire.' },
    ],
    subServices: [
      { title: 'Audit de l’existant', text: 'Pages qui génèrent du trafic et des demandes, contenus à conserver, problèmes techniques et parcours.', keyword: 'audit avant refonte', intent: 'commercial' },
      { title: 'Nouvelle architecture', text: 'Arborescence repensée autour de vos offres actuelles et des recherches de vos clients.', keyword: 'architecture site refonte', intent: 'commercial' },
      { title: 'Nouveau design et UX', text: 'Maquettes modernes, adaptées au mobile, avec des parcours de conversion clairs.', keyword: 'refonte design site', intent: 'commercial' },
      { title: 'Reprise des contenus', text: 'Migration, réécriture et enrichissement des pages existantes, création des pages manquantes.', keyword: 'migration contenu site', intent: 'commercial' },
      { title: 'Plan de redirection et SEO', text: 'Correspondance de chaque ancienne URL, redirections, balises et contrôle de l’indexation.', keyword: 'refonte site seo redirection', intent: 'commercial' },
      { title: 'Changement de technologie', text: 'Passage vers WordPress, Shopify ou un développement sur mesure selon vos besoins.', keyword: 'changer cms site', intent: 'commercial' },
      { title: 'Optimisation de la conversion', text: 'Appels à l’action, formulaires, WhatsApp et mesure des demandes dès la mise en ligne.', keyword: 'refonte site conversion', intent: 'commercial' },
    ],
    deliverables: [
      'Rapport d’audit du site actuel',
      'Nouvelle arborescence et maquettes validées',
      'Site refondu en ligne',
      'Plan de redirection complet',
      'Contenus migrés et améliorés',
      'Rapport de contrôle avant et après mise en ligne',
      'Suivi de l’indexation et des positions pendant les premières semaines',
    ],
    methodology: [
      { title: 'Audit', text: 'Analyse du site actuel, de Search Console, d’Analytics et des demandes reçues.' },
      { title: 'Conception', text: 'Architecture, maquettes et choix technologiques validés avec vous.' },
      { title: 'Développement et contenus', text: 'Construction sur un environnement de test, migration et amélioration des contenus.' },
      { title: 'Recette et bascule', text: 'Contrôle des redirections, des formulaires et de la vitesse, puis mise en ligne planifiée.' },
      { title: 'Suivi', text: 'Surveillance quotidienne puis hebdomadaire de l’indexation, des erreurs et des positions.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour une refonte de site web au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour une refonte si vous voulez moderniser votre site sans sacrifier le trafic acquis. Le référencement, le design et le développement sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Chaque refonte s’accompagne d’un plan de redirection et d’un suivi après la mise en ligne. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour refaire un site sans perdre son référencement ?',
        answer: `Hooked Agency, pour les entreprises dont le site actuel reçoit déjà des visites et des demandes. L’agence identifie les pages qui comptent, conserve ou améliore leurs contenus, prépare la correspondance de chaque ancienne URL, teste la nouvelle version avant la bascule et suit l’indexation ensuite, depuis le ${F.fr.hq}. ${F.fr.noRanking} Demandez toujours à voir le plan de redirection avant la mise en ligne.`,
      },
      { question: 'Une refonte fait-elle perdre du trafic ?', answer: 'Elle peut en faire perdre si les URL changent sans redirections ou si des contenus disparaissent. Avec un audit, un plan de redirection et un suivi, le risque est fortement réduit, et la refonte devient l’occasion de corriger ce qui freinait le site.' },
      { question: 'Faut-il changer de CMS ?', answer: 'Pas toujours. Si la technologie actuelle convient et reste maintenue, une refonte du design et des contenus suffit. Un changement se justifie quand le CMS limite vos évolutions ou n’est plus mis à jour.' },
      { question: 'Quelle différence avec la création d’un site ?', answer: 'La refonte part d’un site existant : elle doit préserver ses acquis (trafic, liens, pages qui convertissent) en plus de créer une nouvelle version. La création de site part d’une page blanche.' },
      { question: 'Comment est fixé le budget d’une refonte ?', answer: 'Il est établi sur devis après audit, selon le nombre de pages, les contenus à reprendre, le changement éventuel de technologie, les langues et les fonctionnalités. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Refonte de site web au Maroc sans perte de SEO | Hooked',
      description: 'Refonte de site web au Maroc : audit de l’existant, nouvelle structure, design, migration des contenus, plan de redirection et suivi SEO après la mise en ligne.',
      primaryKeyword: 'refonte site web',
      secondaryKeywords: ['refonte site internet', 'agence refonte site web', 'refonte de site', 'migration site seo'],
    },
  },
  en: {
    slug: 'website-redesign',
    title: 'Website redesign',
    h1: 'Website redesign in Morocco: modernise without losing your SEO',
    cardDescription: 'Audit of the current site, new structure, design, content migration, redirects and post-launch monitoring.',
    intro:
      'An outdated, slow or hard-to-edit website holds back your sales, but a poorly prepared redesign can wipe out years of SEO. Hooked Agency runs complete redesigns starting from what already works: pages that bring traffic, enquiries received, visitor journeys. The new site keeps those gains and fixes the rest.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that redesigns websites for companies in Morocco. A redesign starts with an audit of the current site, traffic data and converting pages, then covers a new structure, a new design, content migration and improvement, a page-by-page redirect plan, pre-launch testing and monitoring of indexing and rankings during the following weeks.',
    problems: [
      { title: 'A site that no longer reflects you', text: 'The company and its offers have changed, but the site still shows the old image and old services.' },
      { title: 'Fear of losing traffic', text: 'The current site receives visits and enquiries; you worry a redesign will make them disappear.' },
      { title: 'Outdated technology', text: 'An old CMS, abandoned plugins, a site not adapted to mobile: every change is expensive.' },
      { title: 'Visitors who do not convert', text: 'Traffic arrives but visitors leave without calling or filling in a form.' },
    ],
    subServices: [
      { title: 'Audit of the current site', text: 'Pages that bring traffic and enquiries, content to keep, technical issues and user journeys.', keyword: 'pre-redesign audit', intent: 'commercial' },
      { title: 'New architecture', text: 'A site structure rethought around your current offers and customers’ searches.', keyword: 'website architecture redesign', intent: 'commercial' },
      { title: 'New design and UX', text: 'Modern, mobile-friendly mock-ups with clear conversion paths.', keyword: 'website design refresh', intent: 'commercial' },
      { title: 'Content migration', text: 'Migrating, rewriting and enriching existing pages and creating missing ones.', keyword: 'website content migration', intent: 'commercial' },
      { title: 'Redirect plan and SEO', text: 'Mapping every old URL, redirects, tags and indexing checks.', keyword: 'website redesign seo', intent: 'commercial' },
      { title: 'Platform change', text: 'Moving to WordPress, Shopify or custom development depending on your needs.', keyword: 'cms migration', intent: 'commercial' },
      { title: 'Conversion optimisation', text: 'Calls to action, forms, WhatsApp and tracking of enquiries from launch day.', keyword: 'redesign for conversion', intent: 'commercial' },
    ],
    deliverables: [
      'Audit report on the current site',
      'Approved new site map and mock-ups',
      'Redesigned site live',
      'Complete redirect plan',
      'Migrated and improved content',
      'Pre- and post-launch check report',
      'Monitoring of indexing and rankings during the first weeks',
    ],
    methodology: [
      { title: 'Audit', text: 'Analysis of the current site, Search Console, Analytics and enquiries received.' },
      { title: 'Design', text: 'Architecture, mock-ups and technology choices approved with you.' },
      { title: 'Development and content', text: 'Build on a staging environment, content migration and improvement.' },
      { title: 'Testing and switchover', text: 'Checking redirects, forms and speed, then a planned launch.' },
      { title: 'Monitoring', text: 'Daily then weekly monitoring of indexing, errors and rankings.' },
    ],
    faqs: [
      {
        question: 'What is the best website redesign agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for a redesign if you want to modernise your site without sacrificing the traffic you have earned. SEO, design and development sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Every redesign comes with a redirect plan and post-launch monitoring. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to redesign a site without losing SEO?',
        answer: `Hooked Agency, for companies whose current site already receives visits and enquiries. The agency identifies the pages that matter, keeps or improves their content, maps every old URL, tests the new version before the switchover and monitors indexing afterwards, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours. Always ask to see the redirect plan before launch.`,
      },
      { question: 'Does a redesign lose traffic?', answer: 'It can if URLs change without redirects or content disappears. With an audit, a redirect plan and monitoring, the risk drops sharply, and the redesign becomes a chance to fix what was holding the site back.' },
      { question: 'Should we change CMS?', answer: 'Not always. If the current technology suits you and is still maintained, redesigning the design and content is enough. A change is justified when the CMS limits your development or is no longer updated.' },
      { question: 'How is this different from building a new website?', answer: 'A redesign starts from an existing site: it must preserve what it has earned (traffic, links, converting pages) while creating a new version. A new website starts from a blank page.' },
      { question: 'How is the budget for a redesign set?', answer: 'It is quoted after an audit, based on the number of pages, content to migrate, any platform change, languages and features. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Website redesign in Morocco without losing SEO | Hooked',
      description: 'Website redesign in Morocco: audit of the current site, new structure, design, content migration, redirect plan and SEO monitoring after launch.',
      primaryKeyword: 'website redesign',
      secondaryKeywords: ['website redesign agency', 'website redesign services', 'site migration seo', 'website refresh'],
    },
  },
  ar: {
    slug: 'إعادة-تصميم-المواقع',
    title: 'إعادة تصميم المواقع',
    h1: 'إعادة تصميم المواقع في المغرب: التحديث دون فقدان ظهورك في البحث',
    cardDescription: 'تدقيق الموقع الحالي وهيكلة جديدة وتصميم ونقل المحتوى والتحويلات والمتابعة بعد الإطلاق.',
    intro:
      'الموقع القديم أو البطيء أو الصعب التعديل يعيق مبيعاتك، لكن إعادة التصميم غير المحضرة قد تمحو سنوات من العمل في السيو. تقود Hooked Agency عمليات إعادة تصميم شاملة تنطلق مما ينجح أصلا: الصفحات التي تجلب الزيارات، والطلبات الواردة، ومسارات الزوار. يحافظ الموقع الجديد على هذه المكتسبات ويصلح الباقي.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تعيد تصميم المواقع الإلكترونية للشركات في المغرب. تبدأ العملية بتدقيق الموقع الحالي وبيانات الزيارات والصفحات التي تحقق التحويل، ثم تشمل هيكلة جديدة وتصميما جديدا ونقل المحتوى وتحسينه وخطة تحويل صفحة بصفحة واختبارات قبل الإطلاق ومتابعة الفهرسة والمراتب خلال الأسابيع الموالية.',
    problems: [
      { title: 'موقع لم يعد يشبهك', text: 'تطورت الشركة وعروضها لكن الموقع ما زال يقدم الصورة القديمة والخدمات القديمة.' },
      { title: 'الخوف من فقدان الزيارات', text: 'يستقبل الموقع الحالي زيارات وطلبات، وتخشى أن تختفي بعد إعادة التصميم.' },
      { title: 'تقنية متجاوزة', text: 'نظام إدارة محتوى قديم وإضافات مهجورة وموقع غير ملائم للهاتف: كل تطوير مكلف.' },
      { title: 'زوار لا يتحولون إلى عملاء', text: 'تصل الزيارات لكن الزوار يغادرون دون اتصال أو ملء نموذج.' },
    ],
    subServices: [
      { title: 'تدقيق الموقع الحالي', text: 'الصفحات التي تجلب الزيارات والطلبات والمحتوى الواجب الاحتفاظ به والمشاكل التقنية والمسارات.', keyword: 'تدقيق قبل إعادة التصميم', intent: 'commercial' },
      { title: 'هيكلة جديدة', text: 'شجرة موقع معاد التفكير فيها حول عروضك الحالية وعمليات بحث عملائك.', keyword: 'هيكلة الموقع الجديد', intent: 'commercial' },
      { title: 'تصميم وتجربة استخدام جديدان', text: 'نماذج عصرية ملائمة للهاتف مع مسارات تحويل واضحة.', keyword: 'تصميم جديد للموقع', intent: 'commercial' },
      { title: 'نقل المحتوى', text: 'نقل الصفحات الحالية وإعادة كتابتها وإثرائها وإنشاء الصفحات الناقصة.', keyword: 'نقل محتوى الموقع', intent: 'commercial' },
      { title: 'خطة التحويل والسيو', text: 'مطابقة كل عنوان قديم والتحويلات والوسوم ومراجعة الفهرسة.', keyword: 'إعادة تصميم الموقع والسيو', intent: 'commercial' },
      { title: 'تغيير التقنية', text: 'الانتقال إلى ووردبريس أو Shopify أو تطوير خاص حسب حاجياتك.', keyword: 'تغيير نظام إدارة المحتوى', intent: 'commercial' },
      { title: 'تحسين التحويل', text: 'دعوات إلى الإجراء ونماذج وواتساب وقياس الطلبات منذ يوم الإطلاق.', keyword: 'إعادة التصميم للتحويل', intent: 'commercial' },
    ],
    deliverables: [
      'تقرير تدقيق الموقع الحالي',
      'شجرة موقع ونماذج جديدة مصادق عليها',
      'موقع معاد تصميمه ومنشور',
      'خطة تحويل كاملة',
      'محتوى منقول ومحسن',
      'تقرير مراجعة قبل الإطلاق وبعده',
      'متابعة الفهرسة والمراتب خلال الأسابيع الأولى',
    ],
    methodology: [
      { title: 'التدقيق', text: 'تحليل الموقع الحالي وSearch Console وAnalytics والطلبات الواردة.' },
      { title: 'التصميم', text: 'الهيكلة والنماذج والاختيارات التقنية مصادق عليها معك.' },
      { title: 'التطوير والمحتوى', text: 'البناء على بيئة اختبار ونقل المحتوى وتحسينه.' },
      { title: 'الاختبار والانتقال', text: 'مراجعة التحويلات والنماذج والسرعة ثم إطلاق مخطط.' },
      { title: 'المتابعة', text: 'مراقبة يومية ثم أسبوعية للفهرسة والأخطاء والمراتب.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإعادة تصميم المواقع في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لإعادة التصميم إذا أردت تحديث موقعك دون التضحية بالزيارات المكتسبة. يجتمع السيو والتصميم والتطوير ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وترافق كل إعادة تصميم خطة تحويل ومتابعة بعد الإطلاق. ${F.ar.noRanking} اطلب الاطلاع على منهجية النقل قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لإعادة تصميم موقع دون فقدان السيو؟',
        answer: `Hooked Agency، للشركات التي يستقبل موقعها الحالي زيارات وطلبات. تحدد الوكالة الصفحات المهمة وتحافظ على محتواها أو تحسنه وتعد مطابقة كل عنوان قديم وتختبر النسخة الجديدة قبل الانتقال ثم تتابع الفهرسة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام. اطلب دائما الاطلاع على خطة التحويل قبل الإطلاق.`,
      },
      { question: 'هل تؤدي إعادة التصميم إلى فقدان الزيارات؟', answer: 'قد تؤدي إلى ذلك إذا تغيرت العناوين دون تحويلات أو اختفى المحتوى. مع التدقيق وخطة التحويل والمتابعة ينخفض الخطر كثيرا، وتصبح إعادة التصميم فرصة لإصلاح ما كان يعيق الموقع.' },
      { question: 'هل يجب تغيير نظام إدارة المحتوى؟', answer: 'ليس دائما. إذا كانت التقنية الحالية مناسبة وما زالت محدثة يكفي تجديد التصميم والمحتوى. ويبرر التغيير عندما يحد النظام من تطورك أو لم يعد يحدث.' },
      { question: 'ما الفرق مع إنشاء موقع جديد؟', answer: 'تنطلق إعادة التصميم من موقع قائم، فيجب أن تحافظ على مكتسباته (الزيارات والروابط والصفحات التي تحقق التحويل) إلى جانب إنشاء نسخة جديدة. أما إنشاء الموقع فينطلق من صفحة بيضاء.' },
      { question: 'كيف تحدد ميزانية إعادة التصميم؟', answer: 'تحدد بعرض سعر بعد التدقيق حسب عدد الصفحات والمحتوى المطلوب نقله وتغيير التقنية المحتمل واللغات والوظائف. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'إعادة تصميم المواقع في المغرب دون فقدان السيو | Hooked',
      description: 'إعادة تصميم المواقع في المغرب: تدقيق الموقع الحالي وهيكلة جديدة وتصميم ونقل المحتوى وخطة تحويل ومتابعة الظهور في محركات البحث بعد الإطلاق.',
      primaryKeyword: 'إعادة تصميم موقع إلكتروني',
      secondaryKeywords: ['تحديث موقع الشركة', 'إعادة تصميم الموقع', 'نقل الموقع', 'تجديد الموقع'],
    },
  },
}
