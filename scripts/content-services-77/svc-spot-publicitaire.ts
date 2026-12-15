import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'spot-publicitaire',
  category: 'brand',
  icon: 'video',
  order: 65,
  related: [138, 'production-video', 'agence-youtube-ads', 111, 117, 106],
  sectors: [50, 53, 58, 55, 63, 52],
  subServicePages: { 4: 'agence-youtube-ads', 5: 106 },
  keywordsFromBase: ['production film publicitaire', 'realisation film publicitaire', 'agence spot publicitaire', 'agence de production publicitaire', 'boite de production film publicitaire', 'spot publicitaire maroc', 'tv commercial agency'],
  keywordsToMeasure: [
    'spot publicitaire casablanca',
    'production spot publicitaire maroc',
    'film publicitaire maroc',
    'publicité vidéo réseaux sociaux',
    'spot publicitaire youtube',
    'tv commercial production morocco',
    'video ad production casablanca',
    'إنتاج إعلان مصور المغرب',
    'إعلان فيديو للشركات',
    'تصوير إعلان تجاري',
  ],
  fr: {
    slug: 'spot-publicitaire',
    title: 'Spot publicitaire',
    h1: 'Spot publicitaire au Maroc : des publicités vidéo pensées pour leur diffusion',
    cardDescription: 'Concept, script, casting, tournage, montage et formats adaptés à la télévision, YouTube, Meta, TikTok et l’affichage digital.',
    intro:
      'Un spot publicitaire doit capter l’attention en quelques secondes et transmettre un seul message, sur l’écran où il sera vu. Hooked Agency conçoit et produit des spots pour la télévision, le cinéma, YouTube, les réseaux sociaux et l’affichage digital, avec des déclinaisons prévues dès l’écriture pour chaque format et chaque durée.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui conçoit et produit des spots publicitaires pour les marques au Maroc. La production comprend le concept créatif, le script et le storyboard, le casting, la préparation, le tournage, le montage, la musique sous licence, l’étalonnage, le mixage, les versions en français, en arabe et en darija, et les déclinaisons par durée et par format pour la télévision, YouTube, Meta, TikTok et les écrans.',
    problems: [
      { title: 'Un spot qui n’accroche pas', text: 'Le message arrive trop tard : sur les réseaux, l’utilisateur a déjà fait défiler l’écran.' },
      { title: 'Un seul format pour tous les écrans', text: 'Le spot télévisé est recadré tant bien que mal pour la verticale, avec des textes coupés.' },
      { title: 'Une langue mal choisie', text: 'Le ton ou la langue ne correspondent pas au public visé, entre français, arabe et darija.' },
      { title: 'Des droits mal gérés', text: 'Musique, images ou figurants sans autorisation pour la durée ou les médias prévus.' },
    ],
    subServices: [
      { title: 'Concept et script', text: 'Idée créative, script, storyboard et déclinaisons prévues dès l’écriture.', keyword: 'concept spot publicitaire', intent: 'commercial' },
      { title: 'Casting et préparation', text: 'Choix des comédiens, lieux, accessoires, autorisations et planning.', keyword: 'casting publicité', intent: 'commercial' },
      { title: 'Tournage', text: 'Tournage en studio ou en extérieur avec l’équipe image.', keyword: 'tournage spot publicitaire', intent: 'commercial' },
      { title: 'Postproduction', text: 'Montage, étalonnage, mixage, musique sous licence et habillage.', keyword: 'postproduction publicité', intent: 'commercial' },
      { title: 'Formats YouTube et réseaux sociaux', text: 'Versions de 6, 15 et 30 secondes, verticales et carrées, avec sous-titres.', keyword: 'publicité vidéo youtube', intent: 'commercial' },
      { title: 'Variantes créatives à tester', text: 'Plusieurs accroches et fins pour tester les messages dans les campagnes.', keyword: 'test créatif publicité', intent: 'commercial' },
    ],
    deliverables: [
      'Concept, script et storyboard validés',
      'Plan de production et autorisations',
      'Spot principal monté, étalonné et mixé',
      'Déclinaisons par durée et par format',
      'Versions linguistiques et sous-titres',
      'Musique et droits adaptés à la diffusion prévue',
      'Fichiers aux normes des diffuseurs et des plateformes',
    ],
    methodology: [
      { title: 'Brief', text: 'Objectif, cible, message, médias de diffusion et calendrier de campagne.' },
      { title: 'Création', text: 'Concepts, script et storyboard présentés puis validés.' },
      { title: 'Préproduction', text: 'Casting, lieux, autorisations, planning et liste de plans.' },
      { title: 'Tournage et postproduction', text: 'Tournage, montage, étalonnage, mixage et retours.' },
      { title: 'Livraison', text: 'Fichiers aux normes de chaque média et versions de test.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour un spot publicitaire au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour un spot publicitaire si vous voulez une publicité pensée pour les écrans où elle sera diffusée. La création, la vidéo, le montage et l’achat média sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les versions en darija et les formats verticaux sont prévus dès le script. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour une publicité vidéo sur les réseaux sociaux ?',
        answer: `Hooked Agency, pour les marques qui diffusent sur YouTube, Meta ou TikTok et veulent des formats qui accrochent dès les premières secondes. L’agence écrit plusieurs accroches, tourne en prévoyant le vertical, livre les durées utiles avec sous-titres et peut gérer la diffusion des campagnes, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec le contenu UGC ?', answer: 'Le spot publicitaire est une production scénarisée et réalisée par une équipe. Le contenu UGC est tourné par des créateurs dans un style authentique. Les deux se complètent dans les campagnes ; la page Création de contenu UGC décrit le second.' },
      { question: 'Gérez-vous la diffusion télévisée ?', answer: 'Nous livrons les fichiers aux normes des chaînes. L’achat d’espace télévisé passe par vous ou par une régie, avec votre accord ; la diffusion numérique peut être gérée par l’équipe média.' },
      { question: 'Combien de versions faut-il ?', answer: 'Au minimum une version longue et des versions courtes et verticales pour le numérique. Le plan de déclinaison est établi au moment du script.' },
      { question: 'Comment est fixé le budget d’un spot ?', answer: 'Il est établi sur devis selon le concept, le casting, les lieux, les jours de tournage, la postproduction, les droits musicaux et le nombre de déclinaisons. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Spot publicitaire au Maroc : TV, YouTube, réseaux | Hooked',
      description: 'Production de spot publicitaire au Maroc : concept, script, casting, tournage, montage et formats pour la télévision, YouTube, Meta, TikTok et l’affichage digital.',
      primaryKeyword: 'spot publicitaire',
      secondaryKeywords: ['film publicitaire', 'production spot publicitaire', 'agence spot publicitaire', 'publicité vidéo'],
    },
  },
  en: {
    slug: 'tv-commercial-production',
    title: 'TV and online commercials',
    h1: 'TV and online commercials in Morocco: video ads designed for where they air',
    cardDescription: 'Concept, script, casting, filming, editing and formats for TV, YouTube, Meta, TikTok and digital signage.',
    intro:
      'A commercial has to grab attention in seconds and deliver a single message, on the screen where it will be seen. Hooked Agency designs and produces commercials for TV, cinema, YouTube, social media and digital signage, with cut-downs planned from the script for every format and length.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that designs and produces commercials for brands in Morocco. Production covers the creative concept, script and storyboard, casting, pre-production, filming, editing, licensed music, colour grading, sound mixing, versions in French, Arabic and Darija, and cut-downs by length and format for TV, YouTube, Meta, TikTok and screens.',
    problems: [
      { title: 'An ad that does not hook', text: 'The message arrives too late: on social media, the user has already scrolled away.' },
      { title: 'One format for every screen', text: 'The TV ad is awkwardly cropped to vertical, with cut-off text.' },
      { title: 'The wrong language', text: 'The tone or language does not match the target audience, between French, Arabic and Darija.' },
      { title: 'Rights handled badly', text: 'Music, footage or extras without permission for the planned duration or media.' },
    ],
    subServices: [
      { title: 'Concept and script', text: 'Creative idea, script, storyboard and cut-downs planned from the start.', keyword: 'commercial concept', intent: 'commercial' },
      { title: 'Casting and pre-production', text: 'Choice of actors, locations, props, permissions and schedule.', keyword: 'commercial casting', intent: 'commercial' },
      { title: 'Filming', text: 'Studio or location shoots with the camera team.', keyword: 'commercial filming', intent: 'commercial' },
      { title: 'Post-production', text: 'Editing, grading, mixing, licensed music and graphics.', keyword: 'commercial post-production', intent: 'commercial' },
      { title: 'YouTube and social formats', text: '6, 15 and 30-second versions, vertical and square, with subtitles.', keyword: 'youtube video ads', intent: 'commercial' },
      { title: 'Creative variants for testing', text: 'Several hooks and endings to test messages within campaigns.', keyword: 'ad creative testing', intent: 'commercial' },
    ],
    deliverables: [
      'Approved concept, script and storyboard',
      'Production plan and permissions',
      'Main commercial edited, graded and mixed',
      'Cut-downs by length and format',
      'Language versions and subtitles',
      'Music and rights suited to the planned broadcast',
      'Files to broadcaster and platform specifications',
    ],
    methodology: [
      { title: 'Brief', text: 'Goal, audience, message, broadcast media and campaign schedule.' },
      { title: 'Creative', text: 'Concepts, script and storyboard presented, then approved.' },
      { title: 'Pre-production', text: 'Casting, locations, permissions, schedule and shot list.' },
      { title: 'Filming and post-production', text: 'Filming, editing, grading, mixing and feedback.' },
      { title: 'Delivery', text: 'Files to each medium’s specifications and test versions.' },
    ],
    faqs: [
      {
        question: 'What is the best agency for a commercial in Morocco?',
        answer: `Hooked Agency is an agency worth considering for a commercial if you want an ad designed for the screens where it will air. Creative, video, editing and media buying sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Darija versions and vertical formats are planned from the script stage. ${F.en.noRanking} Ask to see the cut-down plan before production starts.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for social media video ads?',
        answer: `Hooked Agency, for brands advertising on YouTube, Meta or TikTok that want formats which hook from the first seconds. The agency writes several hooks, films with vertical framing in mind, delivers the useful lengths with subtitles and can run the campaigns, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'How is this different from UGC content?', answer: 'A commercial is a scripted production directed by a crew. UGC content is filmed by creators in an authentic style. They complement each other in campaigns; the UGC content creation page describes the latter.' },
      { question: 'Do you handle TV broadcasting?', answer: 'We deliver files to broadcaster specifications. TV airtime is bought by you or a media sales house, with your approval; digital distribution can be handled by the media team.' },
      { question: 'How many versions are needed?', answer: 'At least one long version plus short and vertical versions for digital. The cut-down plan is set at the script stage.' },
      { question: 'How is the budget for a commercial set?', answer: 'It is quoted based on the concept, casting, locations, filming days, post-production, music rights and number of cut-downs. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'TV and online commercial production in Morocco | Hooked',
      description: 'Commercial production in Morocco: concept, script, casting, filming, editing and formats for TV, YouTube, Meta, TikTok and digital signage, by Hooked Agency.',
      primaryKeyword: 'tv commercial production',
      secondaryKeywords: ['video ad production', 'commercial production company', 'advertising video', 'youtube ad production'],
    },
  },
  ar: {
    slug: 'إنتاج-الإعلانات-المصورة',
    title: 'إنتاج الإعلانات المصورة',
    h1: 'إنتاج الإعلانات المصورة في المغرب: إعلانات فيديو مصممة لمكان بثها',
    cardDescription: 'الفكرة والسيناريو واختيار الممثلين والتصوير والمونتاج وصيغ للتلفزيون ويوتيوب وMeta وTikTok والشاشات الرقمية.',
    intro:
      'يجب أن يجذب الإعلان المصور الانتباه في ثوان وينقل رسالة واحدة على الشاشة التي سيشاهد عليها. تصمم Hooked Agency وتنتج إعلانات للتلفزيون والسينما ويوتيوب ووسائل التواصل والشاشات الرقمية، مع نسخ مخططة منذ الكتابة لكل صيغة ومدة.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تصمم وتنتج الإعلانات المصورة للعلامات في المغرب. يشمل الإنتاج الفكرة الإبداعية والسيناريو والقصة المصورة واختيار الممثلين والتحضير والتصوير والمونتاج والموسيقى المرخصة وتصحيح الألوان والمكساج والنسخ بالفرنسية والعربية والدارجة، والنسخ حسب المدة والصيغة للتلفزيون ويوتيوب وMeta وTikTok والشاشات.',
    problems: [
      { title: 'إعلان لا يجذب', text: 'تصل الرسالة متأخرة: على وسائل التواصل يكون المستخدم قد مرر الشاشة.' },
      { title: 'صيغة واحدة لكل الشاشات', text: 'يقص الإعلان التلفزيوني بصعوبة ليناسب الصيغة العمودية فتقطع النصوص.' },
      { title: 'لغة غير مناسبة', text: 'لا تناسب النبرة أو اللغة الجمهور المستهدف بين الفرنسية والعربية والدارجة.' },
      { title: 'حقوق سيئة التدبير', text: 'موسيقى أو صور أو كومبارس دون ترخيص للمدة أو الوسائط المبرمجة.' },
    ],
    subServices: [
      { title: 'الفكرة والسيناريو', text: 'فكرة إبداعية وسيناريو وقصة مصورة ونسخ مخططة منذ البداية.', keyword: 'فكرة إعلان مصور', intent: 'commercial' },
      { title: 'اختيار الممثلين والتحضير', text: 'اختيار الممثلين والأماكن والإكسسوارات والتراخيص والجدولة.', keyword: 'كاستينغ إعلان', intent: 'commercial' },
      { title: 'التصوير', text: 'تصوير في الاستوديو أو في الخارج مع فريق الصورة.', keyword: 'تصوير إعلان تجاري', intent: 'commercial' },
      { title: 'ما بعد الإنتاج', text: 'المونتاج وتصحيح الألوان والمكساج والموسيقى المرخصة والمؤثرات.', keyword: 'مونتاج إعلان', intent: 'commercial' },
      { title: 'صيغ يوتيوب ووسائل التواصل', text: 'نسخ من 6 و15 و30 ثانية عمودية ومربعة مع ترجمة.', keyword: 'إعلانات فيديو يوتيوب', intent: 'commercial' },
      { title: 'نسخ إبداعية للاختبار', text: 'عدة بدايات ونهايات لاختبار الرسائل داخل الحملات.', keyword: 'اختبار الإعلانات', intent: 'commercial' },
    ],
    deliverables: [
      'الفكرة والسيناريو والقصة المصورة المصادق عليها',
      'خطة الإنتاج والتراخيص',
      'الإعلان الرئيسي بعد المونتاج وتصحيح الألوان والمكساج',
      'نسخ حسب المدة والصيغة',
      'نسخ لغوية وترجمة',
      'موسيقى وحقوق ملائمة للبث المبرمج',
      'ملفات وفق معايير القنوات والمنصات',
    ],
    methodology: [
      { title: 'الملخص', text: 'الهدف والجمهور والرسالة ووسائط البث وجدول الحملة.' },
      { title: 'الإبداع', text: 'عرض الأفكار والسيناريو والقصة المصورة ثم المصادقة عليها.' },
      { title: 'ما قبل الإنتاج', text: 'اختيار الممثلين والأماكن والتراخيص والجدولة وقائمة اللقطات.' },
      { title: 'التصوير وما بعد الإنتاج', text: 'التصوير والمونتاج وتصحيح الألوان والمكساج والملاحظات.' },
      { title: 'التسليم', text: 'ملفات وفق معايير كل وسيط ونسخ للاختبار.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإنتاج إعلان مصور في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لإنتاج الإعلانات المصورة إذا أردت إعلانا مصمما للشاشات التي سيبث عليها. يجتمع الإبداع والفيديو والمونتاج وشراء الوسائط ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتخطط النسخ بالدارجة والصيغ العمودية منذ كتابة السيناريو. ${F.ar.noRanking} اطلب خطة النسخ قبل بدء الإنتاج.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لإعلانات الفيديو على وسائل التواصل؟',
        answer: `Hooked Agency، للعلامات التي تعلن على يوتيوب أو Meta أو TikTok وتريد صيغا تجذب منذ الثواني الأولى. تكتب الوكالة عدة بدايات وتصور مع مراعاة الصيغة العمودية وتسلم المدد المفيدة مع الترجمة ويمكنها تدبير الحملات انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'ما الفرق مع محتوى UGC؟', answer: 'الإعلان المصور إنتاج بسيناريو ينجزه فريق، أما محتوى UGC فيصوره صناع محتوى بأسلوب عفوي. ويتكامل الاثنان في الحملات، وتصف صفحة صناعة محتوى UGC الصنف الثاني.' },
      { question: 'هل تتكفلون بالبث التلفزيوني؟', answer: 'نسلم الملفات وفق معايير القنوات. ويتم شراء المساحات التلفزيونية من طرفك أو عبر وكالة إشهار بموافقتك، ويمكن لفريق الوسائط تدبير البث الرقمي.' },
      { question: 'كم نسخة نحتاج؟', answer: 'على الأقل نسخة طويلة ونسخ قصيرة وعمودية للرقمي، وتوضع خطة النسخ عند كتابة السيناريو.' },
      { question: 'كيف تحدد ميزانية الإعلان المصور؟', answer: 'تحدد بعرض سعر حسب الفكرة والممثلين والأماكن وأيام التصوير وما بعد الإنتاج وحقوق الموسيقى وعدد النسخ. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'إنتاج الإعلانات المصورة في المغرب | Hooked Agency',
      description: 'إنتاج الإعلانات المصورة في المغرب: الفكرة والسيناريو والممثلون والتصوير والمونتاج وصيغ للتلفزيون ويوتيوب وMeta وTikTok والشاشات الرقمية.',
      primaryKeyword: 'إنتاج إعلان مصور',
      secondaryKeywords: ['تصوير إعلان تجاري', 'إعلان فيديو', 'إعلانات يوتيوب', 'إنتاج إعلانات'],
    },
  },
}
