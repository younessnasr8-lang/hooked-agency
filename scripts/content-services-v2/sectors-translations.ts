/**
 * Traductions EN / AR des 8 pages secteurs ajoutées le 10/12/2026 (ids 57, 58, 59, 62, 63, 64, 65, 66).
 * Source : dernière version FR (_sectors_v latest, 13/12/2026). Champs localisés de la collection `sectors`
 * uniquement. Aucune information absente du FR (pas de chiffre, client, tarif ni classement).
 * Les tableaux localisés (challenges, faqs, seo.secondaryKeywords) sont vides en FR : ils restent vides ici.
 * Slugs EN/AR identiques à ceux de scripts/data/sectors-10.ts (déjà présents dans les brouillons).
 * Contrôle : npx tsx scripts/content-services-v2/check-sectors-translations.ts
 */
export type SectorItem = { title: string; text: string }
export type SectorFaq = { question: string; answer: string }
export type SectorLoc = {
  name: string
  slug: string
  description: string
  h1: string
  intro: string
  challenges: SectorItem[]
  approach: string
  faqs: SectorFaq[]
  seo: { title: string; description: string; primaryKeyword: string; secondaryKeywords: string[] }
}

export const SECTOR_TRANSLATIONS: Record<number, { en: SectorLoc; ar: SectorLoc }> = {
  // 57 — Tourisme et agences de voyages
  57: {
    en: {
      name: 'Tourism and travel agencies',
      slug: 'digital-marketing-tourism-travel-agencies',
      description: 'Visibility and direct bookings for travel agencies, tours and tourist activities.',
      h1: 'Digital marketing for tourism and travel agencies',
      intro:
        'Travellers compare options on Google, Instagram and AI assistants before they book. Hooked Agency helps travel agencies and activity providers get found and chosen, in French, English and Arabic.',
      challenges: [],
      approach: 'Multilingual offer pages, seasonal Google and Meta campaigns, and tracking of WhatsApp enquiries and bookings.',
      faqs: [],
      seo: {
        title: 'Digital marketing for tourism and travel agencies | Hooked',
        description:
          'Travel agencies, tours and activities in Morocco: multilingual website, Google Ads, Meta Ads and AI search visibility with Hooked Agency.',
        primaryKeyword: 'tourism digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'السياحة ووكالات الأسفار',
      slug: 'التسويق-الرقمي-للسياحة-ووكالات-الأسفار',
      description: 'الظهور والحجوزات المباشرة لوكالات الأسفار والجولات والأنشطة السياحية.',
      h1: 'التسويق الرقمي للسياحة ووكالات الأسفار',
      intro:
        'يقارن المسافرون العروض على Google وإنستغرام ومساعدي الذكاء الاصطناعي قبل الحجز. تساعد Hooked Agency وكالات الأسفار ومقدمي الأنشطة على أن يجدهم المسافرون ويختاروهم، بالفرنسية والإنجليزية والعربية.',
      challenges: [],
      approach: 'صفحات عروض متعددة اللغات، وحملات موسمية على Google وMeta، وتتبع طلبات واتساب والحجوزات.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي للسياحة ووكالات الأسفار | Hooked',
        description:
          'وكالات الأسفار والجولات والأنشطة السياحية في المغرب: موقع متعدد اللغات وإعلانات Google وMeta والظهور في محركات الذكاء الاصطناعي مع Hooked Agency.',
        primaryKeyword: 'وكالة التسويق الرقمي للسياحة',
        secondaryKeywords: [],
      },
    },
  },

  // 58 — Cosmétique
  58: {
    en: {
      name: 'Cosmetics',
      slug: 'digital-marketing-cosmetics',
      description: 'Launching beauty brands and products: e-commerce, influencer marketing, UGC and social media advertising.',
      h1: 'Digital marketing for cosmetics brands',
      intro:
        'In beauty, visual proof and recommendations drive sales. Hooked Agency supports brands with creator content, a high-performing online store and measured campaigns.',
      challenges: [],
      approach: 'Carefully crafted product pages, UGC content, well-managed influencer campaigns and product claims verified with the brand.',
      faqs: [],
      seo: {
        title: 'Cosmetics digital marketing in Morocco | Hooked Agency',
        description:
          'Cosmetics brands in Morocco: online store, UGC content, influencer marketing and measured Meta and TikTok advertising, with Hooked Agency.',
        primaryKeyword: 'cosmetics digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'مستحضرات التجميل',
      slug: 'التسويق-الرقمي-لمستحضرات-التجميل',
      description: 'إطلاق علامات ومنتجات التجميل: التجارة الإلكترونية والمؤثرون ومحتوى UGC والإعلانات على شبكات التواصل الاجتماعي.',
      h1: 'التسويق الرقمي لعلامات مستحضرات التجميل',
      intro:
        'في عالم التجميل، الدليل المرئي والتوصية هما ما يصنع البيع. ترافق Hooked Agency العلامات بمحتوى صناع المحتوى ومتجر إلكتروني عالي الأداء وحملات مقاسة النتائج.',
      challenges: [],
      approach: 'صفحات منتجات متقنة ومحتوى UGC وحملات مؤثرين مؤطرة، مع التحقق من ادعاءات المنتجات بالتنسيق مع العلامة.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي لمستحضرات التجميل في المغرب | Hooked',
        description:
          'علامات مستحضرات التجميل في المغرب: متجر إلكتروني ومحتوى UGC وحملات مع المؤثرين وإعلانات Meta وTikTok مقاسة النتائج، مع Hooked Agency.',
        primaryKeyword: 'وكالة التسويق الرقمي لمستحضرات التجميل',
        secondaryKeywords: [],
      },
    },
  },

  // 59 — Parapharmacie
  59: {
    en: {
      name: 'Parapharmacy',
      slug: 'digital-marketing-parapharmacy',
      description: 'Physical and online parapharmacies: product catalog, product SEO, Google Shopping and customer loyalty.',
      h1: 'Digital marketing for parapharmacies',
      intro:
        'Customers compare prices and availability online before visiting a store or placing an order. Hooked Agency structures your catalog, local visibility and online sales, in line with the rules that apply to health products.',
      challenges: [],
      approach: 'Structured catalog, Google Shopping, Google Business Profile listings and messaging reviewed against the applicable regulations.',
      faqs: [],
      seo: {
        title: 'Parapharmacy digital marketing in Morocco | Hooked Agency',
        description:
          'Parapharmacies in Morocco: online store, product SEO, Google Shopping and local visibility, in line with the rules that apply to health products.',
        primaryKeyword: 'parapharmacy digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'شبه الصيدلة',
      slug: 'التسويق-الرقمي-لشبه-الصيدلة',
      description: 'محلات شبه الصيدلة الفعلية والإلكترونية: الكتالوج وسيو المنتجات وGoogle Shopping ووفاء الزبائن.',
      h1: 'التسويق الرقمي لشبه الصيدليات',
      intro:
        'يقارن الزبائن الأسعار ومدى توفر المنتجات عبر الإنترنت قبل التنقل أو الطلب. تنظم Hooked Agency الكتالوج والظهور المحلي والبيع عبر الإنترنت، مع احترام القواعد المطبقة على المنتجات الصحية.',
      challenges: [],
      approach: 'كتالوج منظم وGoogle Shopping وبطاقات Google Business Profile ورسائل يتم التحقق منها وفق القوانين الجاري بها العمل.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي لشبه الصيدليات في المغرب | Hooked',
        description:
          'شبه الصيدليات في المغرب: متجر إلكتروني وسيو المنتجات وGoogle Shopping والظهور المحلي، مع احترام القواعد المطبقة على المنتجات الصحية.',
        primaryKeyword: 'وكالة التسويق الرقمي لشبه الصيدليات',
        secondaryKeywords: [],
      },
    },
  },

  // 62 — Industrie
  62: {
    en: {
      name: 'Manufacturing',
      slug: 'digital-marketing-manufacturing',
      description: 'Manufacturers and subcontractors: B2B leads, export, technical catalogs and trade shows.',
      h1: 'Digital marketing for manufacturing',
      intro:
        'Industrial buyers look for reliable suppliers online, often in English and from abroad. Hooked Agency helps Moroccan manufacturers showcase their capabilities and generate qualified enquiries.',
      challenges: [],
      approach:
        'A multilingual website focused on your actual capabilities and certifications, LinkedIn Ads, English-language SEO and enquiry tracking through to the quote.',
      faqs: [],
      seo: {
        title: 'Manufacturing digital marketing in Morocco | Hooked Agency',
        description:
          'Manufacturers in Morocco: multilingual website, export SEO, LinkedIn Ads and B2B lead generation tracked through to the quote, with Hooked Agency.',
        primaryKeyword: 'manufacturing digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'الصناعة',
      slug: 'التسويق-الرقمي-للصناعة',
      description: 'الصناعيون والمناولون: جلب عملاء من الشركات والتصدير والكتالوجات التقنية والمعارض المهنية.',
      h1: 'التسويق الرقمي للصناعة',
      intro:
        'يبحث المشترون الصناعيون عن موردين موثوقين عبر الإنترنت، وغالبا بالإنجليزية ومن الخارج. تساعد Hooked Agency الصناعيين المغاربة على عرض قدراتهم وجلب طلبات مؤهلة.',
      challenges: [],
      approach:
        'موقع متعدد اللغات يبرز القدرات والشهادات الفعلية، وإعلانات LinkedIn، وسيو باللغة الإنجليزية، وتتبع الطلبات حتى مرحلة عرض السعر.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي للصناعة في المغرب | Hooked Agency',
        description:
          'الصناعيون في المغرب: موقع متعدد اللغات وسيو للتصدير وإعلانات LinkedIn وجلب عملاء من الشركات مع تتبع الطلبات حتى عرض السعر، مع Hooked Agency.',
        primaryKeyword: 'وكالة التسويق الرقمي للصناعة',
        secondaryKeywords: [],
      },
    },
  },

  // 63 — Banque et assurance
  63: {
    en: {
      name: 'Banking and insurance',
      slug: 'digital-marketing-banking-insurance',
      description: 'Financial institutions and insurers: educational content, compliant messaging and measurement.',
      h1: 'Digital marketing for banking and insurance',
      intro:
        'In a regulated sector, every message commits the institution. Hooked Agency produces clear content and measured campaigns, approved by your compliance teams before they go live.',
      challenges: [],
      approach: 'Educational content, measured application journeys, structured data and a compliance approval workflow.',
      faqs: [],
      seo: {
        title: 'Banking and insurance digital marketing in Morocco | Hooked',
        description:
          'Banks and insurers in Morocco: educational content, measured campaigns and a compliance approval workflow before anything goes live, with Hooked Agency.',
        primaryKeyword: 'banking and insurance digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'الأبناك والتأمين',
      slug: 'التسويق-الرقمي-للأبناك-والتأمين',
      description: 'المؤسسات المالية وشركات التأمين: محتوى تثقيفي ورسائل مطابقة لمتطلبات الامتثال وقياس النتائج.',
      h1: 'التسويق الرقمي للأبناك والتأمين',
      intro:
        'في قطاع خاضع للتنظيم، كل رسالة تُلزم المؤسسة. تنتج Hooked Agency محتوى واضحا وحملات مقاسة، تصادق عليها فرق الامتثال لديكم قبل النشر.',
      challenges: [],
      approach: 'محتوى تثقيفي، ومسارات اكتتاب مقاسة، وبيانات منظمة، ومسار مصادقة من طرف فريق الامتثال.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي للأبناك والتأمين في المغرب | Hooked',
        description:
          'الأبناك وشركات التأمين في المغرب: محتوى تثقيفي واضح وحملات مقاسة ومسار مصادقة من فرق الامتثال قبل أي نشر، مع Hooked Agency.',
        primaryKeyword: 'وكالة التسويق الرقمي للأبناك والتأمين',
        secondaryKeywords: [],
      },
    },
  },

  // 64 — Finance et Fintech
  64: {
    en: {
      name: 'Finance and fintech',
      slug: 'digital-marketing-finance-fintech',
      description: 'Fintechs, payment institutions and lending companies: user acquisition and trust.',
      h1: 'Digital marketing for finance and fintech',
      intro:
        'A fintech has to prove it is trustworthy while acquiring users at a controlled cost. Hooked Agency combines growth marketing, expert content and visibility in AI search engines.',
      challenges: [],
      approach: 'Acquisition tests, optimised sign-up journeys, trust-building content and measurement through to activation.',
      faqs: [],
      seo: {
        title: 'Finance and fintech digital marketing in Morocco | Hooked',
        description:
          'Fintechs and financial companies in Morocco: growth marketing, sign-up journeys, expert content and AI search visibility with Hooked Agency.',
        primaryKeyword: 'fintech digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'المالية والتكنولوجيا المالية',
      slug: 'التسويق-الرقمي-للمالية-والتكنولوجيا-المالية',
      description: 'شركات التكنولوجيا المالية ومؤسسات الأداء وشركات التمويل: اكتساب المستخدمين وبناء الثقة.',
      h1: 'التسويق الرقمي للمالية والتكنولوجيا المالية',
      intro:
        'على شركة التكنولوجيا المالية أن تثبت موثوقيتها وأن تكتسب المستخدمين بتكلفة متحكم فيها. تجمع Hooked Agency بين تسويق النمو ومحتوى الخبرة والظهور في محركات الذكاء الاصطناعي.',
      challenges: [],
      approach: 'اختبارات الاكتساب، ومسارات تسجيل محسنة، ومحتوى يعزز الثقة، وقياس النتائج حتى التفعيل.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي للمالية والتكنولوجيا المالية | Hooked',
        description:
          'شركات التكنولوجيا المالية والشركات المالية في المغرب: تسويق النمو ومسارات التسجيل ومحتوى الخبرة والظهور في الذكاء الاصطناعي مع Hooked Agency.',
        primaryKeyword: 'وكالة التسويق الرقمي للتكنولوجيا المالية',
        secondaryKeywords: [],
      },
    },
  },

  // 65 — Logistique
  65: {
    en: {
      name: 'Logistics',
      slug: 'digital-marketing-logistics',
      description: 'Carriers, freight forwarders and warehouses: B2B quote requests, export and logistics zones.',
      h1: 'Digital marketing for logistics',
      intro:
        'Shippers look for a logistics partner that is reliable, responsive and easy to reach. Hooked Agency helps carriers and freight forwarders generate qualified quote requests, in Morocco and internationally.',
      challenges: [],
      approach: 'Service pages by freight flow and destination, quote forms, LinkedIn and SEO in French and English.',
      faqs: [],
      seo: {
        title: 'Logistics & transport digital marketing in Morocco | Hooked',
        description:
          'Carriers and freight forwarders in Morocco: service pages, quote forms, LinkedIn and bilingual SEO to generate B2B enquiries.',
        primaryKeyword: 'logistics digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'اللوجستيك',
      slug: 'التسويق-الرقمي-للوجستيك',
      description: 'شركات النقل ووكلاء العبور والمستودعات: طلبات عروض الأسعار من الشركات والتصدير والمناطق اللوجستية.',
      h1: 'التسويق الرقمي للوجستيك',
      intro:
        'يبحث الشاحنون عن شريك لوجستي موثوق وسريع الاستجابة ويسهل التواصل معه. تساعد Hooked Agency شركات النقل ووكلاء العبور على جلب طلبات عروض أسعار مؤهلة، داخل المغرب وعلى الصعيد الدولي.',
      challenges: [],
      approach: 'صفحات خدمات حسب نوع التدفق والوجهة، ونماذج طلب عرض السعر، وLinkedIn، وسيو بالفرنسية والإنجليزية.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي للوجستيك والنقل في المغرب | Hooked',
        description:
          'شركات النقل ووكلاء العبور في المغرب: صفحات خدمات ونماذج طلب عروض الأسعار وLinkedIn وسيو بالفرنسية والإنجليزية لجلب طلبات الشركات.',
        primaryKeyword: 'وكالة التسويق الرقمي للوجستيك',
        secondaryKeywords: [],
      },
    },
  },

  // 66 — Agroalimentaire
  66: {
    en: {
      name: 'Food and agribusiness',
      slug: 'digital-marketing-food-agribusiness',
      description: 'Producers, cooperatives and food brands: branding, export, distribution and consumer marketing.',
      h1: 'Digital marketing for food and agribusiness',
      intro:
        'From field to shelf, a food brand has to win over both trade buyers and consumers. Hooked Agency builds the brand image, content and sales tools for export markets and the local market alike.',
      challenges: [],
      approach: 'Brand identity and digital packaging, a multilingual export catalog, production videos and consumer campaigns.',
      faqs: [],
      seo: {
        title: 'Food and agribusiness digital marketing in Morocco | Hooked',
        description:
          'Food brands and producers in Morocco: brand identity, multilingual export catalog, videos and consumer campaigns with Hooked Agency.',
        primaryKeyword: 'food industry digital marketing agency',
        secondaryKeywords: [],
      },
    },
    ar: {
      name: 'الصناعات الغذائية',
      slug: 'التسويق-الرقمي-للصناعات-الغذائية',
      description: 'المنتجون والتعاونيات والعلامات الغذائية: العلامة التجارية والتصدير والتوزيع والجمهور العريض.',
      h1: 'التسويق الرقمي للصناعات الغذائية',
      intro:
        'من الحقل إلى رفوف المتاجر، على العلامة الغذائية أن تقنع المشترين المهنيين والمستهلكين معا. تبني Hooked Agency الصورة والمحتوى والأدوات التجارية، للتصدير كما للسوق المحلية.',
      challenges: [],
      approach: 'الهوية البصرية والتغليف الرقمي، وكتالوج تصدير متعدد اللغات، وفيديوهات عن الإنتاج، وحملات موجهة للجمهور العريض.',
      faqs: [],
      seo: {
        title: 'التسويق الرقمي للصناعات الغذائية في المغرب | Hooked',
        description:
          'علامات ومنتجو الصناعات الغذائية في المغرب: الهوية البصرية وكتالوج تصدير متعدد اللغات وفيديوهات وحملات للجمهور العريض مع Hooked Agency.',
        primaryKeyword: 'وكالة التسويق الرقمي للصناعات الغذائية',
        secondaryKeywords: [],
      },
    },
  },
}
