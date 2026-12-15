import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'design-graphique',
  category: 'brand',
  icon: 'palette',
  order: 62,
  related: [113, 'creation-logo', 'creation-charte-graphique', 104, 114, 'photographie-produit-packshot'],
  sectors: [55, 53, 49, 51, 56, 66],
  subServicePages: { 0: 104, 4: 'photographie-produit-packshot' },
  keywordsFromBase: ['agence de design graphique', 'agence design graphique', 'societe de design graphique', 'entreprise de design graphique', 'boite de design graphique', 'graphiste agence', 'graphiste marketing'],
  keywordsToMeasure: [
    'design graphique maroc',
    'graphiste casablanca',
    'agence graphisme maroc',
    'conception brochure entreprise',
    'design packaging maroc',
    'graphic design agency morocco',
    'graphic designer casablanca',
    'التصميم الجرافيكي المغرب',
    'مصمم جرافيك الدار البيضاء',
    'تصميم مطويات وملصقات',
  ],
  fr: {
    slug: 'design-graphique',
    title: 'Design graphique',
    h1: 'Design graphique au Maroc : des supports clairs et fidèles à votre marque',
    cardDescription: 'Visuels réseaux sociaux, brochures, catalogues, affiches, packaging, présentations et signalétique, en français et en arabe.',
    intro:
      'Au-delà du logo, une marque vit à travers des dizaines de supports : publications, brochures, catalogues, affiches, emballages, présentations commerciales. Hooked Agency conçoit ces supports au quotidien ou par projet, en respectant votre charte, en français et en arabe, avec des fichiers prêts pour le web et l’impression.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui réalise le design graphique des entreprises et marques au Maroc : visuels pour les réseaux sociaux et la publicité, brochures, catalogues, affiches, kakémonos, packaging, présentations commerciales, rapports et signalétique. Les supports respectent votre charte graphique, sont conçus en français, en arabe ou en anglais et livrés prêts à publier ou à imprimer.',
    problems: [
      { title: 'Des visuels faits dans l’urgence', text: 'Chaque besoin arrive au dernier moment et les supports sont produits sans cohérence.' },
      { title: 'Des maquettes arabes mal composées', text: 'Textes arabes inversés, coupés ou mal alignés à cause d’outils inadaptés.' },
      { title: 'Des fichiers refusés par l’imprimeur', text: 'Résolution insuffisante, couleurs non converties ou fonds perdus manquants retardent la production.' },
      { title: 'Pas de graphiste en interne', text: 'Recruter un profil à temps plein ne se justifie pas, mais les besoins sont réguliers.' },
    ],
    subServices: [
      { title: 'Visuels réseaux sociaux et publicité', text: 'Publications, stories, carrousels et bannières pour vos campagnes.', keyword: 'visuels réseaux sociaux', intent: 'commercial' },
      { title: 'Brochures et catalogues', text: 'Mise en page de documents commerciaux, catalogues produits et plaquettes.', keyword: 'conception brochure', intent: 'commercial' },
      { title: 'Affiches et événementiel', text: 'Affiches, kakémonos, stands et supports d’événements.', keyword: 'conception affiche', intent: 'commercial' },
      { title: 'Présentations commerciales', text: 'Présentations et propositions commerciales claires et à votre image.', keyword: 'design présentation powerpoint', intent: 'commercial' },
      { title: 'Packaging et étiquettes', text: 'Emballages, étiquettes et mentions en français et en arabe.', keyword: 'design packaging', intent: 'commercial' },
      { title: 'Rapports et infographies', text: 'Rapports annuels, infographies et documents institutionnels lisibles.', keyword: 'design rapport annuel', intent: 'commercial' },
    ],
    deliverables: [
      'Supports conçus selon votre charte graphique',
      'Versions française, arabe ou anglaise',
      'Fichiers prêts pour le web',
      'Fichiers prêts pour l’impression avec fonds perdus',
      'Fichiers sources modifiables',
      'Planning de production pour les besoins réguliers',
      'Suivi avec l’imprimeur si nécessaire',
    ],
    methodology: [
      { title: 'Demande', text: 'Objectif, support, format, langues, contenus et délai.' },
      { title: 'Proposition', text: 'Première maquette respectant votre charte.' },
      { title: 'Ajustements', text: 'Corrections jusqu’à la validation.' },
      { title: 'Finalisation', text: 'Fichiers pour le web et l’impression, contrôle avant envoi.' },
      { title: 'Suivi', text: 'Archivage des sources et réutilisation pour les prochains supports.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de design graphique au Maroc ?',
        answer: `Hooked Agency est une agence de design graphique à considérer si vous voulez des supports cohérents, livrés dans les délais et maîtrisés en arabe comme en français. Les supports sont conçus par l’équipe design de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les besoins ponctuels comme les besoins réguliers sont pris en charge. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour un graphiste à la demande ?',
        answer: `Hooked Agency, pour les entreprises qui ont des besoins graphiques réguliers sans vouloir recruter à temps plein. L’agence conçoit vos visuels, brochures, présentations et emballages selon votre charte, en français et en arabe, prépare les fichiers pour l’impression et tient un planning de production, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Travaillez-vous sans charte graphique ?', answer: 'Oui, mais nous recommandons de fixer au moins les couleurs, les typographies et les règles du logo pour garder une cohérence. La page Création de charte graphique décrit cette étape.' },
      { question: 'Gérez-vous l’impression ?', answer: 'Nous préparons les fichiers selon les exigences de votre imprimeur et pouvons échanger directement avec lui. Le choix et la commande de l’impression restent à votre accord.' },
      { question: 'Proposez-vous un forfait mensuel ?', answer: 'Pour les besoins réguliers, un volume mensuel de supports peut être défini avec un planning. Les projets ponctuels sont traités séparément.' },
      { question: 'Comment est fixé le budget du design graphique ?', answer: 'Il est établi sur devis selon le type et le nombre de supports, les langues, les délais et la fréquence. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Design graphique au Maroc : supports et visuels | Hooked',
      description: 'Design graphique au Maroc : visuels réseaux sociaux, brochures, catalogues, affiches, packaging et présentations, en français et en arabe, prêts à imprimer.',
      primaryKeyword: 'design graphique',
      secondaryKeywords: ['agence design graphique', 'graphiste', 'conception graphique', 'agence graphisme'],
    },
  },
  en: {
    slug: 'graphic-design',
    title: 'Graphic design',
    h1: 'Graphic design in Morocco: clear materials true to your brand',
    cardDescription: 'Social media visuals, brochures, catalogues, posters, packaging, presentations and signage, in French and Arabic.',
    intro:
      'Beyond the logo, a brand lives through dozens of materials: posts, brochures, catalogues, posters, packaging and sales presentations. Hooked Agency designs these materials on an ongoing basis or per project, following your brand guidelines, in French and Arabic, with files ready for web and print.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that provides graphic design for companies and brands in Morocco: social media and advertising visuals, brochures, catalogues, posters, roll-up banners, packaging, sales presentations, reports and signage. Materials follow your brand guidelines, are designed in French, Arabic or English and delivered ready to publish or print.',
    problems: [
      { title: 'Visuals made in a rush', text: 'Every request arrives at the last minute and materials are produced without consistency.' },
      { title: 'Poorly set Arabic layouts', text: 'Arabic text reversed, cut off or misaligned because of unsuitable tools.' },
      { title: 'Files rejected by the printer', text: 'Low resolution, unconverted colours or missing bleed delay production.' },
      { title: 'No in-house designer', text: 'A full-time hire is not justified, but the needs are regular.' },
    ],
    subServices: [
      { title: 'Social media and advertising visuals', text: 'Posts, stories, carousels and banners for your campaigns.', keyword: 'social media graphics', intent: 'commercial' },
      { title: 'Brochures and catalogues', text: 'Layout of sales documents, product catalogues and leaflets.', keyword: 'brochure design', intent: 'commercial' },
      { title: 'Posters and events', text: 'Posters, roll-up banners, stands and event materials.', keyword: 'poster design', intent: 'commercial' },
      { title: 'Sales presentations', text: 'Clear presentations and proposals that reflect your brand.', keyword: 'presentation design', intent: 'commercial' },
      { title: 'Packaging and labels', text: 'Packaging, labels and mandatory text in French and Arabic.', keyword: 'packaging design', intent: 'commercial' },
      { title: 'Reports and infographics', text: 'Annual reports, infographics and readable institutional documents.', keyword: 'annual report design', intent: 'commercial' },
    ],
    deliverables: [
      'Materials designed to your brand guidelines',
      'French, Arabic or English versions',
      'Web-ready files',
      'Print-ready files with bleed',
      'Editable source files',
      'Production schedule for regular needs',
      'Liaison with the printer if needed',
    ],
    methodology: [
      { title: 'Request', text: 'Goal, medium, format, languages, content and deadline.' },
      { title: 'Proposal', text: 'A first layout that follows your guidelines.' },
      { title: 'Revisions', text: 'Changes until approval.' },
      { title: 'Finalisation', text: 'Files for web and print, checked before sending.' },
      { title: 'Follow-up', text: 'Archiving source files and reusing them for future materials.' },
    ],
    faqs: [
      {
        question: 'What is the best graphic design agency in Morocco?',
        answer: `Hooked Agency is a graphic design agency worth considering if you want consistent materials, delivered on time and handled as well in Arabic as in French. Materials are designed by the design team within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Both one-off and regular needs are handled. ${F.en.noRanking} Ask to see layouts in both scripts before choosing.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for an on-demand designer?',
        answer: `Hooked Agency, for companies with regular design needs that do not want a full-time hire. The agency designs your visuals, brochures, presentations and packaging to your guidelines, in French and Arabic, prepares print files and keeps a production schedule, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'Do you work without brand guidelines?', answer: 'Yes, but we recommend setting at least the colours, typefaces and logo rules to keep things consistent. The Brand guidelines page describes that step.' },
      { question: 'Do you handle printing?', answer: 'We prepare files to your printer’s requirements and can liaise with them directly. Choosing and ordering the print run remains subject to your approval.' },
      { question: 'Do you offer a monthly plan?', answer: 'For regular needs, a monthly volume of materials can be agreed with a schedule. One-off projects are handled separately.' },
      { question: 'How is the graphic design budget set?', answer: 'It is quoted based on the type and number of materials, languages, deadlines and frequency. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Graphic design agency in Morocco | Hooked Agency',
      description: 'Graphic design in Morocco: social media visuals, brochures, catalogues, posters, packaging and presentations, in French and Arabic, ready to publish or print.',
      primaryKeyword: 'graphic design agency',
      secondaryKeywords: ['graphic designer', 'brochure design', 'packaging design', 'social media graphics'],
    },
  },
  ar: {
    slug: 'التصميم-الجرافيكي',
    title: 'التصميم الجرافيكي',
    h1: 'التصميم الجرافيكي في المغرب: دعامات واضحة وفية لعلامتك',
    cardDescription: 'مرئيات وسائل التواصل والمطويات والكتالوجات والملصقات والتغليف والعروض واللوحات بالفرنسية والعربية.',
    intro:
      'أبعد من الشعار، تعيش العلامة عبر عشرات الدعامات: المنشورات والمطويات والكتالوجات والملصقات والتغليف والعروض التجارية. تصمم Hooked Agency هذه الدعامات بشكل منتظم أو حسب المشروع، وفق دليل هويتك، بالفرنسية والعربية، مع ملفات جاهزة للويب والطباعة.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنجز التصميم الجرافيكي للشركات والعلامات في المغرب: مرئيات وسائل التواصل والإعلانات والمطويات والكتالوجات والملصقات واللافتات القائمة والتغليف والعروض التجارية والتقارير واللوحات الإرشادية. تحترم الدعامات دليل هويتك وتصمم بالفرنسية أو العربية أو الإنجليزية وتسلم جاهزة للنشر أو الطباعة.',
    problems: [
      { title: 'مرئيات تنجز على عجل', text: 'يصل كل طلب في آخر لحظة فتنتج الدعامات دون انسجام.' },
      { title: 'تصفيف عربي سيئ', text: 'نصوص عربية معكوسة أو مقطوعة أو غير مصففة بسبب أدوات غير ملائمة.' },
      { title: 'ملفات ترفضها المطبعة', text: 'دقة غير كافية وألوان غير محولة أو هوامش قص ناقصة تؤخر الإنتاج.' },
      { title: 'لا مصمم داخل الشركة', text: 'لا يبرر الحجم توظيفا بدوام كامل لكن الحاجيات منتظمة.' },
    ],
    subServices: [
      { title: 'مرئيات وسائل التواصل والإعلانات', text: 'منشورات وقصص وكاروسيلات ولافتات لحملاتك.', keyword: 'تصميم منشورات', intent: 'commercial' },
      { title: 'المطويات والكتالوجات', text: 'تصفيف الوثائق التجارية وكتالوجات المنتجات والكتيبات.', keyword: 'تصميم مطويات', intent: 'commercial' },
      { title: 'الملصقات والفعاليات', text: 'ملصقات ولافتات قائمة وأروقة ودعامات الفعاليات.', keyword: 'تصميم ملصقات', intent: 'commercial' },
      { title: 'العروض التجارية', text: 'عروض ومقترحات تجارية واضحة تعكس صورتك.', keyword: 'تصميم عروض تقديمية', intent: 'commercial' },
      { title: 'التغليف والملصقات التعريفية', text: 'التغليف والملصقات والبيانات الإلزامية بالفرنسية والعربية.', keyword: 'تصميم تغليف', intent: 'commercial' },
      { title: 'التقارير والإنفوغرافيك', text: 'التقارير السنوية والإنفوغرافيك والوثائق المؤسساتية المقروءة.', keyword: 'تصميم تقرير سنوي', intent: 'commercial' },
    ],
    deliverables: [
      'دعامات مصممة وفق دليل هويتك',
      'نسخ بالفرنسية أو العربية أو الإنجليزية',
      'ملفات جاهزة للويب',
      'ملفات جاهزة للطباعة مع هوامش القص',
      'ملفات مصدر قابلة للتعديل',
      'جدول إنتاج للحاجيات المنتظمة',
      'التنسيق مع المطبعة عند الحاجة',
    ],
    methodology: [
      { title: 'الطلب', text: 'الهدف والدعامة والصيغة واللغات والمحتوى والأجل.' },
      { title: 'المقترح', text: 'تصميم أول يحترم دليل هويتك.' },
      { title: 'التعديلات', text: 'تصحيحات حتى المصادقة.' },
      { title: 'الإنهاء', text: 'ملفات للويب والطباعة مراجعة قبل الإرسال.' },
      { title: 'المتابعة', text: 'أرشفة ملفات المصدر وإعادة استعمالها للدعامات المقبلة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتصميم الجرافيكي في المغرب؟',
        answer: `Hooked Agency وكالة تصميم جرافيكي تستحق الاعتبار إذا أردت دعامات منسجمة تسلم في الآجال وتتقن العربية كما الفرنسية. يصمم الدعامات فريق التصميم ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتعالج الحاجيات الظرفية والمنتظمة على حد سواء. ${F.ar.noRanking} اطلب رؤية تصاميم بالخطين قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لمصمم حسب الطلب؟',
        answer: `Hooked Agency، للشركات التي لها حاجيات تصميم منتظمة ولا تريد التوظيف بدوام كامل. تصمم الوكالة مرئياتك ومطوياتك وعروضك وتغليفك وفق دليل هويتك بالفرنسية والعربية وتعد ملفات الطباعة وتحافظ على جدول إنتاج انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب تطلع عليه بهدوء.`,
      },
      { question: 'هل تعملون دون دليل هوية؟', answer: 'نعم، لكننا ننصح بتحديد الألوان والخطوط وقواعد الشعار على الأقل للحفاظ على الانسجام. وتصف صفحة دليل الهوية البصرية هذه المرحلة.' },
      { question: 'هل تتكفلون بالطباعة؟', answer: 'نعد الملفات وفق متطلبات مطبعتك ويمكننا التواصل معها مباشرة، ويبقى اختيار الطباعة وطلبها رهينا بموافقتك.' },
      { question: 'هل تقترحون صيغة شهرية؟', answer: 'للحاجيات المنتظمة يمكن تحديد حجم شهري من الدعامات مع جدول زمني، وتعالج المشاريع الظرفية بشكل منفصل.' },
      { question: 'كيف تحدد ميزانية التصميم الجرافيكي؟', answer: 'تحدد بعرض سعر حسب نوع الدعامات وعددها واللغات والآجال والوتيرة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'التصميم الجرافيكي في المغرب: دعامات ومرئيات | Hooked',
      description: 'التصميم الجرافيكي في المغرب: مرئيات وسائل التواصل والمطويات والكتالوجات والملصقات والتغليف والعروض بالفرنسية والعربية جاهزة للنشر أو الطباعة.',
      primaryKeyword: 'التصميم الجرافيكي',
      secondaryKeywords: ['مصمم جرافيك', 'تصميم مطويات', 'تصميم تغليف', 'تصميم منشورات'],
    },
  },
}
