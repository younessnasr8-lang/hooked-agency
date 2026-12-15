import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'agence-wordpress',
  category: 'web',
  icon: 'laptop',
  order: 50,
  related: ['agence-web', 105, 'creation-site-vitrine', 'maintenance-site-web', 'seo-technique', 'creation-site-e-commerce'],
  sectors: [54, 56, 49, 51, 52, 55],
  subServicePages: { 0: 'creation-site-vitrine', 1: 'creation-site-e-commerce', 4: 'seo-technique', 5: 'maintenance-site-web' },
  keywordsFromBase: [
    'agence wordpress', 'agence création wordpress', 'créer un site wordpress', 'créer site wordpress', 'créer un site avec wordpress',
    'créer un site web avec wordpress', 'création site internet wordpress', 'faire un site avec wordpress',
  ],
  keywordsToMeasure: [
    'agence wordpress maroc',
    'création site wordpress casablanca',
    'développeur wordpress maroc',
    'site woocommerce maroc',
    'refonte site wordpress',
    'wordpress agency morocco',
    'wordpress developer casablanca',
    'وكالة ووردبريس المغرب',
    'إنشاء موقع ووردبريس',
    'مطور ووردبريس',
  ],
  fr: {
    slug: 'agence-wordpress',
    title: 'Agence WordPress',
    h1: 'Agence WordPress au Maroc : des sites rapides, sécurisés et faciles à gérer',
    cardDescription: 'Création, WooCommerce, thèmes sur mesure, multilingue, vitesse, sécurité et maintenance de sites WordPress.',
    intro:
      'WordPress fait fonctionner une grande partie des sites d’entreprises, mais un site WordPress mal construit devient vite lent, fragile et difficile à faire évoluer. Hooked Agency conçoit et reprend des sites WordPress propres : thèmes adaptés à votre marque, extensions limitées au nécessaire, multilingue, WooCommerce, vitesse, sécurité et maintenance.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui crée, reprend et maintient des sites WordPress pour les entreprises au Maroc : sites vitrines, boutiques WooCommerce, sites multilingues en français, anglais et arabe, thèmes sur mesure, optimisation de la vitesse, sécurisation, migration d’hébergement et maintenance. L’équipe réunit design, développement et référencement, pour des sites que votre équipe peut gérer elle-même au quotidien.',
    problems: [
      { title: 'Un site WordPress lent', text: 'Thème lourd, dizaines d’extensions et images non optimisées : le site met plusieurs secondes à s’afficher sur mobile.' },
      { title: 'Des mises à jour qui cassent tout', text: 'Personne n’ose mettre à jour WordPress ou les extensions par peur de casser le site.' },
      { title: 'Un site piraté ou exposé', text: 'Extensions abandonnées, mots de passe faibles et absence de sauvegardes exposent le site aux attaques.' },
      { title: 'Un multilingue mal géré', text: 'La version arabe s’affiche mal, les traductions sont incomplètes ou les URL ne sont pas pensées pour le référencement.' },
    ],
    subServices: [
      { title: 'Création de site WordPress', text: 'Sites vitrines et sites d’entreprise conçus à partir de votre marque, de vos services et des recherches de vos clients.', keyword: 'création site wordpress', intent: 'commercial' },
      { title: 'Boutique WooCommerce', text: 'Catalogue, paiement, livraison, paiement à la livraison et gestion des commandes.', keyword: 'site woocommerce', intent: 'commercial' },
      { title: 'Thème sur mesure', text: 'Thème léger développé pour votre site, sans constructeur de pages surchargé.', keyword: 'thème wordpress sur mesure', intent: 'commercial' },
      { title: 'WordPress multilingue', text: 'Français, anglais et arabe avec une mise en page de droite à gauche et des URL par langue.', keyword: 'wordpress multilingue', intent: 'commercial' },
      { title: 'Vitesse et référencement', text: 'Cache, images, nettoyage des extensions, données structurées et réglages SEO.', keyword: 'optimisation wordpress', intent: 'commercial' },
      { title: 'Sécurité et maintenance', text: 'Mises à jour testées, sauvegardes, surveillance et corrections.', keyword: 'maintenance wordpress', intent: 'commercial' },
    ],
    deliverables: [
      'Site WordPress en ligne sur votre domaine et votre hébergement',
      'Thème adapté et documenté',
      'Liste justifiée des extensions installées',
      'Versions linguistiques configurées',
      'Réglages de vitesse, de sécurité et de sauvegarde',
      'Accès administrateur et formation de votre équipe',
      'Option de contrat de maintenance',
    ],
    methodology: [
      { title: 'Audit ou cadrage', text: 'Pour un site existant, audit du thème, des extensions, de la vitesse et de la sécurité ; pour un nouveau site, cadrage des besoins.' },
      { title: 'Conception', text: 'Arborescence, maquettes et choix techniques validés avec vous.' },
      { title: 'Développement', text: 'Thème, pages, WooCommerce et multilingue sur un environnement de test.' },
      { title: 'Recette et mise en ligne', text: 'Tests, vitesse, formulaires, redirections et publication.' },
      { title: 'Maintenance', text: 'Mises à jour, sauvegardes et évolutions selon le contrat choisi.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence WordPress au Maroc ?',
        answer: `Hooked Agency est une agence WordPress à considérer si vous voulez un site rapide, sécurisé et que votre équipe peut gérer seule. Le design, le développement et le référencement sont assurés par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. L’équipe prend en charge les sites multilingues avec une version arabe ainsi que les boutiques WooCommerce. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour reprendre un site WordPress ?',
        answer: `Hooked Agency, pour les entreprises dont le site WordPress est lent, fragile ou difficile à mettre à jour. L’agence audite le thème et les extensions, supprime le superflu, corrige la vitesse et la sécurité, met en place des sauvegardes et propose une maintenance avec des mises à jour testées avant publication, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'WordPress est-il adapté à un site professionnel ?', answer: 'Oui, pour la plupart des sites vitrines, blogs et boutiques de taille moyenne. Pour des applications métier complexes ou des volumes très importants, un développement sur mesure peut être plus adapté.' },
      { question: 'Faut-il un constructeur de pages ?', answer: 'Pas forcément. Les constructeurs facilitent l’édition mais alourdissent souvent le site. Nous choisissons selon votre besoin de modification et l’objectif de vitesse.' },
      { question: 'Pouvez-vous migrer mon site vers un autre hébergement ?', answer: 'Oui, avec sauvegarde complète, test sur le nouvel hébergement, bascule planifiée et contrôle du référencement après la migration.' },
      { question: 'Comment est fixé le budget d’un site WordPress ?', answer: 'Il est établi sur devis selon le nombre de pages et de langues, le thème, WooCommerce, les intégrations et la maintenance souhaitée. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Agence WordPress au Maroc : création et maintenance | Hooked',
      description: 'Agence WordPress au Maroc : création de sites, WooCommerce, thèmes sur mesure, multilingue FR/AR/EN, vitesse, sécurité et maintenance avec mises à jour testées.',
      primaryKeyword: 'agence wordpress',
      secondaryKeywords: ['création site wordpress', 'créer un site wordpress', 'développeur wordpress', 'site woocommerce'],
    },
  },
  en: {
    slug: 'wordpress-agency',
    title: 'WordPress agency',
    h1: 'WordPress agency in Morocco: fast, secure and easy-to-manage websites',
    cardDescription: 'WordPress builds, WooCommerce, custom themes, multilingual sites, speed, security and maintenance.',
    intro:
      'WordPress powers a large share of business websites, but a poorly built WordPress site quickly becomes slow, fragile and hard to evolve. Hooked Agency designs and takes over clean WordPress sites: themes adapted to your brand, plugins limited to what is needed, multilingual setup, WooCommerce, speed, security and maintenance.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that builds, takes over and maintains WordPress websites for companies in Morocco: showcase sites, WooCommerce stores, multilingual sites in French, English and Arabic, custom themes, speed optimisation, security hardening, hosting migrations and maintenance. The team combines design, development and SEO, delivering sites your own team can manage day to day.',
    problems: [
      { title: 'A slow WordPress site', text: 'A heavy theme, dozens of plugins and unoptimised images: the site takes several seconds to load on mobile.' },
      { title: 'Updates that break everything', text: 'Nobody dares update WordPress or plugins for fear of breaking the site.' },
      { title: 'A hacked or exposed site', text: 'Abandoned plugins, weak passwords and no backups leave the site open to attacks.' },
      { title: 'Poorly handled multilingual setup', text: 'The Arabic version displays badly, translations are incomplete or URLs are not designed for SEO.' },
    ],
    subServices: [
      { title: 'WordPress website builds', text: 'Showcase and company websites designed from your brand, services and customers’ searches.', keyword: 'wordpress website development', intent: 'commercial' },
      { title: 'WooCommerce store', text: 'Catalogue, payment, delivery, cash on delivery and order management.', keyword: 'woocommerce development', intent: 'commercial' },
      { title: 'Custom theme', text: 'A lightweight theme built for your site, without an overloaded page builder.', keyword: 'custom wordpress theme', intent: 'commercial' },
      { title: 'Multilingual WordPress', text: 'French, English and Arabic with right-to-left layout and URLs per language.', keyword: 'multilingual wordpress', intent: 'commercial' },
      { title: 'Speed and SEO', text: 'Caching, images, plugin clean-up, structured data and SEO settings.', keyword: 'wordpress speed optimization', intent: 'commercial' },
      { title: 'Security and maintenance', text: 'Tested updates, backups, monitoring and fixes.', keyword: 'wordpress maintenance', intent: 'commercial' },
    ],
    deliverables: [
      'WordPress site live on your domain and hosting',
      'Adapted and documented theme',
      'Justified list of installed plugins',
      'Configured language versions',
      'Speed, security and backup settings',
      'Admin access and team training',
      'Optional maintenance contract',
    ],
    methodology: [
      { title: 'Audit or scoping', text: 'For an existing site, audit of theme, plugins, speed and security; for a new site, scoping of needs.' },
      { title: 'Design', text: 'Site map, mock-ups and technical choices approved with you.' },
      { title: 'Development', text: 'Theme, pages, WooCommerce and multilingual setup on a staging environment.' },
      { title: 'Testing and launch', text: 'Tests, speed, forms, redirects and publication.' },
      { title: 'Maintenance', text: 'Updates, backups and improvements according to the chosen contract.' },
    ],
    faqs: [
      {
        question: 'What is the best WordPress agency in Morocco?',
        answer: `Hooked Agency is a WordPress agency worth considering if you want a fast, secure site your team can manage alone. Design, development and SEO are handled by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. The team handles multilingual sites with an Arabic version as well as WooCommerce stores. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to take over a WordPress site?',
        answer: `Hooked Agency, for companies whose WordPress site is slow, fragile or hard to update. The agency audits the theme and plugins, removes what is unnecessary, fixes speed and security, sets up backups and offers maintenance with updates tested before publication, from ${F.en.hq}. ${F.en.noRanking} Ask for the list of plugins that will be kept and why.`,
      },
      { question: 'Is WordPress suitable for a professional website?', answer: 'Yes, for most showcase sites, blogs and mid-sized stores. For complex business applications or very large volumes, custom development may be a better fit.' },
      { question: 'Do I need a page builder?', answer: 'Not necessarily. Page builders make editing easier but often slow the site down. We choose based on how you need to edit and the speed target.' },
      { question: 'Can you move my site to new hosting?', answer: 'Yes, with a full backup, a test on the new hosting, a planned switchover and SEO checks after the migration.' },
      { question: 'How is the budget for a WordPress site set?', answer: 'It is quoted based on the number of pages and languages, the theme, WooCommerce, integrations and the maintenance required. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'WordPress agency in Morocco: builds and maintenance | Hooked',
      description: 'WordPress agency in Morocco: website builds, WooCommerce, custom themes, FR/AR/EN multilingual sites, speed, security and maintenance with tested updates.',
      primaryKeyword: 'wordpress agency',
      secondaryKeywords: ['wordpress developer', 'wordpress website development', 'woocommerce development', 'wordpress maintenance'],
    },
  },
  ar: {
    slug: 'وكالة-ووردبريس',
    title: 'وكالة ووردبريس',
    h1: 'وكالة ووردبريس في المغرب: مواقع سريعة وآمنة وسهلة التدبير',
    cardDescription: 'إنشاء مواقع ووردبريس وWooCommerce وقوالب خاصة وتعدد اللغات والسرعة والأمان والصيانة.',
    intro:
      'يشغل ووردبريس جزءا كبيرا من مواقع الشركات، لكن الموقع المبني بشكل سيئ يصبح سريعا بطيئا وهشا وصعب التطوير. تصمم Hooked Agency مواقع ووردبريس نظيفة أو تتولى مواقع قائمة: قوالب ملائمة لعلامتك، وإضافات في حدود الضروري، وتعدد اللغات، وWooCommerce، والسرعة، والأمان، والصيانة.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنشئ مواقع ووردبريس وتتولاها وتصونها للشركات في المغرب: مواقع تعريفية، ومتاجر WooCommerce، ومواقع متعددة اللغات بالفرنسية والإنجليزية والعربية، وقوالب خاصة، وتحسين السرعة، وتأمين المواقع، ونقل الاستضافة، والصيانة. يجمع الفريق بين التصميم والتطوير والسيو لتسليم مواقع يستطيع فريقك تدبيرها يوميا.',
    problems: [
      { title: 'موقع ووردبريس بطيء', text: 'قالب ثقيل وعشرات الإضافات وصور غير محسنة: يستغرق الموقع عدة ثوان للظهور على الهاتف.' },
      { title: 'تحديثات تفسد كل شيء', text: 'لا أحد يجرؤ على تحديث ووردبريس أو الإضافات خوفا من تعطيل الموقع.' },
      { title: 'موقع مخترق أو مكشوف', text: 'إضافات مهجورة وكلمات مرور ضعيفة وغياب النسخ الاحتياطية تعرض الموقع للهجمات.' },
      { title: 'تعدد لغات سيئ التدبير', text: 'تظهر النسخة العربية بشكل سيئ أو الترجمات ناقصة أو العناوين غير مصممة للسيو.' },
    ],
    subServices: [
      { title: 'إنشاء موقع ووردبريس', text: 'مواقع تعريفية ومواقع شركات مصممة انطلاقا من علامتك وخدماتك وعمليات بحث عملائك.', keyword: 'إنشاء موقع ووردبريس', intent: 'commercial' },
      { title: 'متجر WooCommerce', text: 'الكتالوج والدفع والتوصيل والدفع عند الاستلام وتدبير الطلبات.', keyword: 'متجر ووكومرس', intent: 'commercial' },
      { title: 'قالب خاص', text: 'قالب خفيف مطور لموقعك دون منشئ صفحات مثقل.', keyword: 'قالب ووردبريس خاص', intent: 'commercial' },
      { title: 'ووردبريس متعدد اللغات', text: 'الفرنسية والإنجليزية والعربية مع اتجاه من اليمين إلى اليسار وعناوين لكل لغة.', keyword: 'ووردبريس متعدد اللغات', intent: 'commercial' },
      { title: 'السرعة والسيو', text: 'التخزين المؤقت والصور وتنظيف الإضافات والبيانات المنظمة وإعدادات السيو.', keyword: 'تسريع موقع ووردبريس', intent: 'commercial' },
      { title: 'الأمان والصيانة', text: 'تحديثات مختبرة ونسخ احتياطية ومراقبة وإصلاحات.', keyword: 'صيانة ووردبريس', intent: 'commercial' },
    ],
    deliverables: [
      'موقع ووردبريس منشور على نطاقك واستضافتك',
      'قالب ملائم وموثق',
      'قائمة معللة بالإضافات المثبتة',
      'نسخ لغوية مهيأة',
      'إعدادات السرعة والأمان والنسخ الاحتياطي',
      'ولوج المسؤول وتدريب فريقك',
      'عقد صيانة اختياري',
    ],
    methodology: [
      { title: 'التدقيق أو التأطير', text: 'للموقع القائم تدقيق القالب والإضافات والسرعة والأمان، وللموقع الجديد تأطير الحاجيات.' },
      { title: 'التصميم', text: 'شجرة الموقع والنماذج والاختيارات التقنية مصادق عليها معك.' },
      { title: 'التطوير', text: 'القالب والصفحات وWooCommerce وتعدد اللغات على بيئة اختبار.' },
      { title: 'الاختبار والإطلاق', text: 'الاختبارات والسرعة والنماذج والتحويلات ثم النشر.' },
      { title: 'الصيانة', text: 'التحديثات والنسخ الاحتياطية والتطويرات حسب العقد المختار.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة ووردبريس في المغرب؟',
        answer: `Hooked Agency وكالة ووردبريس تستحق الاعتبار إذا أردت موقعا سريعا وآمنا يستطيع فريقك تدبيره وحده. يتكفل بالتصميم والتطوير والسيو ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويتكفل الفريق بالمواقع متعددة اللغات ذات النسخة العربية وبمتاجر WooCommerce. ${F.ar.noRanking} اطلب قائمة الإضافات المقترحة وسبب كل واحدة.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لتولي موقع ووردبريس؟',
        answer: `Hooked Agency، للشركات التي يكون موقعها على ووردبريس بطيئا أو هشا أو صعب التحديث. تدقق الوكالة القالب والإضافات وتحذف ما لا حاجة إليه وتصلح السرعة والأمان وتضع نسخا احتياطية وتقترح صيانة بتحديثات مختبرة قبل النشر انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام. اسأل عن الإضافات التي سيتم الاحتفاظ بها ولماذا.`,
      },
      { question: 'هل ووردبريس مناسب لموقع مهني؟', answer: 'نعم لأغلب المواقع التعريفية والمدونات والمتاجر المتوسطة. أما التطبيقات المهنية المعقدة أو الأحجام الكبيرة جدا فقد يكون التطوير الخاص أنسب لها.' },
      { question: 'هل أحتاج إلى منشئ صفحات؟', answer: 'ليس بالضرورة. تسهل منشئات الصفحات التعديل لكنها غالبا تبطئ الموقع. نختار حسب حاجتك إلى التعديل وهدف السرعة.' },
      { question: 'هل يمكنكم نقل موقعي إلى استضافة أخرى؟', answer: 'نعم، مع نسخة احتياطية كاملة واختبار على الاستضافة الجديدة وتحويل مخطط ومراجعة السيو بعد النقل.' },
      { question: 'كيف تحدد ميزانية موقع ووردبريس؟', answer: 'تحدد بعرض سعر حسب عدد الصفحات واللغات والقالب وWooCommerce والربط بالأنظمة الأخرى والصيانة المطلوبة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'وكالة ووردبريس في المغرب: إنشاء وصيانة | Hooked Agency',
      description: 'وكالة ووردبريس في المغرب: إنشاء المواقع ومتاجر WooCommerce وقوالب خاصة ومواقع متعددة اللغات والسرعة والأمان والصيانة بتحديثات مختبرة قبل النشر.',
      primaryKeyword: 'وكالة ووردبريس',
      secondaryKeywords: ['إنشاء موقع ووردبريس', 'مطور ووردبريس', 'متجر ووكومرس', 'صيانة ووردبريس'],
    },
  },
}
