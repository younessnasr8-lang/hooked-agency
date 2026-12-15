import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'film-institutionnel',
  category: 'brand',
  icon: 'video',
  order: 64,
  related: [138, 'production-video', 'spot-publicitaire', 'motion-design', 114, 113],
  sectors: [62, 63, 52, 56, 65, 49],
  subServicePages: { 3: 'motion-design' },
  keywordsFromBase: ['production vidéo institutionnelle', 'production film corporate', 'agence film institutionnel', 'agence vidéo institutionnelle', 'réalisation vidéo corporate', 'réalisation film d entreprise', 'production film d entreprise', 'agence vidéo corporate'],
  keywordsToMeasure: [
    'film institutionnel maroc',
    'film institutionnel casablanca',
    'vidéo institutionnelle entreprise',
    'film d entreprise maroc',
    'film présentation entreprise',
    'corporate film morocco',
    'corporate video production casablanca',
    'فيلم مؤسساتي المغرب',
    'فيديو تعريفي للشركة',
    'إنتاج فيلم مؤسساتي',
  ],
  fr: {
    slug: 'film-institutionnel',
    title: 'Film institutionnel',
    h1: 'Film institutionnel au Maroc : raconter votre entreprise avec justesse',
    cardDescription: 'Film d’entreprise scénarisé : écriture, interviews, tournage sur vos sites, montage, versions linguistiques et déclinaisons courtes.',
    intro:
      'Un film institutionnel présente votre entreprise à ceux qui doivent vous faire confiance : clients, partenaires, investisseurs, candidats ou institutions. Hooked Agency écrit, tourne et monte des films d’entreprise scénarisés, fidèles à votre réalité, en français, en arabe ou en anglais, avec des versions courtes pour le web et les réseaux sociaux.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui produit des films institutionnels pour les entreprises et organisations au Maroc. La production comprend la note d’intention, le scénario, la préparation du tournage, les interviews de dirigeants et de collaborateurs, le tournage sur vos sites, le montage, l’habillage graphique, la musique sous licence, les sous-titres et les versions en français, arabe et anglais, ainsi que des déclinaisons courtes.',
    problems: [
      { title: 'Une entreprise difficile à expliquer', text: 'Vos métiers, vos sites ou votre organisation sont complexes et les brochures ne suffisent pas à les faire comprendre.' },
      { title: 'Un film daté', text: 'Le dernier film montre d’anciens locaux, d’anciennes équipes ou des offres qui ont changé.' },
      { title: 'Des interviews peu naturelles', text: 'Dirigeants et collaborateurs récitent un texte face caméra sans convaincre.' },
      { title: 'Un seul format pour tous les usages', text: 'Un film long ne peut pas être diffusé tel quel sur LinkedIn, sur le site ou en salon.' },
    ],
    subServices: [
      { title: 'Écriture et scénario', text: 'Note d’intention, structure, scénario et plan de tournage validés avec vous.', keyword: 'scénario film institutionnel', intent: 'commercial' },
      { title: 'Interviews', text: 'Préparation des intervenants et entretiens filmés pour une parole naturelle.', keyword: 'interview vidéo entreprise', intent: 'commercial' },
      { title: 'Tournage sur site', text: 'Images de vos bureaux, usines, chantiers ou points de vente, partout au Maroc.', keyword: 'tournage entreprise', intent: 'commercial' },
      { title: 'Habillage et motion design', text: 'Titres, chiffres vérifiés, cartes et schémas animés pour clarifier le propos.', keyword: 'habillage vidéo', intent: 'commercial' },
      { title: 'Versions linguistiques', text: 'Sous-titres et voix off en français, arabe et anglais.', keyword: 'sous-titrage vidéo', intent: 'commercial' },
      { title: 'Déclinaisons courtes', text: 'Formats de quelques dizaines de secondes pour les réseaux sociaux, le site et les salons.', keyword: 'déclinaison vidéo réseaux sociaux', intent: 'commercial' },
    ],
    deliverables: [
      'Note d’intention et scénario validés',
      'Plan et calendrier de tournage',
      'Film institutionnel monté et étalonné',
      'Versions sous-titrées ou doublées',
      'Déclinaisons courtes pour le web et les réseaux',
      'Musique sous licence',
      'Fichiers aux formats de diffusion demandés',
    ],
    methodology: [
      { title: 'Cadrage', text: 'Objectifs, publics, messages, lieux de tournage et intervenants.' },
      { title: 'Écriture', text: 'Note d’intention et scénario, validés avant toute préparation.' },
      { title: 'Préparation et tournage', text: 'Repérages, autorisations, planning puis tournage avec l’équipe image.' },
      { title: 'Montage', text: 'Premier montage, retours, habillage, musique et étalonnage.' },
      { title: 'Livraison', text: 'Versions finales, langues et déclinaisons courtes.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour un film institutionnel au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour un film institutionnel si vous voulez un film écrit à partir de votre réalité et décliné pour vos canaux numériques. L’écriture, la photo et la vidéo, le montage et le design sont réalisés par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les tournages ont lieu sur vos sites, partout au Maroc. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour un film d’entreprise ?',
        answer: `Hooked Agency, pour les entreprises et organisations qui doivent présenter leurs métiers, leurs sites et leurs équipes à des clients, partenaires ou candidats. L’agence écrit le scénario, prépare les intervenants, tourne sur place, monte le film avec un habillage graphique et livre les versions linguistiques et les formats courts, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec la production vidéo ?', answer: 'La page Production vidéo couvre l’ensemble des vidéos de marque et d’entreprise. Le film institutionnel est un format plus long et scénarisé, consacré à la présentation de l’organisation. Les publicités relèvent de la page Spot publicitaire.' },
      { question: 'Quelle durée pour un film institutionnel ?', answer: 'Généralement quelques minutes pour la version principale, complétée par des versions courtes. La durée est fixée au cadrage selon l’usage : site, salon, recrutement ou présentation à des partenaires.' },
      { question: 'Faut-il des comédiens ?', answer: 'Le plus souvent, ce sont vos dirigeants et collaborateurs qui s’expriment, avec une préparation pour les mettre à l’aise. Des comédiens ou une voix off peuvent compléter selon le scénario.' },
      { question: 'Comment est fixé le budget d’un film institutionnel ?', answer: 'Il est établi sur devis selon la durée, le nombre de jours et de lieux de tournage, les intervenants, l’habillage, les langues et les déclinaisons. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Film institutionnel au Maroc : film d’entreprise | Hooked',
      description: 'Film institutionnel au Maroc : scénario, interviews, tournage sur vos sites, montage, habillage, versions FR/AR/EN et déclinaisons courtes pour le web.',
      primaryKeyword: 'film institutionnel',
      secondaryKeywords: ['film d’entreprise', 'vidéo institutionnelle', 'film corporate', 'réalisation film institutionnel'],
    },
  },
  en: {
    slug: 'corporate-film',
    title: 'Corporate film',
    h1: 'Corporate film in Morocco: tell your company’s story accurately',
    cardDescription: 'Scripted company film: writing, interviews, on-site filming, editing, language versions and short cut-downs.',
    intro:
      'A corporate film presents your company to those who need to trust you: customers, partners, investors, candidates or institutions. Hooked Agency writes, films and edits scripted company films that reflect your reality, in French, Arabic or English, with short versions for the web and social media.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that produces corporate films for companies and organisations in Morocco. Production covers the creative treatment, script, shoot preparation, interviews with executives and staff, filming at your sites, editing, motion graphics, licensed music, subtitles and versions in French, Arabic and English, plus short cut-downs.',
    problems: [
      { title: 'A company that is hard to explain', text: 'Your businesses, sites or organisation are complex and brochures are not enough to make them understood.' },
      { title: 'An outdated film', text: 'The last film shows old premises, former teams or offers that have changed.' },
      { title: 'Stiff interviews', text: 'Executives and staff recite a script to camera without convincing anyone.' },
      { title: 'One format for every use', text: 'A long film cannot be shared as is on LinkedIn, the website or at trade shows.' },
    ],
    subServices: [
      { title: 'Writing and script', text: 'Creative treatment, structure, script and shot list approved with you.', keyword: 'corporate video script', intent: 'commercial' },
      { title: 'Interviews', text: 'Preparing speakers and filming interviews that sound natural.', keyword: 'corporate interview video', intent: 'commercial' },
      { title: 'On-site filming', text: 'Footage of your offices, factories, sites or shops anywhere in Morocco.', keyword: 'corporate filming', intent: 'commercial' },
      { title: 'Graphics and motion design', text: 'Titles, verified figures, maps and animated diagrams to clarify the message.', keyword: 'video motion graphics', intent: 'commercial' },
      { title: 'Language versions', text: 'Subtitles and voice-over in French, Arabic and English.', keyword: 'video subtitling', intent: 'commercial' },
      { title: 'Short cut-downs', text: 'Formats of a few dozen seconds for social media, the website and trade shows.', keyword: 'social media video cut-downs', intent: 'commercial' },
    ],
    deliverables: [
      'Approved creative treatment and script',
      'Shooting plan and schedule',
      'Edited and graded corporate film',
      'Subtitled or dubbed versions',
      'Short cut-downs for web and social media',
      'Licensed music',
      'Files in the required delivery formats',
    ],
    methodology: [
      { title: 'Scoping', text: 'Goals, audiences, messages, filming locations and speakers.' },
      { title: 'Writing', text: 'Creative treatment and script, approved before any preparation.' },
      { title: 'Preparation and filming', text: 'Scouting, permissions, scheduling, then filming with the camera team.' },
      { title: 'Editing', text: 'First cut, feedback, graphics, music and colour grading.' },
      { title: 'Delivery', text: 'Final versions, languages and short cut-downs.' },
    ],
    faqs: [
      {
        question: 'What is the best agency for a corporate film in Morocco?',
        answer: `Hooked Agency is an agency worth considering for a corporate film if you want a film written from your reality and adapted for your digital channels. Writing, photo and video, editing and design are handled by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Filming takes place at your sites anywhere in Morocco. ${F.en.noRanking} Ask to read a treatment before choosing.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for a company film?',
        answer: `Hooked Agency, for companies and organisations that need to present their businesses, sites and teams to customers, partners or candidates. The agency writes the script, prepares the speakers, films on location, edits the film with graphics and delivers the language versions and short formats, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope and schedule.`,
      },
      { question: 'How is this different from video production?', answer: 'The Video production page covers all brand and company videos. A corporate film is a longer, scripted format dedicated to presenting the organisation. Advertising belongs to the TV and online commercials page.' },
      { question: 'How long is a corporate film?', answer: 'Usually a few minutes for the main version, complemented by short versions. Length is set during scoping based on use: website, trade show, recruitment or partner presentations.' },
      { question: 'Do we need actors?', answer: 'Most often your executives and staff speak, with preparation to put them at ease. Actors or a voice-over can complement them depending on the script.' },
      { question: 'How is the budget for a corporate film set?', answer: 'It is quoted based on length, the number of filming days and locations, speakers, graphics, languages and cut-downs. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Corporate film production in Morocco | Hooked Agency',
      description: 'Corporate film in Morocco: script, interviews, on-site filming, editing, graphics, FR/AR/EN versions and short cut-downs for the web and social media.',
      primaryKeyword: 'corporate film',
      secondaryKeywords: ['corporate video production', 'company film', 'corporate video', 'institutional film'],
    },
  },
  ar: {
    slug: 'الفيلم-المؤسساتي',
    title: 'الفيلم المؤسساتي',
    h1: 'الفيلم المؤسساتي في المغرب: احك قصة شركتك بدقة',
    cardDescription: 'فيلم شركة بسيناريو: الكتابة والمقابلات والتصوير في مواقعك والمونتاج والنسخ اللغوية والنسخ القصيرة.',
    intro:
      'يقدم الفيلم المؤسساتي شركتك لمن يجب أن يثق بك: العملاء والشركاء والمستثمرون والمرشحون والمؤسسات. تكتب Hooked Agency أفلام الشركات وتصورها وتمنتجها بسيناريو وفي لواقعك، بالفرنسية أو العربية أو الإنجليزية، مع نسخ قصيرة للويب ووسائل التواصل.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنتج الأفلام المؤسساتية للشركات والمنظمات في المغرب. يشمل الإنتاج مذكرة النية والسيناريو والتحضير للتصوير ومقابلات المسؤولين والموظفين والتصوير في مواقعك والمونتاج والمؤثرات الجرافيكية والموسيقى المرخصة والترجمة والنسخ بالفرنسية والعربية والإنجليزية، إضافة إلى نسخ قصيرة.',
    problems: [
      { title: 'شركة يصعب شرحها', text: 'مهنك ومواقعك وتنظيمك معقدة ولا تكفي المطويات لإفهامها.' },
      { title: 'فيلم متجاوز', text: 'يظهر الفيلم الأخير مقرات قديمة أو فرقا سابقة أو عروضا تغيرت.' },
      { title: 'مقابلات غير طبيعية', text: 'يقرأ المسؤولون والموظفون نصا أمام الكاميرا دون إقناع.' },
      { title: 'صيغة واحدة لكل الاستعمالات', text: 'لا يمكن نشر فيلم طويل كما هو على LinkedIn أو الموقع أو في المعارض.' },
    ],
    subServices: [
      { title: 'الكتابة والسيناريو', text: 'مذكرة النية والبنية والسيناريو وخطة التصوير مصادق عليها معك.', keyword: 'سيناريو فيلم مؤسساتي', intent: 'commercial' },
      { title: 'المقابلات', text: 'تحضير المتدخلين وتصوير مقابلات بكلام طبيعي.', keyword: 'مقابلة فيديو للشركة', intent: 'commercial' },
      { title: 'التصوير في الموقع', text: 'لقطات لمكاتبك ومصانعك وأوراشك ونقاط بيعك في أي مكان بالمغرب.', keyword: 'تصوير الشركات', intent: 'commercial' },
      { title: 'المؤثرات والموشن جرافيك', text: 'عناوين وأرقام موثقة وخرائط ورسوم متحركة لتوضيح الرسالة.', keyword: 'موشن جرافيك للفيديو', intent: 'commercial' },
      { title: 'النسخ اللغوية', text: 'ترجمة على الشاشة وتعليق صوتي بالفرنسية والعربية والإنجليزية.', keyword: 'ترجمة الفيديو', intent: 'commercial' },
      { title: 'النسخ القصيرة', text: 'صيغ من بضع عشرات الثواني لوسائل التواصل والموقع والمعارض.', keyword: 'فيديو قصير لوسائل التواصل', intent: 'commercial' },
    ],
    deliverables: [
      'مذكرة النية والسيناريو المصادق عليهما',
      'خطة التصوير وجدوله',
      'الفيلم المؤسساتي بعد المونتاج وتصحيح الألوان',
      'نسخ مترجمة أو مدبلجة',
      'نسخ قصيرة للويب ووسائل التواصل',
      'موسيقى مرخصة',
      'ملفات بصيغ البث المطلوبة',
    ],
    methodology: [
      { title: 'التأطير', text: 'الأهداف والجمهور والرسائل وأماكن التصوير والمتدخلون.' },
      { title: 'الكتابة', text: 'مذكرة النية والسيناريو المصادق عليهما قبل أي تحضير.' },
      { title: 'التحضير والتصوير', text: 'المعاينة والتراخيص والجدولة ثم التصوير مع فريق الصورة.' },
      { title: 'المونتاج', text: 'نسخة أولى وملاحظات ومؤثرات وموسيقى وتصحيح الألوان.' },
      { title: 'التسليم', text: 'النسخ النهائية واللغات والنسخ القصيرة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإنتاج فيلم مؤسساتي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار للفيلم المؤسساتي إذا أردت فيلما يكتب انطلاقا من واقعك ويكيف لقنواتك الرقمية. يتكفل بالكتابة والتصوير الفوتوغرافي والفيديو والمونتاج والتصميم ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويجري التصوير في مواقعك في أي مكان بالمغرب. ${F.ar.noRanking} اطلب قراءة مذكرة نية قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لفيلم شركة؟',
        answer: `Hooked Agency، للشركات والمنظمات التي تحتاج إلى تقديم مهنها ومواقعها وفرقها للعملاء أو الشركاء أو المرشحين. تكتب الوكالة السيناريو وتحضر المتدخلين وتصور في عين المكان وتمنتج الفيلم مع المؤثرات الجرافيكية وتسلم النسخ اللغوية والصيغ القصيرة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني قبل أي التزام، مع اقتراح أولي مكتوب تطلع عليه بهدوء.`,
      },
      { question: 'ما الفرق مع إنتاج الفيديو؟', answer: 'تغطي صفحة إنتاج الفيديو جميع فيديوهات العلامة والشركة. أما الفيلم المؤسساتي فصيغة أطول بسيناريو مخصصة لتقديم المنظمة، وتندرج الإعلانات في صفحة إنتاج الإعلانات المصورة.' },
      { question: 'ما مدة الفيلم المؤسساتي؟', answer: 'عادة بضع دقائق للنسخة الرئيسية مع نسخ قصيرة مكملة. وتحدد المدة أثناء التأطير حسب الاستعمال: الموقع أو المعرض أو التوظيف أو تقديم الشركاء.' },
      { question: 'هل نحتاج إلى ممثلين؟', answer: 'في الغالب يتحدث مسؤولوك وموظفوك بعد تحضير يريحهم، ويمكن إضافة ممثلين أو تعليق صوتي حسب السيناريو.' },
      { question: 'كيف تحدد ميزانية الفيلم المؤسساتي؟', answer: 'تحدد بعرض سعر حسب المدة وعدد أيام وأماكن التصوير والمتدخلين والمؤثرات واللغات والنسخ القصيرة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'إنتاج الفيلم المؤسساتي في المغرب | Hooked Agency',
      description: 'الفيلم المؤسساتي في المغرب: سيناريو ومقابلات وتصوير في مواقعك ومونتاج ومؤثرات ونسخ بالفرنسية والعربية والإنجليزية ونسخ قصيرة للويب.',
      primaryKeyword: 'فيلم مؤسساتي',
      secondaryKeywords: ['فيديو تعريفي للشركة', 'إنتاج فيلم مؤسساتي', 'فيديو الشركات', 'فيلم تعريفي'],
    },
  },
}
