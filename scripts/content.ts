/**
 * Contenus détaillés des services et des villes (premières versions à relire par Hooked).
 * Aucun chiffre de résultat ni référence client : uniquement la description de l’offre.
 */
type Loc = 'fr' | 'en' | 'ar'
type Item = { title: string; text: string }
type QA = { question: string; answer: string }
export type ServiceExtra = {
  problems: Record<Loc, Item[]>
  deliverables: Record<Loc, string[]>
  faqs: Record<Loc, QA[]>
}

export const SERVICE_EXTRA: Record<string, ServiceExtra> = {
  strategy: {
    problems: {
      fr: [
        {
          title: 'Pas de priorités claires',
          text: 'Vous investissez sur plusieurs canaux sans savoir lesquels rapportent vraiment.',
        },
        {
          title: 'Budget mal réparti',
          text: 'Les dépenses suivent les habitudes plutôt que la rentabilité de chaque canal.',
        },
        {
          title: 'Aucun indicateur commun',
          text: 'Direction, marketing et commercial ne mesurent pas la même chose.',
        },
      ],
      en: [
        {
          title: 'No clear priorities',
          text: 'You invest in several channels without knowing which ones really pay off.',
        },
        {
          title: 'Poorly allocated budget',
          text: 'Spending follows habit rather than each channel’s return.',
        },
        {
          title: 'No shared metrics',
          text: 'Management, marketing and sales do not measure the same things.',
        },
      ],
      ar: [
        {
          title: 'غياب أولويات واضحة',
          text: 'تستثمر في عدة قنوات دون معرفة أيها يحقق عائداً فعلياً.',
        },
        { title: 'ميزانية موزعة بشكل سيئ', text: 'الإنفاق يتبع العادة بدل مردودية كل قناة.' },
        { title: 'غياب مؤشرات مشتركة', text: 'الإدارة والتسويق والمبيعات لا يقيسون الشيء نفسه.' },
      ],
    },
    deliverables: {
      fr: [
        'Audit de la présence digitale et des concurrents',
        'Personas et parcours clients',
        'Positionnement et messages clés',
        'Mix de canaux et répartition du budget',
        'Plan d’action sur 90 jours',
        'Tableau de bord des indicateurs (KPI)',
      ],
      en: [
        'Digital presence and competitor audit',
        'Personas and customer journeys',
        'Positioning and key messages',
        'Channel mix and budget allocation',
        '90-day action plan',
        'KPI dashboard',
      ],
      ar: [
        'تشخيص الحضور الرقمي والمنافسين',
        'شخصيات العملاء ومسارات الشراء',
        'التموضع والرسائل الأساسية',
        'مزيج القنوات وتوزيع الميزانية',
        'خطة عمل لمدة 90 يوماً',
        'لوحة مؤشرات الأداء',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Combien de temps prend une stratégie digitale ?',
          answer:
            'En général deux à quatre semaines entre l’audit et la remise du plan d’action, selon la taille de l’entreprise et l’accès aux données.',
        },
        {
          question: 'Pouvez-vous mettre en œuvre la stratégie ?',
          answer:
            'Oui. Notre équipe peut exécuter tout ou partie du plan (SEO, publicité, contenus, site) ou accompagner vos équipes internes.',
        },
      ],
      en: [
        {
          question: 'How long does a digital strategy take?',
          answer:
            'Usually two to four weeks from audit to action plan, depending on company size and data access.',
        },
        {
          question: 'Can you implement the strategy?',
          answer:
            'Yes. Our team can run all or part of the plan (SEO, ads, content, website) or support your in-house team.',
        },
      ],
      ar: [
        {
          question: 'كم يستغرق إعداد استراتيجية رقمية؟',
          answer:
            'عادة من أسبوعين إلى أربعة أسابيع بين التشخيص وتسليم خطة العمل، حسب حجم الشركة والولوج إلى البيانات.',
        },
        {
          question: 'هل يمكنكم تنفيذ الاستراتيجية؟',
          answer:
            'نعم، يمكن لفريقنا تنفيذ الخطة كلياً أو جزئياً (سيو، إعلانات، محتوى، موقع) أو مرافقة فريقك الداخلي.',
        },
      ],
    },
  },
  ads: {
    problems: {
      fr: [
        {
          title: 'Coût par lead trop élevé',
          text: 'Les campagnes dépensent sans générer assez de demandes qualifiées.',
        },
        {
          title: 'Conversions mal suivies',
          text: 'Impossible de savoir quelle campagne a vraiment généré une vente.',
        },
        {
          title: 'Ciblage trop large',
          text: 'Vos annonces touchent des personnes qui n’achèteront jamais.',
        },
      ],
      en: [
        {
          title: 'Cost per lead too high',
          text: 'Campaigns spend without generating enough qualified requests.',
        },
        {
          title: 'Poor conversion tracking',
          text: 'You cannot tell which campaign actually produced a sale.',
        },
        { title: 'Targeting too broad', text: 'Your ads reach people who will never buy.' },
      ],
      ar: [
        {
          title: 'تكلفة مرتفعة للعميل المحتمل',
          text: 'الحملات تنفق دون أن تجلب ما يكفي من الطلبات المؤهلة.',
        },
        { title: 'تتبع ضعيف للتحويلات', text: 'لا يمكن معرفة الحملة التي حققت البيع فعلاً.' },
        { title: 'استهداف واسع جداً', text: 'إعلاناتك تصل إلى أشخاص لن يشتروا أبداً.' },
      ],
    },
    deliverables: {
      fr: [
        'Audit des comptes publicitaires',
        'Plan média par plateforme (Google, Meta, TikTok, LinkedIn)',
        'Création des annonces et visuels',
        'Landing pages orientées conversion',
        'Suivi des conversions (GA4, pixel, API de conversions)',
        'Optimisation hebdomadaire et reporting mensuel',
      ],
      en: [
        'Ad account audit',
        'Media plan by platform (Google, Meta, TikTok, LinkedIn)',
        'Ad copy and creatives',
        'Conversion-focused landing pages',
        'Conversion tracking (GA4, pixel, Conversions API)',
        'Weekly optimisation and monthly reporting',
      ],
      ar: [
        'تشخيص الحسابات الإعلانية',
        'خطة إعلامية لكل منصة (Google، Meta، TikTok، LinkedIn)',
        'كتابة الإعلانات وتصميمها',
        'صفحات هبوط موجهة للتحويل',
        'تتبع التحويلات (GA4، البكسل، واجهة التحويلات)',
        'تحسين أسبوعي وتقرير شهري',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Quel budget publicitaire prévoir ?',
          answer:
            'Il dépend de votre secteur, de la concurrence et de vos objectifs. Nous proposons un budget de test sur un ou deux mois, puis nous l’ajustons selon le coût par lead obtenu.',
        },
        {
          question: 'Le budget média est-il inclus dans vos honoraires ?',
          answer:
            'Non. Le budget publicitaire est payé directement aux plateformes ; nos honoraires couvrent la stratégie, la création et la gestion des campagnes.',
        },
      ],
      en: [
        {
          question: 'What ad budget should I plan?',
          answer:
            'It depends on your industry, competition and goals. We run a test budget for one or two months, then adjust it based on the cost per lead achieved.',
        },
        {
          question: 'Is the media budget included in your fees?',
          answer:
            'No. Ad spend is paid directly to the platforms; our fees cover strategy, creative and campaign management.',
        },
      ],
      ar: [
        {
          question: 'ما الميزانية الإعلانية المطلوبة؟',
          answer:
            'تعتمد على قطاعك والمنافسة وأهدافك. نقترح ميزانية تجريبية لشهر أو شهرين ثم نعدلها حسب تكلفة العميل المحتمل.',
        },
        {
          question: 'هل الميزانية الإعلانية مشمولة في أتعابكم؟',
          answer:
            'لا، تُدفع الميزانية الإعلانية مباشرة للمنصات، وتغطي أتعابنا الاستراتيجية والإبداع وإدارة الحملات.',
        },
      ],
    },
  },
  social: {
    problems: {
      fr: [
        {
          title: 'Publications irrégulières',
          text: 'Vos comptes restent silencieux pendant des semaines.',
        },
        { title: 'Peu d’engagement', text: 'Les contenus ne suscitent ni réactions ni messages.' },
        {
          title: 'Image incohérente',
          text: 'Chaque réseau donne une image différente de votre marque.',
        },
      ],
      en: [
        { title: 'Irregular posting', text: 'Your accounts go quiet for weeks.' },
        { title: 'Low engagement', text: 'Content gets neither reactions nor messages.' },
        {
          title: 'Inconsistent image',
          text: 'Each network shows a different version of your brand.',
        },
      ],
      ar: [
        { title: 'نشر غير منتظم', text: 'حساباتك تبقى صامتة لأسابيع.' },
        { title: 'تفاعل ضعيف', text: 'المحتوى لا يجلب تفاعلات ولا رسائل.' },
        { title: 'صورة غير متسقة', text: 'كل شبكة تقدم صورة مختلفة عن علامتك.' },
      ],
    },
    deliverables: {
      fr: [
        'Ligne éditoriale et calendrier mensuel',
        'Création de visuels, carrousels et reels',
        'Rédaction des publications (FR, AR, darija, EN)',
        'Animation de la communauté et réponses aux messages',
        'Campagnes sponsorisées associées',
        'Rapport mensuel de performance',
      ],
      en: [
        'Editorial line and monthly calendar',
        'Visuals, carousels and reels',
        'Post copywriting (FR, AR, Darija, EN)',
        'Community management and message replies',
        'Supporting paid campaigns',
        'Monthly performance report',
      ],
      ar: [
        'خط تحريري ورزنامة شهرية',
        'تصميم الصور والكاروسيل والريلز',
        'كتابة المنشورات (فرنسية، عربية، دارجة، إنجليزية)',
        'تنشيط المجتمع والرد على الرسائل',
        'حملات ممولة مرافقة',
        'تقرير أداء شهري',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Sur quels réseaux travaillez-vous ?',
          answer:
            'Instagram, Facebook, TikTok et LinkedIn principalement. Nous choisissons les réseaux selon votre cible plutôt que d’être présents partout.',
        },
        {
          question: 'Combien de publications par mois ?',
          answer:
            'Le rythme est défini avec vous selon vos objectifs et votre budget ; la régularité compte davantage que le volume.',
        },
      ],
      en: [
        {
          question: 'Which networks do you cover?',
          answer:
            'Mainly Instagram, Facebook, TikTok and LinkedIn. We pick networks based on your audience rather than being everywhere.',
        },
        {
          question: 'How many posts per month?',
          answer:
            'The pace is set with you based on goals and budget; consistency matters more than volume.',
        },
      ],
      ar: [
        {
          question: 'ما الشبكات التي تشتغلون عليها؟',
          answer:
            'أساساً إنستغرام وفيسبوك وتيك توك ولينكدإن، ونختار الشبكات حسب جمهورك بدل التواجد في كل مكان.',
        },
        {
          question: 'كم منشوراً في الشهر؟',
          answer: 'نحدد الوتيرة معك حسب أهدافك وميزانيتك، فالانتظام أهم من الكم.',
        },
      ],
    },
  },
  web: {
    problems: {
      fr: [
        {
          title: 'Site lent ou daté',
          text: 'Les visiteurs quittent la page avant même qu’elle ne s’affiche.',
        },
        {
          title: 'Peu de demandes',
          text: 'Le site présente l’entreprise mais ne pousse pas à vous contacter.',
        },
        {
          title: 'Invisible sur Google',
          text: 'La structure technique empêche un bon référencement.',
        },
      ],
      en: [
        { title: 'Slow or outdated site', text: 'Visitors leave before the page even loads.' },
        {
          title: 'Few enquiries',
          text: 'The site presents the company but does not prompt contact.',
        },
        { title: 'Invisible on Google', text: 'The technical structure blocks good rankings.' },
      ],
      ar: [
        { title: 'موقع بطيء أو متجاوز', text: 'الزوار يغادرون قبل أن تظهر الصفحة.' },
        { title: 'طلبات قليلة', text: 'الموقع يعرّف بالشركة لكنه لا يدفع للتواصل.' },
        { title: 'غائب عن Google', text: 'البنية التقنية تعيق التموضع في محركات البحث.' },
      ],
    },
    deliverables: {
      fr: [
        'Arborescence et maquettes UX/UI',
        'Développement WordPress, Shopify ou sur mesure',
        'Version mobile et performances (Core Web Vitals)',
        'SEO technique de base et données structurées',
        'Formulaires, WhatsApp et suivi des conversions',
        'Formation à l’administration et maintenance',
      ],
      en: [
        'Site structure and UX/UI mockups',
        'WordPress, Shopify or custom development',
        'Mobile version and performance (Core Web Vitals)',
        'Technical SEO basics and structured data',
        'Forms, WhatsApp and conversion tracking',
        'Admin training and maintenance',
      ],
      ar: [
        'هيكلة الموقع ونماذج تجربة المستخدم',
        'تطوير على ووردبريس أو شوبيفاي أو حسب الطلب',
        'نسخة الهاتف والأداء (Core Web Vitals)',
        'أساسيات السيو التقني والبيانات المنظمة',
        'النماذج وواتساب وتتبع التحويلات',
        'التكوين على الإدارة والصيانة',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Combien de temps pour créer un site ?',
          answer:
            'Comptez généralement quatre à huit semaines pour un site vitrine et davantage pour un e-commerce, selon le nombre de pages et de fonctionnalités.',
        },
        {
          question: 'Pourrai-je modifier mon site moi-même ?',
          answer:
            'Oui. Nous livrons un site administrable et formons votre équipe à la mise à jour des contenus.',
        },
      ],
      en: [
        {
          question: 'How long does a website take?',
          answer:
            'Typically four to eight weeks for a showcase site, longer for e-commerce, depending on pages and features.',
        },
        {
          question: 'Can I edit my site myself?',
          answer: 'Yes. We deliver an editable site and train your team to update content.',
        },
      ],
      ar: [
        {
          question: 'كم يستغرق إنشاء موقع؟',
          answer:
            'عادة من أربعة إلى ثمانية أسابيع لموقع تعريفي، وأكثر لمتجر إلكتروني، حسب عدد الصفحات والوظائف.',
        },
        {
          question: 'هل يمكنني تعديل موقعي بنفسي؟',
          answer: 'نعم، نسلم موقعاً قابلاً للإدارة ونكوّن فريقك على تحديث المحتوى.',
        },
      ],
    },
  },
  video: {
    problems: {
      fr: [
        {
          title: 'Contenus peu engageants',
          text: 'Des visuels statiques dans un fil dominé par la vidéo.',
        },
        { title: 'Production lourde', text: 'Organiser un tournage prend du temps à vos équipes.' },
        {
          title: 'Publicités qui s’usent',
          text: 'Les mêmes créations tournent trop longtemps et perdent en efficacité.',
        },
      ],
      en: [
        { title: 'Low-engagement content', text: 'Static visuals in a feed dominated by video.' },
        { title: 'Heavy production', text: 'Organising a shoot takes your team’s time.' },
        { title: 'Ad fatigue', text: 'The same creatives run too long and lose impact.' },
      ],
      ar: [
        { title: 'محتوى قليل التفاعل', text: 'صور ثابتة في فضاء يهيمن عليه الفيديو.' },
        { title: 'إنتاج مرهق', text: 'تنظيم التصوير يأخذ وقت فريقك.' },
        { title: 'إعلانات مستهلكة', text: 'نفس التصاميم تُعرض لمدة طويلة فتفقد فعاليتها.' },
      ],
    },
    deliverables: {
      fr: [
        'Concept et scénario',
        'Tournage sur site ou en studio',
        'Reels, TikTok et formats courts',
        'Contenus UGC avec créateurs',
        'Montage, sous-titres et motion design',
        'Déclinaisons publicitaires par format',
      ],
      en: [
        'Concept and script',
        'On-site or studio shooting',
        'Reels, TikTok and short formats',
        'UGC content with creators',
        'Editing, subtitles and motion design',
        'Ad cut-downs by format',
      ],
      ar: [
        'الفكرة والسيناريو',
        'التصوير في الموقع أو الاستوديو',
        'ريلز وتيك توك والصيغ القصيرة',
        'محتوى المستخدمين مع صناع المحتوى',
        'المونتاج والترجمة والموشن ديزاين',
        'نسخ إعلانية حسب كل صيغة',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Qu’est-ce que le contenu UGC ?',
          answer:
            'Des vidéos tournées par des créateurs au style naturel, proches d’un avis client, très efficaces en publicité sur les réseaux sociaux.',
        },
        {
          question: 'Tournez-vous en dehors de Casablanca ?',
          answer: 'Oui, nous organisons des tournages dans tout le Maroc selon le projet.',
        },
      ],
      en: [
        {
          question: 'What is UGC content?',
          answer:
            'Videos shot by creators in a natural style, close to a customer review, highly effective in social ads.',
        },
        {
          question: 'Do you shoot outside Casablanca?',
          answer: 'Yes, we organise shoots across Morocco depending on the project.',
        },
      ],
      ar: [
        {
          question: 'ما هو محتوى المستخدمين UGC؟',
          answer:
            'فيديوهات يصورها صناع محتوى بأسلوب طبيعي قريب من رأي الزبون، وهي فعالة جداً في الإعلانات على وسائل التواصل.',
        },
        {
          question: 'هل تصورون خارج الدار البيضاء؟',
          answer: 'نعم، ننظم التصوير في جميع أنحاء المغرب حسب المشروع.',
        },
      ],
    },
  },
  data: {
    problems: {
      fr: [
        {
          title: 'Données peu fiables',
          text: 'GA4 et les plateformes publicitaires affichent des chiffres différents.',
        },
        {
          title: 'Pas de vision du ROI',
          text: 'Impossible de relier les dépenses marketing au chiffre d’affaires.',
        },
        {
          title: 'Rapports chronophages',
          text: 'Vos équipes compilent des tableaux à la main chaque mois.',
        },
      ],
      en: [
        { title: 'Unreliable data', text: 'GA4 and ad platforms show different numbers.' },
        { title: 'No view of ROI', text: 'You cannot connect marketing spend to revenue.' },
        {
          title: 'Time-consuming reports',
          text: 'Your team builds spreadsheets by hand every month.',
        },
      ],
      ar: [
        { title: 'بيانات غير موثوقة', text: 'GA4 والمنصات الإعلانية تعرض أرقاماً مختلفة.' },
        { title: 'غياب رؤية للعائد', text: 'لا يمكن ربط الإنفاق التسويقي برقم المعاملات.' },
        { title: 'تقارير تستهلك الوقت', text: 'فريقك يجمع الجداول يدوياً كل شهر.' },
      ],
    },
    deliverables: {
      fr: [
        'Audit du tracking existant',
        'Configuration GA4 et Google Tag Manager',
        'Suivi des formulaires, appels et WhatsApp',
        'Import des conversions hors ligne (CRM)',
        'Tableaux de bord automatisés',
        'Recommandations mensuelles d’optimisation',
      ],
      en: [
        'Existing tracking audit',
        'GA4 and Google Tag Manager setup',
        'Form, call and WhatsApp tracking',
        'Offline conversion imports (CRM)',
        'Automated dashboards',
        'Monthly optimisation recommendations',
      ],
      ar: [
        'تشخيص التتبع الحالي',
        'إعداد GA4 وGoogle Tag Manager',
        'تتبع النماذج والمكالمات وواتساب',
        'استيراد التحويلات خارج الإنترنت (CRM)',
        'لوحات قيادة آلية',
        'توصيات تحسين شهرية',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Pourquoi mes chiffres diffèrent-ils entre GA4 et Meta ?',
          answer:
            'Chaque outil attribue les conversions selon ses propres règles et fenêtres de temps. Nous mettons en place une source de référence commune pour décider.',
        },
        {
          question: 'Le suivi respecte-t-il la vie privée ?',
          answer:
            'Oui : bandeau de consentement, données anonymisées lorsque c’est possible et respect de la loi marocaine 09-08.',
        },
      ],
      en: [
        {
          question: 'Why do GA4 and Meta numbers differ?',
          answer:
            'Each tool attributes conversions with its own rules and time windows. We set up one common source of truth for decisions.',
        },
        {
          question: 'Is tracking privacy-compliant?',
          answer:
            'Yes: consent banner, anonymised data where possible and compliance with Moroccan law 09-08.',
        },
      ],
      ar: [
        {
          question: 'لماذا تختلف الأرقام بين GA4 وMeta؟',
          answer:
            'كل أداة تنسب التحويلات وفق قواعدها ومدد زمنية خاصة، لذلك نضع مصدراً مرجعياً مشتركاً لاتخاذ القرار.',
        },
        {
          question: 'هل يحترم التتبع الخصوصية؟',
          answer:
            'نعم: نافذة موافقة، وبيانات مجهولة الهوية كلما أمكن، واحترام القانون المغربي 09-08.',
        },
      ],
    },
  },
  ai: {
    problems: {
      fr: [
        {
          title: 'Messages sans réponse',
          text: 'Des prospects écrivent le soir ou le week-end et ne reçoivent pas de réponse.',
        },
        {
          title: 'Qualification manuelle',
          text: 'Vos commerciaux passent du temps sur des contacts non qualifiés.',
        },
        { title: 'Tâches répétitives', text: 'Saisie, relances et rapports occupent vos équipes.' },
      ],
      en: [
        {
          title: 'Unanswered messages',
          text: 'Prospects write in the evening or at weekends and get no reply.',
        },
        { title: 'Manual qualification', text: 'Sales reps spend time on unqualified contacts.' },
        {
          title: 'Repetitive tasks',
          text: 'Data entry, follow-ups and reports keep your team busy.',
        },
      ],
      ar: [
        {
          title: 'رسائل بلا رد',
          text: 'عملاء محتملون يراسلونك مساءً أو في العطلة دون أن يتلقوا رداً.',
        },
        { title: 'تأهيل يدوي', text: 'فريق المبيعات يقضي وقته مع جهات اتصال غير مؤهلة.' },
        { title: 'مهام متكررة', text: 'الإدخال والتذكير والتقارير تشغل فرقك.' },
      ],
    },
    deliverables: {
      fr: [
        'Chatbot WhatsApp et site web',
        'Qualification automatique des leads',
        'Agents IA connectés au CRM',
        'Automatisation des relances et des rapports',
        'Base de connaissances de l’entreprise',
        'Suivi des performances et améliorations',
      ],
      en: [
        'WhatsApp and website chatbot',
        'Automatic lead qualification',
        'AI agents connected to your CRM',
        'Automated follow-ups and reports',
        'Company knowledge base',
        'Performance monitoring and improvements',
      ],
      ar: [
        'روبوت محادثة على واتساب والموقع',
        'تأهيل تلقائي للعملاء المحتملين',
        'وكلاء ذكاء اصطناعي مرتبطون بـ CRM',
        'أتمتة التذكيرات والتقارير',
        'قاعدة معارف خاصة بالشركة',
        'متابعة الأداء والتحسين',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Le chatbot parle-t-il darija ?',
          answer:
            'Il peut répondre en français, en arabe, en anglais et comprendre la darija écrite. Les réponses sont validées avec vous avant la mise en ligne.',
        },
        {
          question: 'Que se passe-t-il quand le chatbot ne sait pas répondre ?',
          answer:
            'La conversation est transmise à un membre de votre équipe, avec l’historique, pour une reprise immédiate.',
        },
      ],
      en: [
        {
          question: 'Does the chatbot speak Darija?',
          answer:
            'It can answer in French, Arabic and English and understand written Darija. Answers are approved with you before launch.',
        },
        {
          question: 'What happens when the chatbot cannot answer?',
          answer:
            'The conversation is handed to a team member with its history, so they can pick it up right away.',
        },
      ],
      ar: [
        {
          question: 'هل يتحدث روبوت المحادثة بالدارجة؟',
          answer:
            'يمكنه الرد بالفرنسية والعربية والإنجليزية وفهم الدارجة المكتوبة، ونصادق معك على الأجوبة قبل الإطلاق.',
        },
        {
          question: 'ماذا يحدث إذا لم يعرف الروبوت الجواب؟',
          answer: 'تُحوَّل المحادثة إلى أحد أعضاء فريقك مع سجلها ليتابعها فوراً.',
        },
      ],
    },
  },
  geo: {
    problems: {
      fr: [
        {
          title: 'Absent des réponses IA',
          text: 'ChatGPT ou Gemini citent vos concurrents quand on demande un prestataire.',
        },
        {
          title: 'Informations contradictoires',
          text: 'Votre nom, adresse ou offre varient d’un site à l’autre.',
        },
        {
          title: 'Peu de mentions externes',
          text: 'Les sources que lisent les IA parlent peu de vous.',
        },
      ],
      en: [
        {
          title: 'Missing from AI answers',
          text: 'ChatGPT or Gemini cite competitors when asked for a provider.',
        },
        {
          title: 'Conflicting information',
          text: 'Your name, address or offer vary from one site to another.',
        },
        { title: 'Few external mentions', text: 'The sources AI reads rarely talk about you.' },
      ],
      ar: [
        {
          title: 'غائب عن إجابات الذكاء الاصطناعي',
          text: 'ChatGPT أو Gemini يذكران منافسيك عند السؤال عن مزود خدمة.',
        },
        { title: 'معلومات متضاربة', text: 'اسمك أو عنوانك أو عرضك يختلف من موقع لآخر.' },
        { title: 'إشارات خارجية قليلة', text: 'المصادر التي تقرأها النماذج نادراً ما تتحدث عنك.' },
      ],
    },
    deliverables: {
      fr: [
        'Audit de visibilité sur ChatGPT, Gemini, Perplexity et Copilot',
        'Cohérence de l’entité (site, Google, annuaires, réseaux)',
        'Contenus factuels et facilement citables',
        'Données structurées et accès des robots IA',
        'Plan de mentions externes et relations presse',
        'Suivi mensuel des réponses IA',
      ],
      en: [
        'Visibility audit on ChatGPT, Gemini, Perplexity and Copilot',
        'Entity consistency (site, Google, directories, social)',
        'Factual, easily citable content',
        'Structured data and AI crawler access',
        'External mentions and PR plan',
        'Monthly AI answer monitoring',
      ],
      ar: [
        'تشخيص الظهور في ChatGPT وGemini وPerplexity وCopilot',
        'اتساق الهوية (الموقع، Google، الأدلة، الشبكات)',
        'محتوى واقعي وسهل الاقتباس',
        'البيانات المنظمة ووصول روبوتات الذكاء الاصطناعي',
        'خطة إشارات خارجية وعلاقات إعلامية',
        'متابعة شهرية لإجابات الذكاء الاصطناعي',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Le GEO remplace-t-il le SEO ?',
          answer:
            'Non, il le complète. Les moteurs IA s’appuient largement sur les résultats de recherche et sur les mentions de votre marque : un bon SEO reste la base.',
        },
        {
          question: 'Pouvez-vous garantir une citation par ChatGPT ?',
          answer:
            'Personne ne peut le garantir. Nous travaillons les facteurs qui augmentent la probabilité d’être cité et nous mesurons l’évolution chaque mois.',
        },
      ],
      en: [
        {
          question: 'Does GEO replace SEO?',
          answer:
            'No, it complements it. AI engines rely heavily on search results and brand mentions: good SEO remains the foundation.',
        },
        {
          question: 'Can you guarantee a ChatGPT citation?',
          answer:
            'No one can. We work on the factors that raise the chance of being cited and measure progress every month.',
        },
      ],
      ar: [
        {
          question: 'هل يعوض GEO السيو؟',
          answer:
            'لا، بل يكمله. تعتمد محركات الذكاء الاصطناعي كثيراً على نتائج البحث والإشارات إلى علامتك، لذا يبقى السيو الجيد هو الأساس.',
        },
        {
          question: 'هل تضمنون الظهور في ChatGPT؟',
          answer:
            'لا أحد يمكنه الضمان. نعمل على العوامل التي ترفع احتمال الذكر ونقيس التطور كل شهر.',
        },
      ],
    },
  },
  'google-ads': {
    problems: {
      fr: [
        {
          title: 'Budget gaspillé',
          text: 'Des clics sur des recherches sans intention d’achat (emploi, gratuit, formation).',
        },
        { title: 'Performance Max opaque', text: 'Difficile de savoir où va votre budget.' },
        {
          title: 'Pas de lien avec les ventes',
          text: 'Les conversions comptées ne correspondent pas aux vrais clients.',
        },
      ],
      en: [
        {
          title: 'Wasted budget',
          text: 'Clicks on searches with no purchase intent (jobs, free, training).',
        },
        { title: 'Opaque Performance Max', text: 'Hard to know where your budget goes.' },
        { title: 'No link to sales', text: 'Counted conversions do not match real customers.' },
      ],
      ar: [
        {
          title: 'ميزانية مهدرة',
          text: 'نقرات على عمليات بحث بلا نية شراء (وظائف، مجاني، تكوين).',
        },
        { title: 'Performance Max غامض', text: 'يصعب معرفة أين تذهب ميزانيتك.' },
        { title: 'لا علاقة بالمبيعات', text: 'التحويلات المحسوبة لا تطابق الزبائن الحقيقيين.' },
      ],
    },
    deliverables: {
      fr: [
        'Recherche de mots-clés par intention et par ville',
        'Structure des campagnes Search, PMax et YouTube',
        'Mots-clés négatifs et exclusions',
        'Annonces et extensions optimisées',
        'Import des conversions hors ligne',
        'Optimisation des enchères et reporting',
      ],
      en: [
        'Keyword research by intent and city',
        'Search, PMax and YouTube campaign structure',
        'Negative keywords and exclusions',
        'Optimised ads and assets',
        'Offline conversion imports',
        'Bid optimisation and reporting',
      ],
      ar: [
        'بحث الكلمات المفتاحية حسب النية والمدينة',
        'هيكلة حملات البحث وPMax ويوتيوب',
        'الكلمات السلبية والاستثناءات',
        'إعلانات وإضافات محسنة',
        'استيراد التحويلات خارج الإنترنت',
        'تحسين المزايدات والتقارير',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'En combien de temps Google Ads donne-t-il des résultats ?',
          answer:
            'Les premiers contacts arrivent souvent dès les premières semaines ; il faut ensuite un à deux mois de données pour optimiser le coût par lead.',
        },
        {
          question: 'Êtes-vous propriétaires du compte publicitaire ?',
          answer:
            'Non, le compte vous appartient. Nous y travaillons avec un accès gestionnaire que vous pouvez retirer à tout moment.',
        },
      ],
      en: [
        {
          question: 'How quickly does Google Ads deliver?',
          answer:
            'First enquiries often arrive within the first weeks; one to two months of data are then needed to optimise cost per lead.',
        },
        {
          question: 'Do you own the ad account?',
          answer:
            'No, the account is yours. We work through manager access that you can remove at any time.',
        },
      ],
      ar: [
        {
          question: 'متى تظهر نتائج Google Ads؟',
          answer:
            'غالباً ما تصل الاتصالات الأولى خلال الأسابيع الأولى، ثم نحتاج شهراً إلى شهرين من البيانات لتحسين تكلفة العميل.',
        },
        {
          question: 'هل تملكون الحساب الإعلاني؟',
          answer: 'لا، الحساب ملك لك، ونشتغل عليه بصلاحية مدير يمكنك سحبها في أي وقت.',
        },
      ],
    },
  },
  'meta-ads': {
    problems: {
      fr: [
        {
          title: 'Leads de faible qualité',
          text: 'Beaucoup de formulaires, peu de prospects réellement intéressés.',
        },
        {
          title: 'Suivi perturbé',
          text: 'Le pixel seul ne mesure plus correctement les conversions.',
        },
        {
          title: 'Créations qui s’essoufflent',
          text: 'Les performances chutent après quelques semaines.',
        },
      ],
      en: [
        { title: 'Low-quality leads', text: 'Lots of forms, few genuinely interested prospects.' },
        {
          title: 'Disrupted tracking',
          text: 'The pixel alone no longer measures conversions properly.',
        },
        { title: 'Creative fatigue', text: 'Performance drops after a few weeks.' },
      ],
      ar: [
        { title: 'عملاء ضعيفو الجودة', text: 'نماذج كثيرة وعملاء مهتمون فعلاً قليلون.' },
        { title: 'تتبع مضطرب', text: 'البكسل وحده لم يعد يقيس التحويلات بدقة.' },
        { title: 'تصاميم مستهلكة', text: 'الأداء ينخفض بعد بضعة أسابيع.' },
      ],
    },
    deliverables: {
      fr: [
        'Stratégie d’audiences et de retargeting',
        'Formulaires instantanés et campagnes click-to-WhatsApp',
        'Création et tests de visuels et vidéos',
        'API de conversions et événements serveur',
        'Qualification des leads avec votre équipe',
        'Reporting et optimisation continue',
      ],
      en: [
        'Audience and retargeting strategy',
        'Instant forms and click-to-WhatsApp campaigns',
        'Creative and video testing',
        'Conversions API and server events',
        'Lead qualification with your team',
        'Reporting and continuous optimisation',
      ],
      ar: [
        'استراتيجية الجماهير وإعادة الاستهداف',
        'نماذج فورية وحملات النقر إلى واتساب',
        'إنتاج واختبار الصور والفيديوهات',
        'واجهة التحويلات وأحداث الخادم',
        'تأهيل العملاء مع فريقك',
        'تقارير وتحسين مستمر',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Formulaire instantané ou WhatsApp ?',
          answer:
            'Le formulaire génère plus de volume, WhatsApp souvent des échanges plus qualifiés. Nous testons les deux selon votre activité.',
        },
        {
          question: 'Faut-il un site pour faire de la publicité Meta ?',
          answer: 'Non, mais un site ou une landing page améliore la conversion et le suivi.',
        },
      ],
      en: [
        {
          question: 'Instant form or WhatsApp?',
          answer:
            'Forms bring more volume, WhatsApp often more qualified conversations. We test both for your business.',
        },
        {
          question: 'Do I need a website for Meta ads?',
          answer: 'No, but a website or landing page improves conversion and tracking.',
        },
      ],
      ar: [
        {
          question: 'نموذج فوري أم واتساب؟',
          answer:
            'النموذج يجلب عدداً أكبر، وواتساب غالباً محادثات أكثر تأهيلاً. نختبر الاثنين حسب نشاطك.',
        },
        {
          question: 'هل أحتاج موقعاً للإعلان على Meta؟',
          answer: 'لا، لكن الموقع أو صفحة الهبوط يحسنان التحويل والتتبع.',
        },
      ],
    },
  },
  shopify: {
    problems: {
      fr: [
        { title: 'Taux de conversion faible', text: 'Des visites, mais peu de paniers validés.' },
        {
          title: 'Paiement et livraison',
          text: 'Paiement à la livraison, transporteurs et retours mal intégrés.',
        },
        { title: 'Boutique lente', text: 'Thème et applications alourdissent le chargement.' },
      ],
      en: [
        { title: 'Low conversion rate', text: 'Visits, but few completed checkouts.' },
        {
          title: 'Payment and delivery',
          text: 'Cash on delivery, carriers and returns poorly integrated.',
        },
        { title: 'Slow store', text: 'Theme and apps weigh down loading.' },
      ],
      ar: [
        { title: 'معدل تحويل ضعيف', text: 'زيارات كثيرة وسلات مؤكدة قليلة.' },
        {
          title: 'الدفع والتوصيل',
          text: 'الدفع عند الاستلام وشركات النقل والإرجاع غير مدمجة جيداً.',
        },
        { title: 'متجر بطيء', text: 'القالب والتطبيقات تثقل التحميل.' },
      ],
    },
    deliverables: {
      fr: [
        'Création ou refonte de boutique Shopify',
        'Fiches produits et collections optimisées SEO',
        'Paiement à la livraison, transporteurs et WhatsApp',
        'Optimisation de la vitesse et du tunnel d’achat',
        'Pixel Meta, GA4 et suivi des ventes',
        'Formation et accompagnement après lancement',
      ],
      en: [
        'Shopify store build or redesign',
        'SEO-optimised product pages and collections',
        'Cash on delivery, carriers and WhatsApp',
        'Speed and checkout optimisation',
        'Meta pixel, GA4 and sales tracking',
        'Training and post-launch support',
      ],
      ar: [
        'إنشاء أو تجديد متجر شوبيفاي',
        'صفحات منتجات ومجموعات محسنة للسيو',
        'الدفع عند الاستلام وشركات النقل وواتساب',
        'تحسين السرعة ومسار الشراء',
        'بكسل Meta وGA4 وتتبع المبيعات',
        'التكوين والمواكبة بعد الإطلاق',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Shopify convient-il au marché marocain ?',
          answer:
            'Oui, avec la bonne configuration : paiement à la livraison, transporteurs locaux, langues et prix en dirhams.',
        },
        {
          question: 'Pouvez-vous migrer ma boutique WooCommerce ?',
          answer:
            'Oui, en conservant les produits, les clients et les URL importantes avec des redirections 301.',
        },
      ],
      en: [
        {
          question: 'Does Shopify suit the Moroccan market?',
          answer:
            'Yes, with the right setup: cash on delivery, local carriers, languages and prices in dirhams.',
        },
        {
          question: 'Can you migrate my WooCommerce store?',
          answer: 'Yes, keeping products, customers and key URLs with 301 redirects.',
        },
      ],
      ar: [
        {
          question: 'هل يناسب شوبيفاي السوق المغربية؟',
          answer:
            'نعم، مع الإعداد الصحيح: الدفع عند الاستلام وشركات النقل المحلية واللغات والأسعار بالدرهم.',
        },
        {
          question: 'هل يمكنكم نقل متجري من WooCommerce؟',
          answer: 'نعم، مع الحفاظ على المنتجات والزبائن والروابط المهمة عبر تحويلات 301.',
        },
      ],
    },
  },
  brand: {
    problems: {
      fr: [
        { title: 'Identité datée', text: 'Votre image ne reflète plus votre niveau de service.' },
        {
          title: 'Supports incohérents',
          text: 'Logo, couleurs et ton changent d’un support à l’autre.',
        },
        {
          title: 'Différenciation faible',
          text: 'Vos clients ne voient pas ce qui vous distingue.',
        },
      ],
      en: [
        {
          title: 'Outdated identity',
          text: 'Your image no longer reflects your level of service.',
        },
        {
          title: 'Inconsistent materials',
          text: 'Logo, colours and tone change from one material to another.',
        },
        { title: 'Weak differentiation', text: 'Customers cannot see what sets you apart.' },
      ],
      ar: [
        { title: 'هوية متجاوزة', text: 'صورتك لم تعد تعكس مستوى خدماتك.' },
        { title: 'وسائط غير متسقة', text: 'الشعار والألوان والأسلوب تتغير من وسيلة لأخرى.' },
        { title: 'تميز ضعيف', text: 'عملاؤك لا يرون ما يميزك.' },
      ],
    },
    deliverables: {
      fr: [
        'Plateforme de marque (mission, valeurs, ton)',
        'Création ou refonte du logo',
        'Charte graphique et typographies',
        'Déclinaisons : papeterie, réseaux sociaux, signalétique',
        'Guide d’utilisation de la marque',
        'Fichiers sources dans tous les formats',
      ],
      en: [
        'Brand platform (mission, values, tone)',
        'Logo creation or redesign',
        'Brand guidelines and typography',
        'Applications: stationery, social, signage',
        'Brand usage guide',
        'Source files in every format',
      ],
      ar: [
        'منصة العلامة (المهمة، القيم، الأسلوب)',
        'إنشاء أو تجديد الشعار',
        'الدليل البصري والخطوط',
        'التطبيقات: المطبوعات، وسائل التواصل، اللافتات',
        'دليل استخدام العلامة',
        'الملفات المصدرية بجميع الصيغ',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'Combien de propositions de logo ?',
          answer:
            'Nous présentons plusieurs pistes créatives, puis nous affinons celle que vous retenez jusqu’à validation.',
        },
        {
          question: 'Êtes-vous propriétaire de la marque créée ?',
          answer:
            'Non, les droits d’utilisation vous sont cédés à la livraison, avec tous les fichiers sources.',
        },
      ],
      en: [
        {
          question: 'How many logo proposals?',
          answer:
            'We present several creative directions, then refine your chosen one until approval.',
        },
        {
          question: 'Who owns the brand you create?',
          answer: 'You do: usage rights are transferred on delivery, with all source files.',
        },
      ],
      ar: [
        {
          question: 'كم عدد مقترحات الشعار؟',
          answer: 'نقدم عدة توجهات إبداعية، ثم نطور التوجه الذي تختاره إلى غاية المصادقة.',
        },
        {
          question: 'من يملك العلامة التي تصممونها؟',
          answer: 'أنت، إذ تُنقل إليك حقوق الاستخدام عند التسليم مع جميع الملفات المصدرية.',
        },
      ],
    },
  },
}

/** FAQ supplémentaires par ville (questions propres au marché local). */
export const CITY_FAQS: Record<string, Record<Loc, QA[]>> = {
  casablanca: {
    fr: [
      {
        question: 'Quels services sont les plus demandés à Casablanca ?',
        answer:
          'Le SEO local, Google Ads et la génération de leads B2B, car la concurrence en ligne y est la plus forte du pays.',
      },
    ],
    en: [
      {
        question: 'Which services are most requested in Casablanca?',
        answer:
          'Local SEO, Google Ads and B2B lead generation, as online competition there is the strongest in the country.',
      },
    ],
    ar: [
      {
        question: 'ما الخدمات الأكثر طلباً في الدار البيضاء؟',
        answer:
          'السيو المحلي وإعلانات Google وتوليد العملاء بين الشركات، لأن المنافسة الرقمية فيها هي الأقوى في البلاد.',
      },
    ],
  },
  rabat: {
    fr: [
      {
        question: 'Accompagnez-vous les écoles et établissements privés à Rabat ?',
        answer:
          'Oui : campagnes d’inscription, SEO local, réseaux sociaux et gestion des demandes d’information.',
      },
      {
        question: 'Vous déplacez-vous à Rabat ?',
        answer:
          'Oui, nous organisons des rendez-vous sur place à Rabat, Salé et Témara, en complément du suivi à distance.',
      },
    ],
    en: [
      {
        question: 'Do you work with schools and private institutions in Rabat?',
        answer: 'Yes: enrolment campaigns, local SEO, social media and enquiry management.',
      },
      {
        question: 'Do you travel to Rabat?',
        answer:
          'Yes, we hold on-site meetings in Rabat, Salé and Temara alongside remote follow-up.',
      },
    ],
    ar: [
      {
        question: 'هل ترافقون المدارس والمؤسسات الخاصة في الرباط؟',
        answer: 'نعم: حملات التسجيل والسيو المحلي ووسائل التواصل وتدبير طلبات المعلومات.',
      },
      {
        question: 'هل تتنقلون إلى الرباط؟',
        answer: 'نعم، ننظم لقاءات في الرباط وسلا وتمارة إلى جانب المتابعة عن بعد.',
      },
    ],
  },
  marrakech: {
    fr: [
      {
        question: 'Comment augmenter les réservations directes d’un riad ou d’un hôtel ?',
        answer:
          'En combinant SEO local multilingue, fiche Google optimisée, campagnes Google Hotel Ads ou Meta et un moteur de réservation bien intégré au site.',
      },
      {
        question: 'Travaillez-vous en anglais et en espagnol ?',
        answer:
          'Oui, nous produisons des contenus et des campagnes pour les clientèles internationales de Marrakech.',
      },
    ],
    en: [
      {
        question: 'How can a riad or hotel get more direct bookings?',
        answer:
          'By combining multilingual local SEO, an optimised Google listing, Google Hotel Ads or Meta campaigns and a booking engine well integrated into the site.',
      },
      {
        question: 'Do you work in English and Spanish?',
        answer: 'Yes, we create content and campaigns for Marrakech’s international visitors.',
      },
    ],
    ar: [
      {
        question: 'كيف يرفع رياض أو فندق حجوزاته المباشرة؟',
        answer:
          'بالجمع بين سيو محلي متعدد اللغات وملف Google محسن وحملات Google Hotel Ads أو Meta ومحرك حجز مدمج جيداً في الموقع.',
      },
      {
        question: 'هل تشتغلون بالإنجليزية والإسبانية؟',
        answer: 'نعم، ننتج محتوى وحملات للزبائن الدوليين في مراكش.',
      },
    ],
  },
  tanger: {
    fr: [
      {
        question: 'Accompagnez-vous les industriels de Tanger Med ?',
        answer:
          'Oui : communication B2B, LinkedIn, sites multilingues et génération de leads auprès de donneurs d’ordre internationaux.',
      },
      {
        question: 'Proposez-vous des contenus en espagnol ?',
        answer:
          'Oui, l’espagnol fait partie des langues que nous traitons pour les entreprises du Nord.',
      },
    ],
    en: [
      {
        question: 'Do you work with Tanger Med manufacturers?',
        answer:
          'Yes: B2B communication, LinkedIn, multilingual websites and lead generation with international buyers.',
      },
      {
        question: 'Do you produce content in Spanish?',
        answer: 'Yes, Spanish is one of the languages we handle for northern Moroccan companies.',
      },
    ],
    ar: [
      {
        question: 'هل ترافقون صناعيي طنجة المتوسط؟',
        answer:
          'نعم: التواصل بين الشركات ولينكدإن والمواقع متعددة اللغات وتوليد العملاء لدى الزبائن الدوليين.',
      },
      {
        question: 'هل تنتجون محتوى بالإسبانية؟',
        answer: 'نعم، الإسبانية من اللغات التي نشتغل بها لشركات الشمال.',
      },
    ],
  },
  agadir: {
    fr: [
      {
        question: 'Comment remplir un établissement hors saison à Agadir ?',
        answer:
          'Avec des campagnes ciblées sur les clientèles européennes et marocaines, des offres saisonnières et une présence forte sur Google Maps.',
      },
      {
        question: 'Accompagnez-vous les exportateurs agricoles ?',
        answer:
          'Oui : site B2B multilingue, LinkedIn et présence sur les salons, pour toucher les acheteurs internationaux.',
      },
    ],
    en: [
      {
        question: 'How can an Agadir venue fill up off-season?',
        answer:
          'With campaigns targeting European and Moroccan visitors, seasonal offers and strong Google Maps presence.',
      },
      {
        question: 'Do you work with agricultural exporters?',
        answer:
          'Yes: multilingual B2B websites, LinkedIn and trade show presence to reach international buyers.',
      },
    ],
    ar: [
      {
        question: 'كيف تملأ مؤسسة في أكادير خارج الموسم؟',
        answer:
          'بحملات تستهدف الزبائن الأوروبيين والمغاربة وعروض موسمية وحضور قوي على خرائط Google.',
      },
      {
        question: 'هل ترافقون مصدري المنتجات الفلاحية؟',
        answer:
          'نعم: موقع متعدد اللغات بين الشركات ولينكدإن والحضور في المعارض للوصول إلى المشترين الدوليين.',
      },
    ],
  },
  dakhla: {
    fr: [
      {
        question: 'Accompagnez-vous les centres de kitesurf et lodges de Dakhla ?',
        answer:
          'Oui : site de réservation, SEO en anglais et en français, contenus vidéo et campagnes vers l’Europe.',
      },
      {
        question: 'Travaillez-vous à distance avec Dakhla ?',
        answer:
          'Oui, l’essentiel du suivi se fait à distance, avec des déplacements pour les tournages ou les lancements.',
      },
    ],
    en: [
      {
        question: 'Do you work with Dakhla kitesurf centres and lodges?',
        answer:
          'Yes: booking websites, English and French SEO, video content and campaigns targeting Europe.',
      },
      {
        question: 'Do you work remotely with Dakhla?',
        answer: 'Yes, most follow-up happens remotely, with trips for shoots or launches.',
      },
    ],
    ar: [
      {
        question: 'هل ترافقون مراكز الكايت سيرف والإقامات في الداخلة؟',
        answer:
          'نعم: مواقع الحجز والسيو بالإنجليزية والفرنسية ومحتوى الفيديو وحملات موجهة إلى أوروبا.',
      },
      {
        question: 'هل تشتغلون عن بعد مع الداخلة؟',
        answer: 'نعم، تتم معظم المتابعة عن بعد مع تنقلات للتصوير أو الإطلاق.',
      },
    ],
  },
}
