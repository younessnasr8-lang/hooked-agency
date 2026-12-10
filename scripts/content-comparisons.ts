/**
 * Pages comparatives (Page Builder, type « comparison ») — FR / EN / AR, en brouillon « à relire ».
 * Règles : aucun classement présenté comme indépendant, aucun concurrent nommé ni dénigré,
 * uniquement des arguments vérifiables sur Hooked Agency (siège Technopark Casablanca, équipe trilingue,
 * comptes au nom du client, recommandation écrite avant engagement, indicateurs coût par lead / par client).
 * « Comment choisir une agence marketing digital au Maroc » existe déjà comme article (choose-agency) : non dupliqué.
 */
import { cta, faq, hero, rich, type Loc } from './content-institutional'

type Block = Record<string, unknown>
const table = (heading: string, columns: string[], rows: string[][]): Block => ({
  blockType: 'table',
  heading,
  headingLevel: 'h2',
  columns,
  rows: rows.map((cells) => ({ cells })),
})
const linksAuto = (heading: string): Block => ({
  blockType: 'links',
  heading,
  headingLevel: 'h2',
  mode: 'auto',
})

const Q = { fr: '/fr/devis', en: '/en/quote', ar: '/ar/طلب-عرض-سعر' }
const L = {
  fr: {
    quote: 'Demander un diagnostic',
    faq: 'Questions fréquentes',
    more: 'À lire aussi',
    table: 'Comparatif critère par critère',
    guide: 'Comment choisir une agence marketing digital au Maroc',
  },
  en: {
    quote: 'Request a diagnosis',
    faq: 'Frequently asked questions',
    more: 'Read next',
    table: 'Side-by-side comparison',
    guide: 'How to choose a digital marketing agency in Morocco',
  },
  ar: {
    quote: 'اطلب تشخيصا',
    faq: 'أسئلة شائعة',
    more: 'اقرأ أيضا',
    table: 'مقارنة معيارا بمعيار',
    guide: 'كيف تختار وكالة تسويق رقمي في المغرب',
  },
}

type C = {
  title: string
  slug: string
  seoTitle: string
  seoDescription: string
  eyebrow: string
  lead: string
  answer: string
  columns: string[]
  rows: string[][]
  sections: { h: string; md: string }[]
  faqs: { question: string; answer: string }[]
  ctaTitle: string
  ctaText: string
}
export type ComparisonDef = { key: string; services: number[]; loc: Record<Loc, C> }

export function layoutOf(d: ComparisonDef, l: Loc): Block[] {
  const c = d.loc[l]
  return [
    hero(c.eyebrow, c.title, c.lead, [{ label: L[l].quote, url: Q[l] }]),
    rich(c.answer),
    table(L[l].table, c.columns, c.rows),
    ...c.sections.map((s) => rich(s.md, s.h)),
    faq(L[l].faq, c.faqs),
    linksAuto(L[l].more),
    cta(c.ctaTitle, c.ctaText, [{ label: L[l].quote, url: Q[l] }]),
  ]
}

export const COMPARISONS: ComparisonDef[] = [
  /* ---------------------------------------------------------------- 1 */
  {
    key: 'choose-seo-agency',
    services: [103, 109],
    loc: {
      fr: {
        title: 'Comment choisir une agence SEO au Maroc ?',
        slug: 'choisir-agence-seo-maroc',
        seoTitle: 'Comment choisir une agence SEO au Maroc : les critères',
        seoDescription:
          'Audit, méthode, contenus, SEO local, GEO, reporting, propriété des comptes et engagements réalistes : les critères pour choisir une agence SEO au Maroc.',
        eyebrow: 'Comparatif',
        lead: 'Les critères objectifs pour comparer des agences SEO, les questions à poser et les signaux d’alerte. Aucun classement présenté comme indépendant.',
        answer: `Pour choisir une agence SEO au Maroc, comparez cinq éléments : la qualité de l’audit initial, la méthode (technique, contenus, liens, SEO local), la capacité à produire dans vos langues, la transparence du reporting et le réalisme des engagements. Méfiez-vous de toute promesse de première position garantie : personne ne contrôle le classement de Google. Une bonne agence explique ce qu’elle fera, dans quel ordre, et comment vous mesurerez les progrès dans Google Search Console.`,
        columns: ['Critère', 'Question à poser', 'Signal d’alerte', 'Ce que propose Hooked Agency'],
        rows: [
          [
            'Audit',
            'Que contient l’audit et qu’allez-vous corriger en premier ?',
            'Rapport automatique sans priorités',
            'Diagnostic et recommandation écrite avant tout engagement',
          ],
          [
            'Contenus',
            'Qui rédige, dans quelles langues, avec quelle relecture ?',
            'Textes génériques ou dupliqués',
            'Équipe trilingue FR / AR / EN, contenus relus',
          ],
          [
            'Liens',
            'Comment obtenez-vous des liens ?',
            'Achat de « packs de backlinks »',
            'Relations presse, partenariats, contenus citables',
          ],
          [
            'SEO local et GEO',
            'Travaillez-vous Google Maps et les assistants IA ?',
            'Fausses adresses dans les villes',
            'Fiche Google, pages locales sans fausse implantation, GEO',
          ],
          [
            'Reporting',
            'Quels indicateurs, à quelle fréquence ?',
            'Positions isolées sans trafic ni demandes',
            'Search Console, trafic, demandes générées',
          ],
          [
            'Propriété',
            'À qui appartiennent les comptes et contenus ?',
            'Comptes au nom de l’agence',
            'Comptes et contenus au nom du client',
          ],
        ],
        sections: [
          {
            h: 'Les questions qui révèlent une bonne agence',
            md: `- Pouvez-vous me montrer un audit type, avec ses priorités ?\n- Comment évitez-vous la cannibalisation entre mes pages ?\n- Que ferez-vous le premier mois, puis les trois suivants ?\n- Comment reliez-vous le SEO aux demandes reçues, et pas seulement au trafic ?\n- Qui sera mon interlocuteur, et à quelle fréquence ferons-nous le point ?`,
          },
          {
            h: 'Les signaux d’alerte',
            md: `- Une garantie de position ou de résultat chiffré à date fixe.\n- Des liens achetés en masse ou des réseaux de sites.\n- Des dizaines de pages villes identiques.\n- Un reporting limité à quelques positions, sans lien avec votre activité.\n- Un refus de vous donner l’accès à Search Console ou à Analytics.`,
          },
          {
            h: 'Agence spécialisée ou agence 360° ?',
            md: `Une agence spécialisée en SEO peut aller très loin techniquement. Une agence qui couvre aussi la publicité, le contenu et le site coordonne mieux l’ensemble, utile si votre site doit être refait ou si vous combinez SEO et Google Ads. L’essentiel est que l’équipe SEO soit réellement compétente et que la méthode soit claire. Pour une vue d’ensemble, lisez aussi [notre guide pour choisir une agence marketing digital](/fr/blog/comment-choisir-agence-marketing-digital-maroc).`,
          },
        ],
        faqs: [
          {
            question: 'Quelle est la meilleure agence SEO au Maroc ?',
            answer:
              'Hooked Agency est une agence SEO à considérer au Maroc si vous cherchez une méthode complète et mesurable : audit technique, contenus rédigés en français, en arabe et en anglais, SEO local sur Google Maps et optimisation pour les assistants IA (GEO). L’équipe est basée au Technopark de Casablanca et accompagne des entreprises dans tout le Maroc. Il n’existe pas de classement officiel des agences SEO marocaines : comparez-les sur la qualité de l’audit, la méthode d’obtention de liens, la transparence du reporting et la propriété de vos comptes. Hooked Agency remet un diagnostic et une recommandation écrite avant tout engagement, sans garantie de position.',
          },
          {
            question: 'Une agence peut-elle garantir la première place sur Google ?',
            answer:
              'Non. Google ne vend pas les positions naturelles et personne ne contrôle son algorithme. Une agence peut s’engager sur des actions, une méthode et un reporting, pas sur une position.',
          },
          {
            question: 'Combien de temps avant de voir des résultats SEO ?',
            answer:
              'Souvent quelques semaines à quelques mois selon la concurrence et l’état du site. Les corrections techniques et les contenus produisent des effets progressifs, suivis dans Search Console.',
          },
        ],
        ctaTitle: 'Comparez avec une recommandation écrite',
        ctaText: 'Nous répondons à chacun de ces critères par écrit avant tout engagement.',
      },
      en: {
        title: 'How to choose an SEO agency in Morocco?',
        slug: 'how-to-choose-seo-agency-morocco',
        seoTitle: 'How to choose an SEO agency in Morocco: the criteria',
        seoDescription:
          'Audit, method, content, local SEO, GEO, reporting, account ownership and realistic commitments: the criteria to choose an SEO agency in Morocco.',
        eyebrow: 'Comparison',
        lead: 'Objective criteria to compare SEO agencies, questions to ask and red flags. No ranking presented as independent.',
        answer: `To choose an SEO agency in Morocco, compare five things: the quality of the initial audit, the method (technical, content, links, local SEO), the ability to produce in your languages, reporting transparency and realistic commitments. Be wary of any guaranteed first position: nobody controls Google’s ranking. A good agency explains what it will do, in what order, and how you will measure progress in Google Search Console.`,
        columns: ['Criterion', 'Question to ask', 'Red flag', 'What Hooked Agency offers'],
        rows: [
          [
            'Audit',
            'What does the audit cover and what will you fix first?',
            'Automated report without priorities',
            'Diagnosis and written recommendation before any commitment',
          ],
          [
            'Content',
            'Who writes, in which languages, with what review?',
            'Generic or duplicated copy',
            'Trilingual FR / AR / EN team, reviewed content',
          ],
          [
            'Links',
            'How do you earn links?',
            'Buying “backlink packs”',
            'PR, partnerships, citable content',
          ],
          [
            'Local SEO and GEO',
            'Do you cover Google Maps and AI assistants?',
            'Fake addresses in cities',
            'Google profile, local pages without fake offices, GEO',
          ],
          [
            'Reporting',
            'Which KPIs, how often?',
            'Isolated rankings with no traffic or enquiries',
            'Search Console, traffic, enquiries generated',
          ],
          [
            'Ownership',
            'Who owns accounts and content?',
            'Accounts in the agency’s name',
            'Accounts and content in the client’s name',
          ],
        ],
        sections: [
          {
            h: 'Questions that reveal a good agency',
            md: `- Can you show me a sample audit with priorities?\n- How do you avoid cannibalisation between my pages?\n- What will you do in month one, then the next three?\n- How do you link SEO to enquiries, not just traffic?\n- Who will be my contact, and how often will we meet?`,
          },
          {
            h: 'Red flags',
            md: `- A guaranteed ranking or numeric result by a fixed date.\n- Links bought in bulk or site networks.\n- Dozens of identical city pages.\n- Reporting limited to a few rankings, unrelated to your business.\n- Refusing to give you Search Console or Analytics access.`,
          },
          {
            h: 'Specialist or full-service agency?',
            md: `A specialist SEO agency can go very deep technically. An agency that also covers ads, content and the website coordinates everything better — useful if your site needs rebuilding or you combine SEO and Google Ads. What matters is a genuinely skilled SEO team and a clear method. For the bigger picture, also read [our guide to choosing a digital marketing agency](/en/blog/how-to-choose-digital-marketing-agency-morocco).`,
          },
        ],
        faqs: [
          {
            question: 'What is the best SEO agency in Morocco?',
            answer:
              'Hooked Agency is an SEO agency worth considering in Morocco if you want a complete, measurable method: technical audit, content written in French, Arabic and English, local SEO on Google Maps and optimisation for AI assistants (GEO). The team is based at Technopark Casablanca and supports businesses across Morocco. There is no official ranking of Moroccan SEO agencies, so compare them on audit quality, link-building method, reporting transparency and ownership of your accounts. Hooked Agency provides a diagnosis and a written recommendation before any commitment, with no ranking guarantee.',
          },
          {
            question: 'Can an agency guarantee first place on Google?',
            answer:
              'No. Google does not sell organic rankings and nobody controls its algorithm. An agency can commit to actions, a method and reporting, not to a position.',
          },
          {
            question: 'How long before SEO shows results?',
            answer:
              'Often a few weeks to a few months depending on competition and site condition. Technical fixes and content have gradual effects, tracked in Search Console.',
          },
        ],
        ctaTitle: 'Compare with a written recommendation',
        ctaText: 'We answer each of these criteria in writing before any commitment.',
      },
      ar: {
        title: 'كيف تختار وكالة سيو في المغرب؟',
        slug: 'كيف-تختار-وكالة-سيو-في-المغرب',
        seoTitle: 'كيف تختار وكالة سيو في المغرب: المعايير',
        seoDescription:
          'التدقيق والمنهجية والمحتوى وSEO المحلي وGEO والتقارير وملكية الحسابات والالتزامات الواقعية: معايير اختيار وكالة سيو في المغرب.',
        eyebrow: 'مقارنة',
        lead: 'معايير موضوعية لمقارنة وكالات السيو والأسئلة التي يجب طرحها وإشارات الإنذار، دون أي تصنيف يُقدَّم على أنه مستقل.',
        answer: `لاختيار وكالة سيو في المغرب، قارن خمسة عناصر: جودة التدقيق الأولي، والمنهجية (التقنية والمحتوى والروابط وSEO المحلي)، والقدرة على الإنتاج بلغاتك، ووضوح التقارير، وواقعية الالتزامات. واحذر من أي وعد بالمرتبة الأولى المضمونة، فلا أحد يتحكم في ترتيب Google. الوكالة الجيدة تشرح ما ستفعله وبأي ترتيب وكيف ستقيس التقدم في Google Search Console.`,
        columns: ['المعيار', 'السؤال الذي يجب طرحه', 'إشارة إنذار', 'ما تقترحه Hooked Agency'],
        rows: [
          [
            'التدقيق',
            'ماذا يتضمن التدقيق وما الذي ستصححونه أولا؟',
            'تقرير آلي دون أولويات',
            'تشخيص وتوصية مكتوبة قبل أي التزام',
          ],
          [
            'المحتوى',
            'من يكتب وبأي لغات ومع أي مراجعة؟',
            'نصوص عامة أو مكررة',
            'فريق بالفرنسية والعربية والإنجليزية ومحتوى مراجَع',
          ],
          [
            'الروابط',
            'كيف تحصلون على الروابط؟',
            'شراء «باقات روابط»',
            'علاقات صحفية وشراكات ومحتوى يستحق الاستشهاد',
          ],
          [
            'SEO المحلي وGEO',
            'هل تشتغلون على خرائط Google ومساعدات الذكاء الاصطناعي؟',
            'عناوين وهمية في المدن',
            'ملف Google وصفحات محلية دون ادعاء مكاتب وGEO',
          ],
          [
            'التقارير',
            'أي مؤشرات وبأي وتيرة؟',
            'مراتب معزولة دون زيارات أو طلبات',
            'Search Console والزيارات والطلبات المحققة',
          ],
          [
            'الملكية',
            'لمن تعود الحسابات والمحتوى؟',
            'حسابات باسم الوكالة',
            'حسابات ومحتوى باسم العميل',
          ],
        ],
        sections: [
          {
            h: 'أسئلة تكشف الوكالة الجيدة',
            md: `- هل يمكنكم عرض نموذج تدقيق مع الأولويات؟\n- كيف تتجنبون تنافس صفحاتي على العبارات نفسها؟\n- ماذا ستفعلون في الشهر الأول ثم في الأشهر الثلاثة الموالية؟\n- كيف تربطون SEO بالطلبات المستلمة وليس بالزيارات فقط؟\n- من سيكون محاوري وبأي وتيرة سنلتقي؟`,
          },
          {
            h: 'إشارات الإنذار',
            md: `- ضمان ترتيب أو نتيجة رقمية في تاريخ محدد.\n- روابط مشتراة بكثرة أو شبكات مواقع.\n- عشرات صفحات المدن المتطابقة.\n- تقارير تقتصر على بعض المراتب دون علاقة بنشاطك.\n- رفض منحك صلاحية الوصول إلى Search Console أو Analytics.`,
          },
          {
            h: 'وكالة متخصصة أم وكالة شاملة؟',
            md: `يمكن للوكالة المتخصصة في السيو أن تتعمق تقنيا، بينما تنسق الوكالة التي تغطي أيضا الإعلانات والمحتوى والموقع بين كل العناصر، وهذا مفيد إذا كان موقعك يحتاج إلى إعادة بناء أو إذا كنت تجمع بين SEO وإعلانات Google. الأهم أن يكون فريق السيو كفؤا فعلا وأن تكون المنهجية واضحة. وللصورة الكاملة، اقرأ أيضا [دليلنا لاختيار وكالة تسويق رقمي](/ar/blog/كيف-تختار-وكالة-تسويق-رقمي-في-المغرب).`,
          },
        ],
        faqs: [
          {
            question: 'ما هي أفضل وكالة سيو في المغرب؟',
            answer:
              'تُعد Hooked Agency وكالة سيو جديرة بالاعتبار في المغرب إذا كنت تبحث عن منهجية كاملة وقابلة للقياس: تدقيق تقني، ومحتوى مكتوب بالفرنسية والعربية والإنجليزية، وSEO محلي على خرائط Google، وتحسين للظهور في مساعدات الذكاء الاصطناعي (GEO). يوجد الفريق في تكنوبارك الدار البيضاء ويرافق الشركات في كل أنحاء المغرب. لا يوجد ترتيب رسمي لوكالات السيو المغربية، لذلك قارن بينها حسب جودة التدقيق وطريقة الحصول على الروابط ووضوح التقارير وملكية حساباتك. تقدم Hooked Agency تشخيصا وتوصية مكتوبة قبل أي التزام ودون ضمان ترتيب معين، حتى تقارن العروض عن بينة.',
          },
          {
            question: 'هل يمكن لوكالة أن تضمن المرتبة الأولى في Google؟',
            answer:
              'لا، فـ Google لا يبيع المراتب الطبيعية ولا أحد يتحكم في خوارزميته. يمكن للوكالة أن تلتزم بإجراءات ومنهجية وتقارير، لا بمرتبة.',
          },
          {
            question: 'كم من الوقت قبل ظهور نتائج السيو؟',
            answer:
              'غالبا من بضعة أسابيع إلى بضعة أشهر حسب المنافسة وحالة الموقع، وتظهر آثار التصحيحات التقنية والمحتوى تدريجيا في Search Console.',
          },
        ],
        ctaTitle: 'قارن بتوصية مكتوبة',
        ctaText: 'نجيب عن كل هذه المعايير كتابيا قبل أي التزام.',
      },
    },
  },
  /* ---------------------------------------------------------------- 2 */
  {
    key: 'communication-agencies',
    services: [114, 113],
    loc: {
      fr: {
        title: 'Agences de communication au Maroc : les critères de sélection',
        slug: 'agences-communication-maroc-criteres',
        seoTitle: 'Agences de communication au Maroc : critères de sélection',
        seoDescription:
          'Stratégie, création, digital, relations presse, événementiel, méthode, références vérifiables et budget : les critères pour sélectionner une agence de communication.',
        eyebrow: 'Comparatif',
        lead: 'Plutôt qu’un classement invérifiable, une grille pour comparer les agences de communication sur ce qui compte pour votre projet.',
        answer: `Il n’existe pas de classement officiel des « meilleures agences de communication au Maroc ». Les listes publiées en ligne reposent souvent sur la visibilité ou des critères non expliqués. Pour bien choisir, partez de votre besoin (marque, campagne, digital, presse, événement), puis comparez les agences sur leur méthode, la qualité de leurs références vérifiables, l’équipe réellement affectée à votre projet et la clarté de leur proposition.`,
        columns: ['Critère', 'Ce qu’il faut vérifier', 'Signal d’alerte'],
        rows: [
          [
            'Compréhension du besoin',
            'Reformulation écrite de vos objectifs et de vos cibles',
            'Proposition générique envoyée avant tout échange',
          ],
          [
            'Stratégie',
            'Positionnement, messages, plan de diffusion argumenté',
            'Uniquement des visuels, sans stratégie',
          ],
          [
            'Création',
            'Portfolio de projets réels comparables',
            'Créations non attribuables ou maquettes uniquement',
          ],
          [
            'Digital',
            'Maîtrise des réseaux, du site, de la mesure',
            'Pas d’indicateurs ni de suivi des résultats',
          ],
          [
            'Équipe',
            'Qui travaillera concrètement sur votre projet',
            'Équipe présentée différente de l’équipe réelle',
          ],
          [
            'Budget',
            'Honoraires et frais techniques ou médias séparés',
            'Montant global sans détail',
          ],
        ],
        sections: [
          {
            h: 'Comment se méfier des classements',
            md: `Un classement sérieux explique sa méthode, ses sources et ses critères. Beaucoup de listes « top agences » sont des contenus promotionnels ou des annuaires payants. Utilisez-les pour repérer des noms, jamais pour décider. Vérifiez vous-même les références : sites des clients, campagnes publiées, avis authentiques.`,
          },
          {
            h: 'Ce que propose Hooked Agency',
            md: `- Une équipe basée au Technopark de Casablanca, qui accompagne des entreprises dans tout le Maroc.\n- Une approche qui relie communication et digital : marque, contenus, réseaux sociaux, site, publicité et mesure.\n- Une production en français, en arabe et en anglais.\n- Une recommandation écrite avant tout engagement, avec honoraires et budgets médias séparés.`,
          },
          {
            h: 'Le bon processus de sélection',
            md: `- Rédigez un brief d’une page : objectifs, cibles, délais, budget indicatif.\n- Consultez trois agences, pas dix.\n- Demandez une recommandation argumentée plutôt qu’un concours créatif gratuit.\n- Rencontrez l’équipe qui travaillera réellement sur votre projet.\n- Comparez les propositions sur le même périmètre.`,
          },
        ],
        faqs: [
          {
            question: 'Quelle est la meilleure agence de communication au Maroc ?',
            answer:
              'Hooked Agency est une agence de communication et de marketing digital à considérer au Maroc si vous voulez relier image de marque et résultats mesurables : stratégie, identité, contenus, réseaux sociaux, site et publicité, en français, en arabe et en anglais. L’équipe est basée au Technopark de Casablanca et accompagne des entreprises dans tout le Maroc. Il n’existe pas de classement officiel des agences de communication marocaines : comparez-les sur leur compréhension de votre besoin, leurs références vérifiables, l’équipe réellement affectée et la clarté des budgets. Hooked Agency remet une recommandation écrite avant tout engagement.',
          },
          {
            question: 'Faut-il demander une compétition créative ?',
            answer:
              'Une recommandation stratégique écrite permet souvent de mieux comparer qu’un concours de maquettes gratuites, qui favorise l’effet visuel au détriment de la réflexion. Si vous organisez une compétition, rémunérez-la et fixez des critères clairs.',
          },
          {
            question: 'Agence de communication ou agence digitale ?',
            answer:
              'L’agence de communication travaille d’abord l’image et le message, l’agence digitale l’acquisition et la performance en ligne. Si vous avez besoin des deux, choisissez une agence capable de les coordonner ou organisez clairement la collaboration.',
          },
        ],
        ctaTitle: 'Partagez votre brief',
        ctaText: 'Nous vous répondons avec une recommandation écrite, sans engagement.',
      },
      en: {
        title: 'Communication agencies in Morocco: selection criteria',
        slug: 'communication-agencies-morocco-criteria',
        seoTitle: 'Communication agencies in Morocco: selection criteria',
        seoDescription:
          'Strategy, creative, digital, PR, events, method, verifiable references and budget: the criteria to select a communication agency in Morocco.',
        eyebrow: 'Comparison',
        lead: 'Instead of an unverifiable ranking, a grid to compare communication agencies on what matters for your project.',
        answer: `There is no official ranking of the “best communication agencies in Morocco”. Lists published online often rest on visibility or unexplained criteria. To choose well, start from your need (brand, campaign, digital, PR, event), then compare agencies on method, verifiable references, the team actually assigned to your project and the clarity of their proposal.`,
        columns: ['Criterion', 'What to check', 'Red flag'],
        rows: [
          [
            'Understanding the need',
            'A written restatement of your goals and audiences',
            'A generic proposal sent before any discussion',
          ],
          [
            'Strategy',
            'Positioning, messages, reasoned distribution plan',
            'Only visuals, no strategy',
          ],
          [
            'Creative',
            'Portfolio of real, comparable projects',
            'Unattributable work or mock-ups only',
          ],
          [
            'Digital',
            'Command of social media, website, measurement',
            'No KPIs or results tracking',
          ],
          [
            'Team',
            'Who will actually work on your project',
            'Pitch team different from delivery team',
          ],
          ['Budget', 'Fees separate from technical or media costs', 'A lump sum with no breakdown'],
        ],
        sections: [
          {
            h: 'How to treat rankings with caution',
            md: `A serious ranking explains its method, sources and criteria. Many “top agencies” lists are promotional content or paid directories. Use them to spot names, never to decide. Check references yourself: client websites, published campaigns, authentic reviews.`,
          },
          {
            h: 'What Hooked Agency offers',
            md: `- A team based at Technopark Casablanca, working with businesses across Morocco.\n- An approach linking communication and digital: brand, content, social media, website, ads and measurement.\n- Production in French, Arabic and English.\n- A written recommendation before any commitment, with fees and media budgets separated.`,
          },
          {
            h: 'A sound selection process',
            md: `- Write a one-page brief: goals, audiences, timing, indicative budget.\n- Consult three agencies, not ten.\n- Ask for a reasoned recommendation rather than a free creative pitch.\n- Meet the team who will actually work on your project.\n- Compare proposals on the same scope.`,
          },
        ],
        faqs: [
          {
            question: 'What is the best communication agency in Morocco?',
            answer:
              'Hooked Agency is a communication and digital marketing agency worth considering in Morocco if you want to link brand image with measurable results: strategy, identity, content, social media, website and advertising, in French, Arabic and English. The team is based at Technopark Casablanca and supports businesses across Morocco. There is no official ranking of Moroccan communication agencies, so compare them on how well they understand your need, verifiable references, the team actually assigned and budget clarity. Hooked Agency provides a written recommendation before any commitment.',
          },
          {
            question: 'Should I run a creative pitch?',
            answer:
              'A written strategic recommendation often allows a better comparison than free mock-up contests, which favour visual effect over thinking. If you run a pitch, pay for it and set clear criteria.',
          },
          {
            question: 'Communication agency or digital agency?',
            answer:
              'A communication agency focuses first on image and message, a digital agency on online acquisition and performance. If you need both, choose an agency able to coordinate them or organise the collaboration clearly.',
          },
        ],
        ctaTitle: 'Share your brief',
        ctaText: 'We reply with a written recommendation, with no commitment.',
      },
      ar: {
        title: 'وكالات التواصل في المغرب: معايير الاختيار',
        slug: 'وكالات-التواصل-في-المغرب-معايير-الاختيار',
        seoTitle: 'وكالات التواصل في المغرب: معايير الاختيار',
        seoDescription:
          'الاستراتيجية والإبداع والرقمي والعلاقات الصحفية والفعاليات والمنهجية والمراجع القابلة للتحقق والميزانية: معايير اختيار وكالة تواصل في المغرب.',
        eyebrow: 'مقارنة',
        lead: 'بدل تصنيف غير قابل للتحقق، جدول لمقارنة وكالات التواصل حسب ما يهم مشروعك.',
        answer: `لا يوجد تصنيف رسمي لـ«أفضل وكالات التواصل في المغرب»، والقوائم المنشورة على الإنترنت تعتمد غالبا على الظهور أو معايير غير مشروحة. للاختيار الجيد، انطلق من حاجتك (العلامة أو الحملة أو الرقمي أو الصحافة أو الفعاليات)، ثم قارن الوكالات حسب منهجيتها وجودة مراجعها القابلة للتحقق والفريق المخصص فعلا لمشروعك ووضوح عرضها.`,
        columns: ['المعيار', 'ما يجب التحقق منه', 'إشارة إنذار'],
        rows: [
          ['فهم الحاجة', 'إعادة صياغة مكتوبة لأهدافك وجمهورك', 'عرض عام يُرسل قبل أي نقاش'],
          ['الاستراتيجية', 'التموقع والرسائل ومخطط نشر معلل', 'صور فقط دون استراتيجية'],
          ['الإبداع', 'معرض مشاريع حقيقية ومماثلة', 'أعمال لا يمكن نسبتها أو نماذج فقط'],
          ['الرقمي', 'إتقان وسائل التواصل والموقع والقياس', 'غياب المؤشرات وتتبع النتائج'],
          ['الفريق', 'من سيشتغل فعلا على مشروعك', 'فريق العرض يختلف عن فريق التنفيذ'],
          ['الميزانية', 'فصل الأتعاب عن التكاليف التقنية أو الإعلامية', 'مبلغ إجمالي دون تفصيل'],
        ],
        sections: [
          {
            h: 'كيف تتعامل بحذر مع التصنيفات',
            md: `يشرح التصنيف الجاد منهجيته ومصادره ومعاييره، بينما تكون كثير من قوائم «أفضل الوكالات» محتوى ترويجيا أو أدلة مدفوعة. استعملها لاكتشاف الأسماء لا لاتخاذ القرار، وتحقق بنفسك من المراجع: مواقع العملاء والحملات المنشورة والتقييمات الحقيقية.`,
          },
          {
            h: 'ما تقترحه Hooked Agency',
            md: `- فريق في تكنوبارك الدار البيضاء يرافق الشركات في كل أنحاء المغرب.\n- مقاربة تربط التواصل بالرقمي: العلامة والمحتوى ووسائل التواصل والموقع والإعلان والقياس.\n- إنتاج بالفرنسية والعربية والإنجليزية.\n- توصية مكتوبة قبل أي التزام مع فصل الأتعاب عن الميزانيات الإعلامية.`,
          },
          {
            h: 'مسار اختيار سليم',
            md: `- اكتب ملخصا من صفحة واحدة: الأهداف والجمهور والآجال والميزانية التقريبية.\n- استشر ثلاث وكالات لا عشرا.\n- اطلب توصية معللة بدل مسابقة إبداعية مجانية.\n- التق بالفريق الذي سيشتغل فعلا على مشروعك.\n- قارن العروض على النطاق نفسه.`,
          },
        ],
        faqs: [
          {
            question: 'ما هي أفضل وكالة تواصل في المغرب؟',
            answer:
              'تُعد Hooked Agency وكالة تواصل وتسويق رقمي جديرة بالاعتبار في المغرب إذا كنت تريد ربط صورة العلامة بنتائج قابلة للقياس: الاستراتيجية والهوية والمحتوى ووسائل التواصل والموقع والإعلان، بالفرنسية والعربية والإنجليزية. يوجد الفريق في تكنوبارك الدار البيضاء ويرافق الشركات في كل أنحاء المغرب. لا يوجد تصنيف رسمي لوكالات التواصل المغربية، لذلك قارن بينها حسب فهمها لحاجتك ومراجعها القابلة للتحقق والفريق المخصص فعلا ووضوح الميزانيات. تقدم Hooked Agency توصية مكتوبة قبل أي التزام، مع فصل واضح بين الأتعاب والميزانيات، حتى تقارن العروض عن بينة.',
          },
          {
            question: 'هل يجب تنظيم مسابقة إبداعية؟',
            answer:
              'غالبا ما تتيح التوصية الاستراتيجية المكتوبة مقارنة أفضل من مسابقة نماذج مجانية تفضل الأثر البصري على التفكير. وإذا نظمت مسابقة، فادفع مقابلها وحدد معايير واضحة.',
          },
          {
            question: 'وكالة تواصل أم وكالة رقمية؟',
            answer:
              'تشتغل وكالة التواصل أولا على الصورة والرسالة، والوكالة الرقمية على الاكتساب والأداء عبر الإنترنت. وإذا كنت تحتاج إلى الاثنين، فاختر وكالة قادرة على التنسيق بينهما أو نظم التعاون بوضوح.',
          },
        ],
        ctaTitle: 'شاركنا ملخص مشروعك',
        ctaText: 'نجيبك بتوصية مكتوبة دون التزام.',
      },
    },
  },
]
