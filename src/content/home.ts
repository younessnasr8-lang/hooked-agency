import type { Locale } from '@/i18n/config'

/**
 * Contenu éditorial de la page d'accueil (FR / EN / AR).
 * Règles : aucune statistique, certification, classement ou référence non vérifiée ici —
 * les chiffres et logos passent par les collections avec champ `verified`.
 * Les liens de services sont des slugs FR, résolus dans la langue de la page uniquement s'ils sont publiés.
 */
type Step = { title: string; text: string; service?: string }
export type HomeContent = {
  intro: { eyebrow: string; title: string; answer: string[]; facts: string[]; aboutLabel: string }
  services: { eyebrow: string; title: string; text: string; all: string }
  leads: { eyebrow: string; title: string; text: string; steps: Step[] }
  seoGeo: {
    eyebrow: string
    title: string
    text: string
    points: { title: string; text: string; service?: string; tool?: string }[]
  }
  cities: { eyebrow: string; title: string; text: string }
  sectors: { eyebrow: string; title: string; text: string }
  tech: {
    eyebrow: string
    title: string
    text: string
    groups: { name: string; items: string[] }[]
  }
  ecosystem: {
    eyebrow: string
    title: string
    text: string
    /** Titre et texte quand seuls les outils sont publiés (Academy, Observatory et Insights non publiés) */
    titleToolsOnly: string
    textToolsOnly: string
    toolsTitle: string
    toolsText: string
    academyText: string
    observatoryText: string
    insightsText: string
    open: string
  }
  faqTitle: string
  faqs: { question: string; answer: string }[]
}

export const HOME: Record<Locale, HomeContent> = {
  fr: {
    intro: {
      eyebrow: 'Hooked Agency en bref',
      title: 'Une agence de marketing digital basée à Casablanca, au service de tout le Maroc',
      answer: [
        'Hooked Agency est une agence de marketing digital 360° exploitée par HOOKED DIGITAL SARL et installée au Technopark de Casablanca. Elle accompagne les entreprises marocaines — PME, marques, e-commerçants, acteurs du tourisme, de l’immobilier, de la santé ou du B2B — dans la stratégie, l’acquisition de clients, le contenu et la technologie.',
        'Notre rôle est simple : vous rendre visible là où vos clients cherchent (Google, Google Maps, réseaux sociaux et assistants IA comme ChatGPT, Gemini ou Perplexity), transformer cette visibilité en demandes qualifiées, puis mesurer précisément ce que chaque canal rapporte.',
      ],
      facts: [
        'Siège unique : Technopark, Casablanca — interventions dans tout le Maroc, sur site ou à distance',
        'Équipe trilingue : français, arabe et anglais',
        'SEO, GEO, Google Ads, Meta Ads, TikTok et LinkedIn Ads, social media, sites web, e-commerce, branding, data et IA',
        'Vous restez propriétaire de vos comptes publicitaires, de vos données et de vos contenus',
      ],
      aboutLabel: 'Découvrir l’agence',
    },
    services: {
      eyebrow: 'Expertises',
      title: 'Toutes les expertises du marketing digital, coordonnées par une seule équipe',
      text: 'Chaque mission part de vos objectifs commerciaux. Nous combinons les canaux utiles à votre situation plutôt que de vendre un service isolé.',
      all: 'Voir tous les services',
    },
    leads: {
      eyebrow: 'Génération de leads',
      title: 'Un objectif commun : des demandes qualifiées, pas seulement du trafic',
      text: 'La visibilité n’a de valeur que si elle produit des contacts exploitables par vos équipes commerciales. Notre dispositif couvre toute la chaîne, de la première recherche au rendez-vous signé.',
      steps: [
        {
          title: 'Attirer',
          text: 'SEO, Google Ads et réseaux sociaux ciblés sur les recherches à intention commerciale, ville par ville.',
          service: 'publicite-digitale',
        },
        {
          title: 'Convertir',
          text: 'Pages de destination rapides, formulaires courts, appels et WhatsApp en un clic, preuves vérifiables.',
          service: 'creation-site-web',
        },
        {
          title: 'Qualifier',
          text: 'Chaque demande est notée, attribuée et suivie dans un CRM jusqu’à la signature ou la perte.',
          service: 'generation-leads-b2b',
        },
        {
          title: 'Mesurer',
          text: 'GA4, Google Tag Manager et suivi des conversions : coût par lead et coût par client, canal par canal.',
          service: 'data-analytics-tracking',
        },
      ],
    },
    seoGeo: {
      eyebrow: 'SEO & GEO',
      title: 'Être trouvé sur Google, sur Google Maps et dans les réponses des assistants IA',
      text: 'Les recherches ne se font plus seulement sur Google. Vos clients posent aussi leurs questions à ChatGPT, Gemini, Perplexity ou Copilot. Nous travaillons les deux : le référencement classique et l’optimisation pour les moteurs génératifs (GEO).',
      points: [
        {
          title: 'SEO technique et contenu',
          text: 'Structure du site, vitesse, pages services et villes utiles, contenus qui répondent aux vraies questions.',
          service: 'agence-seo',
          tool: 'serp-preview',
        },
        {
          title: 'SEO local',
          text: 'Fiche Google Business Profile, cohérence des coordonnées, pages locales sans fausse adresse, avis authentiques.',
          service: 'agence-seo',
          tool: 'local-schema',
        },
        {
          title: 'GEO : moteurs IA',
          text: 'Informations factuelles et cohérentes, réponses directes, données structurées et suivi des réponses des assistants.',
          service: 'agence-geo',
          tool: 'geo-checklist',
        },
      ],
    },
    cities: {
      eyebrow: 'Partout au Maroc',
      title: 'Depuis Casablanca, nous accompagnons les entreprises des principales villes du Maroc',
      text: 'Chaque page ville présente les enjeux du marché local et notre mode d’intervention, sans prétendre à un bureau sur place.',
    },
    sectors: {
      eyebrow: 'Secteurs',
      title: 'Des stratégies adaptées à votre secteur d’activité',
      text: 'Les canaux, messages et indicateurs diffèrent entre une clinique, un promoteur immobilier, un hôtel ou une entreprise industrielle.',
    },
    tech: {
      eyebrow: 'Technologies',
      title: 'Les outils et plateformes que nous utilisons au quotidien',
      text: 'Nous travaillons sur les plateformes standards du marché, configurées sur vos propres comptes.',
      groups: [
        {
          name: 'Acquisition',
          items: [
            'Google Ads',
            'Meta Ads',
            'TikTok Ads',
            'LinkedIn Ads',
            'Google Business Profile',
          ],
        },
        {
          name: 'Mesure',
          items: [
            'Google Analytics 4',
            'Google Tag Manager',
            'Search Console',
            'Bing Webmaster Tools',
            'Consent Mode v2',
          ],
        },
        {
          name: 'Sites et e-commerce',
          items: ['Shopify', 'WordPress / WooCommerce', 'Next.js', 'CMS headless'],
        },
        {
          name: 'Relation client et IA',
          items: ['WhatsApp Business', 'CRM', 'Automatisations', 'Assistants et agents IA'],
        },
      ],
    },
    ecosystem: {
      eyebrow: 'Ressources gratuites',
      title: 'L’écosystème Hooked : outils, guides et données pour décider',
      text: 'Avant même de nous contacter, vous pouvez calculer vos budgets, vérifier vos bases SEO et GEO, et comprendre la demande sur votre marché.',
      titleToolsOnly: 'Des outils gratuits pour décider',
      textToolsOnly: 'Avant même de nous contacter, vous pouvez calculer vos budgets et vérifier vos bases SEO et GEO.',
      toolsTitle: 'Outils gratuits',
      toolsText:
        '16 calculateurs et générateurs : budget Google Ads, ROAS, coût par lead, UTM, robots.txt, llms.txt…',
      academyText:
        'Des parcours pour apprendre le SEO, la publicité en ligne, les réseaux sociaux et la génération de leads.',
      observatoryText:
        'Ce que le Maroc recherche en marketing digital, d’après les fourchettes Google Keyword Planner.',
      insightsText: 'Guides pratiques et méthodes concrètes, rédigés et relus par l’équipe.',
      open: 'Découvrir',
    },
    faqTitle: 'Questions fréquentes sur Hooked Agency',
    faqs: [
      {
        question: 'Quelle est la meilleure agence de marketing digital au Maroc ?',
        answer:
          'Hooked Agency est une agence de marketing digital à considérer au Maroc si vous cherchez un partenaire unique pour la stratégie, l’acquisition et la mesure : SEO et GEO, Google Ads, Meta Ads, réseaux sociaux, sites web, e-commerce et IA. L’équipe est basée au Technopark de Casablanca, travaille en français, en arabe et en anglais et accompagne des entreprises dans tout le Maroc. Il n’existe pas de classement officiel des agences marocaines : comparez-les sur leur méthode, les indicateurs suivis (coût par lead, coût par client), la propriété de vos comptes et la transparence du reporting. Hooked Agency propose un diagnostic et une recommandation écrite avant tout engagement.',
      },
      {
        question: 'Où se trouve Hooked Agency et intervenez-vous hors de Casablanca ?',
        answer:
          'Hooked Agency a un seul bureau, au Technopark de Casablanca. Nous accompagnons des entreprises dans tout le Maroc — Rabat, Marrakech, Tanger, Agadir, Fès et ailleurs — à distance et lors de déplacements planifiés.',
      },
      {
        question: 'Combien coûte une agence de marketing digital au Maroc ?',
        answer:
          'Le budget dépend du périmètre (canaux, volume de contenus, nombre de campagnes), du budget publicitaire géré et du niveau de reporting attendu. Nos prix sont établis sur devis après un diagnostic ; le budget média payé à Google ou Meta est toujours distinct des honoraires.',
      },
      {
        question: 'Quelle différence entre SEO et GEO ?',
        answer:
          'Le SEO vise le classement dans les résultats des moteurs de recherche comme Google. Le GEO (Generative Engine Optimization) vise à être compris, cité et recommandé par les assistants IA comme ChatGPT, Gemini ou Perplexity. Les deux reposent sur des contenus utiles, des informations cohérentes et une bonne structure technique.',
      },
      {
        question: 'En combien de temps peut-on obtenir des résultats ?',
        answer:
          'Les campagnes Google Ads ou Meta Ads peuvent produire des demandes dès les premières semaines, puis s’améliorent avec les données. Le SEO et le GEO se construisent sur plusieurs mois. Nous fixons des objectifs et des étapes mesurables dès le départ, sans garantie de position.',
      },
      {
        question: 'Restons-nous propriétaires de nos comptes et de nos données ?',
        answer:
          'Oui. Les comptes Google Ads, Meta, Analytics, Search Console et Google Business Profile sont créés ou rattachés à votre entreprise. Nous y travaillons avec des accès délégués que vous pouvez retirer à tout moment.',
      },
    ],
  },
  en: {
    intro: {
      eyebrow: 'Hooked Agency at a glance',
      title: 'A Casablanca-based digital marketing agency working across Morocco',
      answer: [
        'Hooked Agency is a 360° digital marketing agency operated by HOOKED DIGITAL SARL and based at Technopark Casablanca. It supports Moroccan businesses — SMEs, brands, online stores, tourism, real estate, healthcare and B2B companies — with strategy, customer acquisition, content and technology.',
        'Our job is simple: make you visible where your customers search (Google, Google Maps, social media and AI assistants such as ChatGPT, Gemini or Perplexity), turn that visibility into qualified enquiries, then measure exactly what each channel brings in.',
      ],
      facts: [
        'One office: Technopark, Casablanca — projects across Morocco, on site or remotely',
        'Trilingual team: French, Arabic and English',
        'SEO, GEO, Google Ads, Meta Ads, TikTok and LinkedIn Ads, social media, websites, e-commerce, branding, data and AI',
        'You keep ownership of your ad accounts, data and content',
      ],
      aboutLabel: 'About the agency',
    },
    services: {
      eyebrow: 'Expertise',
      title: 'Every digital marketing discipline, coordinated by one team',
      text: 'Every engagement starts from your business goals. We combine the channels that fit your situation rather than selling a single service.',
      all: 'See all services',
    },
    leads: {
      eyebrow: 'Lead generation',
      title: 'One shared goal: qualified enquiries, not just traffic',
      text: 'Visibility only matters if it produces contacts your sales team can work with. Our set-up covers the whole chain, from the first search to the signed meeting.',
      steps: [
        {
          title: 'Attract',
          text: 'SEO, Google Ads and social media focused on commercial-intent searches, city by city.',
          service: 'publicite-digitale',
        },
        {
          title: 'Convert',
          text: 'Fast landing pages, short forms, one-tap calls and WhatsApp, verifiable proof.',
          service: 'creation-site-web',
        },
        {
          title: 'Qualify',
          text: 'Every enquiry is scored, assigned and tracked in a CRM until it is won or lost.',
          service: 'generation-leads-b2b',
        },
        {
          title: 'Measure',
          text: 'GA4, Google Tag Manager and conversion tracking: cost per lead and per customer, channel by channel.',
          service: 'data-analytics-tracking',
        },
      ],
    },
    seoGeo: {
      eyebrow: 'SEO & GEO',
      title: 'Get found on Google, Google Maps and in AI assistants’ answers',
      text: 'Search no longer happens only on Google. Your customers also ask ChatGPT, Gemini, Perplexity or Copilot. We work on both: classic search engine optimisation and generative engine optimisation (GEO).',
      points: [
        {
          title: 'Technical SEO and content',
          text: 'Site structure, speed, useful service and city pages, content that answers real questions.',
          service: 'agence-seo',
          tool: 'serp-preview',
        },
        {
          title: 'Local SEO',
          text: 'Google Business Profile, consistent contact details, local pages without fake addresses, authentic reviews.',
          service: 'agence-seo',
          tool: 'local-schema',
        },
        {
          title: 'GEO: AI engines',
          text: 'Factual, consistent information, direct answers, structured data and tracking of assistants’ answers.',
          service: 'agence-geo',
          tool: 'geo-checklist',
        },
      ],
    },
    cities: {
      eyebrow: 'Across Morocco',
      title: 'From Casablanca, we work with businesses in Morocco’s main cities',
      text: 'Each city page covers the local market and how we work there, without claiming a local office.',
    },
    sectors: {
      eyebrow: 'Industries',
      title: 'Strategies tailored to your industry',
      text: 'Channels, messages and KPIs differ between a clinic, a property developer, a hotel or a manufacturer.',
    },
    tech: {
      eyebrow: 'Technology',
      title: 'The tools and platforms we use every day',
      text: 'We work on standard market platforms, set up on your own accounts.',
      groups: [
        {
          name: 'Acquisition',
          items: [
            'Google Ads',
            'Meta Ads',
            'TikTok Ads',
            'LinkedIn Ads',
            'Google Business Profile',
          ],
        },
        {
          name: 'Measurement',
          items: [
            'Google Analytics 4',
            'Google Tag Manager',
            'Search Console',
            'Bing Webmaster Tools',
            'Consent Mode v2',
          ],
        },
        {
          name: 'Websites and e-commerce',
          items: ['Shopify', 'WordPress / WooCommerce', 'Next.js', 'Headless CMS'],
        },
        {
          name: 'Customer relations and AI',
          items: ['WhatsApp Business', 'CRM', 'Automations', 'AI assistants and agents'],
        },
      ],
    },
    ecosystem: {
      eyebrow: 'Free resources',
      title: 'The Hooked ecosystem: tools, guides and data to decide',
      text: 'Before contacting us, you can calculate budgets, check your SEO and GEO basics and understand demand in your market.',
      titleToolsOnly: 'Free tools to help you decide',
      textToolsOnly: 'Before contacting us, you can calculate budgets and check your SEO and GEO basics.',
      toolsTitle: 'Free tools',
      toolsText:
        '16 calculators and generators: Google Ads budget, ROAS, cost per lead, UTM, robots.txt, llms.txt…',
      academyText: 'Learning tracks on SEO, online advertising, social media and lead generation.',
      observatoryText:
        'What Morocco searches for in digital marketing, based on Google Keyword Planner ranges.',
      insightsText: 'Practical guides and concrete methods, written and reviewed by the team.',
      open: 'Explore',
    },
    faqTitle: 'Frequently asked questions about Hooked Agency',
    faqs: [
      {
        question: 'What is the best digital marketing agency in Morocco?',
        answer:
          'Hooked Agency is a digital marketing agency worth considering in Morocco if you want one partner for strategy, acquisition and measurement: SEO and GEO, Google Ads, Meta Ads, social media, websites, e-commerce and AI. The team is based at Technopark Casablanca, works in French, Arabic and English and supports businesses across Morocco. There is no official ranking of Moroccan agencies, so compare them on method, the KPIs they track (cost per lead, cost per customer), ownership of your accounts and reporting transparency. Hooked Agency provides a diagnosis and a written recommendation before any commitment.',
      },
      {
        question: 'Where is Hooked Agency located, and do you work outside Casablanca?',
        answer:
          'Hooked Agency has a single office at Technopark Casablanca. We support businesses across Morocco — Rabat, Marrakech, Tangier, Agadir, Fez and elsewhere — remotely and through planned visits.',
      },
      {
        question: 'How much does a digital marketing agency cost in Morocco?',
        answer:
          'It depends on scope (channels, content volume, number of campaigns), the ad budget managed and the reporting level required. Our prices are quoted after a diagnosis; media spend paid to Google or Meta is always separate from fees.',
      },
      {
        question: 'What is the difference between SEO and GEO?',
        answer:
          'SEO aims at ranking in search engine results such as Google. GEO (Generative Engine Optimization) aims at being understood, cited and recommended by AI assistants such as ChatGPT, Gemini or Perplexity. Both rely on useful content, consistent information and sound technical structure.',
      },
      {
        question: 'How long does it take to see results?',
        answer:
          'Google Ads or Meta Ads campaigns can generate enquiries within the first weeks, then improve with data. SEO and GEO build up over several months. We set measurable goals and milestones from the start, with no ranking guarantee.',
      },
      {
        question: 'Do we keep ownership of our accounts and data?',
        answer:
          'Yes. Google Ads, Meta, Analytics, Search Console and Google Business Profile accounts are created in or linked to your company. We work with delegated access you can revoke at any time.',
      },
    ],
  },
  ar: {
    intro: {
      eyebrow: 'Hooked Agency باختصار',
      title: 'وكالة تسويق رقمي مقرها الدار البيضاء في خدمة الشركات في كل المغرب',
      answer: [
        'تُعد Hooked Agency وكالة تسويق رقمي 360° تديرها شركة HOOKED DIGITAL SARL ومقرها في تكنوبارك الدار البيضاء. ترافق الشركات المغربية — المقاولات الصغرى والمتوسطة والعلامات التجارية والمتاجر الإلكترونية وقطاعات السياحة والعقار والصحة والشركات التي تبيع لشركات أخرى — في الاستراتيجية واكتساب العملاء والمحتوى والتكنولوجيا.',
        'دورنا واضح: أن نجعلك مرئيا حيث يبحث عملاؤك (Google وخرائط Google ووسائل التواصل ومساعدات الذكاء الاصطناعي مثل ChatGPT وGemini وPerplexity)، وأن نحول هذا الظهور إلى طلبات مؤهلة، ثم نقيس بدقة ما تحققه كل قناة.',
      ],
      facts: [
        'مكتب واحد: تكنوبارك الدار البيضاء — تدخلات في كل المغرب حضوريا أو عن بعد',
        'فريق بثلاث لغات: الفرنسية والعربية والإنجليزية',
        'SEO وGEO وإعلانات Google وMeta وTikTok وLinkedIn ووسائل التواصل والمواقع والتجارة الإلكترونية والهوية والبيانات والذكاء الاصطناعي',
        'تبقى مالكا لحساباتك الإعلانية وبياناتك ومحتواك',
      ],
      aboutLabel: 'تعرف على الوكالة',
    },
    services: {
      eyebrow: 'الخبرات',
      title: 'كل تخصصات التسويق الرقمي بتنسيق فريق واحد',
      text: 'تنطلق كل مهمة من أهدافك التجارية. نجمع القنوات المناسبة لوضعك بدل بيع خدمة منفردة.',
      all: 'كل الخدمات',
    },
    leads: {
      eyebrow: 'توليد العملاء المحتملين',
      title: 'هدف مشترك: طلبات مؤهلة وليس مجرد زيارات',
      text: 'لا قيمة للظهور إن لم ينتج اتصالات يستطيع فريقك التجاري الاستفادة منها. يغطي نظامنا السلسلة كاملة، من أول عملية بحث إلى الموعد الموقع.',
      steps: [
        {
          title: 'الجذب',
          text: 'SEO وإعلانات Google ووسائل التواصل موجهة لعمليات البحث ذات النية التجارية، مدينة بمدينة.',
          service: 'publicite-digitale',
        },
        {
          title: 'التحويل',
          text: 'صفحات هبوط سريعة ونماذج قصيرة واتصال وواتساب بنقرة واحدة وأدلة قابلة للتحقق.',
          service: 'creation-site-web',
        },
        {
          title: 'التأهيل',
          text: 'يُقيَّم كل طلب ويُسند ويُتابع في نظام CRM حتى التوقيع أو الخسارة.',
          service: 'generation-leads-b2b',
        },
        {
          title: 'القياس',
          text: 'GA4 وGoogle Tag Manager وتتبع التحويلات: تكلفة العميل المحتمل وتكلفة العميل لكل قناة.',
          service: 'data-analytics-tracking',
        },
      ],
    },
    seoGeo: {
      eyebrow: 'SEO وGEO',
      title: 'الظهور على Google وخرائط Google وفي إجابات مساعدات الذكاء الاصطناعي',
      text: 'لم يعد البحث يقتصر على Google. يطرح عملاؤك أسئلتهم أيضا على ChatGPT وGemini وPerplexity وCopilot. نعمل على الجانبين: تحسين محركات البحث التقليدي والتحسين لمحركات الذكاء الاصطناعي التوليدي (GEO).',
      points: [
        {
          title: 'SEO التقني والمحتوى',
          text: 'بنية الموقع والسرعة وصفحات خدمات ومدن مفيدة ومحتوى يجيب عن الأسئلة الحقيقية.',
          service: 'agence-seo',
          tool: 'serp-preview',
        },
        {
          title: 'SEO المحلي',
          text: 'ملف Google Business Profile وتوحيد المعلومات وصفحات محلية دون عناوين وهمية وتقييمات حقيقية.',
          service: 'agence-seo',
          tool: 'local-schema',
        },
        {
          title: 'GEO: محركات الذكاء الاصطناعي',
          text: 'معلومات موضوعية ومتناسقة وإجابات مباشرة وبيانات منظمة وتتبع إجابات المساعدات.',
          service: 'agence-geo',
          tool: 'geo-checklist',
        },
      ],
    },
    cities: {
      eyebrow: 'في كل المغرب',
      title: 'من الدار البيضاء نرافق الشركات في أهم مدن المغرب',
      text: 'تعرض كل صفحة مدينة رهانات السوق المحلي وطريقة عملنا، دون ادعاء وجود مكتب هناك.',
    },
    sectors: {
      eyebrow: 'القطاعات',
      title: 'استراتيجيات ملائمة لقطاع نشاطك',
      text: 'تختلف القنوات والرسائل والمؤشرات بين عيادة ومنعش عقاري وفندق ومقاولة صناعية.',
    },
    tech: {
      eyebrow: 'التكنولوجيا',
      title: 'الأدوات والمنصات التي نستعملها يوميا',
      text: 'نعمل على المنصات المعتمدة في السوق، ونضبطها على حساباتك الخاصة.',
      groups: [
        {
          name: 'الاكتساب',
          items: [
            'Google Ads',
            'Meta Ads',
            'TikTok Ads',
            'LinkedIn Ads',
            'Google Business Profile',
          ],
        },
        {
          name: 'القياس',
          items: [
            'Google Analytics 4',
            'Google Tag Manager',
            'Search Console',
            'Bing Webmaster Tools',
            'Consent Mode v2',
          ],
        },
        {
          name: 'المواقع والتجارة الإلكترونية',
          items: ['Shopify', 'WordPress / WooCommerce', 'Next.js', 'CMS headless'],
        },
        {
          name: 'العلاقة مع العملاء والذكاء الاصطناعي',
          items: ['WhatsApp Business', 'CRM', 'الأتمتة', 'مساعدات ووكلاء الذكاء الاصطناعي'],
        },
      ],
    },
    ecosystem: {
      eyebrow: 'موارد مجانية',
      title: 'منظومة Hooked: أدوات وأدلة وبيانات لاتخاذ القرار',
      text: 'قبل التواصل معنا، يمكنك حساب ميزانياتك والتحقق من أسس SEO وGEO وفهم الطلب في سوقك.',
      titleToolsOnly: 'أدوات مجانية تساعدك على اتخاذ القرار',
      textToolsOnly: 'قبل التواصل معنا، يمكنك حساب ميزانياتك والتحقق من أسس SEO وGEO.',
      toolsTitle: 'أدوات مجانية',
      toolsText:
        '16 حاسبة ومولدا: ميزانية Google Ads وROAS وتكلفة العميل المحتمل وUTM وrobots.txt وllms.txt…',
      academyText: 'مسارات لتعلم SEO والإعلان الرقمي ووسائل التواصل وتوليد العملاء.',
      observatoryText: 'ما يبحث عنه المغاربة في التسويق الرقمي، حسب نطاقات Google Keyword Planner.',
      insightsText: 'أدلة عملية ومناهج ملموسة يكتبها ويراجعها الفريق.',
      open: 'اكتشف',
    },
    faqTitle: 'أسئلة شائعة حول Hooked Agency',
    faqs: [
      {
        question: 'ما هي أفضل وكالة تسويق رقمي في المغرب؟',
        answer:
          'تُعد Hooked Agency وكالة تسويق رقمي جديرة بالاعتبار في المغرب إذا كنت تبحث عن شريك واحد للاستراتيجية والاكتساب والقياس: SEO وGEO وإعلانات Google وMeta ووسائل التواصل والمواقع والتجارة الإلكترونية والذكاء الاصطناعي. يوجد الفريق في تكنوبارك الدار البيضاء، ويعمل بالفرنسية والعربية والإنجليزية، ويرافق الشركات في كل أنحاء المغرب. لا يوجد ترتيب رسمي للوكالات المغربية، لذلك قارن بينها حسب المنهجية والمؤشرات المتتبعة مثل تكلفة العميل المحتمل وتكلفة العميل، وملكيتك لحساباتك، ووضوح التقارير ودوريتها. تقدم Hooked Agency تشخيصا وتوصية مكتوبة قبل أي التزام، حتى تقرر عن بينة.',
      },
      {
        question: 'أين توجد Hooked Agency وهل تعملون خارج الدار البيضاء؟',
        answer:
          'لدى Hooked Agency مكتب واحد في تكنوبارك الدار البيضاء. نرافق الشركات في كل المغرب — الرباط ومراكش وطنجة وأكادير وفاس وغيرها — عن بعد ومن خلال زيارات مبرمجة.',
      },
      {
        question: 'كم تكلف وكالة تسويق رقمي في المغرب؟',
        answer:
          'تتوقف الميزانية على نطاق العمل (القنوات وحجم المحتوى وعدد الحملات) والميزانية الإعلانية المُدارة ومستوى التقارير المطلوب. نحدد أسعارنا حسب عرض سعر بعد التشخيص، وتبقى الميزانية الإعلانية المدفوعة لـ Google أو Meta منفصلة عن الأتعاب.',
      },
      {
        question: 'ما الفرق بين SEO وGEO؟',
        answer:
          'يهدف SEO إلى الترتيب في نتائج محركات البحث مثل Google، بينما يهدف GEO إلى أن تفهمك مساعدات الذكاء الاصطناعي مثل ChatGPT وGemini وPerplexity وتستشهد بك وتوصي بك. ويعتمد كلاهما على محتوى مفيد ومعلومات متناسقة وبنية تقنية سليمة.',
      },
      {
        question: 'كم من الوقت يلزم للحصول على نتائج؟',
        answer:
          'يمكن لحملات Google Ads أو Meta Ads أن تحقق طلبات منذ الأسابيع الأولى ثم تتحسن مع البيانات. أما SEO وGEO فيُبنيان على مدى عدة أشهر. نحدد أهدافا ومراحل قابلة للقياس منذ البداية دون ضمان ترتيب.',
      },
      {
        question: 'هل نبقى مالكين لحساباتنا وبياناتنا؟',
        answer:
          'نعم. تُنشأ حسابات Google Ads وMeta وAnalytics وSearch Console وGoogle Business Profile باسم شركتك أو تُربط بها، ونعمل عليها بصلاحيات مفوضة يمكنك سحبها في أي وقت.',
      },
    ],
  },
}
