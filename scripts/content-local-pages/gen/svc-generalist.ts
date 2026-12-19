import { def } from './svc-helper'

/** Familles 2 à 4 : agence digitale, agence de communication, agence de publicité. */
export const SVC_GENERALIST = [
  def(2, 'agence-digitale', 'generalist', {
    fr: {
      slug: 'agence-digitale', h1: 'Agence digitale', kw: 'agence digitale', short: 'digitale', label: 'Stratégie digitale',
      proof: 'elle réunit le site, le référencement, les contenus, la publicité et la mesure dans un seul plan.',
      intent: 'Une agence digitale intervient sur l’ensemble des canaux en ligne : site, référencement, réseaux sociaux, publicité et données. C’est le bon choix quand plusieurs chantiers doivent avancer ensemble. Si le besoin porte sur la marque et les supports, une agence de communication convient mieux ; s’il se limite à un site, une agence web suffit.',
      scope: 'site, SEO, réseaux sociaux, publicité et mesure réunis',
      sol: [['Un audit de vos canaux en ligne', 'Nous examinons le site, la visibilité, les comptes publicitaires et les données disponibles, puis nous classons les actions selon leur effet attendu et leur effort.'], ['Une feuille de route par trimestre', 'Trois ou quatre priorités à la fois, un responsable par chantier et un point régulier pour décider de ce qui continue, change ou s’arrête.']],
      faq: [['Quelle différence entre agence digitale et agence de communication ?', 'L’agence digitale travaille les canaux en ligne et leur performance : site, référencement, publicité, données. L’agence de communication travaille d’abord la marque, le message et les supports, en ligne comme hors ligne. Les deux approches se complètent.'], ['Par quel chantier digital commencer ?', 'Par celui qui bloque les autres. Si le site ne convertit pas, inutile d’acheter du trafic ; si la mesure est absente, on l’installe d’abord. L’audit de départ sert à fixer cet ordre.'], ['Pouvez-vous travailler avec notre équipe interne ?', 'Oui. Nous pouvons prendre en charge certains canaux seulement et laisser les autres à votre équipe, avec un calendrier et des indicateurs communs.']],
    },
    en: {
      slug: 'digital-agency', h1: 'Digital agency', kw: 'digital agency', short: 'digital', label: 'Digital strategy',
      proof: 'it brings the website, search, content, advertising and measurement into a single plan.',
      intent: 'A digital agency works across all online channels: website, search, social media, advertising and data. It is the right choice when several projects must move forward together. If the need is about the brand and its materials, a communication agency fits better; if it is only a website, a web agency is enough.',
      scope: 'website, SEO, social media, advertising and measurement in one team',
      sol: [['An audit of your online channels', 'We review the website, visibility, ad accounts and available data, then rank actions by expected effect and effort.'], ['A quarterly roadmap', 'Three or four priorities at a time, one owner per project and a regular meeting to decide what continues, changes or stops.']],
      faq: [['What is the difference between a digital agency and a communication agency?', 'A digital agency works on online channels and their performance: website, search, advertising, data. A communication agency starts with the brand, the message and the materials, online and offline. The two approaches complement each other.'], ['Which digital project should we start with?', 'The one that blocks the others. If the website does not convert, buying traffic is pointless; if measurement is missing, it comes first. The initial audit sets this order.'], ['Can you work with our in-house team?', 'Yes. We can handle only some channels and leave the others to your team, with a shared calendar and shared indicators.']],
    },
    ar: {
      slug: 'وكالة-رقمية', h1: 'وكالة رقمية', kw: 'وكالة رقمية', short: 'رقمية', label: 'الاستراتيجية الرقمية',
      proof: 'تجمع الموقع وتحسين الظهور والمحتوى والإعلان والقياس في خطة واحدة.',
      intent: 'تشتغل الوكالة الرقمية على كل القنوات عبر الإنترنت: الموقع ومحركات البحث والشبكات الاجتماعية والإعلان والبيانات. هي الاختيار المناسب عندما يجب أن تتقدم عدة مشاريع معا. إذا كانت الحاجة تتعلق بالعلامة ووثائقها فوكالة التواصل أنسب، وإذا اقتصرت على موقع فوكالة ويب تكفي.',
      scope: 'الموقع ومحركات البحث والشبكات الاجتماعية والإعلان والقياس ضمن فريق واحد',
      sol: [['تدقيق قنواتكم على الإنترنت', 'نفحص الموقع والظهور والحسابات الإعلانية والبيانات المتوفرة، ثم نرتب الإجراءات حسب الأثر المنتظر والجهد المطلوب.'], ['خارطة طريق كل ثلاثة أشهر', 'ثلاث أو أربع أولويات في كل مرة، ومسؤول عن كل مشروع، واجتماع منتظم لتحديد ما يستمر وما يتغير وما يتوقف.']],
      faq: [['ما الفرق بين الوكالة الرقمية ووكالة التواصل؟', 'تشتغل الوكالة الرقمية على القنوات عبر الإنترنت وأدائها: الموقع والبحث والإعلان والبيانات. أما وكالة التواصل فتبدأ بالعلامة والرسالة والوثائق داخل الإنترنت وخارجه. المقاربتان متكاملتان.'], ['بأي مشروع رقمي نبدأ؟', 'بالمشروع الذي يعطل الباقي. إذا كان الموقع لا يحول الزوار فلا فائدة من شراء الزيارات، وإذا غاب القياس نبدأ به. يحدد التدقيق الأولي هذا الترتيب.'], ['هل يمكنكم العمل مع فريقنا الداخلي؟', 'نعم. يمكننا التكفل ببعض القنوات فقط وترك الباقي لفريقكم، مع روزنامة ومؤشرات مشتركة.']],
    },
  }),
  def(3, 'agence-de-communication', 'generalist', {
    fr: {
      slug: 'agence-de-communication', h1: 'Agence de communication', kw: 'agence de communication', short: 'de communication', label: 'Communication de marque',
      proof: 'elle prend en charge le message, l’identité, les supports et leur diffusion.',
      intent: 'Une agence de communication travaille ce que l’entreprise dit et la façon dont elle est perçue : positionnement, message, identité, supports, relations avec ses publics. La publicité achète de l’espace pour diffuser ce message ; l’agence digitale optimise les canaux en ligne qui le portent.',
      scope: 'message, identité visuelle, supports, contenus et plan de communication',
      sol: [['Une plateforme de message', 'Positionnement, promesse, preuves et ton : un document court que toute l’entreprise peut utiliser pour parler d’une seule voix.'], ['Un plan de communication chiffré', 'Publics, temps forts, canaux, supports à produire et budget par action, validés avec vous avant la première production.']],
      faq: [['Que contient un plan de communication ?', 'Les publics visés, les messages, les canaux, le calendrier, les supports à produire, le budget et les indicateurs de suivi. Il tient en quelques pages pour rester utilisable.'], ['Travaillez-vous aussi la communication interne ?', 'Oui : supports de présentation, vidéos pour les équipes, événements internes et documents d’accueil peuvent faire partie du plan.'], ['Faut-il refaire notre identité avant de communiquer ?', 'Pas forcément. Si le logo et la charte fonctionnent, nous les gardons et nous harmonisons les supports. Une refonte n’est proposée que si l’identité gêne la compréhension de l’offre.']],
    },
    en: {
      slug: 'communication-agency', h1: 'Communication agency', kw: 'communication agency', short: 'communication', label: 'Brand communication',
      proof: 'it handles the message, the identity, the materials and how they are distributed.',
      intent: 'A communication agency works on what the company says and how it is perceived: positioning, message, identity, materials and relations with its audiences. Advertising buys space to spread that message; a digital agency optimises the online channels that carry it.',
      scope: 'message, visual identity, materials, content and communication plan',
      sol: [['A message platform', 'Positioning, promise, proof and tone: a short document the whole company can use to speak with one voice.'], ['A costed communication plan', 'Audiences, key dates, channels, materials to produce and budget per action, approved with you before the first production.']],
      faq: [['What does a communication plan contain?', 'Target audiences, messages, channels, calendar, materials to produce, budget and tracking indicators. It fits in a few pages so that it stays usable.'], ['Do you also work on internal communication?', 'Yes: presentation materials, videos for teams, internal events and welcome documents can be part of the plan.'], ['Do we need a new identity before communicating?', 'Not necessarily. If the logo and guidelines work, we keep them and harmonise the materials. A redesign is only suggested when the identity makes the offer harder to understand.']],
    },
    ar: {
      slug: 'وكالة-التواصل', h1: 'وكالة تواصل', kw: 'وكالة تواصل', short: 'تواصل', label: 'تواصل العلامة',
      proof: 'تتكفل بالرسالة والهوية والوثائق وطريقة نشرها.',
      intent: 'تشتغل وكالة التواصل على ما تقوله الشركة وعلى الصورة التي تتركها: التموقع والرسالة والهوية والوثائق والعلاقة مع الجمهور. الإشهار يشتري المساحات لنشر هذه الرسالة، والوكالة الرقمية تحسن القنوات التي تحملها على الإنترنت.',
      scope: 'الرسالة والهوية البصرية والوثائق والمحتوى وخطة التواصل',
      sol: [['منصة للرسالة', 'التموقع والوعد والأدلة والنبرة: وثيقة قصيرة تستعملها الشركة كلها لتتحدث بصوت واحد.'], ['خطة تواصل بميزانية محددة', 'الجمهور والمواعيد والقنوات والوثائق المطلوبة وميزانية كل إجراء، بعد مصادقتكم وقبل أول إنتاج.']],
      faq: [['ماذا تتضمن خطة التواصل؟', 'الجمهور المستهدف والرسائل والقنوات والروزنامة والوثائق المطلوبة والميزانية ومؤشرات التتبع. لا تتجاوز بضع صفحات لتبقى سهلة الاستعمال.'], ['هل تشتغلون أيضا على التواصل الداخلي؟', 'نعم: وثائق التقديم وفيديوهات للفرق والتظاهرات الداخلية ووثائق الاستقبال يمكن أن تكون ضمن الخطة.'], ['هل يجب تغيير هويتنا قبل التواصل؟', 'ليس بالضرورة. إذا كان الشعار والميثاق يؤديان دورهما نحتفظ بهما ونوحد الوثائق. لا نقترح التغيير إلا إذا كانت الهوية تعيق فهم العرض.']],
    },
  }),
  def(4, 'publicite-digitale', 'generalist', {
    fr: {
      slug: 'agence-publicite', h1: 'Agence de publicité', kw: 'agence de publicité', short: 'de publicité', label: 'Publicité',
      proof: 'elle conçoit le concept, produit les créations et gère leur diffusion.',
      intent: 'Une agence de publicité conçoit des campagnes : un concept, des créations et un plan de diffusion sur plusieurs supports. Elle se distingue du media buying, centré sur l’achat et la négociation des espaces, et des agences spécialisées sur une seule plateforme comme Google Ads ou Meta Ads.',
      scope: 'concept, créations, plan média et campagnes multi-supports',
      sol: [['Un concept décliné sur tous les formats', 'Une idée centrale, puis des versions vidéo, image, texte et affichage pensées pour chaque support au lieu d’un visuel unique redimensionné.'], ['Des tests avant de monter le budget', 'Plusieurs messages et visuels sont testés avec un budget limité ; seuls ceux qui atteignent l’objectif fixé reçoivent davantage.']],
      faq: [['Quelle différence entre agence de publicité et media buying ?', 'L’agence de publicité crée la campagne : idée, messages, visuels, plan. Le media buying achète et optimise les espaces où elle passe. Nous pouvons assurer les deux ou seulement l’un des deux.'], ['Gérez-vous l’affichage et la radio ?', 'Nous concevons les créations et le plan ; l’achat d’affichage ou de radio se fait auprès des régies concernées, avec leurs tarifs présentés séparément de nos honoraires.'], ['Qui possède les créations de la campagne ?', 'Les conditions de cession sont écrites dans le devis : fichiers remis, supports et durée d’utilisation, y compris pour les voix, musiques et modèles.']],
    },
    en: {
      slug: 'advertising-agency', h1: 'Advertising agency', kw: 'advertising agency', short: 'advertising', label: 'Advertising',
      proof: 'it develops the concept, produces the creative work and manages distribution.',
      intent: 'An advertising agency designs campaigns: a concept, creative work and a distribution plan across several media. It differs from media buying, which focuses on purchasing and negotiating space, and from agencies specialised in one platform such as Google Ads or Meta Ads.',
      scope: 'concept, creative work, media plan and multi-channel campaigns',
      sol: [['One concept adapted to every format', 'A central idea, then video, image, text and billboard versions designed for each medium instead of one resized visual.'], ['Tests before raising the budget', 'Several messages and visuals are tested on a limited budget; only those that reach the set objective receive more.']],
      faq: [['What is the difference between an advertising agency and media buying?', 'The advertising agency creates the campaign: idea, messages, visuals, plan. Media buying purchases and optimises the space where it runs. We can do both or only one of them.'], ['Do you handle billboards and radio?', 'We design the creative work and the plan; billboard or radio space is bought from the relevant media owners, with their rates shown separately from our fees.'], ['Who owns the campaign creative?', 'Transfer terms are written in the quote: files delivered, media and duration of use, including voices, music and models.']],
    },
    ar: {
      slug: 'وكالة-اشهار', h1: 'وكالة إشهار', kw: 'وكالة إشهار', short: 'إشهار', label: 'الإشهار',
      proof: 'تصمم الفكرة وتنتج الإبداعات وتدبر نشرها.',
      intent: 'تصمم وكالة الإشهار الحملات: فكرة وإبداعات وخطة نشر على عدة وسائط. تختلف عن شراء المساحات الذي يركز على الاقتناء والتفاوض، وعن الوكالات المتخصصة في منصة واحدة مثل إعلانات جوجل أو ميتا.',
      scope: 'الفكرة والإبداعات والخطة الإعلامية وحملات متعددة الوسائط',
      sol: [['فكرة واحدة لكل الأشكال', 'فكرة مركزية ثم نسخ للفيديو والصورة والنص واللوحات مصممة لكل وسيط بدل تصميم واحد يغير حجمه.'], ['اختبارات قبل رفع الميزانية', 'نختبر عدة رسائل وتصاميم بميزانية محدودة، ولا تحصل على المزيد إلا التي تبلغ الهدف المحدد.']],
      faq: [['ما الفرق بين وكالة الإشهار وشراء المساحات؟', 'وكالة الإشهار تبتكر الحملة: الفكرة والرسائل والتصاميم والخطة. أما شراء المساحات فيقتني أماكن النشر ويحسنها. يمكننا القيام بالاثنين أو بواحد منهما.'], ['هل تتكفلون باللوحات والراديو؟', 'نصمم الإبداعات والخطة، أما اقتناء اللوحات أو الراديو فيتم لدى الجهات المعنية مع عرض أسعارها منفصلة عن أتعابنا.'], ['من يملك إبداعات الحملة؟', 'تكتب شروط التفويت في عرض السعر: الملفات المسلمة والوسائط ومدة الاستعمال، بما في ذلك الأصوات والموسيقى والعارضون.']],
    },
  }),
]
