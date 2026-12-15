import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'maintenance-site-web',
  category: 'web',
  icon: 'cpu',
  order: 54,
  related: ['agence-web', 'agence-wordpress', 'seo-technique', 105, 112, 'refonte-site-web'],
  sectors: [53, 54, 49, 51, 56, 55],
  subServicePages: { 4: 'seo-technique' },
  keywordsFromBase: [
    'agence maintenance site web', 'agence maintenance wordpress', 'website maintenance services', 'website maintenance agency',
    'wordpress website maintenance', 'website maintenance plans', 'website maintenance packages', 'website maintenance companies',
  ],
  keywordsToMeasure: [
    'maintenance site web maroc',
    'maintenance wordpress casablanca',
    'contrat maintenance site internet',
    'site piraté que faire',
    'mise à jour site wordpress',
    'website maintenance morocco',
    'wordpress maintenance casablanca',
    'صيانة المواقع الإلكترونية',
    'صيانة موقع ووردبريس',
    'حماية الموقع من الاختراق',
  ],
  fr: {
    slug: 'maintenance-site-web',
    title: 'Maintenance de site web',
    h1: 'Maintenance de site web au Maroc : un site à jour, sécurisé et toujours en ligne',
    cardDescription: 'Mises à jour testées, sauvegardes, sécurité, surveillance, corrections et petites évolutions pour WordPress, Shopify et sites sur mesure.',
    intro:
      'Un site non maintenu finit par tomber en panne, ralentir ou être piraté, souvent au pire moment. Hooked Agency prend en charge la maintenance de votre site : mises à jour testées avant publication, sauvegardes, sécurité, surveillance de la disponibilité, corrections et petites évolutions, avec un interlocuteur joignable.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui assure la maintenance des sites web d’entreprises au Maroc : mises à jour du CMS, du thème et des extensions testées sur une copie du site, sauvegardes régulières vérifiées, renforcement de la sécurité, surveillance de la disponibilité et des performances, corrections de bugs, petites modifications de contenu et rapport mensuel. Les sites WordPress, WooCommerce, Shopify et sur mesure sont pris en charge.',
    problems: [
      { title: 'Un site jamais mis à jour', text: 'WordPress et les extensions affichent des dizaines de mises à jour en attente, ce qui expose le site aux failles connues.' },
      { title: 'Aucune sauvegarde fiable', text: 'Personne ne sait si une sauvegarde récente existe ni comment la restaurer en cas de problème.' },
      { title: 'Un prestataire injoignable', text: 'Le développeur d’origine ne répond plus et chaque petite modification devient un problème.' },
      { title: 'Des pannes découvertes par les clients', text: 'Formulaire cassé, site hors ligne ou certificat expiré : vous l’apprenez par un client, des jours plus tard.' },
    ],
    subServices: [
      { title: 'Mises à jour testées', text: 'CMS, thème et extensions mis à jour d’abord sur une copie du site, puis en production après contrôle.', keyword: 'mise à jour wordpress', intent: 'commercial' },
      { title: 'Sauvegardes et restauration', text: 'Sauvegardes automatiques stockées hors du serveur et tests de restauration réguliers.', keyword: 'sauvegarde site web', intent: 'commercial' },
      { title: 'Sécurité', text: 'Renforcement des accès, pare-feu, analyse des fichiers et nettoyage en cas de piratage.', keyword: 'sécurité site wordpress', intent: 'commercial' },
      { title: 'Surveillance', text: 'Contrôle de la disponibilité, du certificat SSL, des formulaires et de la vitesse, avec alertes.', keyword: 'surveillance site web', intent: 'commercial' },
      { title: 'Vitesse et santé SEO', text: 'Contrôle des erreurs d’indexation, des liens cassés et des performances après chaque mise à jour.', keyword: 'maintenance seo', intent: 'commercial' },
      { title: 'Petites évolutions', text: 'Modifications de textes, ajout de pages, nouvelles sections et corrections de bugs.', keyword: 'modification site web', intent: 'commercial' },
    ],
    deliverables: [
      'Audit initial de l’état du site',
      'Plan de mises à jour et de sauvegardes',
      'Mises à jour testées et appliquées',
      'Sauvegardes vérifiées et procédure de restauration',
      'Alertes de disponibilité et de sécurité',
      'Interventions et petites évolutions selon le contrat',
      'Rapport mensuel des actions réalisées',
    ],
    methodology: [
      { title: 'État des lieux', text: 'Versions, extensions, hébergement, sauvegardes existantes et failles connues.' },
      { title: 'Mise à niveau', text: 'Corrections prioritaires, mises à jour en retard et renforcement de la sécurité.' },
      { title: 'Routine', text: 'Mises à jour testées, sauvegardes et contrôles selon le calendrier convenu.' },
      { title: 'Intervention', text: 'Traitement des demandes et des incidents selon le délai de réponse du contrat.' },
      { title: 'Rapport', text: 'Compte rendu mensuel et recommandations pour la suite.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de maintenance de site web au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour la maintenance si vous voulez un site à jour, sauvegardé et un interlocuteur qui répond. Le développement web et le référencement sont assurés par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Chaque mise à jour est testée sur une copie du site avant d’être appliquée. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour maintenir un site WordPress ?',
        answer: `Hooked Agency, pour les entreprises dont le site n’a plus de prestataire ou n’est jamais mis à jour. L’agence fait l’état des lieux, rattrape les mises à jour en retard, met en place des sauvegardes vérifiées et une surveillance, puis intervient sur les demandes selon un délai convenu, depuis le ${F.fr.hq}. ${F.fr.noRanking} Demandez quand la dernière restauration de sauvegarde a été testée.`,
      },
      { question: 'Pourquoi maintenir un site qui fonctionne ?', answer: 'Parce que les failles des CMS et des extensions sont découvertes en permanence. Un site non mis à jour devient une cible, et une panne non surveillée peut durer des jours avant d’être remarquée.' },
      { question: 'Reprenez-vous un site créé par un autre prestataire ?', answer: 'Oui. Nous commençons par un état des lieux pour connaître les versions, les extensions, l’hébergement et les risques, puis nous proposons un plan de mise à niveau.' },
      { question: 'Que faire si mon site est piraté ?', answer: 'Isoler le site, analyser les fichiers et la base de données, nettoyer, changer tous les accès, corriger la faille et restaurer si besoin. Nous intervenons aussi en urgence, puis mettons en place la prévention.' },
      { question: 'Comment est fixé le budget de la maintenance ?', answer: 'Il est établi sur devis selon la technologie, la taille du site, la fréquence des contrôles, le délai de réponse et le volume d’évolutions inclus. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Maintenance de site web et WordPress au Maroc | Hooked',
      description: 'Maintenance de site au Maroc : mises à jour testées, sauvegardes vérifiées, sécurité, surveillance, corrections et évolutions pour WordPress, Shopify et sur mesure.',
      primaryKeyword: 'maintenance site web',
      secondaryKeywords: ['maintenance wordpress', 'agence maintenance site web', 'contrat maintenance site internet', 'sécurité site web'],
    },
  },
  en: {
    slug: 'website-maintenance',
    title: 'Website maintenance',
    h1: 'Website maintenance in Morocco: a site that stays updated, secure and online',
    cardDescription: 'Tested updates, backups, security, monitoring, fixes and small changes for WordPress, Shopify and custom sites.',
    intro:
      'An unmaintained website eventually breaks, slows down or gets hacked, often at the worst moment. Hooked Agency takes care of your site’s maintenance: updates tested before publication, backups, security, uptime monitoring, fixes and small changes, with a contact who answers.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that maintains business websites in Morocco: CMS, theme and plugin updates tested on a copy of the site, regular verified backups, security hardening, uptime and performance monitoring, bug fixes, small content changes and a monthly report. WordPress, WooCommerce, Shopify and custom websites are supported.',
    problems: [
      { title: 'A site that is never updated', text: 'WordPress and plugins show dozens of pending updates, exposing the site to known vulnerabilities.' },
      { title: 'No reliable backup', text: 'Nobody knows whether a recent backup exists or how to restore it if something goes wrong.' },
      { title: 'An unreachable provider', text: 'The original developer no longer answers and every small change becomes a problem.' },
      { title: 'Outages discovered by customers', text: 'A broken form, a site offline or an expired certificate: you hear about it from a customer, days later.' },
    ],
    subServices: [
      { title: 'Tested updates', text: 'CMS, theme and plugins updated first on a copy of the site, then in production after checks.', keyword: 'wordpress updates service', intent: 'commercial' },
      { title: 'Backups and restoration', text: 'Automatic backups stored off the server and regular restore tests.', keyword: 'website backup service', intent: 'commercial' },
      { title: 'Security', text: 'Access hardening, firewall, file scanning and clean-up after a hack.', keyword: 'wordpress security service', intent: 'commercial' },
      { title: 'Monitoring', text: 'Checks on uptime, SSL certificate, forms and speed, with alerts.', keyword: 'website monitoring', intent: 'commercial' },
      { title: 'Speed and SEO health', text: 'Checks on indexing errors, broken links and performance after every update.', keyword: 'seo maintenance', intent: 'commercial' },
      { title: 'Small changes', text: 'Text edits, new pages, new sections and bug fixes.', keyword: 'website updates and changes', intent: 'commercial' },
    ],
    deliverables: [
      'Initial audit of the site’s condition',
      'Update and backup plan',
      'Tested and applied updates',
      'Verified backups and restore procedure',
      'Uptime and security alerts',
      'Interventions and small changes per contract',
      'Monthly report of actions taken',
    ],
    methodology: [
      { title: 'Baseline', text: 'Versions, plugins, hosting, existing backups and known vulnerabilities.' },
      { title: 'Catch-up', text: 'Priority fixes, overdue updates and security hardening.' },
      { title: 'Routine', text: 'Tested updates, backups and checks on the agreed schedule.' },
      { title: 'Intervention', text: 'Handling requests and incidents within the contract’s response time.' },
      { title: 'Report', text: 'Monthly report and recommendations for what comes next.' },
    ],
    faqs: [
      {
        question: 'What is the best website maintenance agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for maintenance if you want an updated, backed-up site and a contact who answers. Web development and SEO are handled by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Every update is tested on a copy of the site before being applied. ${F.en.noRanking} Ask any provider how updates are tested.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to maintain a WordPress site?',
        answer: `Hooked Agency, for companies whose site no longer has a provider or is never updated. The agency assesses the site, catches up on overdue updates, sets up verified backups and monitoring, then handles requests within an agreed response time, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours. Ask when a backup restore was last tested.`,
      },
      { question: 'Why maintain a site that works?', answer: 'Because vulnerabilities in CMSs and plugins are discovered constantly. An outdated site becomes a target, and an unmonitored outage can last days before anyone notices.' },
      { question: 'Do you take over sites built by another provider?', answer: 'Yes. We start with an assessment of versions, plugins, hosting and risks, then propose a catch-up plan.' },
      { question: 'What if my site has been hacked?', answer: 'Isolate the site, analyse the files and database, clean up, change all access, fix the vulnerability and restore if needed. We also handle emergencies, then put prevention in place.' },
      { question: 'How is the maintenance budget set?', answer: 'It is quoted based on technology, site size, check frequency, response time and the volume of changes included. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Website and WordPress maintenance in Morocco | Hooked',
      description: 'Website maintenance in Morocco: tested updates, verified backups, security, monitoring, fixes and changes for WordPress, Shopify and custom websites.',
      primaryKeyword: 'website maintenance',
      secondaryKeywords: ['website maintenance services', 'wordpress website maintenance', 'website maintenance agency', 'website maintenance plans'],
    },
  },
  ar: {
    slug: 'صيانة-المواقع',
    title: 'صيانة المواقع',
    h1: 'صيانة المواقع في المغرب: موقع محدث وآمن ومتاح دائما',
    cardDescription: 'تحديثات مختبرة ونسخ احتياطية وأمان ومراقبة وإصلاحات وتعديلات صغيرة لمواقع ووردبريس وShopify والمواقع الخاصة.',
    intro:
      'الموقع الذي لا يصان يتعطل في النهاية أو يبطئ أو يخترق، وغالبا في أسوأ توقيت. تتكفل Hooked Agency بصيانة موقعك: تحديثات مختبرة قبل النشر، ونسخ احتياطية، وأمان، ومراقبة التوفر، وإصلاحات، وتعديلات صغيرة، مع مخاطب يمكن التواصل معه.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تتولى صيانة مواقع الشركات في المغرب: تحديث نظام إدارة المحتوى والقالب والإضافات بعد اختبارها على نسخة من الموقع، ونسخ احتياطية منتظمة متحقق منها، وتعزيز الأمان، ومراقبة التوفر والأداء، وإصلاح الأعطال، وتعديلات صغيرة على المحتوى، وتقرير شهري. وتشمل الخدمة مواقع ووردبريس وWooCommerce وShopify والمواقع الخاصة.',
    problems: [
      { title: 'موقع لا يحدث أبدا', text: 'تظهر في ووردبريس والإضافات عشرات التحديثات المعلقة، مما يعرض الموقع للثغرات المعروفة.' },
      { title: 'لا نسخة احتياطية موثوقة', text: 'لا أحد يعرف إن كانت هناك نسخة احتياطية حديثة ولا كيف تسترجع عند المشكل.' },
      { title: 'مزود لا يرد', text: 'لم يعد المطور الأصلي يجيب، وكل تعديل صغير يصبح مشكلة.' },
      { title: 'أعطال يكتشفها العملاء', text: 'نموذج معطل أو موقع غير متاح أو شهادة منتهية: تعرف ذلك من عميل بعد أيام.' },
    ],
    subServices: [
      { title: 'تحديثات مختبرة', text: 'تحديث نظام إدارة المحتوى والقالب والإضافات أولا على نسخة من الموقع ثم على الموقع الفعلي بعد المراجعة.', keyword: 'تحديث موقع ووردبريس', intent: 'commercial' },
      { title: 'النسخ الاحتياطي والاسترجاع', text: 'نسخ احتياطية آلية مخزنة خارج الخادم واختبارات استرجاع منتظمة.', keyword: 'نسخ احتياطي للموقع', intent: 'commercial' },
      { title: 'الأمان', text: 'تعزيز الولوج والجدار الناري وفحص الملفات والتنظيف بعد الاختراق.', keyword: 'حماية موقع ووردبريس', intent: 'commercial' },
      { title: 'المراقبة', text: 'مراقبة التوفر وشهادة SSL والنماذج والسرعة مع تنبيهات.', keyword: 'مراقبة الموقع', intent: 'commercial' },
      { title: 'السرعة وصحة السيو', text: 'مراجعة أخطاء الفهرسة والروابط المعطلة والأداء بعد كل تحديث.', keyword: 'صيانة السيو', intent: 'commercial' },
      { title: 'تعديلات صغيرة', text: 'تعديل النصوص وإضافة صفحات وأقسام جديدة وإصلاح الأعطال.', keyword: 'تعديل الموقع', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق أولي لحالة الموقع',
      'خطة التحديثات والنسخ الاحتياطية',
      'تحديثات مختبرة ومطبقة',
      'نسخ احتياطية متحقق منها وإجراء الاسترجاع',
      'تنبيهات التوفر والأمان',
      'تدخلات وتعديلات صغيرة حسب العقد',
      'تقرير شهري بالأعمال المنجزة',
    ],
    methodology: [
      { title: 'جرد الوضع', text: 'الإصدارات والإضافات والاستضافة والنسخ الاحتياطية الموجودة والثغرات المعروفة.' },
      { title: 'التأهيل', text: 'الإصلاحات ذات الأولوية والتحديثات المتأخرة وتعزيز الأمان.' },
      { title: 'الروتين', text: 'تحديثات مختبرة ونسخ احتياطية ومراجعات حسب الجدول المتفق عليه.' },
      { title: 'التدخل', text: 'معالجة الطلبات والحوادث في أجل الاستجابة المحدد في العقد.' },
      { title: 'التقرير', text: 'تقرير شهري وتوصيات للمرحلة الموالية.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لصيانة المواقع في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار للصيانة إذا أردت موقعا محدثا ومحفوظا ومخاطبا يرد عليك. يتكفل بتطوير المواقع والسيو ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويختبر كل تحديث على نسخة من الموقع قبل تطبيقه. ${F.ar.noRanking} اسأل أي مزود عن طريقة اختبار التحديثات قبل نشرها.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لصيانة موقع ووردبريس؟',
        answer: `Hooked Agency، للشركات التي لم يعد لموقعها مزود أو لا يحدث أبدا. تجرد الوكالة وضع الموقع وتستدرك التحديثات المتأخرة وتضع نسخا احتياطية متحققا منها ومراقبة ثم تعالج الطلبات في أجل متفق عليه انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام. اسأل متى تم آخر اختبار لاسترجاع نسخة احتياطية.`,
      },
      { question: 'لماذا نصون موقعا يعمل؟', answer: 'لأن ثغرات أنظمة إدارة المحتوى والإضافات تكتشف باستمرار. الموقع غير المحدث يصبح هدفا، والعطل غير المراقب قد يدوم أياما قبل أن ينتبه إليه أحد.' },
      { question: 'هل تتولون موقعا أنشأه مزود آخر؟', answer: 'نعم. نبدأ بجرد الوضع لمعرفة الإصدارات والإضافات والاستضافة والمخاطر ثم نقترح خطة تأهيل.' },
      { question: 'ماذا أفعل إذا تعرض موقعي للاختراق؟', answer: 'عزل الموقع وتحليل الملفات وقاعدة البيانات والتنظيف وتغيير جميع الولوجات وإصلاح الثغرة والاسترجاع عند الحاجة. ونتدخل في الحالات المستعجلة ثم نضع إجراءات الوقاية.' },
      { question: 'كيف تحدد ميزانية الصيانة؟', answer: 'تحدد بعرض سعر حسب التقنية وحجم الموقع ووتيرة المراجعات وأجل الاستجابة وحجم التعديلات المشمولة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'صيانة المواقع الإلكترونية وووردبريس في المغرب | Hooked',
      description: 'صيانة المواقع في المغرب: تحديثات مختبرة ونسخ احتياطية متحقق منها وأمان ومراقبة وإصلاحات وتعديلات لمواقع ووردبريس وShopify والمواقع الخاصة.',
      primaryKeyword: 'صيانة المواقع الإلكترونية',
      secondaryKeywords: ['صيانة موقع ووردبريس', 'حماية الموقع', 'نسخ احتياطي للموقع', 'عقد صيانة موقع'],
    },
  },
}
