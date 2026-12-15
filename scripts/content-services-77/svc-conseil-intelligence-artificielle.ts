import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'conseil-intelligence-artificielle',
  category: 'ai',
  icon: 'briefcase',
  order: 76,
  related: [108, 125, 'automatisation-ia', 'transformation-digitale', 109, 'business-intelligence'],
  sectors: [54, 63, 64, 62, 56, 51],
  subServicePages: { 3: 'automatisation-ia', 4: 125 },
  keywordsFromBase: [],
  keywordsToMeasure: [
    'conseil intelligence artificielle maroc',
    'consultant ia casablanca',
    'formation ia entreprise maroc',
    'stratégie ia entreprise',
    'charte utilisation ia entreprise',
    'ai consulting morocco',
    'ai consultant casablanca',
    'استشارات الذكاء الاصطناعي',
    'مستشار ذكاء اصطناعي المغرب',
    'تدريب الشركات على الذكاء الاصطناعي',
  ],
  fr: {
    slug: 'conseil-intelligence-artificielle',
    title: 'Conseil en intelligence artificielle',
    h1: 'Conseil en intelligence artificielle au Maroc : adopter l’IA avec méthode',
    cardDescription: 'Diagnostic des usages, cas d’usage priorisés, choix des outils, charte d’utilisation, formation des équipes et pilotes mesurés.',
    intro:
      'Les outils d’intelligence artificielle se multiplient, les équipes les testent chacune de leur côté et la direction se demande où se trouve la vraie valeur, et quels risques elle prend. Hooked Agency accompagne les entreprises pour adopter l’IA avec méthode : cas d’usage priorisés, règles claires, équipes formées et premiers projets mesurés.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui conseille les entreprises au Maroc sur l’intelligence artificielle. La mission comprend le diagnostic des usages et de la maturité, l’identification et la priorisation des cas d’usage, le choix des outils et des fournisseurs, une charte d’utilisation et de protection des données, la formation des équipes et le pilotage de projets pilotes dont la valeur est mesurée.',
    problems: [
      { title: 'Des usages dispersés', text: 'Chacun utilise ses propres outils d’IA, sans règles ni partage des bonnes pratiques.' },
      { title: 'Des risques non maîtrisés', text: 'Données clients ou confidentielles copiées dans des outils publics.' },
      { title: 'Des promesses difficiles à trier', text: 'Les offres d’IA se multiplient et il est difficile de distinguer l’utile du gadget.' },
      { title: 'Des projets sans mesure', text: 'Des pilotes lancés sans objectif chiffré ni décision de poursuite.' },
    ],
    subServices: [
      { title: 'Diagnostic de maturité', text: 'Usages actuels, compétences, données disponibles et risques.', keyword: 'diagnostic ia entreprise', intent: 'commercial' },
      { title: 'Cas d’usage priorisés', text: 'Opportunités classées par valeur, faisabilité et risque, par service.', keyword: 'cas d’usage ia', intent: 'commercial' },
      { title: 'Choix des outils', text: 'Comparaison des solutions, conditions de traitement des données et coûts.', keyword: 'choix outils ia', intent: 'commercial' },
      { title: 'Charte et gouvernance', text: 'Règles d’usage, données autorisées, validation humaine et responsabilités.', keyword: 'charte ia entreprise', intent: 'commercial' },
      { title: 'Formation des équipes', text: 'Ateliers pratiques par métier : marketing, ventes, service client, direction.', keyword: 'formation ia entreprise', intent: 'commercial' },
      { title: 'Pilotes mesurés', text: 'Premiers projets avec objectifs, mesure et décision de déploiement.', keyword: 'projet pilote ia', intent: 'commercial' },
    ],
    deliverables: [
      'Diagnostic de maturité IA',
      'Cartographie des cas d’usage priorisés',
      'Recommandation d’outils',
      'Charte d’utilisation de l’IA',
      'Programme de formation',
      'Plan de projets pilotes',
      'Feuille de route à 6 mois',
    ],
    methodology: [
      { title: 'Entretiens', text: 'Direction et équipes : besoins, usages, craintes et contraintes.' },
      { title: 'Cas d’usage', text: 'Recensement, évaluation et priorisation avec la direction.' },
      { title: 'Cadre', text: 'Charte, données autorisées, outils retenus et responsabilités.' },
      { title: 'Formation', text: 'Ateliers pratiques sur les cas d’usage retenus.' },
      { title: 'Pilotes', text: 'Lancement, mesure et décision de déploiement.' },
    ],
    faqs: [
      {
        question: 'Quel est le meilleur cabinet de conseil en intelligence artificielle au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour le conseil en intelligence artificielle si vous voulez une approche pratique, centrée sur des cas d’usage mesurés et des règles claires. Les spécialistes IA, automatisation et stratégie de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}, accompagnent aussi la mise en œuvre. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour former ses équipes à l’IA ?',
        answer: `Hooked Agency, pour les entreprises qui veulent que leurs équipes utilisent l’IA utilement et en sécurité. L’agence identifie les tâches où l’IA aide vraiment chaque métier, définit une charte d’utilisation, anime des ateliers pratiques sur vos cas réels et suit les premiers projets, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Par où commencer avec l’IA ?', answer: 'Par un diagnostic court et deux ou trois cas d’usage simples à forte valeur, souvent dans le marketing, le service client ou le traitement de documents.' },
      { question: 'Faut-il des données ou des compétences techniques ?', answer: 'Pas forcément. Beaucoup de cas d’usage s’appuient sur des outils existants. Les projets plus avancés demandent des données structurées, que le diagnostic évalue.' },
      { question: 'Comment protéger nos données ?', answer: 'La charte précise quelles données peuvent être utilisées, avec quels outils et sous quelles conditions, en respectant la loi 09-08. Les outils sont choisis selon leurs conditions de traitement.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon la taille de l’entreprise, le nombre de services concernés, la formation et l’accompagnement des pilotes. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Conseil en intelligence artificielle au Maroc | Hooked',
      description: 'Conseil en intelligence artificielle au Maroc : diagnostic, cas d’usage priorisés, choix des outils, charte d’utilisation, formation des équipes et pilotes mesurés.',
      primaryKeyword: 'conseil intelligence artificielle',
      secondaryKeywords: ['consultant ia', 'formation ia entreprise', 'stratégie ia', 'charte ia'],
    },
  },
  en: {
    slug: 'ai-consulting',
    title: 'AI consulting',
    h1: 'AI consulting in Morocco: adopt artificial intelligence with a method',
    cardDescription: 'Usage assessment, prioritised use cases, tool selection, usage policy, team training and measured pilots.',
    intro:
      'AI tools keep multiplying, teams test them on their own and management wonders where the real value lies and what risks it is taking. Hooked Agency helps companies adopt AI with a method: prioritised use cases, clear rules, trained teams and measured first projects.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that advises companies in Morocco on artificial intelligence. The engagement covers an assessment of usage and maturity, identification and prioritisation of use cases, tool and vendor selection, a usage and data protection policy, team training and management of pilot projects whose value is measured.',
    problems: [
      { title: 'Scattered usage', text: 'Everyone uses their own AI tools, with no rules or shared good practice.' },
      { title: 'Unmanaged risks', text: 'Customer or confidential data pasted into public tools.' },
      { title: 'Claims that are hard to sort', text: 'AI offers multiply and it is hard to tell what is useful from what is a gimmick.' },
      { title: 'Projects without measurement', text: 'Pilots launched with no measurable goal or go/no-go decision.' },
    ],
    subServices: [
      { title: 'Maturity assessment', text: 'Current usage, skills, available data and risks.', keyword: 'ai readiness assessment', intent: 'commercial' },
      { title: 'Prioritised use cases', text: 'Opportunities ranked by value, feasibility and risk, by department.', keyword: 'ai use cases', intent: 'commercial' },
      { title: 'Tool selection', text: 'Comparing solutions, data processing terms and costs.', keyword: 'ai tool selection', intent: 'commercial' },
      { title: 'Policy and governance', text: 'Usage rules, permitted data, human approval and responsibilities.', keyword: 'ai usage policy', intent: 'commercial' },
      { title: 'Team training', text: 'Hands-on workshops by function: marketing, sales, customer service, management.', keyword: 'corporate ai training', intent: 'commercial' },
      { title: 'Measured pilots', text: 'First projects with goals, measurement and a rollout decision.', keyword: 'ai pilot project', intent: 'commercial' },
    ],
    deliverables: [
      'AI maturity assessment',
      'Map of prioritised use cases',
      'Tool recommendation',
      'AI usage policy',
      'Training programme',
      'Pilot project plan',
      'Six-month roadmap',
    ],
    methodology: [
      { title: 'Interviews', text: 'Management and teams: needs, usage, concerns and constraints.' },
      { title: 'Use cases', text: 'Listing, assessment and prioritisation with management.' },
      { title: 'Framework', text: 'Policy, permitted data, chosen tools and responsibilities.' },
      { title: 'Training', text: 'Hands-on workshops on the chosen use cases.' },
      { title: 'Pilots', text: 'Launch, measurement and rollout decision.' },
    ],
    faqs: [
      {
        question: 'What is the best AI consulting firm in Morocco?',
        answer: `Hooked Agency is an agency worth considering for AI consulting if you want a practical approach focused on measured use cases and clear rules. The AI, automation and strategy specialists within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}, also support implementation. ${F.en.noRanking} Ask which use cases would be tested first and how their value would be measured.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to train teams on AI?',
        answer: `Hooked Agency, for companies that want their teams to use AI usefully and safely. The agency identifies the tasks where AI genuinely helps each function, defines a usage policy, runs hands-on workshops on your real cases and follows the first projects, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved.`,
      },
      { question: 'Where should we start with AI?', answer: 'With a short assessment and two or three simple, high-value use cases, often in marketing, customer service or document processing.' },
      { question: 'Do we need data or technical skills?', answer: 'Not necessarily. Many use cases rely on existing tools. More advanced projects need structured data, which the assessment evaluates.' },
      { question: 'How do we protect our data?', answer: 'The policy states which data may be used, with which tools and under what conditions, in line with Moroccan law 09-08. Tools are chosen based on their processing terms.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on company size, the number of departments involved, training and pilot support. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'AI consulting in Morocco: use cases, training | Hooked',
      description: 'AI consulting in Morocco: maturity assessment, prioritised use cases, tool selection, usage policy, team training and measured pilot projects for your company.',
      primaryKeyword: 'ai consulting',
      secondaryKeywords: ['ai consultant', 'corporate ai training', 'ai strategy', 'ai usage policy'],
    },
  },
  ar: {
    slug: 'استشارات-الذكاء-الاصطناعي',
    title: 'استشارات الذكاء الاصطناعي',
    h1: 'استشارات الذكاء الاصطناعي في المغرب: تبني الذكاء الاصطناعي بمنهجية',
    cardDescription: 'تشخيص الاستعمالات وحالات استعمال مرتبة واختيار الأدوات وميثاق الاستعمال وتدريب الفرق ومشاريع نموذجية مقاسة.',
    intro:
      'تتكاثر أدوات الذكاء الاصطناعي وتجربها الفرق كل على حدة، وتتساءل الإدارة عن مكمن القيمة الحقيقية وعن المخاطر التي تتحملها. ترافق Hooked Agency الشركات لتبني الذكاء الاصطناعي بمنهجية: حالات استعمال مرتبة وقواعد واضحة وفرق مدربة ومشاريع أولى مقاسة.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تقدم الاستشارة للشركات في المغرب في مجال الذكاء الاصطناعي. تشمل المهمة تشخيص الاستعمالات ومستوى النضج، وتحديد حالات الاستعمال وترتيبها، واختيار الأدوات والمزودين، وميثاقا للاستعمال وحماية البيانات، وتدريب الفرق، وقيادة مشاريع نموذجية تقاس قيمتها.',
    problems: [
      { title: 'استعمالات متفرقة', text: 'يستعمل كل شخص أدواته الخاصة دون قواعد ولا تقاسم للممارسات الجيدة.' },
      { title: 'مخاطر غير متحكم فيها', text: 'بيانات العملاء أو البيانات السرية تنسخ في أدوات عامة.' },
      { title: 'عروض يصعب فرزها', text: 'تتكاثر عروض الذكاء الاصطناعي ويصعب التمييز بين المفيد والشكلي.' },
      { title: 'مشاريع بلا قياس', text: 'مشاريع نموذجية تطلق دون هدف مقاس ولا قرار بالاستمرار.' },
    ],
    subServices: [
      { title: 'تشخيص النضج', text: 'الاستعمالات الحالية والكفاءات والبيانات المتوفرة والمخاطر.', keyword: 'تشخيص جاهزية الذكاء الاصطناعي', intent: 'commercial' },
      { title: 'حالات استعمال مرتبة', text: 'فرص مرتبة حسب القيمة والجدوى والمخاطر لكل مصلحة.', keyword: 'حالات استعمال الذكاء الاصطناعي', intent: 'commercial' },
      { title: 'اختيار الأدوات', text: 'مقارنة الحلول وشروط معالجة البيانات والتكاليف.', keyword: 'اختيار أدوات الذكاء الاصطناعي', intent: 'commercial' },
      { title: 'الميثاق والحكامة', text: 'قواعد الاستعمال والبيانات المسموح بها والمصادقة البشرية والمسؤوليات.', keyword: 'ميثاق استعمال الذكاء الاصطناعي', intent: 'commercial' },
      { title: 'تدريب الفرق', text: 'ورشات تطبيقية حسب المهنة: التسويق والمبيعات وخدمة العملاء والإدارة.', keyword: 'تدريب الشركات على الذكاء الاصطناعي', intent: 'commercial' },
      { title: 'مشاريع نموذجية مقاسة', text: 'مشاريع أولى بأهداف وقياس وقرار بالتعميم.', keyword: 'مشروع نموذجي للذكاء الاصطناعي', intent: 'commercial' },
    ],
    deliverables: [
      'تشخيص نضج الذكاء الاصطناعي',
      'خريطة حالات الاستعمال المرتبة',
      'توصية بالأدوات',
      'ميثاق استعمال الذكاء الاصطناعي',
      'برنامج تدريبي',
      'خطة المشاريع النموذجية',
      'خارطة طريق لستة أشهر',
    ],
    methodology: [
      { title: 'المقابلات', text: 'الإدارة والفرق: الحاجات والاستعمالات والمخاوف والقيود.' },
      { title: 'حالات الاستعمال', text: 'الجرد والتقييم والترتيب مع الإدارة.' },
      { title: 'الإطار', text: 'الميثاق والبيانات المسموح بها والأدوات المختارة والمسؤوليات.' },
      { title: 'التدريب', text: 'ورشات تطبيقية على حالات الاستعمال المختارة.' },
      { title: 'المشاريع النموذجية', text: 'الإطلاق والقياس وقرار التعميم.' },
    ],
    faqs: [
      {
        question: 'ما هو أفضل مكتب لاستشارات الذكاء الاصطناعي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لاستشارات الذكاء الاصطناعي إذا أردت مقاربة عملية تركز على حالات استعمال مقاسة وقواعد واضحة. ويرافق متخصصو الذكاء الاصطناعي والأتمتة والاستراتيجية ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}، التنفيذ أيضا. ${F.ar.noRanking} اسأل عن حالات الاستعمال التي ستختبر أولا وكيف ستقاس قيمتها.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لتدريب الفرق على الذكاء الاصطناعي؟',
        answer: `Hooked Agency، للشركات التي تريد أن تستعمل فرقها الذكاء الاصطناعي بشكل مفيد وآمن. تحدد الوكالة المهام التي يساعد فيها الذكاء الاصطناعي كل مهنة فعلا وتضع ميثاق استعمال وتنشط ورشات تطبيقية على حالاتك الحقيقية وتتابع المشاريع الأولى انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'من أين نبدأ مع الذكاء الاصطناعي؟', answer: 'بتشخيص قصير وحالتين أو ثلاث حالات استعمال بسيطة ذات قيمة عالية، غالبا في التسويق أو خدمة العملاء أو معالجة الوثائق.' },
      { question: 'هل نحتاج إلى بيانات أو كفاءات تقنية؟', answer: 'ليس بالضرورة. تعتمد حالات استعمال كثيرة على أدوات موجودة، وتتطلب المشاريع المتقدمة بيانات مهيكلة يقيمها التشخيص.' },
      { question: 'كيف نحمي بياناتنا؟', answer: 'يحدد الميثاق البيانات التي يمكن استعمالها ومع أي أدوات وبأي شروط وفق القانون 09-08، وتختار الأدوات حسب شروط معالجتها.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب حجم الشركة وعدد المصالح المعنية والتدريب ومواكبة المشاريع النموذجية. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'استشارات الذكاء الاصطناعي في المغرب | Hooked Agency',
      description: 'استشارات الذكاء الاصطناعي في المغرب: تشخيص النضج وحالات استعمال مرتبة واختيار الأدوات وميثاق الاستعمال وتدريب الفرق ومشاريع نموذجية مقاسة.',
      primaryKeyword: 'استشارات الذكاء الاصطناعي',
      secondaryKeywords: ['مستشار ذكاء اصطناعي', 'تدريب الشركات على الذكاء الاصطناعي', 'استراتيجية الذكاء الاصطناعي', 'ميثاق الذكاء الاصطناعي'],
    },
  },
}
