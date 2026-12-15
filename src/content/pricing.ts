import type { Locale } from '@/i18n/config'
import { PRICING_77 } from './pricing-77'

/**
 * Pages tarifs par service (21 d’origine + 8 du méga-menu de l’architecture 77, voir pricing-77.ts). Aucun montant : « Sur devis » tant que la grille n'est pas validée
 * (champ services.pricing.rangesValidated). Contenu : prestations incluses, facteurs de budget,
 * formats d'accompagnement, exclusions, FAQ propres à la page (distinctes de la FAQ « prix » de la page service).
 * `factors` / `included` absents = valeurs déjà saisies dans le service (CMS).
 */
export type Format = 'audit' | 'project' | 'monthly' | 'training'
type L = {
  factors?: string[]
  included?: string[]
  excluded: string[]
  faqs: { question: string; answer: string }[]
}
/** `service` : slug FR du service (identifiant stable, indépendant des identifiants numériques de chaque base). */
export type PricingDef = { service: string; formats: Format[]; loc: Record<Locale, L> }

export const PRICING_SECTION: Record<Locale, string> = {
  fr: 'tarifs',
  en: 'pricing',
  ar: 'الاسعار',
}

export const FORMAT_TEXT: Record<Locale, Record<Format, { title: string; text: string }>> = {
  fr: {
    audit: {
      title: 'Audit ou diagnostic',
      text: 'Intervention ponctuelle au périmètre défini, avec un rapport et un plan d’action priorisé.',
    },
    project: {
      title: 'Projet au forfait',
      text: 'Livrables, planning et étapes de validation définis à l’avance, paiement par étapes.',
    },
    monthly: {
      title: 'Accompagnement mensuel',
      text: 'Équipe dédiée, objectifs et indicateurs suivis, point régulier et reporting.',
    },
    training: {
      title: 'Formation et transfert',
      text: 'Formation de votre équipe et documentation pour gérer en autonomie.',
    },
  },
  en: {
    audit: {
      title: 'Audit or diagnosis',
      text: 'A one-off engagement with a defined scope, a report and a prioritised action plan.',
    },
    project: {
      title: 'Fixed-price project',
      text: 'Deliverables, schedule and approval steps defined upfront, with staged payments.',
    },
    monthly: {
      title: 'Monthly retainer',
      text: 'Dedicated team, tracked goals and KPIs, regular reviews and reporting.',
    },
    training: {
      title: 'Training and handover',
      text: 'Training for your team and documentation so you can run things yourself.',
    },
  },
  ar: {
    audit: {
      title: 'تدقيق أو تشخيص',
      text: 'تدخل ظرفي بنطاق محدد مع تقرير وخطة عمل حسب الأولويات.',
    },
    project: {
      title: 'مشروع بثمن جزافي',
      text: 'مخرجات وجدول ومراحل مصادقة محددة مسبقا مع أداء على مراحل.',
    },
    monthly: {
      title: 'مواكبة شهرية',
      text: 'فريق مخصص وأهداف ومؤشرات متابَعة ولقاءات منتظمة وتقارير.',
    },
    training: {
      title: 'تكوين ونقل للكفاءات',
      text: 'تكوين فريقك وتوثيق يتيح لك التسيير باستقلالية.',
    },
  },
}

const MEDIA = {
  fr: 'Le budget média payé directement aux plateformes publicitaires',
  en: 'Media budget paid directly to ad platforms',
  ar: 'الميزانية الإعلانية المدفوعة مباشرة للمنصات',
}
const THIRD = {
  fr: 'Les licences, abonnements et outils tiers (facturés à votre nom)',
  en: 'Third-party licences, subscriptions and tools (billed in your name)',
  ar: 'التراخيص والاشتراكات والأدوات الخارجية (تُفوتر باسمك)',
}

const PRICING_BASE: PricingDef[] = [
  {
    service: 'strategie-digitale',
    formats: ['audit', 'project', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de marchés, villes et langues',
          'Profondeur de l’analyse concurrentielle',
          'Données disponibles (Analytics, CRM, ventes)',
          'Nombre de canaux à intégrer au plan',
          'Accompagnement à la mise en œuvre ou non',
        ],
        included: [
          'Audit de la présence digitale et des données',
          'Analyse des concurrents et des recherches',
          'Objectifs chiffrés et indicateurs',
          'Plan d’action priorisé sur 90 jours',
          'Présentation et remise d’un document écrit',
        ],
        excluded: [
          MEDIA.fr,
          'La production des contenus et campagnes (chiffrée séparément si besoin)',
        ],
        faqs: [
          {
            question: 'Une stratégie digitale est-elle facturée seule ou avec la mise en œuvre ?',
            answer:
              'Les deux sont possibles : une mission de stratégie seule, remise sous forme de document et de plan d’action, ou une stratégie suivie d’un accompagnement mensuel pour la mettre en œuvre.',
          },
          {
            question: 'Combien de temps dure une mission de stratégie ?',
            answer:
              'Généralement quelques semaines, selon le nombre de marchés et la disponibilité de vos données et de vos équipes pour les entretiens.',
          },
        ],
      },
      en: {
        factors: [
          'Number of markets, cities and languages',
          'Depth of competitor analysis',
          'Available data (Analytics, CRM, sales)',
          'Number of channels in the plan',
          'Whether implementation support is included',
        ],
        included: [
          'Audit of digital presence and data',
          'Competitor and search analysis',
          'Numeric goals and KPIs',
          'Prioritised 90-day action plan',
          'Presentation and written document',
        ],
        excluded: [MEDIA.en, 'Production of content and campaigns (quoted separately if needed)'],
        faqs: [
          {
            question: 'Is a digital strategy billed alone or with implementation?',
            answer:
              'Both are possible: a strategy-only engagement delivered as a document and action plan, or a strategy followed by a monthly retainer to implement it.',
          },
          {
            question: 'How long does a strategy engagement take?',
            answer:
              'Usually a few weeks, depending on the number of markets and the availability of your data and teams for interviews.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد الأسواق والمدن واللغات',
          'عمق تحليل المنافسين',
          'البيانات المتوفرة (Analytics وCRM والمبيعات)',
          'عدد القنوات المدرجة في الخطة',
          'وجود مواكبة للتنفيذ أو عدمه',
        ],
        included: [
          'تدقيق الحضور الرقمي والبيانات',
          'تحليل المنافسين وعمليات البحث',
          'أهداف ومؤشرات مرقمة',
          'خطة عمل لـ 90 يوما حسب الأولويات',
          'عرض وتسليم وثيقة مكتوبة',
        ],
        excluded: [MEDIA.ar, 'إنتاج المحتوى والحملات (يُسعَّر منفصلا عند الحاجة)'],
        faqs: [
          {
            question: 'هل تُفوتر الاستراتيجية الرقمية وحدها أم مع التنفيذ؟',
            answer:
              'الأمران ممكنان: مهمة استراتيجية فقط تُسلم في شكل وثيقة وخطة عمل، أو استراتيجية تليها مواكبة شهرية لتنفيذها.',
          },
          {
            question: 'كم تدوم مهمة الاستراتيجية؟',
            answer: 'عادة بضعة أسابيع حسب عدد الأسواق وتوفر بياناتك وفرقك للمقابلات.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-seo',
    formats: ['audit', 'monthly', 'training'],
    loc: {
      fr: {
        excluded: ['L’achat de liens sponsorisés (jamais de liens achetés en masse)', THIRD.fr],
        faqs: [
          {
            question: 'Peut-on commander un audit SEO seul ?',
            answer:
              'Oui. L’audit est livré avec un plan d’action priorisé que votre équipe ou votre prestataire peut appliquer ; un accompagnement mensuel peut suivre si vous le souhaitez.',
          },
          {
            question: 'Le prix du SEO dépend-il du nombre de mots-clés ?',
            answer:
              'Il dépend surtout du volume de travail : pages à corriger ou créer, contenus à rédiger dans chaque langue, villes ciblées et travail de popularité. Le nombre de mots-clés suivis a peu d’effet sur le coût.',
          },
        ],
      },
      en: {
        excluded: ['Purchase of sponsored links (never bulk link buying)', THIRD.en],
        faqs: [
          {
            question: 'Can I order an SEO audit on its own?',
            answer:
              'Yes. The audit comes with a prioritised action plan your team or provider can apply; a monthly retainer can follow if you wish.',
          },
          {
            question: 'Does SEO pricing depend on the number of keywords?',
            answer:
              'It mainly depends on workload: pages to fix or create, content to write in each language, target cities and authority building. The number of tracked keywords has little effect on cost.',
          },
        ],
      },
      ar: {
        excluded: ['شراء روابط ممولة (لا شراء للروابط بكثرة أبدا)', THIRD.ar],
        faqs: [
          {
            question: 'هل يمكن طلب تدقيق SEO وحده؟',
            answer:
              'نعم، يُسلم التدقيق مع خطة عمل حسب الأولويات يمكن لفريقك أو لمقدم خدمتك تطبيقها، وقد تليه مواكبة شهرية إن رغبت.',
          },
          {
            question: 'هل يتوقف سعر SEO على عدد الكلمات المفتاحية؟',
            answer:
              'يتوقف أساسا على حجم العمل: الصفحات المطلوب تصحيحها أو إنشاؤها والمحتوى المكتوب بكل لغة والمدن المستهدفة والعمل على الشعبية. أما عدد الكلمات المتابَعة فأثره ضعيف.',
          },
        ],
      },
    },
  },
  {
    service: 'gestion-reseaux-sociaux',
    formats: ['monthly', 'project', 'training'],
    loc: {
      fr: {
        factors: [
          'Nombre de réseaux et de langues',
          'Volume de publications, stories et vidéos',
          'Tournages photo et vidéo inclus ou non',
          'Modération et plages de réponse',
          'Campagnes publicitaires associées',
        ],
        included: [
          'Ligne éditoriale et calendrier mensuel',
          'Création et programmation des contenus',
          'Réponses aux messages et commentaires selon le périmètre',
          'Rapport mensuel avec recommandations',
          'Point régulier avec votre interlocuteur',
        ],
        excluded: [MEDIA.fr, 'Les cachets de créateurs ou de mannequins'],
        faqs: [
          {
            question: 'Le tarif d’un community manager dépend-il du nombre de publications ?',
            answer:
              'En partie, mais surtout de la production (tournages, vidéos), du nombre de réseaux et de langues, et du temps de modération. Comparez les offres sur le même périmètre, pas sur le seul nombre de posts.',
          },
          {
            question: 'Peut-on démarrer sur un seul réseau ?',
            answer:
              'Oui, c’est souvent préférable : mieux vaut un réseau bien tenu, choisi selon votre cible, puis élargir quand les résultats sont mesurés.',
          },
        ],
      },
      en: {
        factors: [
          'Number of networks and languages',
          'Volume of posts, stories and videos',
          'Whether photo and video shoots are included',
          'Moderation and response hours',
          'Related ad campaigns',
        ],
        included: [
          'Editorial line and monthly calendar',
          'Content creation and scheduling',
          'Replies to messages and comments within scope',
          'Monthly report with recommendations',
          'Regular check-in with your contact',
        ],
        excluded: [MEDIA.en, 'Creator or model fees'],
        faqs: [
          {
            question: 'Does community management pricing depend on the number of posts?',
            answer:
              'Partly, but mostly on production (shoots, videos), the number of networks and languages, and moderation time. Compare offers on the same scope, not just post counts.',
          },
          {
            question: 'Can we start with one network?',
            answer:
              'Yes, and it is often better: one well-run network chosen for your audience, then expand once results are measured.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد المنصات واللغات',
          'حجم المنشورات والقصص والفيديوهات',
          'شمول جلسات التصوير أو عدمه',
          'الإشراف وأوقات الرد',
          'الحملات الإعلانية المرتبطة',
        ],
        included: [
          'الخط التحريري وجدول النشر الشهري',
          'إنشاء المحتوى وبرمجته',
          'الرد على الرسائل والتعليقات حسب النطاق',
          'تقرير شهري مع توصيات',
          'لقاء منتظم مع محاورك',
        ],
        excluded: [MEDIA.ar, 'أجور صناع المحتوى أو العارضين'],
        faqs: [
          {
            question: 'هل يتوقف ثمن تسيير الصفحات على عدد المنشورات؟',
            answer:
              'جزئيا، لكنه يتوقف أساسا على الإنتاج (التصوير والفيديو) وعدد المنصات واللغات ووقت الإشراف. قارن العروض على النطاق نفسه لا على عدد المنشورات فقط.',
          },
          {
            question: 'هل يمكن البدء بمنصة واحدة؟',
            answer:
              'نعم، وهذا أفضل غالبا: منصة واحدة مسيرة جيدا ومختارة حسب جمهورك، ثم التوسع بعد قياس النتائج.',
          },
        ],
      },
    },
  },
  {
    service: 'creation-site-web',
    formats: ['project', 'monthly', 'training'],
    loc: {
      fr: {
        excluded: ['Le nom de domaine et l’hébergement (à votre nom)', THIRD.fr],
        faqs: [
          {
            question: 'La maintenance est-elle incluse dans le prix du site ?',
            answer:
              'La mise en ligne et une période de corrections sont prévues ; la maintenance (mises à jour, sauvegardes, évolutions) fait l’objet d’un forfait mensuel séparé, optionnel.',
          },
          {
            question: 'Qui est propriétaire du site ?',
            answer:
              'Votre entreprise : domaine, hébergement, contenus et accès administrateur sont à votre nom dès le départ.',
          },
        ],
      },
      en: {
        excluded: ['Domain name and hosting (in your name)', THIRD.en],
        faqs: [
          {
            question: 'Is maintenance included in the website price?',
            answer:
              'Launch and a correction period are included; maintenance (updates, backups, improvements) is a separate, optional monthly package.',
          },
          {
            question: 'Who owns the website?',
            answer:
              'Your company: domain, hosting, content and admin access are in your name from the start.',
          },
        ],
      },
      ar: {
        excluded: ['اسم النطاق والاستضافة (باسمك)', THIRD.ar],
        faqs: [
          {
            question: 'هل الصيانة مشمولة في ثمن الموقع؟',
            answer:
              'الإطلاق وفترة للتصحيحات مشمولان، أما الصيانة (التحديثات والنسخ الاحتياطية والتطويرات) فباقة شهرية منفصلة واختيارية.',
          },
          {
            question: 'من يملك الموقع؟',
            answer: 'شركتك: النطاق والاستضافة والمحتوى وصلاحية المدير باسمك منذ البداية.',
          },
        ],
      },
    },
  },
  {
    service: 'production-video-ugc',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de vidéos et de formats (vertical, horizontal)',
          'Durée et nombre de lieux de tournage',
          'Créateurs UGC, comédiens ou équipe interne',
          'Niveau de montage, sous-titres et langues',
          'Droits d’utilisation (organique, publicité, durée)',
        ],
        included: [
          'Concept et scripts',
          'Tournage et montage',
          'Déclinaisons aux formats des réseaux',
          'Sous-titres dans les langues choisies',
          'Livraison des fichiers et des droits prévus',
        ],
        excluded: [MEDIA.fr, 'Les cachets de talents au-delà du périmètre défini'],
        faqs: [
          {
            question: 'Combien de vidéos peut-on obtenir en un tournage ?',
            answer:
              'Une journée ou demi-journée bien préparée permet souvent de produire plusieurs vidéos courtes et leurs déclinaisons. Le nombre exact dépend des scripts, des lieux et des personnes filmées.',
          },
          {
            question: 'Peut-on utiliser les vidéos UGC en publicité ?',
            answer:
              'Oui, si les droits d’utilisation publicitaire sont prévus au contrat avec les créateurs, pour une durée et des supports définis.',
          },
        ],
      },
      en: {
        factors: [
          'Number of videos and formats (vertical, horizontal)',
          'Shoot length and number of locations',
          'UGC creators, actors or your own team',
          'Editing level, subtitles and languages',
          'Usage rights (organic, ads, duration)',
        ],
        included: [
          'Concept and scripts',
          'Shooting and editing',
          'Cut-downs for social formats',
          'Subtitles in chosen languages',
          'Delivery of files and agreed rights',
        ],
        excluded: [MEDIA.en, 'Talent fees beyond the agreed scope'],
        faqs: [
          {
            question: 'How many videos come out of one shoot?',
            answer:
              'A well-prepared full or half day often yields several short videos and their cut-downs. The exact number depends on scripts, locations and people filmed.',
          },
          {
            question: 'Can UGC videos be used in ads?',
            answer:
              'Yes, if advertising usage rights are included in the creators’ contract, for a defined duration and media.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد الفيديوهات والصيغ (عمودي وأفقي)',
          'مدة التصوير وعدد الأماكن',
          'صناع محتوى UGC أو ممثلون أو فريقك',
          'مستوى المونتاج والترجمة واللغات',
          'حقوق الاستعمال (طبيعي وإعلاني والمدة)',
        ],
        included: [
          'الفكرة والسيناريوهات',
          'التصوير والمونتاج',
          'نسخ بصيغ المنصات',
          'ترجمة نصية باللغات المختارة',
          'تسليم الملفات والحقوق المتفق عليها',
        ],
        excluded: [MEDIA.ar, 'أجور المواهب خارج النطاق المحدد'],
        faqs: [
          {
            question: 'كم فيديو يمكن الحصول عليه في جلسة تصوير؟',
            answer:
              'غالبا ما يتيح يوم أو نصف يوم محضر جيدا إنتاج عدة فيديوهات قصيرة ونسخها، ويتوقف العدد على السيناريوهات والأماكن والأشخاص المصورين.',
          },
          {
            question: 'هل يمكن استعمال فيديوهات UGC في الإعلانات؟',
            answer:
              'نعم، إذا نص العقد مع صناع المحتوى على حقوق الاستعمال الإعلاني لمدة ووسائط محددة.',
          },
        ],
      },
    },
  },
  {
    service: 'data-analytics-tracking',
    formats: ['audit', 'project', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de sites, applications et domaines',
          'Événements et conversions à suivre',
          'Gestion du consentement (Consent Mode v2)',
          'Intégrations (CRM, publicité, conversions hors ligne)',
          'Tableaux de bord à construire',
        ],
        included: [
          'Audit du suivi existant',
          'Plan de marquage documenté',
          'Configuration GA4 et Google Tag Manager',
          'Conversions Google Ads et Meta',
          'Tableau de bord et formation à la lecture',
        ],
        excluded: [THIRD.fr, 'Les développements sur des outils tiers hors périmètre'],
        faqs: [
          {
            question: 'Pourquoi auditer le suivi avant de lancer des campagnes ?',
            answer:
              'Parce que des conversions mal mesurées faussent l’optimisation des campagnes et les décisions de budget. Un audit permet de corriger les doublons, les oublis et les problèmes de consentement.',
          },
          {
            question: 'Le tableau de bord est-il mis à jour automatiquement ?',
            answer:
              'Oui, lorsqu’il est connecté aux sources (GA4, Search Console, plateformes publicitaires). Certaines données, comme les ventes hors ligne, peuvent nécessiter un import régulier.',
          },
        ],
      },
      en: {
        factors: [
          'Number of sites, apps and domains',
          'Events and conversions to track',
          'Consent management (Consent Mode v2)',
          'Integrations (CRM, ads, offline conversions)',
          'Dashboards to build',
        ],
        included: [
          'Audit of existing tracking',
          'Documented tagging plan',
          'GA4 and Google Tag Manager set-up',
          'Google Ads and Meta conversions',
          'Dashboard and training to read it',
        ],
        excluded: [THIRD.en, 'Development on third-party tools outside scope'],
        faqs: [
          {
            question: 'Why audit tracking before launching campaigns?',
            answer:
              'Because poorly measured conversions distort campaign optimisation and budget decisions. An audit fixes duplicates, gaps and consent issues.',
          },
          {
            question: 'Does the dashboard update automatically?',
            answer:
              'Yes, when connected to sources (GA4, Search Console, ad platforms). Some data, such as offline sales, may need regular imports.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد المواقع والتطبيقات والنطاقات',
          'الأحداث والتحويلات المطلوب تتبعها',
          'تدبير الموافقة (Consent Mode v2)',
          'الربط (CRM والإعلانات والتحويلات غير الرقمية)',
          'لوحات القيادة المطلوب بناؤها',
        ],
        included: [
          'تدقيق التتبع الحالي',
          'مخطط وسوم موثق',
          'ضبط GA4 وGoogle Tag Manager',
          'تحويلات إعلانات Google وMeta',
          'لوحة قيادة وتكوين على قراءتها',
        ],
        excluded: [THIRD.ar, 'التطوير على أدوات خارجية خارج النطاق'],
        faqs: [
          {
            question: 'لماذا نُدقق التتبع قبل إطلاق الحملات؟',
            answer:
              'لأن التحويلات المقاسة بشكل خاطئ تفسد تحسين الحملات وقرارات الميزانية، والتدقيق يصحح التكرار والإغفال ومشاكل الموافقة.',
          },
          {
            question: 'هل تتحدث لوحة القيادة تلقائيا؟',
            answer:
              'نعم عند ربطها بالمصادر (GA4 وSearch Console والمنصات الإعلانية)، وقد تحتاج بعض البيانات مثل المبيعات غير الرقمية إلى استيراد منتظم.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-intelligence-artificielle',
    formats: ['audit', 'project', 'monthly'],
    loc: {
      fr: {
        excluded: [
          'La consommation des API et modèles d’IA (facturée selon l’usage, à votre nom)',
          THIRD.fr,
        ],
        faqs: [
          {
            question: 'Quels coûts récurrents prévoir pour un assistant IA ?',
            answer:
              'L’usage des modèles d’IA et des plateformes de messagerie est généralement facturé selon le volume de conversations, en plus d’un éventuel accompagnement mensuel pour améliorer l’assistant.',
          },
          {
            question: 'Peut-on commencer par un pilote ?',
            answer:
              'Oui : un cas d’usage limité (par exemple les questions fréquentes sur WhatsApp) permet de mesurer l’intérêt avant d’étendre.',
          },
        ],
      },
      en: {
        excluded: ['AI API and model usage (billed by usage, in your name)', THIRD.en],
        faqs: [
          {
            question: 'What recurring costs should I expect for an AI assistant?',
            answer:
              'AI model and messaging platform usage is usually billed by conversation volume, plus an optional monthly retainer to improve the assistant.',
          },
          {
            question: 'Can we start with a pilot?',
            answer:
              'Yes: a limited use case (for example FAQs on WhatsApp) lets you measure value before expanding.',
          },
        ],
      },
      ar: {
        excluded: ['استهلاك واجهات ونماذج الذكاء الاصطناعي (يُفوتر حسب الاستعمال وباسمك)', THIRD.ar],
        faqs: [
          {
            question: 'ما التكاليف المتكررة لمساعد ذكاء اصطناعي؟',
            answer:
              'يُفوتر استعمال نماذج الذكاء الاصطناعي ومنصات المراسلة عادة حسب حجم المحادثات، إضافة إلى مواكبة شهرية اختيارية لتحسين المساعد.',
          },
          {
            question: 'هل يمكن البدء بتجربة؟',
            answer:
              'نعم، فحالة استعمال محدودة (مثل الأسئلة المتكررة على واتساب) تتيح قياس الفائدة قبل التوسع.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-geo',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de langues et de marchés suivis',
          'Nombre de requêtes et d’assistants IA à suivre',
          'État des informations publiques (site, Google, annuaires)',
          'Contenus à créer ou restructurer',
          'Fréquence du suivi des réponses',
        ],
        included: [
          'Diagnostic de visibilité dans les assistants IA',
          'Harmonisation des informations publiques',
          'Contenus de réponse directe et FAQ balisées',
          'Données structurées et fichiers d’accès (robots.txt, llms.txt)',
          'Suivi périodique des réponses sur vos requêtes clés',
        ],
        excluded: [THIRD.fr, 'Les éventuels coûts d’API de suivi automatisé (sur validation)'],
        faqs: [
          {
            question: 'Peut-on garantir une recommandation par ChatGPT ?',
            answer:
              'Non. Personne ne contrôle les réponses des assistants IA. Le travail porte sur les fondations qui augmentent la probabilité d’être compris et cité, et sur le suivi des réponses dans le temps.',
          },
          {
            question: 'Le GEO est-il facturé séparément du SEO ?',
            answer:
              'Il peut l’être en mission dédiée, ou intégré à un accompagnement SEO, car beaucoup d’actions servent les deux.',
          },
        ],
      },
      en: {
        factors: [
          'Number of languages and markets tracked',
          'Number of queries and AI assistants to track',
          'State of public information (site, Google, directories)',
          'Content to create or restructure',
          'Answer-tracking frequency',
        ],
        included: [
          'AI assistant visibility diagnosis',
          'Harmonised public information',
          'Direct-answer content and marked-up FAQs',
          'Structured data and access files (robots.txt, llms.txt)',
          'Periodic tracking of answers on key queries',
        ],
        excluded: [THIRD.en, 'Any API costs for automated tracking (upon approval)'],
        faqs: [
          {
            question: 'Can a ChatGPT recommendation be guaranteed?',
            answer:
              'No. Nobody controls AI assistants’ answers. The work targets the foundations that raise the likelihood of being understood and cited, and tracks answers over time.',
          },
          {
            question: 'Is GEO billed separately from SEO?',
            answer:
              'It can be a dedicated engagement or part of an SEO retainer, since many actions serve both.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد اللغات والأسواق المتابَعة',
          'عدد العبارات ومساعدات الذكاء الاصطناعي المتابَعة',
          'حالة المعلومات العامة (الموقع وGoogle والأدلة)',
          'المحتوى المطلوب إنشاؤه أو إعادة هيكلته',
          'وتيرة متابعة الإجابات',
        ],
        included: [
          'تشخيص الظهور في مساعدات الذكاء الاصطناعي',
          'توحيد المعلومات العامة',
          'محتوى إجابات مباشرة وأسئلة شائعة موسومة',
          'بيانات منظمة وملفات الوصول (robots.txt وllms.txt)',
          'متابعة دورية للإجابات على عباراتك الأساسية',
        ],
        excluded: [THIRD.ar, 'تكاليف واجهات التتبع الآلي المحتملة (بعد المصادقة)'],
        faqs: [
          {
            question: 'هل يمكن ضمان توصية من ChatGPT؟',
            answer:
              'لا، فلا أحد يتحكم في إجابات مساعدات الذكاء الاصطناعي. ينصب العمل على الأسس التي ترفع احتمال الفهم والاستشهاد، ومتابعة الإجابات مع الوقت.',
          },
          {
            question: 'هل يُفوتر GEO منفصلا عن SEO؟',
            answer:
              'يمكن أن يكون مهمة مستقلة أو جزءا من مواكبة SEO، لأن كثيرا من الإجراءات تخدم الاثنين.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-google-ads',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        excluded: [MEDIA.fr, 'La création de pages de destination hors périmètre convenu'],
        faqs: [
          {
            question: 'Comment sont calculés les honoraires Google Ads ?',
            answer:
              'Selon le périmètre de gestion : nombre de campagnes, de villes et de langues, pages de destination et suivi des conversions. Ils sont distincts du budget publicitaire payé à Google.',
          },
          {
            question: 'Peut-on faire auditer un compte Google Ads existant ?',
            answer:
              'Oui. L’audit identifie les dépenses inutiles, les problèmes de suivi et les opportunités, avec un plan d’action, que vous gériez ensuite le compte vous-même ou non.',
          },
        ],
      },
      en: {
        excluded: [MEDIA.en, 'Landing pages beyond the agreed scope'],
        faqs: [
          {
            question: 'How are Google Ads management fees calculated?',
            answer:
              'By management scope: number of campaigns, cities and languages, landing pages and conversion tracking. Fees are separate from the ad budget paid to Google.',
          },
          {
            question: 'Can you audit an existing Google Ads account?',
            answer:
              'Yes. The audit identifies wasted spend, tracking issues and opportunities, with an action plan, whether or not you then manage the account yourself.',
          },
        ],
      },
      ar: {
        excluded: [MEDIA.ar, 'صفحات الهبوط خارج النطاق المتفق عليه'],
        faqs: [
          {
            question: 'كيف تُحسب أتعاب إدارة إعلانات Google؟',
            answer:
              'حسب نطاق الإدارة: عدد الحملات والمدن واللغات وصفحات الهبوط وتتبع التحويلات، وهي منفصلة عن الميزانية الإعلانية المدفوعة لـ Google.',
          },
          {
            question: 'هل يمكن تدقيق حساب إعلانات Google قائم؟',
            answer:
              'نعم، يحدد التدقيق الإنفاق غير المجدي ومشاكل التتبع والفرص مع خطة عمل، سواء أدرت الحساب بنفسك بعد ذلك أم لا.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-meta-ads',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de campagnes et d’audiences',
          'Volume de créations à produire (images, vidéos)',
          'Pixel et API Conversions à installer ou corriger',
          'Catalogue produits et publicités dynamiques',
          'Fréquence d’optimisation et de reporting',
        ],
        included: [
          'Structure des campagnes et audiences',
          'Mise en place du suivi (pixel, API Conversions)',
          'Rédaction et déclinaison des annonces',
          'Tests créatifs et optimisation',
          'Rapport sur le coût par demande ou par vente',
        ],
        excluded: [MEDIA.fr, 'Les tournages vidéo au-delà du périmètre défini'],
        faqs: [
          {
            question: 'Les visuels publicitaires sont-ils inclus ?',
            answer:
              'La rédaction et la déclinaison des annonces sont incluses ; la production de vidéos ou de shootings dépend du périmètre et peut être chiffrée séparément.',
          },
          {
            question: 'Le budget Meta est-il payé à l’agence ?',
            answer:
              'Non. Le budget est payé directement à Meta depuis votre compte publicitaire ; l’agence facture uniquement la gestion.',
          },
        ],
      },
      en: {
        factors: [
          'Number of campaigns and audiences',
          'Volume of creatives (images, videos)',
          'Pixel and Conversions API set-up or fixes',
          'Product catalogue and dynamic ads',
          'Optimisation and reporting frequency',
        ],
        included: [
          'Campaign and audience structure',
          'Tracking set-up (pixel, Conversions API)',
          'Ad copy and adaptations',
          'Creative testing and optimisation',
          'Report on cost per enquiry or sale',
        ],
        excluded: [MEDIA.en, 'Video shoots beyond the agreed scope'],
        faqs: [
          {
            question: 'Are ad visuals included?',
            answer:
              'Ad copy and adaptations are included; video or photo production depends on scope and may be quoted separately.',
          },
          {
            question: 'Is the Meta budget paid to the agency?',
            answer:
              'No. The budget is paid directly to Meta from your ad account; the agency only bills management.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد الحملات والجماهير',
          'حجم الإبداعات المطلوبة (صور وفيديوهات)',
          'تثبيت أو تصحيح البكسل وواجهة التحويلات',
          'كتالوج المنتجات والإعلانات الديناميكية',
          'وتيرة التحسين والتقارير',
        ],
        included: [
          'هيكلة الحملات والجماهير',
          'إعداد التتبع (البكسل وواجهة التحويلات)',
          'كتابة الإعلانات ونسخها',
          'اختبارات إبداعية وتحسين',
          'تقرير حول تكلفة الطلب أو البيع',
        ],
        excluded: [MEDIA.ar, 'التصوير بالفيديو خارج النطاق المحدد'],
        faqs: [
          {
            question: 'هل الصور الإعلانية مشمولة؟',
            answer:
              'كتابة الإعلانات ونسخها مشمولة، أما إنتاج الفيديوهات أو جلسات التصوير فيتوقف على النطاق وقد يُسعَّر منفصلا.',
          },
          {
            question: 'هل تُدفع ميزانية Meta للوكالة؟',
            answer:
              'لا، تُدفع الميزانية مباشرة لـ Meta من حسابك الإعلاني، والوكالة تفوتر الإدارة فقط.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-shopify',
    formats: ['project', 'monthly', 'training'],
    loc: {
      fr: {
        factors: [
          'Thème officiel adapté ou design sur mesure',
          'Nombre de produits, variantes et langues',
          'Applications et intégrations (paiement, livraison, ERP)',
          'Migration depuis une autre plateforme',
          'Contenus et photos à produire',
        ],
        included: [
          'Configuration de la boutique et des paramètres',
          'Thème, pages clés et parcours d’achat',
          'Paiement, livraison et pages légales',
          'Suivi Google et Meta, flux Merchant Center',
          'Formation à la gestion des produits et commandes',
        ],
        excluded: ['L’abonnement Shopify et les applications payantes (à votre nom)', MEDIA.fr],
        faqs: [
          {
            question: 'Quels frais Shopify s’ajoutent au prix de création ?',
            answer:
              'L’abonnement Shopify, les éventuelles applications payantes et les frais des prestataires de paiement. Ils sont facturés directement à votre compte et doivent être intégrés au budget annuel.',
          },
          {
            question: 'Peut-on migrer une boutique existante vers Shopify ?',
            answer:
              'Oui : produits, clients et commandes peuvent être migrés, avec des redirections pour préserver le référencement. La migration est chiffrée selon le volume et la plateforme d’origine.',
          },
        ],
      },
      en: {
        factors: [
          'Adapted official theme or custom design',
          'Number of products, variants and languages',
          'Apps and integrations (payment, delivery, ERP)',
          'Migration from another platform',
          'Content and photos to produce',
        ],
        included: [
          'Store configuration and settings',
          'Theme, key pages and checkout journey',
          'Payment, delivery and legal pages',
          'Google and Meta tracking, Merchant Center feed',
          'Training on managing products and orders',
        ],
        excluded: ['Shopify subscription and paid apps (in your name)', MEDIA.en],
        faqs: [
          {
            question: 'Which Shopify fees come on top of the build price?',
            answer:
              'The Shopify subscription, any paid apps and payment-provider fees. They are billed directly to your account and should be in your annual budget.',
          },
          {
            question: 'Can an existing store be migrated to Shopify?',
            answer:
              'Yes: products, customers and orders can be migrated, with redirects to preserve SEO. Migration is quoted by volume and source platform.',
          },
        ],
      },
      ar: {
        factors: [
          'قالب رسمي مكيف أو تصميم مخصص',
          'عدد المنتجات والخيارات واللغات',
          'التطبيقات والربط (الدفع والتوصيل ونظام التسيير)',
          'الانتقال من منصة أخرى',
          'المحتوى والصور المطلوب إنتاجها',
        ],
        included: [
          'ضبط المتجر وإعداداته',
          'القالب والصفحات الأساسية ومسار الشراء',
          'الدفع والتوصيل والصفحات القانونية',
          'تتبع Google وMeta وملف Merchant Center',
          'تكوين على تدبير المنتجات والطلبات',
        ],
        excluded: ['اشتراك Shopify والتطبيقات المدفوعة (باسمك)', MEDIA.ar],
        faqs: [
          {
            question: 'ما مصاريف Shopify التي تضاف إلى ثمن الإنشاء؟',
            answer:
              'اشتراك Shopify والتطبيقات المدفوعة المحتملة ومصاريف مزودي الدفع، وتُفوتر مباشرة على حسابك ويجب إدراجها في الميزانية السنوية.',
          },
          {
            question: 'هل يمكن نقل متجر قائم إلى Shopify؟',
            answer:
              'نعم، يمكن نقل المنتجات والعملاء والطلبات مع إعادة توجيه للحفاظ على SEO، ويُسعَّر النقل حسب الحجم والمنصة الأصلية.',
          },
        ],
      },
    },
  },
  {
    service: 'branding-identite-visuelle',
    formats: ['project', 'audit'],
    loc: {
      fr: {
        factors: [
          'Création ou refonte d’identité',
          'Ateliers de positionnement et de nom',
          'Nombre de déclinaisons et de supports',
          'Version arabe et latine de l’identité',
          'Charte graphique simple ou complète',
        ],
        included: [
          'Atelier de positionnement',
          'Pistes créatives et itérations convenues',
          'Logo et déclinaisons (vectoriel, couleurs, monochrome)',
          'Palette, typographies et règles d’usage',
          'Fichiers sources et cession des droits',
        ],
        excluded: ['Les frais de dépôt de marque auprès de l’OMPIC', 'L’impression des supports'],
        faqs: [
          {
            question: 'Combien de propositions de logo sont prévues ?',
            answer:
              'Le nombre de pistes et d’allers-retours est fixé dans le devis. Mieux vaut peu de pistes bien argumentées que de nombreuses variantes sans stratégie.',
          },
          {
            question: 'Les droits sur le logo nous sont-ils cédés ?',
            answer:
              'Oui, la cession des droits d’exploitation à votre entreprise est prévue au contrat, avec la remise des fichiers sources.',
          },
        ],
      },
      en: {
        factors: [
          'New identity or rebrand',
          'Positioning and naming workshops',
          'Number of variations and applications',
          'Arabic and Latin versions of the identity',
          'Simple or full brand guidelines',
        ],
        included: [
          'Positioning workshop',
          'Creative routes and agreed iterations',
          'Logo and variations (vector, colour, monochrome)',
          'Palette, typefaces and usage rules',
          'Source files and rights assignment',
        ],
        excluded: ['OMPIC trademark filing fees', 'Printing'],
        faqs: [
          {
            question: 'How many logo proposals are included?',
            answer:
              'The number of routes and revision rounds is set in the quote. A few well-argued routes beat many variations without strategy.',
          },
          {
            question: 'Are the logo rights assigned to us?',
            answer:
              'Yes, the contract assigns usage rights to your company and includes delivery of source files.',
          },
        ],
      },
      ar: {
        factors: [
          'إنشاء هوية أو إعادة بنائها',
          'ورشات التموقع والاسم',
          'عدد النسخ والوسائط',
          'نسخة عربية ولاتينية من الهوية',
          'دليل هوية بسيط أو كامل',
        ],
        included: [
          'ورشة التموقع',
          'مقترحات إبداعية وتعديلات متفق عليها',
          'الشعار ونسخه (متجه وملون وأحادي اللون)',
          'الألوان والخطوط وقواعد الاستعمال',
          'الملفات الأصلية والتنازل عن الحقوق',
        ],
        excluded: ['رسوم تسجيل العلامة لدى OMPIC', 'طباعة الوسائط'],
        faqs: [
          {
            question: 'كم مقترحا للشعار؟',
            answer:
              'يحدد عرض السعر عدد المقترحات وجولات التعديل، وبضعة مقترحات معللة أفضل من نسخ كثيرة دون استراتيجية.',
          },
          {
            question: 'هل يتم التنازل لنا عن حقوق الشعار؟',
            answer: 'نعم، ينص العقد على التنازل عن حقوق الاستغلال لشركتك مع تسليم الملفات الأصلية.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-de-communication',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Campagne ponctuelle ou communication continue',
          'Nombre de supports et de canaux',
          'Relations presse et événementiel associés',
          'Langues de production',
          'Production photo, vidéo et impression',
        ],
        included: [
          'Stratégie et plateforme de messages',
          'Concept créatif et déclinaisons',
          'Plan de diffusion',
          'Coordination des prestataires',
          'Bilan et recommandations',
        ],
        excluded: ['Les achats d’espaces médias', 'Les coûts de fabrication et d’impression'],
        faqs: [
          {
            question: 'Une agence de communication facture-t-elle à la campagne ou au mois ?',
            answer:
              'Les deux existent : un projet au forfait pour une campagne ou un lancement, ou un accompagnement mensuel pour une communication continue.',
          },
          {
            question: 'Les achats médias passent-ils par l’agence ?',
            answer:
              'Ils sont toujours présentés séparément des honoraires. Selon le cas, ils sont payés directement par vous ou refacturés à l’euro près, avec justificatifs.',
          },
        ],
      },
      en: {
        factors: [
          'One-off campaign or ongoing communication',
          'Number of media and channels',
          'Related PR and events',
          'Production languages',
          'Photo, video and print production',
        ],
        included: [
          'Strategy and message platform',
          'Creative concept and adaptations',
          'Distribution plan',
          'Supplier coordination',
          'Wrap-up and recommendations',
        ],
        excluded: ['Media space purchases', 'Production and printing costs'],
        faqs: [
          {
            question: 'Does a communication agency bill per campaign or per month?',
            answer:
              'Both exist: a fixed-price project for a campaign or launch, or a monthly retainer for ongoing communication.',
          },
          {
            question: 'Do media purchases go through the agency?',
            answer:
              'They are always shown separately from fees. Depending on the case, you pay them directly or they are re-invoiced at cost with receipts.',
          },
        ],
      },
      ar: {
        factors: [
          'حملة ظرفية أو تواصل مستمر',
          'عدد الوسائط والقنوات',
          'العلاقات الصحفية والفعاليات المرتبطة',
          'لغات الإنتاج',
          'إنتاج الصور والفيديو والطباعة',
        ],
        included: [
          'الاستراتيجية ومنصة الرسائل',
          'الفكرة الإبداعية ونسخها',
          'مخطط النشر',
          'تنسيق مقدمي الخدمات',
          'حصيلة وتوصيات',
        ],
        excluded: ['شراء الفضاءات الإعلامية', 'تكاليف الإنتاج والطباعة'],
        faqs: [
          {
            question: 'هل تفوتر وكالة التواصل حسب الحملة أم شهريا؟',
            answer: 'الأمران موجودان: مشروع جزافي لحملة أو إطلاق، أو مواكبة شهرية لتواصل مستمر.',
          },
          {
            question: 'هل تمر مشتريات الفضاءات الإعلامية عبر الوكالة؟',
            answer:
              'تُعرض دائما منفصلة عن الأتعاب، وحسب الحالة تدفعها مباشرة أو تُعاد فوترتها بثمن التكلفة مع الوثائق المثبتة.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-e-commerce',
    formats: ['project', 'monthly', 'audit'],
    loc: {
      fr: {
        excluded: [
          'Les abonnements de plateforme, applications et frais de paiement (à votre nom)',
          MEDIA.fr,
        ],
        faqs: [
          {
            question: 'Le prix d’un site e-commerce comprend-il la publicité ?',
            answer:
              'Non. La création de la boutique et l’acquisition (Google Shopping, Meta, SEO) sont chiffrées séparément ; le budget média est payé directement aux plateformes.',
          },
          {
            question: 'Proposez-vous un accompagnement après le lancement ?',
            answer:
              'Oui, sous forme d’accompagnement mensuel : optimisation de la conversion, campagnes, contenus et suivi des indicateurs de rentabilité.',
          },
        ],
      },
      en: {
        excluded: ['Platform subscriptions, apps and payment fees (in your name)', MEDIA.en],
        faqs: [
          {
            question: 'Does the e-commerce site price include advertising?',
            answer:
              'No. Store build and acquisition (Google Shopping, Meta, SEO) are quoted separately; media budget is paid directly to platforms.',
          },
          {
            question: 'Do you offer support after launch?',
            answer:
              'Yes, as a monthly retainer: conversion optimisation, campaigns, content and profitability KPI tracking.',
          },
        ],
      },
      ar: {
        excluded: ['اشتراكات المنصة والتطبيقات ومصاريف الدفع (باسمك)', MEDIA.ar],
        faqs: [
          {
            question: 'هل يشمل ثمن المتجر الإلكتروني الإعلانات؟',
            answer:
              'لا، يُسعَّر إنشاء المتجر والاكتساب (Google Shopping وMeta وSEO) منفصلين، وتُدفع الميزانية الإعلانية مباشرة للمنصات.',
          },
          {
            question: 'هل تقترحون مواكبة بعد الإطلاق؟',
            answer:
              'نعم في شكل مواكبة شهرية: تحسين التحويل والحملات والمحتوى ومتابعة مؤشرات المردودية.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-tiktok-ads',
    formats: ['audit', 'monthly', 'project'],
    loc: {
      fr: {
        factors: [
          'Nombre de vidéos à produire chaque mois',
          'Créateurs et formats natifs (Spark Ads, UGC)',
          'Pixel TikTok et suivi des conversions',
          'Nombre de campagnes et de marchés',
          'Fréquence de renouvellement des créations',
        ],
        included: [
          'Stratégie et structure des campagnes',
          'Scripts et briefs créatifs',
          'Installation du suivi TikTok',
          'Tests créatifs et optimisation',
          'Rapport sur le coût par résultat',
        ],
        excluded: [MEDIA.fr, 'Les cachets de créateurs au-delà du périmètre défini'],
        faqs: [
          {
            question: 'Pourquoi la production vidéo pèse-t-elle autant dans le budget TikTok ?',
            answer:
              'Parce que les vidéos s’usent vite sur TikTok : il faut renouveler régulièrement les créations pour maintenir les performances. Le volume de vidéos mensuel est donc un facteur clé du prix.',
          },
          {
            question: 'TikTok Ads convient-il à toutes les entreprises ?',
            answer:
              'Non. Il est surtout pertinent si votre cible y est active et si vous pouvez produire des vidéos natives régulièrement. Un audit initial permet de le vérifier.',
          },
        ],
      },
      en: {
        factors: [
          'Number of videos produced each month',
          'Creators and native formats (Spark Ads, UGC)',
          'TikTok pixel and conversion tracking',
          'Number of campaigns and markets',
          'Creative refresh frequency',
        ],
        included: [
          'Strategy and campaign structure',
          'Scripts and creative briefs',
          'TikTok tracking set-up',
          'Creative testing and optimisation',
          'Cost-per-result report',
        ],
        excluded: [MEDIA.en, 'Creator fees beyond the agreed scope'],
        faqs: [
          {
            question: 'Why does video production weigh so much in a TikTok budget?',
            answer:
              'Because videos wear out fast on TikTok: creatives must be refreshed regularly to sustain performance, so monthly video volume is a key price driver.',
          },
          {
            question: 'Is TikTok Ads right for every business?',
            answer:
              'No. It is mainly relevant if your audience is active there and you can produce native videos regularly. An initial audit checks this.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد الفيديوهات المنتجة شهريا',
          'صناع المحتوى والصيغ الأصلية (Spark Ads وUGC)',
          'بكسل تيك توك وتتبع التحويلات',
          'عدد الحملات والأسواق',
          'وتيرة تجديد الإبداعات',
        ],
        included: [
          'الاستراتيجية وهيكلة الحملات',
          'السيناريوهات والملخصات الإبداعية',
          'إعداد تتبع تيك توك',
          'اختبارات إبداعية وتحسين',
          'تقرير حول التكلفة لكل نتيجة',
        ],
        excluded: [MEDIA.ar, 'أجور صناع المحتوى خارج النطاق المحدد'],
        faqs: [
          {
            question: 'لماذا يثقل إنتاج الفيديو ميزانية تيك توك؟',
            answer:
              'لأن الفيديوهات تستهلك بسرعة على تيك توك، فيجب تجديد الإبداعات بانتظام للحفاظ على الأداء، لذلك يعد حجم الفيديوهات الشهري عاملا أساسيا في الثمن.',
          },
          {
            question: 'هل تناسب إعلانات تيك توك كل الشركات؟',
            answer:
              'لا، فهي مناسبة أساسا إذا كان جمهورك نشطا عليها وكنت قادرا على إنتاج فيديوهات أصلية بانتظام، ويتحقق التدقيق الأولي من ذلك.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-linkedin-ads',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Précision du ciblage (fonctions, secteurs, comptes)',
          'Formats (Lead Gen Forms, Sponsored Content, messages)',
          'Contenus et offres à produire (guides, études)',
          'Intégration au CRM et suivi hors ligne',
          'Nombre de campagnes et de langues',
        ],
        included: [
          'Définition des audiences et des comptes cibles',
          'Structure des campagnes et formats',
          'Rédaction des annonces et formulaires',
          'Synchronisation des leads avec le CRM',
          'Rapport sur le coût par lead qualifié',
        ],
        excluded: [MEDIA.fr, 'La rédaction de livres blancs complets (chiffrée séparément)'],
        faqs: [
          {
            question: 'LinkedIn Ads est-il plus cher que les autres plateformes ?',
            answer:
              'Le coût par clic y est souvent plus élevé, mais le ciblage par fonction et secteur peut produire des leads B2B mieux qualifiés. Il faut le juger sur le coût par lead qualifié et par client.',
          },
          {
            question: 'Faut-il une offre de contenu pour LinkedIn Ads ?',
            answer:
              'C’est souvent recommandé : un guide, une étude ou un diagnostic donne une raison de laisser ses coordonnées à des décideurs qui ne sont pas encore prêts à demander un devis.',
          },
        ],
      },
      en: {
        factors: [
          'Targeting precision (job functions, industries, accounts)',
          'Formats (Lead Gen Forms, Sponsored Content, messages)',
          'Content and offers to produce (guides, studies)',
          'CRM integration and offline tracking',
          'Number of campaigns and languages',
        ],
        included: [
          'Audience and target-account definition',
          'Campaign and format structure',
          'Ad and form copy',
          'Lead sync with the CRM',
          'Cost per qualified lead report',
        ],
        excluded: [MEDIA.en, 'Writing full white papers (quoted separately)'],
        faqs: [
          {
            question: 'Is LinkedIn Ads more expensive than other platforms?',
            answer:
              'Cost per click is often higher, but targeting by job function and industry can produce better-qualified B2B leads. Judge it on cost per qualified lead and per client.',
          },
          {
            question: 'Do LinkedIn Ads need a content offer?',
            answer:
              'It is often recommended: a guide, study or diagnosis gives decision-makers not yet ready for a quote a reason to share their details.',
          },
        ],
      },
      ar: {
        factors: [
          'دقة الاستهداف (الوظائف والقطاعات والحسابات)',
          'الصيغ (نماذج العملاء والمحتوى الممول والرسائل)',
          'المحتوى والعروض المطلوب إنتاجها (أدلة ودراسات)',
          'الربط بنظام CRM والتتبع غير الرقمي',
          'عدد الحملات واللغات',
        ],
        included: [
          'تحديد الجماهير والحسابات المستهدفة',
          'هيكلة الحملات والصيغ',
          'كتابة الإعلانات والنماذج',
          'مزامنة العملاء مع نظام CRM',
          'تقرير حول تكلفة العميل المؤهل',
        ],
        excluded: [MEDIA.ar, 'كتابة كتب بيضاء كاملة (تُسعَّر منفصلة)'],
        faqs: [
          {
            question: 'هل إعلانات لينكدإن أغلى من المنصات الأخرى؟',
            answer:
              'تكون تكلفة النقرة فيها أعلى غالبا، لكن الاستهداف حسب الوظيفة والقطاع قد يجلب عملاء B2B أكثر تأهيلا، لذلك يُحكم عليها بتكلفة العميل المؤهل والزبون.',
          },
          {
            question: 'هل تحتاج إعلانات لينكدإن إلى عرض محتوى؟',
            answer:
              'يُنصح بذلك غالبا، فالدليل أو الدراسة أو التشخيص يمنح أصحاب القرار الذين لم يستعدوا بعد لطلب عرض سعر سببا لترك معلوماتهم.',
          },
        ],
      },
    },
  },
  {
    service: 'marketing-influence',
    formats: ['project', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre et taille des créateurs',
          'Nombre de contenus et de plateformes',
          'Droits de réutilisation publicitaire',
          'Exclusivité et durée de la collaboration',
          'Suivi par codes et liens dédiés',
        ],
        included: [
          'Stratégie et sélection des créateurs',
          'Vérification des audiences',
          'Brief, contrats et validation des contenus',
          'Coordination de la campagne',
          'Bilan avec ventes ou demandes attribuées',
        ],
        excluded: ['La rémunération des créateurs (budget séparé, validé avec vous)', MEDIA.fr],
        faqs: [
          {
            question: 'La rémunération des influenceurs est-elle incluse ?',
            answer:
              'Non. Elle constitue un budget séparé, validé avec vous avant tout engagement ; les honoraires couvrent la stratégie, la sélection, la coordination et le suivi.',
          },
          {
            question: 'Comment mesurer le retour d’une campagne d’influence ?',
            answer:
              'Avec des liens UTM et des codes propres à chaque créateur, qui permettent d’attribuer visites, demandes et ventes, en plus de la portée et de l’engagement.',
          },
        ],
      },
      en: {
        factors: [
          'Number and size of creators',
          'Number of pieces and platforms',
          'Advertising reuse rights',
          'Exclusivity and collaboration length',
          'Tracking with dedicated codes and links',
        ],
        included: [
          'Strategy and creator selection',
          'Audience verification',
          'Brief, contracts and content approval',
          'Campaign coordination',
          'Wrap-up with attributed sales or enquiries',
        ],
        excluded: ['Creator fees (separate budget approved with you)', MEDIA.en],
        faqs: [
          {
            question: 'Are influencer fees included?',
            answer:
              'No. They form a separate budget approved with you before any commitment; fees cover strategy, selection, coordination and tracking.',
          },
          {
            question: 'How is influencer campaign return measured?',
            answer:
              'With UTM links and codes unique to each creator, attributing visits, enquiries and sales, in addition to reach and engagement.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد صناع المحتوى وحجمهم',
          'عدد المحتويات والمنصات',
          'حقوق إعادة الاستعمال الإعلاني',
          'الحصرية ومدة التعاون',
          'التتبع برموز وروابط خاصة',
        ],
        included: [
          'الاستراتيجية واختيار صناع المحتوى',
          'التحقق من الجماهير',
          'الملخص والعقود والمصادقة على المحتوى',
          'تنسيق الحملة',
          'حصيلة بالمبيعات أو الطلبات المنسوبة',
        ],
        excluded: ['أجور صناع المحتوى (ميزانية منفصلة يُصادق عليها معك)', MEDIA.ar],
        faqs: [
          {
            question: 'هل أجور المؤثرين مشمولة؟',
            answer:
              'لا، فهي ميزانية منفصلة يُصادق عليها معك قبل أي التزام، بينما تغطي الأتعاب الاستراتيجية والاختيار والتنسيق والتتبع.',
          },
          {
            question: 'كيف يُقاس عائد حملة المؤثرين؟',
            answer:
              'بروابط UTM ورموز خاصة بكل صانع محتوى تتيح نسبة الزيارات والطلبات والمبيعات، إضافة إلى الوصول والتفاعل.',
          },
        ],
      },
    },
  },
  {
    service: 'generation-leads-b2b',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de canaux (Google Ads, SEO, LinkedIn, contenus)',
          'Pages de conversion et offres d’entrée à créer',
          'Intégration et paramétrage du CRM',
          'Volume de leads visé et zones ciblées',
          'Suivi jusqu’à la signature (conversions hors ligne)',
        ],
        included: [
          'Définition du client idéal et du lead qualifié',
          'Pages de conversion et formulaires',
          'Pilotage des canaux d’acquisition',
          'Scoring et suivi des leads dans le CRM',
          'Reporting du coût par lead, par rendez-vous et par client',
        ],
        excluded: [MEDIA.fr, 'La prospection par fichiers achetés (non pratiquée)'],
        faqs: [
          {
            question: 'Payez-vous au lead ou au forfait ?',
            answer:
              'Nous privilégions un forfait de gestion avec des objectifs de leads qualifiés définis avec vous, car le paiement au volume pousse vers la quantité plutôt que la qualité.',
          },
          {
            question: 'Le CRM est-il inclus ?',
            answer:
              'Le paramétrage du suivi des leads est inclus ; l’abonnement à un CRM tiers, s’il est nécessaire, est souscrit à votre nom.',
          },
        ],
      },
      en: {
        factors: [
          'Number of channels (Google Ads, SEO, LinkedIn, content)',
          'Conversion pages and entry offers to create',
          'CRM integration and set-up',
          'Target lead volume and areas',
          'Tracking to signature (offline conversions)',
        ],
        included: [
          'Ideal client and qualified-lead definition',
          'Conversion pages and forms',
          'Acquisition channel management',
          'Lead scoring and tracking in the CRM',
          'Reporting on cost per lead, meeting and client',
        ],
        excluded: [MEDIA.en, 'Prospecting with purchased lists (not practised)'],
        faqs: [
          {
            question: 'Do you charge per lead or a fixed fee?',
            answer:
              'We favour a management fee with qualified-lead targets agreed with you, as paying by volume pushes quantity over quality.',
          },
          {
            question: 'Is the CRM included?',
            answer:
              'Lead-tracking set-up is included; any third-party CRM subscription is taken out in your name.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد القنوات (إعلانات Google وSEO ولينكدإن والمحتوى)',
          'صفحات التحويل والعروض الأولية المطلوب إنشاؤها',
          'ربط نظام CRM وضبطه',
          'حجم العملاء المستهدف والمناطق',
          'التتبع حتى التوقيع (التحويلات غير الرقمية)',
        ],
        included: [
          'تحديد العميل المثالي والعميل المؤهل',
          'صفحات التحويل والنماذج',
          'إدارة قنوات الاكتساب',
          'تنقيط العملاء وتتبعهم في نظام CRM',
          'تقارير تكلفة العميل المحتمل والموعد والزبون',
        ],
        excluded: [MEDIA.ar, 'الاستقطاب بلوائح مشتراة (لا نمارسه)'],
        faqs: [
          {
            question: 'هل تفوترون حسب العميل أم بشكل جزافي؟',
            answer:
              'نفضل أتعاب إدارة مع أهداف عملاء مؤهلين نحددها معك، لأن الأداء حسب الحجم يدفع نحو الكمية على حساب الجودة.',
          },
          {
            question: 'هل نظام CRM مشمول؟',
            answer:
              'ضبط تتبع العملاء مشمول، أما الاشتراك في نظام CRM خارجي عند الحاجة فيكون باسمك.',
          },
        ],
      },
    },
  },
  {
    service: 'automatisation-marketing',
    formats: ['audit', 'project', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre de scénarios à automatiser',
          'Canaux (e-mail, SMS, WhatsApp)',
          'Outils à connecter (site, boutique, CRM)',
          'Langues et personnalisation des messages',
          'Volume de contacts et de messages',
        ],
        included: [
          'Cartographie des scénarios prioritaires',
          'Paramétrage et rédaction des messages',
          'Connexion aux formulaires et au CRM',
          'Tests et mise en production',
          'Suivi des résultats et ajustements',
        ],
        excluded: [
          'Les abonnements aux outils et l’envoi des messages (facturés à votre nom)',
          'Les fichiers de contacts achetés (non utilisés)',
        ],
        faqs: [
          {
            question: 'Quels coûts récurrents prévoir pour l’automatisation ?',
            answer:
              'L’abonnement à l’outil d’automatisation ou de CRM et, selon le canal, le coût des messages (SMS, WhatsApp) ; ils dépendent du nombre de contacts et de messages.',
          },
          {
            question: 'Peut-on commencer petit ?',
            answer:
              'Oui : deux scénarios bien choisis, comme la réponse immédiate aux demandes et la relance des devis, suffisent souvent à démontrer l’intérêt.',
          },
        ],
      },
      en: {
        factors: [
          'Number of workflows to automate',
          'Channels (email, SMS, WhatsApp)',
          'Tools to connect (site, store, CRM)',
          'Languages and message personalisation',
          'Contact and message volume',
        ],
        included: [
          'Mapping of priority workflows',
          'Set-up and message writing',
          'Connection to forms and CRM',
          'Testing and go-live',
          'Results tracking and adjustments',
        ],
        excluded: [
          'Tool subscriptions and message sending (billed in your name)',
          'Purchased contact lists (not used)',
        ],
        faqs: [
          {
            question: 'What recurring costs should I plan for automation?',
            answer:
              'The automation or CRM tool subscription and, depending on channel, message costs (SMS, WhatsApp); they depend on contact and message volume.',
          },
          {
            question: 'Can we start small?',
            answer:
              'Yes: two well-chosen workflows, such as instant enquiry replies and quote follow-ups, are often enough to prove value.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد السيناريوهات المطلوب أتمتتها',
          'القنوات (البريد والرسائل النصية وواتساب)',
          'الأدوات المطلوب ربطها (الموقع والمتجر وCRM)',
          'اللغات وتخصيص الرسائل',
          'حجم جهات الاتصال والرسائل',
        ],
        included: [
          'رسم السيناريوهات ذات الأولوية',
          'الضبط وكتابة الرسائل',
          'الربط بالنماذج ونظام CRM',
          'الاختبار والتشغيل',
          'تتبع النتائج والتعديلات',
        ],
        excluded: [
          'اشتراكات الأدوات وإرسال الرسائل (تُفوتر باسمك)',
          'لوائح جهات الاتصال المشتراة (غير مستعملة)',
        ],
        faqs: [
          {
            question: 'ما التكاليف المتكررة للأتمتة؟',
            answer:
              'الاشتراك في أداة الأتمتة أو نظام CRM، وحسب القناة تكلفة الرسائل (النصية وواتساب)، وتتوقف على عدد جهات الاتصال والرسائل.',
          },
          {
            question: 'هل يمكن البدء بشكل محدود؟',
            answer:
              'نعم، فسيناريوهان مختاران جيدا مثل الرد الفوري على الطلبات ومتابعة عروض الأسعار يكفيان غالبا لإثبات الفائدة.',
          },
        ],
      },
    },
  },
  {
    service: 'agence-growth-marketing',
    formats: ['audit', 'monthly'],
    loc: {
      fr: {
        factors: [
          'Nombre d’étapes du parcours client à travailler (acquisition, conversion, rétention)',
          'Qualité du tracking existant et données disponibles',
          'Volume de trafic, qui détermine le type et le rythme des tests',
          'Production nécessaire : landing pages, visuels, séquences e-mail ou WhatsApp',
          'Nombre de canaux d’acquisition testés',
        ],
        included: [
          'Audit du funnel et carte des pertes',
          'Backlog d’hypothèses priorisées',
          'Conception, lancement et analyse des tests',
          'Tableau de bord des indicateurs de croissance',
          'Point mensuel et décisions documentées',
        ],
        excluded: [MEDIA.fr, THIRD.fr],
        faqs: [
          {
            question: 'Combien de tests par mois ?',
            answer:
              'Le rythme dépend de votre trafic et de la production nécessaire ; il est fixé dans la proposition après l’audit du funnel, avec un plan de tests mensuel validé avec vous.',
          },
          {
            question: 'Peut-on commencer par un audit seul ?',
            answer:
              'Oui : l’audit du funnel livre la carte des pertes et un backlog priorisé que votre équipe peut exécuter elle-même, ou avec nous ensuite.',
          },
        ],
      },
      en: {
        factors: [
          'Number of customer-journey stages to work on (acquisition, conversion, retention)',
          'Quality of existing tracking and available data',
          'Traffic volume, which sets the type and pace of tests',
          'Production needed: landing pages, creatives, email or WhatsApp sequences',
          'Number of acquisition channels tested',
        ],
        included: [
          'Funnel audit and drop-off map',
          'Prioritised hypothesis backlog',
          'Test design, launch and analysis',
          'Growth metrics dashboard',
          'Monthly review and documented decisions',
        ],
        excluded: [MEDIA.en, THIRD.en],
        faqs: [
          {
            question: 'How many tests per month?',
            answer:
              'The pace depends on your traffic and the production required; it is set in the proposal after the funnel audit, with a monthly test plan agreed with you.',
          },
          {
            question: 'Can we start with an audit only?',
            answer:
              'Yes: the funnel audit delivers the drop-off map and a prioritised backlog your team can run itself, or with us afterwards.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد مراحل رحلة العميل المطلوب العمل عليها (الاكتساب والتحويل والاحتفاظ)',
          'جودة التتبع الحالي والبيانات المتاحة',
          'حجم الزيارات الذي يحدد نوع الاختبارات ووتيرتها',
          'الإنتاج المطلوب: صفحات هبوط وتصاميم وسلاسل رسائل بالبريد أو واتساب',
          'عدد قنوات الاكتساب المختبرة',
        ],
        included: [
          'تدقيق مسار التحويل وخريطة الخسائر',
          'قائمة فرضيات مرتبة حسب الأولوية',
          'تصميم الاختبارات وإطلاقها وتحليلها',
          'لوحة مؤشرات النمو',
          'اجتماع شهري وقرارات موثقة',
        ],
        excluded: [MEDIA.ar, THIRD.ar],
        faqs: [
          {
            question: 'كم عدد الاختبارات في الشهر؟',
            answer:
              'تعتمد الوتيرة على حجم زياراتك والإنتاج المطلوب، وتُحدد في العرض بعد تدقيق مسار التحويل، مع خطة اختبارات شهرية نتفق عليها معك.',
          },
          {
            question: 'هل يمكن البدء بالتدقيق فقط؟',
            answer:
              'نعم، يقدم تدقيق مسار التحويل خريطة الخسائر وقائمة أولويات يمكن لفريقك تنفيذها بنفسه أو معنا لاحقا.',
          },
        ],
      },
    },
  },
  {
    service: 'community-management',
    formats: ['monthly', 'training'],
    loc: {
      fr: {
        factors: [
          'Nombre de réseaux animés (Instagram, Facebook, TikTok, LinkedIn)',
          'Rythme de publication mensuel',
          'Production de contenus incluse ou fournie par vous',
          'Horaires de modération et de réponse aux messages (jours ouvrés, soirées, week-end)',
          'Langues de réponse (français, arabe, darija, anglais)',
        ],
        included: [
          'Charte d’animation et base de réponses validées',
          'Calendrier éditorial mensuel soumis à validation',
          'Publication, modération et réponses aux messages',
          'Transfert des demandes commerciales (WhatsApp ou CRM)',
          'Rapport mensuel des interactions et des demandes générées',
        ],
        excluded: [MEDIA.fr, 'Les shootings photo et vidéo sur site (devis séparé)', 'Les campagnes publicitaires (service Meta Ads ou TikTok Ads)'],
        faqs: [
          {
            question: 'Le prix est-il mensuel ?',
            answer:
              'Oui : le community management est facturé au mois, selon le nombre de réseaux, le rythme de publication et les horaires de modération définis dans la proposition.',
          },
          {
            question: 'Peut-on commencer par un seul réseau ?',
            answer:
              'Oui. Beaucoup de PME démarrent avec le réseau où se trouvent leurs clients, puis ajoutent un second compte une fois la charte d’animation installée.',
          },
        ],
      },
      en: {
        factors: [
          'Number of networks managed (Instagram, Facebook, TikTok, LinkedIn)',
          'Monthly posting rhythm',
          'Content production included or supplied by you',
          'Moderation and reply hours (business days, evenings, weekends)',
          'Reply languages (French, Arabic, Darija, English)',
        ],
        included: [
          'Approved engagement guidelines and answer base',
          'Monthly editorial calendar submitted for approval',
          'Publishing, moderation and replies to messages',
          'Sales enquiry hand-off (WhatsApp or CRM)',
          'Monthly report on interactions and enquiries generated',
        ],
        excluded: [MEDIA.en, 'On-site photo and video shoots (separate quote)', 'Advertising campaigns (Meta Ads or TikTok Ads service)'],
        faqs: [
          {
            question: 'Is the price monthly?',
            answer:
              'Yes: community management is billed monthly, based on the number of networks, posting rhythm and moderation hours set out in the proposal.',
          },
          {
            question: 'Can we start with a single network?',
            answer:
              'Yes. Many SMEs start with the network where their customers are, then add a second account once the engagement guidelines are in place.',
          },
        ],
      },
      ar: {
        factors: [
          'عدد الشبكات المُدارة (إنستغرام وفيسبوك وTikTok وLinkedIn)',
          'إيقاع النشر الشهري',
          'إنتاج المحتوى مشمول أو مقدم من طرفك',
          'أوقات الإشراف والرد على الرسائل (أيام العمل والمساء ونهاية الأسبوع)',
          'لغات الرد (الفرنسية والعربية والدارجة والإنجليزية)',
        ],
        included: [
          'دليل التنشيط وقاعدة ردود مصادق عليها',
          'رزنامة تحريرية شهرية تُعرض للمصادقة',
          'النشر والإشراف والرد على الرسائل',
          'تحويل الطلبات التجارية (واتساب أو CRM)',
          'تقرير شهري عن التفاعلات والطلبات المحققة',
        ],
        excluded: [MEDIA.ar, 'جلسات التصوير والفيديو في عين المكان (عرض منفصل)', 'الحملات الإعلانية (خدمة إعلانات ميتا أو TikTok)'],
        faqs: [
          {
            question: 'هل السعر شهري؟',
            answer:
              'نعم، تُفوتر إدارة الحسابات شهريا حسب عدد الشبكات وإيقاع النشر وأوقات الإشراف المحددة في العرض.',
          },
          {
            question: 'هل يمكن البدء بشبكة واحدة؟',
            answer:
              'نعم، تبدأ كثير من الشركات بالشبكة التي يوجد فيها عملاؤها، ثم تضيف حسابا ثانيا بعد وضع دليل التنشيط.',
          },
        ],
      },
    },
  },
]

/** Toutes les pages tarifs : services d'origine et services du méga-menu de l'architecture 77. */
export const PRICING: PricingDef[] = [...PRICING_BASE, ...PRICING_77]

export const pricingForSlug = (frSlug: string | null | undefined) => (frSlug ? PRICING.find((p) => p.service === frSlug) : undefined)
