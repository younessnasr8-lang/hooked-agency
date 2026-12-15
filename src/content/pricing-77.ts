import type { PricingDef } from './pricing'

/**
 * Pages tarifs des services du méga-menu créés au lot 4 (architecture 77). Aucun montant : « Sur devis ».
 * Facteurs, prestations incluses et exclusions décrivent le périmètre réel du service, sans prix ni résultat chiffré.
 */
const THIRD = {
  fr: 'Les licences, abonnements et outils tiers (facturés à votre nom)',
  en: 'Third-party licences, subscriptions and tools (billed in your name)',
  ar: 'التراخيص والاشتراكات والأدوات الخارجية (تُفوتر باسمك)',
}
const MEDIA = {
  fr: 'Le budget publicitaire, payé directement aux plateformes',
  en: 'The media budget, paid directly to the platforms',
  ar: 'الميزانية الإعلانية، تُدفع مباشرة إلى المنصات',
}

export const PRICING_77: PricingDef[] = [
  {
    service: 'agence-digitale',
    formats: ['audit', 'monthly', 'project'],
    loc: {
      fr: {
        factors: ['Nombre de canaux pilotés (SEO, publicité, réseaux sociaux, e-mail)', 'Production de contenus et de visuels', 'Travaux sur le site et le tracking', 'Nombre de marques, de marchés et de langues', 'Fréquence des points et du reporting'],
        included: ['Stratégie et plan d’action trimestriel', 'Pilotage des canaux retenus', 'Tableau de bord des résultats', 'Point régulier avec un interlocuteur unique'],
        excluded: [MEDIA.fr, THIRD.fr],
        faqs: [
          { question: 'Peut-on commencer par un seul canal ?', answer: 'Oui. L’accompagnement peut démarrer par le canal prioritaire, puis s’étendre selon les résultats mesurés.' },
          { question: 'Le budget est-il mensuel ?', answer: 'Le pilotage est le plus souvent mensuel ; les travaux ponctuels (site, audit, tournage) font l’objet d’un devis séparé.' },
        ],
      },
      en: {
        factors: ['Number of channels managed (SEO, ads, social media, email)', 'Content and visual production', 'Website and tracking work', 'Number of brands, markets and languages', 'Frequency of meetings and reporting'],
        included: ['Strategy and quarterly action plan', 'Management of the chosen channels', 'Results dashboard', 'Regular meetings with a single contact'],
        excluded: [MEDIA.en, THIRD.en],
        faqs: [
          { question: 'Can we start with a single channel?', answer: 'Yes. Support can start with the priority channel, then expand based on measured results.' },
          { question: 'Is the budget monthly?', answer: 'Management is usually monthly; one-off work (website, audit, shoot) is quoted separately.' },
        ],
      },
      ar: {
        factors: ['عدد القنوات المدارة (السيو والإعلانات ووسائل التواصل والبريد)', 'إنتاج المحتوى والتصاميم', 'أشغال الموقع والتتبع', 'عدد العلامات والأسواق واللغات', 'وتيرة الاجتماعات والتقارير'],
        included: ['استراتيجية وخطة عمل فصلية', 'تدبير القنوات المختارة', 'لوحة قيادة للنتائج', 'اجتماعات منتظمة مع محاور واحد'],
        excluded: [MEDIA.ar, THIRD.ar],
        faqs: [
          { question: 'هل يمكن البدء بقناة واحدة؟', answer: 'نعم. يمكن أن تبدأ المواكبة بالقناة ذات الأولوية ثم تتوسع حسب النتائج المقاسة.' },
          { question: 'هل الميزانية شهرية؟', answer: 'التدبير شهري في الغالب، أما الأشغال الظرفية (الموقع والتدقيق والتصوير) فلها عرض سعر منفصل.' },
        ],
      },
    },
  },
  {
    service: 'agence-youtube-ads',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        factors: ['Nombre de campagnes et de formats (in-stream, Shorts, Discovery)', 'Production ou adaptation des vidéos', 'Audiences, marchés et langues', 'Mise en place du suivi des conversions', 'Fréquence du reporting'],
        included: ['Structure des campagnes et ciblage', 'Paramétrage du suivi des conversions', 'Tests d’annonces et optimisation', 'Rapport mensuel'],
        excluded: [MEDIA.fr, 'La production des vidéos, sauf si elle est prévue au devis'],
        faqs: [
          { question: 'Faut-il déjà avoir des vidéos ?', answer: 'Non. Nous pouvons adapter vos vidéos existantes ou chiffrer leur production séparément.' },
          { question: 'Les frais de gestion dépendent-ils du budget média ?', answer: 'Ils sont fixés sur devis selon le périmètre ; le budget média est payé directement à Google.' },
        ],
      },
      en: {
        factors: ['Number of campaigns and formats (in-stream, Shorts, Discovery)', 'Video production or adaptation', 'Audiences, markets and languages', 'Conversion tracking setup', 'Reporting frequency'],
        included: ['Campaign structure and targeting', 'Conversion tracking setup', 'Ad testing and optimisation', 'Monthly report'],
        excluded: [MEDIA.en, 'Video production, unless included in the quote'],
        faqs: [
          { question: 'Do we need existing videos?', answer: 'No. We can adapt your existing videos or quote their production separately.' },
          { question: 'Do management fees depend on media spend?', answer: 'They are quoted based on scope; the media budget is paid directly to Google.' },
        ],
      },
      ar: {
        factors: ['عدد الحملات والصيغ (in-stream وShorts وDiscovery)', 'إنتاج الفيديوهات أو تكييفها', 'الجماهير والأسواق واللغات', 'ضبط تتبع التحويلات', 'وتيرة التقارير'],
        included: ['بنية الحملات والاستهداف', 'ضبط تتبع التحويلات', 'اختبار الإعلانات وتحسينها', 'تقرير شهري'],
        excluded: [MEDIA.ar, 'إنتاج الفيديوهات إلا إذا نص عليه عرض السعر'],
        faqs: [
          { question: 'هل يلزم أن تكون لدينا فيديوهات؟', answer: 'لا. يمكننا تكييف فيديوهاتك الحالية أو تقدير إنتاجها في عرض منفصل.' },
          { question: 'هل ترتبط أتعاب التدبير بالميزانية الإعلانية؟', answer: 'تحدد بعرض سعر حسب نطاق العمل، وتدفع الميزانية الإعلانية مباشرة إلى Google.' },
        ],
      },
    },
  },
  {
    service: 'agence-web',
    formats: ['project', 'monthly', 'training'],
    loc: {
      fr: {
        factors: ['Type de projet : site vitrine, e-commerce, plateforme ou application', 'Nombre de pages, de langues et de gabarits', 'Fonctionnalités et intégrations (CRM, paiement, API)', 'Rédaction et production des contenus', 'Maintenance et évolutions après la mise en ligne'],
        included: ['Cadrage et arborescence', 'Maquettes et développement', 'Optimisation SEO et performance de base', 'Mise en ligne et formation'],
        excluded: ['Le nom de domaine et l’hébergement (à votre nom)', THIRD.fr],
        faqs: [
          { question: 'Quelle technologie utilisez-vous ?', answer: 'Elle est choisie selon le projet : WordPress, Shopify, Next.js ou développement sur mesure, avec une justification écrite.' },
          { question: 'Le site nous appartient-il ?', answer: 'Oui : domaine, hébergement, contenus et accès administrateur sont à votre nom.' },
        ],
      },
      en: {
        factors: ['Project type: brochure site, e-commerce, platform or application', 'Number of pages, languages and templates', 'Features and integrations (CRM, payment, API)', 'Content writing and production', 'Maintenance and improvements after launch'],
        included: ['Scoping and site structure', 'Mock-ups and development', 'Basic SEO and performance optimisation', 'Launch and training'],
        excluded: ['Domain name and hosting (in your name)', THIRD.en],
        faqs: [
          { question: 'Which technology do you use?', answer: 'It depends on the project: WordPress, Shopify, Next.js or custom development, with a written rationale.' },
          { question: 'Do we own the website?', answer: 'Yes: domain, hosting, content and admin access are in your name.' },
        ],
      },
      ar: {
        factors: ['نوع المشروع: موقع تعريفي أو متجر أو منصة أو تطبيق', 'عدد الصفحات واللغات والقوالب', 'الوظائف والربط (نظام إدارة العملاء والأداء والواجهات البرمجية)', 'كتابة المحتوى وإنتاجه', 'الصيانة والتطوير بعد الإطلاق'],
        included: ['التأطير وهيكلة الموقع', 'النماذج والتطوير', 'تحسين أساسي للسيو والأداء', 'الإطلاق والتدريب'],
        excluded: ['اسم النطاق والاستضافة (باسمك)', THIRD.ar],
        faqs: [
          { question: 'ما التقنية التي تستعملونها؟', answer: 'تختار حسب المشروع: WordPress أو Shopify أو Next.js أو تطوير مخصص، مع تبرير مكتوب.' },
          { question: 'هل الموقع ملك لنا؟', answer: 'نعم: النطاق والاستضافة والمحتوى وصلاحية المدير باسمك.' },
        ],
      },
    },
  },
  {
    service: 'creation-site-e-commerce',
    formats: ['project', 'monthly', 'training'],
    loc: {
      fr: {
        factors: ['Plateforme (Shopify, WooCommerce ou sur mesure)', 'Nombre de produits, de variantes et de langues', 'Paiement, livraison et paiement à la livraison', 'Intégrations : ERP, stocks, CRM, marketplaces', 'Photos et fiches produits'],
        included: ['Conception de la boutique et du tunnel d’achat', 'Paramétrage du paiement et de la livraison', 'Suivi des conversions e-commerce', 'Formation à la gestion des commandes'],
        excluded: ['Les frais de la plateforme et des moyens de paiement', THIRD.fr],
        faqs: [
          { question: 'Gérez-vous le paiement à la livraison ?', answer: 'Oui, avec la confirmation des commandes et le suivi des retours, très présents au Maroc.' },
          { question: 'Pouvez-vous importer notre catalogue ?', answer: 'Oui, depuis un fichier ou votre ERP ; le volume et la qualité des données entrent dans le devis.' },
        ],
      },
      en: {
        factors: ['Platform (Shopify, WooCommerce or custom)', 'Number of products, variants and languages', 'Payment, delivery and cash on delivery', 'Integrations: ERP, stock, CRM, marketplaces', 'Product photos and pages'],
        included: ['Store and checkout design', 'Payment and delivery setup', 'E-commerce conversion tracking', 'Order management training'],
        excluded: ['Platform and payment provider fees', THIRD.en],
        faqs: [
          { question: 'Do you handle cash on delivery?', answer: 'Yes, with order confirmation and returns tracking, which are common in Morocco.' },
          { question: 'Can you import our catalogue?', answer: 'Yes, from a file or your ERP; data volume and quality are part of the quote.' },
        ],
      },
      ar: {
        factors: ['المنصة (Shopify أو WooCommerce أو تطوير مخصص)', 'عدد المنتجات والصيغ واللغات', 'الأداء والتوصيل والدفع عند الاستلام', 'الربط بتخطيط الموارد والمخزون ونظام إدارة العملاء والأسواق الإلكترونية', 'صور المنتجات وبطاقاتها'],
        included: ['تصميم المتجر ومسار الشراء', 'ضبط الأداء والتوصيل', 'تتبع تحويلات التجارة الإلكترونية', 'التدريب على تدبير الطلبيات'],
        excluded: ['رسوم المنصة ووسائل الأداء', THIRD.ar],
        faqs: [
          { question: 'هل تدبرون الدفع عند الاستلام؟', answer: 'نعم، مع تأكيد الطلبيات وتتبع المرتجعات الشائعة في المغرب.' },
          { question: 'هل يمكنكم استيراد كتالوجنا؟', answer: 'نعم، من ملف أو من نظام تخطيط الموارد، ويدخل حجم البيانات وجودتها في عرض السعر.' },
        ],
      },
    },
  },
  {
    service: 'production-video',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: ['Type de vidéo : institutionnelle, publicitaire, produit, événement', 'Nombre de jours et de lieux de tournage', 'Équipe, comédiens, voix off et matériel', 'Montage, motion design, sous-titres et langues', 'Formats de diffusion et droits d’utilisation'],
        included: ['Écriture du scénario et découpage', 'Tournage', 'Montage, étalonnage et mixage', 'Livraison aux formats de diffusion'],
        excluded: ['Les droits musicaux premium, lieux payants et autorisations spéciales, sauf mention au devis', MEDIA.fr],
        faqs: [
          { question: 'Combien de corrections sont prévues ?', answer: 'Le nombre de séries de corrections est fixé au devis, à chaque étape : scénario, premier montage, version finale.' },
          { question: 'Tournez-vous hors de Casablanca ?', answer: 'Oui, partout au Maroc ; les déplacements sont chiffrés au devis.' },
        ],
      },
      en: {
        factors: ['Video type: corporate, advertising, product, event', 'Number of shooting days and locations', 'Crew, actors, voice-over and equipment', 'Editing, motion design, subtitles and languages', 'Distribution formats and usage rights'],
        included: ['Script writing and shot list', 'Shooting', 'Editing, colour grading and sound mix', 'Delivery in distribution formats'],
        excluded: ['Premium music rights, paid locations and special permits, unless stated in the quote', MEDIA.en],
        faqs: [
          { question: 'How many rounds of changes are included?', answer: 'The number of revision rounds is set in the quote at each stage: script, first cut, final version.' },
          { question: 'Do you shoot outside Casablanca?', answer: 'Yes, anywhere in Morocco; travel is included in the quote.' },
        ],
      },
      ar: {
        factors: ['نوع الفيديو: مؤسساتي أو إعلاني أو منتج أو حدث', 'عدد أيام التصوير ومواقعه', 'الفريق والممثلون والتعليق الصوتي والمعدات', 'المونتاج والرسوم المتحركة والترجمة واللغات', 'صيغ البث وحقوق الاستعمال'],
        included: ['كتابة السيناريو والتقطيع', 'التصوير', 'المونتاج وتصحيح الألوان والمزج الصوتي', 'التسليم بصيغ البث'],
        excluded: ['حقوق الموسيقى المدفوعة والأماكن المؤداة والتراخيص الخاصة إلا إذا ذكرت في عرض السعر', MEDIA.ar],
        faqs: [
          { question: 'كم عدد التعديلات المتوقعة؟', answer: 'يحدد عدد جولات التعديل في عرض السعر لكل مرحلة: السيناريو والمونتاج الأول والنسخة النهائية.' },
          { question: 'هل تصورون خارج الدار البيضاء؟', answer: 'نعم، في كل أنحاء المغرب، وتحتسب التنقلات في عرض السعر.' },
        ],
      },
    },
  },
  {
    service: 'motion-design',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: ['Durée et nombre de vidéos', 'Style : 2D, typographie animée, 3D', 'Création des illustrations ou reprise de votre charte', 'Voix off, musique, sous-titres et langues', 'Déclinaisons de formats (vertical, carré, horizontal)'],
        included: ['Script et storyboard', 'Création graphique et animation', 'Habillage sonore', 'Livraison aux formats demandés'],
        excluded: ['Les voix off de comédiens premium, sauf mention au devis', THIRD.fr],
        faqs: [
          { question: 'Pouvez-vous animer notre logo ?', answer: 'Oui, à partir de vos fichiers sources, pour les vidéos, les réseaux sociaux et les présentations.' },
          { question: 'Recevons-nous les fichiers sources ?', answer: 'Les fichiers livrés et la cession des droits sont précisés au devis.' },
        ],
      },
      en: {
        factors: ['Length and number of videos', 'Style: 2D, kinetic typography, 3D', 'New illustrations or your existing brand guidelines', 'Voice-over, music, subtitles and languages', 'Format variations (vertical, square, horizontal)'],
        included: ['Script and storyboard', 'Graphic design and animation', 'Sound design', 'Delivery in the requested formats'],
        excluded: ['Premium voice-over talent, unless stated in the quote', THIRD.en],
        faqs: [
          { question: 'Can you animate our logo?', answer: 'Yes, from your source files, for videos, social media and presentations.' },
          { question: 'Do we receive the source files?', answer: 'Delivered files and rights transfer are specified in the quote.' },
        ],
      },
      ar: {
        factors: ['مدة الفيديوهات وعددها', 'الأسلوب: ثنائي الأبعاد أو نصوص متحركة أو ثلاثي الأبعاد', 'إنشاء الرسوم أو اعتماد هويتك البصرية', 'التعليق الصوتي والموسيقى والترجمة واللغات', 'صيغ متعددة (عمودي ومربع وأفقي)'],
        included: ['السيناريو ولوحة القصة', 'التصميم والتحريك', 'المؤثرات الصوتية', 'التسليم بالصيغ المطلوبة'],
        excluded: ['أصوات المعلقين المحترفين المميزين إلا إذا ذكرت في عرض السعر', THIRD.ar],
        faqs: [
          { question: 'هل يمكنكم تحريك شعارنا؟', answer: 'نعم، انطلاقا من ملفاتك الأصلية، للفيديوهات ووسائل التواصل والعروض.' },
          { question: 'هل نتسلم الملفات المصدرية؟', answer: 'تحدد الملفات المسلمة ونقل الحقوق في عرض السعر.' },
        ],
      },
    },
  },
  {
    service: 'photographie-professionnelle',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: ['Type de séance : produits, équipe, lieux, événement', 'Nombre de photos livrées et de jours de prise de vue', 'Lieu : studio ou sur site, au Maroc', 'Retouche, détourage et déclinaisons', 'Droits d’utilisation (web, impression, publicité)'],
        included: ['Préparation de la séance', 'Prise de vue', 'Sélection et retouche', 'Livraison en haute définition et formats web'],
        excluded: ['Location de lieux, mannequins et stylisme, sauf mention au devis', THIRD.fr],
        faqs: [
          { question: 'Quel délai de livraison ?', answer: 'Il est fixé au devis selon le nombre de photos et le niveau de retouche.' },
          { question: 'Pouvons-nous utiliser les photos en publicité ?', answer: 'Oui, selon les droits d’utilisation précisés au devis.' },
        ],
      },
      en: {
        factors: ['Session type: products, team, premises, event', 'Number of photos delivered and shooting days', 'Location: studio or on site, in Morocco', 'Retouching, cut-outs and variations', 'Usage rights (web, print, advertising)'],
        included: ['Session preparation', 'Photography', 'Selection and retouching', 'Delivery in high resolution and web formats'],
        excluded: ['Location hire, models and styling, unless stated in the quote', THIRD.en],
        faqs: [
          { question: 'What is the delivery time?', answer: 'It is set in the quote based on the number of photos and level of retouching.' },
          { question: 'Can we use the photos in advertising?', answer: 'Yes, according to the usage rights stated in the quote.' },
        ],
      },
      ar: {
        factors: ['نوع الجلسة: منتجات أو فريق أو مقرات أو حدث', 'عدد الصور المسلمة وأيام التصوير', 'المكان: استوديو أو في الموقع داخل المغرب', 'التعديل وفصل الخلفية والصيغ', 'حقوق الاستعمال (الويب والطباعة والإعلانات)'],
        included: ['تحضير الجلسة', 'التصوير', 'الاختيار والتعديل', 'التسليم بدقة عالية وبصيغ الويب'],
        excluded: ['كراء الأماكن وعارضو الأزياء والتنسيق إلا إذا ذكرت في عرض السعر', THIRD.ar],
        faqs: [
          { question: 'ما أجل التسليم؟', answer: 'يحدد في عرض السعر حسب عدد الصور ومستوى التعديل.' },
          { question: 'هل يمكننا استعمال الصور في الإعلانات؟', answer: 'نعم، حسب حقوق الاستعمال المحددة في عرض السعر.' },
        ],
      },
    },
  },
  {
    service: 'sms-marketing',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: ['Volume et fréquence des envois', 'Segmentation et qualité de la base de contacts', 'Rédaction des messages et langues', 'Automatisations (rappels, relances, confirmations)', 'Intégration avec le CRM ou la boutique'],
        included: ['Vérification du consentement et de la base', 'Paramétrage de l’expéditeur et des campagnes', 'Rédaction des messages', 'Rapport des envois et des clics'],
        excluded: ['Le coût des SMS facturé par l’opérateur ou la plateforme', THIRD.fr],
        faqs: [
          { question: 'Le coût des SMS est-il inclus ?', answer: 'Non. Il est facturé par l’opérateur ou la plateforme d’envoi, à votre nom ; nous l’estimons avant chaque campagne.' },
          { question: 'Peut-on envoyer à des numéros achetés ?', answer: 'Non. Nous n’envoyons qu’à des contacts qui ont donné leur accord, conformément à la loi 09-08.' },
        ],
      },
      en: {
        factors: ['Volume and frequency of sends', 'Segmentation and contact list quality', 'Message writing and languages', 'Automations (reminders, follow-ups, confirmations)', 'CRM or store integration'],
        included: ['Consent and list check', 'Sender and campaign setup', 'Message writing', 'Send and click report'],
        excluded: ['SMS costs billed by the operator or platform', THIRD.en],
        faqs: [
          { question: 'Are SMS costs included?', answer: 'No. They are billed by the operator or sending platform in your name; we estimate them before each campaign.' },
          { question: 'Can we send to purchased numbers?', answer: 'No. We only send to contacts who have given consent, in line with Moroccan law 09-08.' },
        ],
      },
      ar: {
        factors: ['حجم الإرسال ووتيرته', 'تقسيم قاعدة جهات الاتصال وجودتها', 'كتابة الرسائل واللغات', 'الأتمتة (التذكيرات والمتابعات والتأكيدات)', 'الربط بنظام إدارة العملاء أو المتجر'],
        included: ['التحقق من الموافقة والقاعدة', 'ضبط المرسل والحملات', 'كتابة الرسائل', 'تقرير الإرسال والنقرات'],
        excluded: ['تكلفة الرسائل التي يفوترها المشغل أو المنصة', THIRD.ar],
        faqs: [
          { question: 'هل تكلفة الرسائل مشمولة؟', answer: 'لا. يفوترها المشغل أو منصة الإرسال باسمك، ونقدرها قبل كل حملة.' },
          { question: 'هل يمكن الإرسال إلى أرقام مشتراة؟', answer: 'لا. نرسل فقط إلى جهات اتصال أعطت موافقتها وفق القانون 09-08.' },
        ],
      },
    },
  },
]
