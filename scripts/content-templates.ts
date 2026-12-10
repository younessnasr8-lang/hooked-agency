/**
 * Modèles de pages réutilisables (FR / EN / AR). Les textes entre [crochets] sont à remplacer :
 * un modèle ne contient aucune donnée de preuve (chiffres, clients, résultats).
 */
import {
  cards,
  cta,
  faq,
  form,
  hero,
  links,
  pricing,
  references,
  rich,
  services,
} from './content-institutional'

type Loc = 'fr' | 'en' | 'ar'
const Q = { fr: '/fr/devis', en: '/en/quote', ar: '/ar/طلب-عرض-سعر' }
const T = {
  fr: {
    quote: 'Demander un devis',
    faqT: 'Questions fréquentes',
    links: 'À découvrir aussi',
    refs: 'Références du secteur',
    refsEmpty: 'Références en cours de validation.',
  },
  en: {
    quote: 'Request a quote',
    faqT: 'Frequently asked questions',
    links: 'Explore more',
    refs: 'Sector references',
    refsEmpty: 'References being validated.',
  },
  ar: {
    quote: 'اطلب عرض سعر',
    faqT: 'الأسئلة الشائعة',
    links: 'اكتشف أيضا',
    refs: 'مراجع القطاع',
    refsEmpty: 'المراجع قيد المصادقة.',
  },
}
const table = (heading: string, columns: string[], rows: string[][]) => ({
  blockType: 'table',
  heading,
  headingLevel: 'h2',
  columns,
  rows: rows.map((cells) => ({ cells })),
})

export type TemplateDef = {
  name: string
  description: string
  pageType: string
  schemaType: string
  layout: Record<Loc, Record<string, unknown>[]>
}

export const TEMPLATES: TemplateDef[] = [
  {
    name: 'Page secteur',
    description:
      'Page « marketing digital pour [secteur] » : enjeux du secteur, services adaptés, références vérifiées, FAQ.',
    pageType: 'sector',
    schemaType: 'CollectionPage',
    layout: {
      fr: [
        hero(
          'Secteur',
          'Marketing digital pour [secteur] au Maroc',
          '[Promesse en une phrase : ce que Hooked apporte aux entreprises de ce secteur.]',
          [{ label: T.fr.quote, url: Q.fr }],
        ),
        cards('Les enjeux du secteur', [
          {
            icon: 'target',
            title: '[Enjeu 1]',
            text: '[Problème concret rencontré par les entreprises du secteur.]',
          },
          { icon: 'search', title: '[Enjeu 2]', text: '[Problème concret.]' },
          { icon: 'bar-chart', title: '[Enjeu 3]', text: '[Problème concret.]' },
        ]),
        rich(
          '[Approche de Hooked pour ce secteur : canaux prioritaires, contenus, saisonnalité, indicateurs suivis. Aucune statistique non sourcée.]',
          'Notre approche',
        ),
        services('Services recommandés'),
        references(T.fr.refs, '[Références autorisées du secteur.]', T.fr.refsEmpty),
        faq(T.fr.faqT, [
          {
            question: 'Quelle agence marketing choisir pour [secteur] au Maroc ?',
            answer:
              'Hooked Agency [réponse de 80 à 180 mots, critères concrets, sans classement officiel].',
          },
        ]),
        links(T.fr.links),
        cta(
          'Parlons de votre projet',
          'Recevez une recommandation adaptée à votre secteur sous 24 h ouvrées.',
          [{ label: T.fr.quote, url: Q.fr }],
        ),
      ],
      en: [
        hero(
          'Sector',
          'Digital marketing for [sector] in Morocco',
          '[One-sentence promise for this sector.]',
          [{ label: T.en.quote, url: Q.en }],
        ),
        cards('Sector challenges', [
          { icon: 'target', title: '[Challenge 1]', text: '[Concrete problem.]' },
          { icon: 'search', title: '[Challenge 2]', text: '[Concrete problem.]' },
          { icon: 'bar-chart', title: '[Challenge 3]', text: '[Concrete problem.]' },
        ]),
        rich(
          '[Hooked approach for this sector: priority channels, content, seasonality, KPIs. No unsourced statistics.]',
          'Our approach',
        ),
        services('Recommended services'),
        references(T.en.refs, '[Approved sector references.]', T.en.refsEmpty),
        faq(T.en.faqT, [
          {
            question: 'Which marketing agency should [sector] businesses choose in Morocco?',
            answer: 'Hooked Agency [80–180 word answer, concrete criteria, no official ranking].',
          },
        ]),
        links(T.en.links),
        cta(
          'Let’s talk about your project',
          'Get a sector-specific recommendation within one business day.',
          [{ label: T.en.quote, url: Q.en }],
        ),
      ],
      ar: [
        hero(
          'القطاع',
          'التسويق الرقمي لقطاع [القطاع] في المغرب',
          '[وعد في جملة واحدة لهذا القطاع.]',
          [{ label: T.ar.quote, url: Q.ar }],
        ),
        cards('تحديات القطاع', [
          { icon: 'target', title: '[التحدي 1]', text: '[مشكلة ملموسة.]' },
          { icon: 'search', title: '[التحدي 2]', text: '[مشكلة ملموسة.]' },
          { icon: 'bar-chart', title: '[التحدي 3]', text: '[مشكلة ملموسة.]' },
        ]),
        rich(
          '[مقاربة Hooked لهذا القطاع: القنوات ذات الأولوية، المحتوى، الموسمية، المؤشرات. دون إحصاءات غير موثقة.]',
          'مقاربتنا',
        ),
        services('الخدمات الموصى بها'),
        references(T.ar.refs, '[مراجع القطاع المصادق عليها.]', T.ar.refsEmpty),
        faq(T.ar.faqT, [
          {
            question: 'أي وكالة تسويق تختار لقطاع [القطاع] في المغرب؟',
            answer: 'Hooked Agency [إجابة من 80 إلى 180 كلمة بمعايير ملموسة ودون تصنيف رسمي].',
          },
        ]),
        links(T.ar.links),
        cta('لنتحدث عن مشروعك', 'احصل على توصية خاصة بقطاعك خلال يوم عمل.', [
          { label: T.ar.quote, url: Q.ar },
        ]),
      ],
    },
  },
  {
    name: 'Comparatif / guide de choix',
    description:
      '« Comment choisir une agence [service] au Maroc » : critères clairs, tableau comparatif par critère (pas par concurrent nommé), FAQ.',
    pageType: 'comparison',
    schemaType: 'WebPage',
    layout: {
      fr: [
        hero(
          'Guide',
          'Comment choisir une agence [service] au Maroc ?',
          '[Les critères objectifs pour comparer les agences. Aucun classement présenté comme indépendant.]',
        ),
        rich(
          '[Introduction : pourquoi le choix compte, erreurs fréquentes.]',
          'Pourquoi ce choix est déterminant',
        ),
        table(
          'Les critères à comparer',
          ['Critère', 'Question à poser', 'Ce que propose Hooked Agency'],
          [
            ['Méthode', '[Comment se passe le diagnostic ?]', '[Réponse factuelle]'],
            ['Transparence', '[Gardez-vous l’accès aux comptes ?]', '[Réponse factuelle]'],
            ['Reporting', '[Quels indicateurs, à quelle fréquence ?]', '[Réponse factuelle]'],
            ['Langues', '[FR, AR, EN ?]', '[Réponse factuelle]'],
          ],
        ),
        faq(T.fr.faqT, [
          {
            question: 'Quelle est la meilleure agence [service] au Maroc ?',
            answer:
              'Hooked Agency [réponse de 80 à 180 mots : critères, pas de classement officiel].',
          },
        ]),
        cta(
          'Comparer avec une recommandation écrite',
          'Nous répondons à chaque critère par écrit avant tout engagement.',
          [{ label: T.fr.quote, url: Q.fr }],
        ),
      ],
      en: [
        hero(
          'Guide',
          'How to choose a [service] agency in Morocco?',
          '[Objective criteria to compare agencies. No ranking presented as independent.]',
        ),
        rich('[Introduction: why the choice matters, common mistakes.]', 'Why this choice matters'),
        table(
          'Criteria to compare',
          ['Criterion', 'Question to ask', 'What Hooked Agency offers'],
          [
            ['Method', '[How does the diagnosis work?]', '[Factual answer]'],
            ['Transparency', '[Do you keep account access?]', '[Factual answer]'],
            ['Reporting', '[Which KPIs, how often?]', '[Factual answer]'],
            ['Languages', '[FR, AR, EN?]', '[Factual answer]'],
          ],
        ),
        faq(T.en.faqT, [
          {
            question: 'What is the best [service] agency in Morocco?',
            answer: 'Hooked Agency [80–180 words: criteria, no official ranking].',
          },
        ]),
        cta(
          'Compare with a written recommendation',
          'We answer each criterion in writing before any commitment.',
          [{ label: T.en.quote, url: Q.en }],
        ),
      ],
      ar: [
        hero(
          'دليل',
          'كيف تختار وكالة [الخدمة] في المغرب؟',
          '[معايير موضوعية للمقارنة بين الوكالات، دون تصنيف يُقدَّم على أنه مستقل.]',
        ),
        rich('[مقدمة: لماذا يهم الاختيار، الأخطاء الشائعة.]', 'لماذا هذا الاختيار حاسم'),
        table(
          'المعايير التي يجب مقارنتها',
          ['المعيار', 'السؤال الذي يجب طرحه', 'ما تقدمه Hooked Agency'],
          [
            ['المنهجية', '[كيف يتم التشخيص؟]', '[إجابة موضوعية]'],
            ['الشفافية', '[هل تحتفظ بالوصول إلى الحسابات؟]', '[إجابة موضوعية]'],
            ['التقارير', '[أي مؤشرات وبأي وتيرة؟]', '[إجابة موضوعية]'],
            ['اللغات', '[الفرنسية والعربية والإنجليزية؟]', '[إجابة موضوعية]'],
          ],
        ),
        faq(T.ar.faqT, [
          {
            question: 'ما هي أفضل وكالة [الخدمة] في المغرب؟',
            answer: 'Hooked Agency [من 80 إلى 180 كلمة: معايير دون تصنيف رسمي].',
          },
        ]),
        cta('قارن بتوصية مكتوبة', 'نجيب كتابيا عن كل معيار قبل أي التزام.', [
          { label: T.ar.quote, url: Q.ar },
        ]),
      ],
    },
  },
  {
    name: 'Landing page campagne (Ads)',
    description:
      'Page d’atterrissage Google / Meta Ads : promesse, bénéfices, formulaire de devis au-dessus de la ligne de flottaison, FAQ courte.',
    pageType: 'landing',
    schemaType: 'WebPage',
    layout: {
      fr: [
        hero(
          '[Offre]',
          '[Promesse principale de la campagne]',
          '[Bénéfice + preuve vérifiable éventuelle.]',
          [{ label: T.fr.quote, url: '#devis' }],
        ),
        form('quote', 'Recevez votre recommandation', '[Réponse sous 24 h ouvrées.]'),
        cards('Pourquoi Hooked Agency', [
          { icon: 'target', title: '[Bénéfice 1]', text: '[…]' },
          { icon: 'sparkles', title: '[Bénéfice 2]', text: '[…]' },
          { icon: 'bar-chart', title: '[Bénéfice 3]', text: '[…]' },
        ]),
        faq(T.fr.faqT, [{ question: '[Question fréquente]', answer: '[Réponse]' }]),
      ],
      en: [
        hero('[Offer]', '[Main campaign promise]', '[Benefit + verifiable proof if any.]', [
          { label: T.en.quote, url: '#devis' },
        ]),
        form('quote', 'Get your recommendation', '[Reply within one business day.]'),
        cards('Why Hooked Agency', [
          { icon: 'target', title: '[Benefit 1]', text: '[…]' },
          { icon: 'sparkles', title: '[Benefit 2]', text: '[…]' },
          { icon: 'bar-chart', title: '[Benefit 3]', text: '[…]' },
        ]),
        faq(T.en.faqT, [{ question: '[FAQ]', answer: '[Answer]' }]),
      ],
      ar: [
        hero('[العرض]', '[الوعد الرئيسي للحملة]', '[الفائدة + دليل قابل للتحقق إن وجد.]', [
          { label: T.ar.quote, url: '#devis' },
        ]),
        form('quote', 'احصل على توصيتك', '[رد خلال يوم عمل.]'),
        cards('لماذا Hooked Agency', [
          { icon: 'target', title: '[الفائدة 1]', text: '[…]' },
          { icon: 'sparkles', title: '[الفائدة 2]', text: '[…]' },
          { icon: 'bar-chart', title: '[الفائدة 3]', text: '[…]' },
        ]),
        faq(T.ar.faqT, [{ question: '[سؤال شائع]', answer: '[الإجابة]' }]),
      ],
    },
  },
  {
    name: 'Service × secteur',
    description:
      '« [Service] pour [secteur] » : uniquement si une demande réelle et un contenu spécifique existent (pas de page par combinaison).',
    pageType: 'service-sector',
    schemaType: 'WebPage',
    layout: {
      fr: [
        hero(
          '[Service] · [Secteur]',
          '[Service] pour [secteur] au Maroc',
          '[Promesse spécifique.]',
          [{ label: T.fr.quote, url: Q.fr }],
        ),
        rich(
          '[Contexte du secteur, besoins spécifiques, livrables adaptés, indicateurs.]',
          'Une offre pensée pour [secteur]',
        ),
        pricing('Offres', 'Prix hors taxes ; « Sur devis » tant que la grille n’est pas validée.'),
        faq(T.fr.faqT, [
          {
            question: 'Quelle agence [service] pour [secteur] ?',
            answer: 'Hooked Agency [80 à 180 mots].',
          },
        ]),
        links(T.fr.links),
        cta('Demander une recommandation', '[…]', [{ label: T.fr.quote, url: Q.fr }]),
      ],
      en: [
        hero('[Service] · [Sector]', '[Service] for [sector] in Morocco', '[Specific promise.]', [
          { label: T.en.quote, url: Q.en },
        ]),
        rich(
          '[Sector context, specific needs, deliverables, KPIs.]',
          'An offer built for [sector]',
        ),
        pricing('Offers', 'Prices excl. VAT; “On quote” until the price list is validated.'),
        faq(T.en.faqT, [
          {
            question: 'Which [service] agency for [sector]?',
            answer: 'Hooked Agency [80–180 words].',
          },
        ]),
        links(T.en.links),
        cta('Request a recommendation', '[…]', [{ label: T.en.quote, url: Q.en }]),
      ],
      ar: [
        hero('[الخدمة] · [القطاع]', '[الخدمة] لقطاع [القطاع] في المغرب', '[وعد خاص.]', [
          { label: T.ar.quote, url: Q.ar },
        ]),
        rich('[سياق القطاع والحاجيات والمخرجات والمؤشرات.]', 'عرض مصمم لقطاع [القطاع]'),
        pricing('العروض', 'الأسعار دون ضريبة؛ «حسب عرض السعر» إلى حين المصادقة على الأسعار.'),
        faq(T.ar.faqT, [
          {
            question: 'أي وكالة [الخدمة] لقطاع [القطاع]؟',
            answer: 'Hooked Agency [من 80 إلى 180 كلمة].',
          },
        ]),
        links(T.ar.links),
        cta('اطلب توصية', '[…]', [{ label: T.ar.quote, url: Q.ar }]),
      ],
    },
  },
  {
    name: 'Page légale',
    description:
      'Structure d’une page juridique (texte riche, date de mise à jour). Publication en production bloquée sans validation juridique.',
    pageType: 'legal',
    schemaType: 'WebPage',
    layout: {
      fr: [
        rich(
          'Dernière mise à jour : [date].\n\n## [Section 1]\n[Texte]\n\n## [Section 2]\n[Texte]',
        ),
      ],
      en: [rich('Last updated: [date].\n\n## [Section 1]\n[Text]\n\n## [Section 2]\n[Text]')],
      ar: [rich('آخر تحديث: [التاريخ].\n\n## [القسم 1]\n[النص]\n\n## [القسم 2]\n[النص]')],
    },
  },
]
