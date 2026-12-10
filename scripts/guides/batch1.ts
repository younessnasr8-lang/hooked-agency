import type { Guide } from './types'

/** Lot 1 : site web, logo, boutique en ligne, Shopify. */
export const BATCH1: Guide[] = [
  {
    key: 'site-web',
    opps: [17, 170],
    category: 'web',
    services: [105],
    tools: ['serp-preview', 'local-schema', 'whatsapp-link', 'conversion-rate'],
    kp: '(cr[ée]+r|création|faire).*(site web|site internet)|انشاء موقع|إنشاء موقع|create (a )?website',
    sources: [
      {
        title: 'Google Search Central — Guide de démarrage SEO',
        url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
      },
      { title: 'web.dev — Core Web Vitals', url: 'https://web.dev/articles/vitals' },
      {
        title:
          'CNDP — Commission nationale de contrôle de la protection des données à caractère personnel',
        url: 'https://www.cndp.ma/',
      },
      {
        title: 'W3C — Règles WCAG pour l’accessibilité',
        url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
      },
    ],
    loc: {
      fr: {
        title: 'Créer un site web au Maroc : étapes, choix techniques et erreurs à éviter',
        slug: 'creer-site-web-maroc-guide',
        keyword: 'créer un site web',
        seoTitle: 'Créer un site web au Maroc : le guide étape par étape',
        seoDescription:
          'Objectifs, arborescence, nom de domaine .ma, CMS, contenus, SEO, loi 09-08 et mesure : toutes les étapes pour créer un site web qui génère des demandes.',
        excerpt:
          'Un site web d’entreprise n’est pas une plaquette en ligne : c’est un outil de vente. Voici les étapes, les choix techniques et les obligations à connaître avant de lancer le vôtre au Maroc.',
        body: `
Créer un site web au Maroc demande huit décisions dans cet ordre : l’objectif commercial, les pages nécessaires, le nom de domaine, la technologie, les contenus, le référencement, la conformité (loi 09-08) et la mesure. Commencer par le design ou par l’outil est l’erreur la plus fréquente : elle produit de beaux sites qui ne génèrent aucune demande.

## 1. Définir l’objectif du site avant tout

Un site vitrine pour une clinique, un site de réservation pour un riad et un site de génération de leads pour un fabricant industriel n’ont ni la même structure ni les mêmes priorités. Écrivez en une phrase ce que le site doit produire : appels, formulaires, messages WhatsApp, réservations ou ventes. Cette phrase guide tous les choix suivants.

- **Action principale** : l’action que vous voulez voir le plus souvent (ex. « demander un devis »).
- **Actions secondaires** : appel, WhatsApp, téléchargement d’une brochure.
- **Indicateur** : nombre de demandes qualifiées par mois, pas le nombre de visites.

## 2. Construire l’arborescence à partir des recherches réelles

Listez les services que vous vendez et les villes où vous intervenez, puis vérifiez dans Google Keyword Planner ce que vos clients tapent réellement. Une page par service important vaut mieux qu’une page « Nos services » fourre-tout : chaque page peut alors répondre à une intention précise et être trouvée sur Google.

Une arborescence type pour une PME de services : accueil, une page par service, une page par ville **uniquement si vous avez un contenu local réel**, réalisations, à propos, contact, pages légales.

## 3. Choisir le nom de domaine

Le .ma rassure une clientèle marocaine ; le .com convient si vous visez aussi l’international. Réservez les deux si possible et redirigez l’un vers l’autre. Le domaine doit être enregistré **au nom de votre entreprise**, jamais au nom du prestataire.

## 4. Choisir la technologie selon l’usage, pas selon la mode

- **WordPress** : adapté à la majorité des sites vitrines et blogs, grand écosystème, mais demande des mises à jour régulières.
- **Shopify ou WooCommerce** : pour vendre en ligne (voir notre guide boutique en ligne).
- **Développement sur mesure (ex. Next.js avec un CMS headless)** : pour des besoins spécifiques de performance, de multilingue ou d’intégrations.

Quelle que soit la solution, exigez un accès administrateur, des sauvegardes automatiques et la propriété du code ou des contenus.

## 5. Rédiger des contenus qui vendent

Chaque page doit répondre à trois questions du visiteur : est-ce pour moi, pourquoi vous, que faire maintenant. Placez une réponse directe dès le premier paragraphe, des preuves **vérifiables** (projets, avis réels, certifications réelles) et un appel à l’action visible sur mobile. Au Maroc, prévoyez au minimum le français, et l’arabe ou l’anglais selon votre clientèle.

## 6. Préparer le référencement dès la conception

- Un title et une meta description uniques par page (testez-les avec notre simulateur).
- Un seul H1 par page, contenant le sujet principal.
- Des liens internes réels entre services, villes et guides.
- Des données structurées (Organization, LocalBusiness, FAQ).
- Un site rapide sur mobile : les Core Web Vitals de Google mesurent le chargement, la réactivité et la stabilité visuelle.

## 7. Respecter la loi 09-08 et les obligations légales

Dès que le site collecte des données personnelles (formulaire de contact, newsletter, cookies de mesure), la loi 09-08 s’applique. Il faut informer les personnes, recueillir le consentement quand il est requis et effectuer les formalités auprès de la CNDP. Ajoutez des mentions légales complètes (raison sociale, RC, ICE, adresse) et une politique de confidentialité. Faites valider ces textes par un juriste.

## 8. Mesurer dès le premier jour

Installez Google Analytics 4 et Google Tag Manager avec un bandeau de consentement, suivez les formulaires, les clics sur le téléphone et sur WhatsApp, et reliez le site à Google Search Console. Sans mesure, impossible de savoir quelles pages apportent des clients.

## Exemple pratique

Un cabinet dentaire à Rabat veut plus de rendez-vous. Objectif : demandes de rendez-vous et appels. Pages : accueil, une page par soin (implants, orthodontie, blanchiment), équipe, tarifs indicatifs « sur consultation », contact avec carte et horaires. Chaque page de soin répond aux questions posées en consultation, propose un bouton d’appel et un lien WhatsApp préremplis, et la fiche Google Business Profile renvoie vers la bonne page.

## Erreurs fréquentes à éviter

- Commencer par la maquette sans objectif ni arborescence.
- Laisser le domaine ou l’hébergement au nom du prestataire.
- Copier des textes d’autres sites : contenu dupliqué et risque juridique.
- Publier des pages villes identiques avec seulement le nom de la ville changé.
- Oublier la version mobile, utilisée par la majorité des visiteurs.
- Mettre en ligne sans suivi des conversions.
`,
        faqs: [
          {
            question: 'Combien de temps faut-il pour créer un site web professionnel ?',
            answer:
              'Pour un site vitrine de 8 à 15 pages, comptez généralement quelques semaines entre le cadrage et la mise en ligne. Le délai dépend surtout de la disponibilité des contenus (textes, photos, validations), plus que du développement lui-même.',
          },
          {
            question: 'Faut-il un nom de domaine en .ma pour être visible au Maroc ?',
            answer:
              'Ce n’est pas obligatoire pour être visible sur Google au Maroc, mais un .ma inspire confiance à une clientèle locale. L’essentiel est que le domaine soit enregistré au nom de votre entreprise.',
          },
          {
            question: 'Un site WordPress est-il suffisant pour une PME ?',
            answer:
              'Oui, dans la plupart des cas, à condition d’être bien configuré, maintenu à jour et rapide. Un développement sur mesure se justifie pour des besoins spécifiques : multilingue avancé, intégrations, très fortes exigences de performance.',
          },
        ],
      },
      en: {
        title: 'Building a website in Morocco: steps, technical choices and mistakes to avoid',
        slug: 'build-website-morocco-guide',
        keyword: 'create a website',
        seoTitle: 'Building a website in Morocco: a step-by-step guide',
        seoDescription:
          'Goals, site structure, .ma domain, CMS, content, SEO, Law 09-08 and tracking: every step to build a website that generates enquiries in Morocco.',
        excerpt:
          'A business website is not an online brochure: it is a sales tool. Here are the steps, technical choices and obligations to know before launching yours in Morocco.',
        body: `
Building a website in Morocco means making eight decisions in this order: the business goal, the pages you need, the domain name, the technology, the content, search optimisation, compliance (Law 09-08) and tracking. Starting with design or with the tool is the most common mistake: it produces good-looking sites that generate no enquiries.

## 1. Set the website’s goal first

A brochure site for a clinic, a booking site for a riad and a lead-generation site for a manufacturer have neither the same structure nor the same priorities. Write in one sentence what the site must produce: calls, forms, WhatsApp messages, bookings or sales. That sentence drives every later decision.

- **Primary action**: the one you want most often (e.g. “request a quote”).
- **Secondary actions**: call, WhatsApp, brochure download.
- **KPI**: qualified enquiries per month, not visits.

## 2. Build the structure from real searches

List the services you sell and the cities you serve, then check in Google Keyword Planner what customers actually type. One page per key service beats a catch-all “Our services” page: each page can match a specific intent and be found on Google.

A typical structure for a service SME: home, one page per service, one page per city **only if you have genuine local content**, projects, about, contact, legal pages.

## 3. Choose the domain name

A .ma domain reassures Moroccan customers; a .com suits international ambitions. Register both if you can and redirect one to the other. The domain must be registered **in your company’s name**, never the provider’s.

## 4. Pick technology for the use case, not the trend

- **WordPress**: fits most brochure sites and blogs, large ecosystem, needs regular updates.
- **Shopify or WooCommerce**: to sell online (see our online store guide).
- **Custom build (e.g. Next.js with a headless CMS)**: for specific performance, multilingual or integration needs.

Whatever you choose, insist on admin access, automatic backups and ownership of the code or content.

## 5. Write content that sells

Each page must answer three visitor questions: is this for me, why you, what do I do now. Give a direct answer in the first paragraph, **verifiable** proof (projects, real reviews, real certifications) and a call to action that is visible on mobile. In Morocco, plan at least French, plus Arabic or English depending on your customers.

## 6. Plan SEO from the design stage

- A unique title and meta description per page (test them with our preview tool).
- One H1 per page containing the main topic.
- Real internal links between services, cities and guides.
- Structured data (Organization, LocalBusiness, FAQ).
- A fast mobile site: Google’s Core Web Vitals measure loading, responsiveness and visual stability.

## 7. Comply with Law 09-08 and legal requirements

As soon as the site collects personal data (contact form, newsletter, analytics cookies), Moroccan Law 09-08 applies. You must inform people, collect consent where required and complete the formalities with the CNDP. Add a full legal notice (company name, RC, ICE, address) and a privacy policy, and have them reviewed by a lawyer.

## 8. Measure from day one

Install Google Analytics 4 and Google Tag Manager with a consent banner, track forms, phone and WhatsApp clicks, and connect the site to Google Search Console. Without tracking you cannot know which pages bring customers.

## Practical example

A dental practice in Rabat wants more appointments. Goal: appointment requests and calls. Pages: home, one page per treatment (implants, orthodontics, whitening), team, indicative prices “on consultation”, contact with map and hours. Each treatment page answers questions patients ask, offers a call button and a pre-filled WhatsApp link, and the Google Business Profile links to the right page.

## Common mistakes

- Starting with mock-ups without a goal or structure.
- Leaving the domain or hosting in the provider’s name.
- Copying text from other sites: duplicate content and legal risk.
- Publishing identical city pages with only the city name changed.
- Neglecting mobile, used by most visitors.
- Going live without conversion tracking.
`,
        faqs: [
          {
            question: 'How long does it take to build a professional website?',
            answer:
              'For an 8–15 page brochure site, allow a few weeks from scoping to launch. The timeline depends mostly on content availability (copy, photos, approvals) rather than development itself.',
          },
          {
            question: 'Do I need a .ma domain to be visible in Morocco?',
            answer:
              'It is not required to rank on Google in Morocco, but a .ma domain builds trust with local customers. What matters most is that the domain is registered in your company’s name.',
          },
          {
            question: 'Is WordPress enough for an SME?',
            answer:
              'Yes in most cases, provided it is well configured, kept up to date and fast. A custom build is justified for specific needs such as advanced multilingual set-ups, integrations or very high performance requirements.',
          },
        ],
      },
      ar: {
        title: 'إنشاء موقع إلكتروني في المغرب: الخطوات والاختيارات التقنية',
        slug: 'انشاء-موقع-الكتروني-المغرب',
        keyword: 'انشاء موقع الكتروني',
        seoTitle: 'إنشاء موقع إلكتروني في المغرب: دليل خطوة بخطوة',
        seoDescription:
          'الهدف وبنية الصفحات واسم النطاق .ma ونظام الإدارة والمحتوى وSEO والقانون 09-08 والقياس: كل خطوات إنشاء موقع يجلب طلبات حقيقية في المغرب.',
        excerpt:
          'موقع الشركة ليس كتيبا على الإنترنت، بل أداة بيع. إليك الخطوات والاختيارات التقنية والالتزامات التي يجب معرفتها قبل إطلاق موقعك في المغرب.',
        body: `
يتطلب إنشاء موقع إلكتروني في المغرب ثمانية قرارات بهذا الترتيب: الهدف التجاري، والصفحات اللازمة، واسم النطاق، والتقنية، والمحتوى، وتحسين محركات البحث، والامتثال للقانون 09-08، ثم القياس. البدء بالتصميم أو بالأداة هو الخطأ الأكثر شيوعا، لأنه ينتج مواقع جميلة لا تجلب أي طلب.

## 1. حدد هدف الموقع أولا

موقع تعريفي لعيادة، وموقع حجز لرياض، وموقع لتوليد العملاء لمصنع، لا تتشابه في البنية ولا في الأولويات. اكتب في جملة واحدة ما يجب أن يحققه الموقع: مكالمات أو نماذج أو رسائل واتساب أو حجوزات أو مبيعات. هذه الجملة توجه كل القرارات اللاحقة.

- **الإجراء الرئيسي**: ما تريد أن يقوم به الزائر أكثر من غيره (مثلا «طلب عرض سعر»).
- **الإجراءات الثانوية**: الاتصال أو واتساب أو تحميل كتيب.
- **المؤشر**: عدد الطلبات المؤهلة شهريا وليس عدد الزيارات.

## 2. ابن بنية الصفحات انطلاقا من عمليات البحث الحقيقية

اكتب لائحة بالخدمات التي تبيعها والمدن التي تعمل فيها، ثم تحقق في Google Keyword Planner مما يكتبه عملاؤك فعلا. صفحة لكل خدمة مهمة أفضل من صفحة «خدماتنا» عامة، لأن كل صفحة تجيب عندها عن نية بحث محددة.

بنية نموذجية لمقاولة خدماتية: الرئيسية، صفحة لكل خدمة، صفحة لكل مدينة **فقط إذا كان لديك محتوى محلي حقيقي**، الإنجازات، من نحن، الاتصال، الصفحات القانونية.

## 3. اختر اسم النطاق

يطمئن نطاق .ma العملاء المغاربة، ويناسب .com الطموح الدولي. احجز الاثنين إن أمكن ووجّه أحدهما إلى الآخر. يجب أن يُسجَّل النطاق **باسم شركتك** وليس باسم مقدم الخدمة.

## 4. اختر التقنية حسب الاستعمال لا حسب الموضة

- **WordPress**: يناسب أغلب المواقع التعريفية والمدونات، لكنه يحتاج إلى تحديثات منتظمة.
- **Shopify أو WooCommerce**: للبيع عبر الإنترنت (انظر دليل المتجر الإلكتروني).
- **تطوير مخصص (مثل Next.js مع نظام إدارة محتوى منفصل)**: لاحتياجات خاصة في الأداء أو تعدد اللغات أو الربط مع أنظمة أخرى.

مهما كان الحل، اطلب صلاحية المدير ونسخا احتياطية تلقائية وملكية الشفرة أو المحتوى.

## 5. اكتب محتوى يبيع

يجب أن تجيب كل صفحة عن ثلاثة أسئلة: هل هذا يعنيني، لماذا أنتم، ماذا أفعل الآن. ضع إجابة مباشرة في الفقرة الأولى، وأدلة **قابلة للتحقق** (مشاريع وتقييمات وشهادات حقيقية)، ودعوة واضحة للعمل على الهاتف. في المغرب، خطط للفرنسية على الأقل، ثم العربية أو الإنجليزية حسب عملائك.

## 6. حضّر SEO منذ التصميم

- عنوان ووصف فريدان لكل صفحة (جربهما في أداة المعاينة).
- عنوان H1 واحد في كل صفحة يتضمن الموضوع الرئيسي.
- روابط داخلية حقيقية بين الخدمات والمدن والأدلة.
- بيانات منظمة (Organization وLocalBusiness وFAQ).
- موقع سريع على الهاتف: مؤشرات Core Web Vitals من Google تقيس التحميل والاستجابة والثبات البصري.

## 7. احترم القانون 09-08 والالتزامات القانونية

بمجرد أن يجمع الموقع معطيات شخصية (نموذج اتصال، نشرة إخبارية، ملفات ارتباط للقياس) يطبق القانون 09-08. يجب إخبار الأشخاص وجمع موافقتهم عند الاقتضاء والقيام بالإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP). أضف إشعارا قانونيا كاملا (الاسم التجاري والسجل التجاري والتعريف الموحد والعنوان) وسياسة خصوصية، واعرضهما على مختص قانوني.

## 8. قِس منذ اليوم الأول

ثبّت Google Analytics 4 وGoogle Tag Manager مع شريط موافقة، وتتبّع النماذج ونقرات الهاتف وواتساب، واربط الموقع بـ Google Search Console. بدون قياس لا يمكنك معرفة الصفحات التي تجلب العملاء.

## مثال عملي

عيادة أسنان في الرباط تريد مواعيد أكثر. الهدف: طلبات المواعيد والمكالمات. الصفحات: الرئيسية، صفحة لكل علاج (الزرع، التقويم، التبييض)، الفريق، أسعار «حسب الاستشارة»، الاتصال مع الخريطة والمواعيد. تجيب كل صفحة علاج عن أسئلة المرضى، وتعرض زر اتصال ورابط واتساب جاهزا، ويوجه ملف Google Business Profile إلى الصفحة المناسبة.

## أخطاء شائعة يجب تجنبها

- البدء بالتصميم دون هدف أو بنية.
- ترك النطاق أو الاستضافة باسم مقدم الخدمة.
- نسخ نصوص من مواقع أخرى: محتوى مكرر ومخاطر قانونية.
- نشر صفحات مدن متطابقة مع تغيير اسم المدينة فقط.
- إهمال نسخة الهاتف التي يستعملها أغلب الزوار.
- الإطلاق دون تتبع التحويلات.
`,
        faqs: [
          {
            question: 'كم يستغرق إنشاء موقع إلكتروني احترافي؟',
            answer:
              'بالنسبة لموقع تعريفي من 8 إلى 15 صفحة، احسب عادة بضعة أسابيع بين التحضير والإطلاق. تتوقف المدة أساسا على جاهزية المحتوى (النصوص والصور والموافقات) أكثر من التطوير نفسه.',
          },
          {
            question: 'هل يلزم نطاق .ma للظهور في المغرب؟',
            answer:
              'ليس شرطا للظهور على Google في المغرب، لكنه يعزز ثقة العملاء المحليين. الأهم أن يكون النطاق مسجلا باسم شركتك.',
          },
          {
            question: 'هل يكفي موقع WordPress لمقاولة صغيرة أو متوسطة؟',
            answer:
              'نعم في أغلب الحالات، شرط أن يكون مضبوطا جيدا ومحدثا وسريعا. يبرَّر التطوير المخصص باحتياجات خاصة مثل تعدد اللغات المتقدم أو الربط بأنظمة أخرى أو متطلبات أداء عالية.',
          },
        ],
      },
    },
  },
  {
    key: 'logo',
    opps: [23, 167],
    category: 'branding',
    services: [113],
    tools: ['geo-checklist'],
    kp: 'logo|شعار',
    sources: [
      {
        title: 'OMPIC — Office marocain de la propriété industrielle et commerciale',
        url: 'https://www.ompic.ma/',
      },
      {
        title: 'W3C — Accessibilité : contraste des couleurs (WCAG)',
        url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
      },
      {
        title: 'Google Business Profile — Aide (logo et photos)',
        url: 'https://support.google.com/business/',
      },
    ],
    loc: {
      fr: {
        title: 'Créer un logo professionnel : méthode, formats et pièges à éviter',
        slug: 'creer-logo-professionnel-guide',
        keyword: 'créer un logo',
        seoTitle: 'Créer un logo professionnel : méthode et formats',
        seoDescription:
          'Brief, recherche, déclinaisons, formats vectoriels, dépôt de marque à l’OMPIC : la méthode complète pour créer un logo professionnel qui dure.',
        excerpt:
          'Un logo réussi est lisible en 16 pixels comme sur une façade, cohérent avec votre positionnement et juridiquement protégeable. Voici la méthode pas à pas.',
        body: `
Créer un logo professionnel, c’est concevoir un signe simple, reconnaissable et protégeable qui fonctionne partout : favicon, photo de profil, enseigne, facture, vidéo. La démarche suit cinq étapes — brief, recherche, conception, déclinaisons, protection — et se juge sur l’usage réel, pas sur un seul visuel de présentation.

## 1. Rédiger le brief

Le logo traduit un positionnement ; sans brief, il reflète les goûts du moment. Un bon brief tient sur une page :

- **Activité et promesse** : ce que vous vendez et ce qui vous distingue.
- **Cibles** : particuliers, entreprises, touristes, langue principale.
- **Personnalité** : trois adjectifs (ex. sérieux, chaleureux, moderne).
- **Contraintes** : nom long, usage en arabe et en latin, impression en une couleur.
- **Concurrents** : leurs codes visuels, pour s’en démarquer plutôt que les copier.

## 2. Rechercher avant de dessiner

Analysez les logos de votre secteur au Maroc et à l’étranger. Si tous les acteurs immobiliers utilisent une maison bleue, c’est précisément ce qu’il faut éviter. Vérifiez aussi dans la base de l’OMPIC qu’aucune marque proche n’est déjà déposée dans vos classes d’activité.

## 3. Choisir le type de logo

- **Logotype** (le nom stylisé) : idéal quand le nom est court et distinctif.
- **Symbole + nom** : utile pour une reconnaissance rapide sur les réseaux sociaux.
- **Monogramme** (initiales) : pour les noms longs, à condition d’être expliqué par le nom ailleurs.
- **Emblème** : le nom intégré dans une forme ; élégant mais souvent peu lisible en petit.

Pour un public marocain, testez tôt la cohabitation entre une version en caractères latins et une version arabe : les deux doivent avoir le même poids visuel.

## 4. Concevoir pour la lisibilité

- Testez le logo à 16 et 32 pixels : s’il devient une tache, simplifiez.
- Vérifiez la version en une seule couleur (noir, blanc) avant d’ajouter des dégradés.
- Assurez un contraste suffisant avec les fonds sur lesquels il apparaîtra.
- Limitez-vous à une ou deux typographies, sous licence commerciale.

## 5. Livrer toutes les déclinaisons

Un logo professionnel est livré avec un kit, pas un fichier unique :

- Formats vectoriels (SVG, PDF ou AI) pour l’impression et les grands formats.
- PNG transparents en plusieurs tailles, favicon, avatar carré pour les réseaux.
- Versions couleur, monochrome et négative (sur fond sombre).
- Codes couleurs (HEX, RVB, CMJN) et zone de protection minimale.
- Une charte simple : usages autorisés et interdits.

## 6. Protéger la marque

Le logo et le nom peuvent être déposés comme marque auprès de l’OMPIC, dans les classes correspondant à vos produits et services. Exigez par écrit la **cession des droits d’auteur** du créateur vers votre entreprise : sans elle, vous ne détenez pas pleinement les droits sur votre propre logo.

## Exemple pratique

Une agence de voyages à Marrakech s’appelle « Atlas Horizons ». Le brief vise des touristes européens et une clientèle marocaine. Choix : un logotype lisible en latin, accompagné d’une version arabe équilibrée, un symbole simple évoquant une ligne d’horizon, utilisable seul comme avatar. Tests réalisés : favicon, autocollant de véhicule, en-tête de devis, story Instagram. Dépôt OMPIC dans la classe des services de voyages après vérification d’antériorité.

## Pièges à éviter

- Utiliser une image de banque d’images ou un générateur sans droits exclusifs.
- Multiplier les détails qui disparaissent en petit.
- Recevoir seulement un JPG : sans fichier vectoriel, chaque impression coûtera cher.
- Changer de logo tous les ans : la reconnaissance se construit avec la constance.
- Oublier de mettre à jour le logo sur la fiche Google Business Profile et les réseaux.
`,
        faqs: [
          {
            question: 'Peut-on créer un logo gratuitement en ligne ?',
            answer:
              'Les générateurs en ligne permettent de tester des idées, mais les symboles qu’ils proposent ne sont pas exclusifs et peuvent être utilisés par d’autres entreprises, ce qui complique le dépôt de marque. Pour un usage durable, préférez une création originale avec cession des droits.',
          },
          {
            question: 'Quels fichiers doit-on recevoir pour un logo ?',
            answer:
              'Au minimum : un fichier vectoriel (SVG ou PDF), des PNG transparents, les versions couleur, monochrome et négative, et les codes couleurs. Sans fichier vectoriel, l’impression grand format est difficile.',
          },
          {
            question: 'Faut-il déposer son logo au Maroc ?',
            answer:
              'Ce n’est pas obligatoire, mais le dépôt de marque auprès de l’OMPIC est le moyen de protéger votre nom et votre logo contre une utilisation par un tiers dans votre domaine d’activité.',
          },
        ],
      },
      en: {
        title: 'Designing a professional logo: method, file formats and pitfalls',
        slug: 'design-professional-logo-guide',
        keyword: 'create a logo',
        seoTitle: 'Designing a professional logo: method and file formats',
        seoDescription:
          'Brief, research, variations, vector formats and trademark filing with OMPIC: the complete method to design a professional logo that lasts.',
        excerpt:
          'A good logo reads at 16 pixels as well as on a shopfront, matches your positioning and can be legally protected. Here is the step-by-step method.',
        body: `
Designing a professional logo means creating a simple, recognisable, protectable mark that works everywhere: favicon, profile picture, signage, invoices, video. The process has five steps — brief, research, design, variations, protection — and is judged on real use, not on one presentation mock-up.

## 1. Write the brief

A logo expresses a positioning; without a brief it reflects passing tastes. A good brief fits on one page:

- **Business and promise**: what you sell and what makes you different.
- **Audiences**: consumers, businesses, tourists, main language.
- **Personality**: three adjectives (e.g. serious, warm, modern).
- **Constraints**: long name, Arabic and Latin use, one-colour printing.
- **Competitors**: their visual codes, to stand apart rather than copy.

## 2. Research before drawing

Review logos in your industry, in Morocco and abroad. If every real-estate player uses a blue house, that is exactly what to avoid. Also check the OMPIC database to make sure no similar trademark is already registered in your classes.

## 3. Choose the logo type

- **Wordmark** (stylised name): ideal for short, distinctive names.
- **Symbol + name**: helps quick recognition on social media.
- **Monogram** (initials): for long names, as long as the full name appears elsewhere.
- **Emblem**: the name inside a shape; elegant but often hard to read when small.

For Moroccan audiences, test early how a Latin version and an Arabic version sit together: both should carry the same visual weight.

## 4. Design for legibility

- Test the logo at 16 and 32 pixels: if it turns into a blob, simplify.
- Check the one-colour version (black, white) before adding gradients.
- Ensure enough contrast with the backgrounds it will appear on.
- Stick to one or two typefaces with a commercial licence.

## 5. Deliver every variation

A professional logo comes as a kit, not a single file:

- Vector formats (SVG, PDF or AI) for print and large formats.
- Transparent PNGs in several sizes, favicon, square avatar for social media.
- Colour, monochrome and reversed (dark background) versions.
- Colour codes (HEX, RGB, CMYK) and minimum clear space.
- Simple guidelines: allowed and forbidden uses.

## 6. Protect the brand

The logo and name can be registered as a trademark with OMPIC, in the classes covering your products and services. Get a written **assignment of copyright** from the designer to your company: without it you do not fully own your own logo.

## Practical example

A travel agency in Marrakesh is called “Atlas Horizons”. The brief targets European tourists and Moroccan customers. Choices: a wordmark legible in Latin script with a balanced Arabic version, and a simple horizon-line symbol usable alone as an avatar. Tests: favicon, vehicle sticker, quote header, Instagram story. OMPIC filing in the travel-services class after a prior-rights search.

## Pitfalls

- Using stock imagery or a generator without exclusive rights.
- Adding details that disappear at small sizes.
- Receiving only a JPG: without a vector file, every print job costs more.
- Changing logo every year: recognition is built through consistency.
- Forgetting to update the logo on your Google Business Profile and social accounts.
`,
        faqs: [
          {
            question: 'Can I create a logo for free online?',
            answer:
              'Online generators are fine for testing ideas, but their symbols are not exclusive and may be used by other businesses, which complicates trademark registration. For lasting use, prefer an original design with an assignment of rights.',
          },
          {
            question: 'Which files should I receive for a logo?',
            answer:
              'At least a vector file (SVG or PDF), transparent PNGs, colour, monochrome and reversed versions, and the colour codes. Without a vector file, large-format printing is difficult.',
          },
          {
            question: 'Should I register my logo in Morocco?',
            answer:
              'It is not mandatory, but registering a trademark with OMPIC is how you protect your name and logo against use by a third party in your field.',
          },
        ],
      },
      ar: {
        title: 'إنشاء شعار شركة: المنهجية والصيغ والأخطاء الشائعة',
        slug: 'انشاء-شعار-شركة-دليل',
        keyword: 'انشاء شعار شركة',
        seoTitle: 'إنشاء شعار شركة احترافي: المنهجية والصيغ',
        seoDescription:
          'الملخص والبحث والنسخ المختلفة والصيغ المتجهة وتسجيل العلامة لدى OMPIC: المنهجية الكاملة لإنشاء شعار احترافي يدوم.',
        excerpt:
          'الشعار الناجح يُقرأ بحجم 16 بكسل كما يُقرأ على واجهة المحل، ويعبر عن تموقعك ويمكن حمايته قانونيا. إليك المنهجية خطوة بخطوة.',
        body: `
إنشاء شعار احترافي يعني تصميم علامة بسيطة وسهلة التعرف وقابلة للحماية، تعمل في كل مكان: أيقونة الموقع وصورة الحساب واللافتة والفاتورة والفيديو. تمر العملية بخمس مراحل — الملخص والبحث والتصميم والنسخ والحماية — ويُحكم عليها بالاستعمال الفعلي لا بصورة عرض واحدة.

## 1. اكتب ملخص المشروع

الشعار يعبر عن تموقع، وبدون ملخص يعكس أذواق اللحظة فقط. الملخص الجيد يكفيه صفحة واحدة:

- **النشاط والوعد**: ما تبيعه وما يميزك.
- **الجمهور**: أفراد أو شركات أو سياح، واللغة الرئيسية.
- **الشخصية**: ثلاث صفات (مثلا جاد ودافئ وعصري).
- **القيود**: اسم طويل، استعمال بالعربية والحروف اللاتينية، طباعة بلون واحد.
- **المنافسون**: رموزهم البصرية، للتميز عنها لا لتقليدها.

## 2. ابحث قبل أن ترسم

حلل شعارات قطاعك في المغرب والخارج. إذا كان كل الفاعلين العقاريين يستعملون منزلا أزرق، فهذا بالضبط ما يجب تجنبه. وتحقق في قاعدة بيانات المكتب المغربي للملكية الصناعية والتجارية (OMPIC) من عدم وجود علامة مشابهة مسجلة في أصناف نشاطك.

## 3. اختر نوع الشعار

- **شعار نصي**: الاسم بتصميم خاص، مثالي للأسماء القصيرة والمميزة.
- **رمز مع الاسم**: يسهل التعرف السريع على وسائل التواصل.
- **حروف أولى**: للأسماء الطويلة، شرط أن يظهر الاسم الكامل في أماكن أخرى.
- **شعار داخل شكل**: أنيق لكنه غالبا صعب القراءة بحجم صغير.

بالنسبة للجمهور المغربي، اختبر مبكرا تعايش النسخة بالحروف اللاتينية مع النسخة العربية، بحيث يكون لهما نفس الثقل البصري.

## 4. صمم من أجل الوضوح

- اختبر الشعار بحجم 16 و32 بكسل، وإذا أصبح بقعة فبسّطه.
- تحقق من النسخة بلون واحد (أسود وأبيض) قبل إضافة التدرجات.
- احرص على تباين كاف مع الخلفيات التي سيظهر عليها.
- اكتف بخط أو خطين برخصة تجارية.

## 5. استلم كل النسخ

الشعار الاحترافي يُسلَّم كمجموعة ملفات وليس ملفا واحدا:

- صيغ متجهة (SVG أو PDF أو AI) للطباعة والأحجام الكبيرة.
- ملفات PNG شفافة بعدة أحجام، وأيقونة للموقع، وصورة مربعة لوسائل التواصل.
- نسخ ملونة وأحادية اللون وعكسية للخلفيات الداكنة.
- رموز الألوان (HEX وRGB وCMYK) والمسافة الدنيا المحيطة.
- دليل بسيط للاستعمالات المسموحة والممنوعة.

## 6. احمِ علامتك

يمكن تسجيل الشعار والاسم كعلامة تجارية لدى OMPIC في الأصناف المطابقة لمنتجاتك وخدماتك. اطلب كتابيا **التنازل عن حقوق المؤلف** من المصمم لفائدة شركتك، فبدونه لا تملك كامل الحقوق على شعارك.

## مثال عملي

وكالة أسفار في مراكش اسمها «Atlas Horizons». يستهدف الملخص سياحا أوروبيين وعملاء مغاربة. الاختيارات: شعار نصي واضح بالحروف اللاتينية مع نسخة عربية متوازنة، ورمز بسيط لخط الأفق يمكن استعماله وحده كصورة حساب. الاختبارات: أيقونة الموقع، ملصق السيارة، رأس عرض السعر، قصة إنستغرام. ثم التسجيل لدى OMPIC في صنف خدمات السفر بعد التحقق من عدم وجود علامة سابقة.

## أخطاء يجب تجنبها

- استعمال صورة من بنك صور أو مولد دون حقوق حصرية.
- كثرة التفاصيل التي تختفي في الأحجام الصغيرة.
- استلام ملف JPG فقط: بدون ملف متجه تصبح كل طباعة مكلفة.
- تغيير الشعار كل سنة: التعرف يُبنى بالاستمرارية.
- نسيان تحديث الشعار في ملف Google Business Profile ووسائل التواصل.
`,
        faqs: [
          {
            question: 'هل يمكن إنشاء شعار مجانا عبر الإنترنت؟',
            answer:
              'تفيد المولدات المجانية في تجربة الأفكار، لكن رموزها ليست حصرية وقد تستعملها شركات أخرى، مما يعقد تسجيل العلامة. للاستعمال الدائم، فضّل تصميما أصليا مع التنازل عن الحقوق.',
          },
          {
            question: 'ما الملفات التي يجب استلامها مع الشعار؟',
            answer:
              'على الأقل ملف متجه (SVG أو PDF)، وملفات PNG شفافة، والنسخ الملونة والأحادية والعكسية، ورموز الألوان. بدون ملف متجه تصبح الطباعة بأحجام كبيرة صعبة.',
          },
          {
            question: 'هل يجب تسجيل الشعار في المغرب؟',
            answer:
              'ليس إلزاميا، لكن تسجيل العلامة لدى OMPIC هو وسيلة حماية اسمك وشعارك من استعمال الغير في مجال نشاطك.',
          },
        ],
      },
    },
  },
  {
    key: 'boutique-en-ligne',
    opps: [30, 174],
    category: 'ecommerce',
    services: [115, 112],
    tools: ['roas', 'clv', 'conversion-rate', 'utm'],
    kp: 'boutique en ligne|e-?commerce|متجر|online store',
    sources: [
      {
        title: 'CMI — Centre monétique interbancaire (paiement en ligne au Maroc)',
        url: 'https://www.cmi.co.ma/',
      },
      {
        title: 'CNDP — Protection des données personnelles (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
      { title: 'Google Merchant Center — Aide', url: 'https://support.google.com/merchants/' },
      { title: 'Shopify — Centre d’aide', url: 'https://help.shopify.com/' },
    ],
    loc: {
      fr: {
        title: 'Créer une boutique en ligne au Maroc : le guide pas à pas',
        slug: 'creer-boutique-en-ligne-maroc',
        keyword: 'créer boutique en ligne',
        seoTitle: 'Créer une boutique en ligne au Maroc : guide pas à pas',
        seoDescription:
          'Offre, plateforme, paiement à la livraison ou CMI, logistique, fiches produits, acquisition et rentabilité : le guide complet pour lancer votre e-commerce au Maroc.',
        excerpt:
          'Au Maroc, une boutique en ligne rentable se joue autant sur la logistique, le paiement et la confiance que sur le site. Voici les étapes dans le bon ordre.',
        body: `
Créer une boutique en ligne au Maroc se fait en sept étapes : valider l’offre et la marge, choisir la plateforme, organiser le paiement, mettre en place la livraison et les retours, produire des fiches produits convaincantes, lancer l’acquisition et piloter la rentabilité. Le site n’est qu’une pièce : une boutique échoue plus souvent à cause d’une marge insuffisante ou d’un taux de retour élevé que d’un mauvais design.

## 1. Valider l’offre et la marge

Avant tout développement, calculez la marge par commande après coût du produit, emballage, livraison, frais de paiement et retours. C’est elle qui détermine combien vous pourrez payer pour acquérir un client. Notre calculateur de ROAS donne le seuil de rentabilité publicitaire à partir de votre marge.

## 2. Choisir la plateforme

- **Shopify** : lancement rapide, hébergement inclus, nombreuses applications ; abonnement mensuel et coûts d’applications à prévoir.
- **WooCommerce (WordPress)** : très flexible, pas d’abonnement de plateforme, mais hébergement, sécurité et mises à jour à votre charge.
- **Développement sur mesure** : pour des catalogues ou intégrations complexes (ERP, multi-entrepôts).

Le bon choix dépend de la taille du catalogue, des intégrations nécessaires et de qui assurera la maintenance.

## 3. Organiser le paiement

Au Maroc, le paiement à la livraison reste très demandé, mais il augmente les commandes non honorées. Proposez-le avec des garde-fous (confirmation téléphonique ou WhatsApp, frais de livraison payés à l’avance pour certains produits) et ajoutez le paiement par carte via une passerelle reliée au CMI ou par un prestataire agréé. Vérifiez les conditions de votre banque pour l’activation du paiement en ligne.

## 4. Mettre en place la livraison et les retours

Comparez les sociétés de livraison sur trois points : couverture des villes, délai réel et gestion des retours et des fonds encaissés. Affichez clairement les délais et frais par ville avant le paiement, et une politique de retour simple. Un client qui ne sait pas quand il sera livré abandonne son panier.

## 5. Produire des fiches produits qui vendent

- Photos réelles sous plusieurs angles, sur fond neutre et en situation.
- Titre clair avec la caractéristique principale (matière, taille, usage).
- Description qui répond aux objections : tailles, entretien, compatibilité, garantie.
- Avis clients **authentiques** uniquement.
- Prix, frais de livraison et délai visibles sans cliquer.

## 6. Lancer l’acquisition

- **Meta Ads** (Facebook, Instagram) : efficace pour faire découvrir un produit visuel.
- **Google Ads Shopping et Performance Max** : capte les personnes qui cherchent déjà le produit ; nécessite un flux Google Merchant Center.
- **SEO** : pages catégories optimisées et guides d’achat pour un trafic durable.
- **WhatsApp et e-mail** : relance des paniers abandonnés et fidélisation.

Utilisez des liens UTM pour savoir quelle campagne génère réellement les ventes.

## 7. Piloter la rentabilité

Suivez chaque semaine : taux de conversion, panier moyen, coût d’acquisition, taux de confirmation des commandes à la livraison, taux de retour et valeur vie client. Le calculateur de valeur vie client vous aide à fixer un coût d’acquisition supportable quand vos clients achètent plusieurs fois.

## Exemple pratique

Une marque de cosmétiques naturels à Casablanca lance 25 produits. Choix : Shopify pour démarrer vite, paiement à la livraison avec confirmation WhatsApp et paiement par carte, deux transporteurs selon les villes. Acquisition : vidéos courtes sur Instagram et TikTok, Google Shopping sur les produits phares, séquence e-mail de relance. Pilotage hebdomadaire du taux de commandes confirmées, car c’est lui qui fait varier le coût réel par vente.

## Erreurs fréquentes

- Lancer la publicité avant d’avoir calculé la marge réelle par commande.
- Cacher les frais de livraison jusqu’à la dernière étape.
- Ne pas confirmer les commandes payées à la livraison.
- Utiliser les photos du fournisseur, identiques à celles des concurrents.
- Ne pas suivre les ventes par canal.
`,
        faqs: [
          {
            question: 'Faut-il une société pour vendre en ligne au Maroc ?',
            answer:
              'Pour facturer, activer un paiement en ligne et travailler avec des transporteurs professionnels, une structure juridique (société ou statut d’auto-entrepreneur selon l’activité) est en pratique nécessaire. Faites valider votre situation par un comptable.',
          },
          {
            question: 'Shopify ou WooCommerce pour démarrer ?',
            answer:
              'Shopify est souvent plus rapide à lancer et à maintenir ; WooCommerce offre plus de liberté mais demande de gérer hébergement, sécurité et mises à jour. Le choix dépend de votre catalogue, de vos intégrations et de vos ressources techniques.',
          },
          {
            question: 'Comment réduire les commandes non honorées en paiement à la livraison ?',
            answer:
              'Confirmez chaque commande par téléphone ou WhatsApp, affichez clairement délais et frais, et proposez une remise ou la livraison offerte pour le paiement en ligne. Suivez le taux de confirmation par source de trafic.',
          },
        ],
      },
      en: {
        title: 'Launching an online store in Morocco: a step-by-step guide',
        slug: 'launch-online-store-morocco',
        keyword: 'create online store',
        seoTitle: 'Launching an online store in Morocco: step-by-step',
        seoDescription:
          'Offer, platform, cash on delivery or CMI card payment, logistics, product pages, acquisition and profitability: the complete guide to e-commerce in Morocco.',
        excerpt:
          'In Morocco, a profitable online store depends as much on logistics, payment and trust as on the website. Here are the steps in the right order.',
        body: `
Launching an online store in Morocco takes seven steps: validate the offer and margin, choose the platform, set up payment, organise delivery and returns, write convincing product pages, start acquisition and manage profitability. The website is only one piece: stores fail more often because of thin margins or high return rates than because of poor design.

## 1. Validate the offer and margin

Before any development, calculate the margin per order after product cost, packaging, delivery, payment fees and returns. It determines how much you can pay to acquire a customer. Our ROAS calculator gives your break-even advertising return from your margin.

## 2. Choose the platform

- **Shopify**: fast launch, hosting included, many apps; plan for a monthly subscription and app costs.
- **WooCommerce (WordPress)**: very flexible, no platform subscription, but hosting, security and updates are on you.
- **Custom build**: for complex catalogues or integrations (ERP, multiple warehouses).

The right choice depends on catalogue size, required integrations and who will maintain the store.

## 3. Set up payment

In Morocco, cash on delivery is still widely expected, but it increases unfulfilled orders. Offer it with safeguards (phone or WhatsApp confirmation, prepaid delivery fees for some products) and add card payment through a gateway connected to CMI or an approved provider. Check your bank’s conditions for enabling online payment.

## 4. Organise delivery and returns

Compare couriers on three points: city coverage, real delivery times, and handling of returns and collected cash. Show delivery times and fees per city clearly before checkout, plus a simple returns policy. Customers who do not know when they will be delivered abandon their cart.

## 5. Write product pages that sell

- Real photos from several angles, on neutral backgrounds and in context.
- A clear title with the key attribute (material, size, use).
- A description that handles objections: sizing, care, compatibility, warranty.
- **Authentic** customer reviews only.
- Price, delivery fees and lead time visible without clicking.

## 6. Start acquisition

- **Meta Ads** (Facebook, Instagram): effective for introducing visual products.
- **Google Ads Shopping and Performance Max**: captures people already searching; requires a Google Merchant Center feed.
- **SEO**: optimised category pages and buying guides for lasting traffic.
- **WhatsApp and email**: abandoned-cart recovery and retention.

Use UTM links to see which campaign actually drives sales.

## 7. Manage profitability

Track weekly: conversion rate, average order value, acquisition cost, delivery confirmation rate for cash orders, return rate and customer lifetime value. The lifetime value calculator helps you set an affordable acquisition cost when customers buy repeatedly.

## Practical example

A natural cosmetics brand in Casablanca launches 25 products. Choices: Shopify to start fast, cash on delivery with WhatsApp confirmation plus card payment, two couriers depending on the city. Acquisition: short videos on Instagram and TikTok, Google Shopping on best sellers, an email recovery sequence. Weekly tracking of the confirmed-order rate, since it drives the real cost per sale.

## Common mistakes

- Advertising before calculating the real margin per order.
- Hiding delivery fees until the last step.
- Not confirming cash-on-delivery orders.
- Using the supplier’s photos, identical to competitors’.
- Not tracking sales by channel.
`,
        faqs: [
          {
            question: 'Do I need a company to sell online in Morocco?',
            answer:
              'To invoice, enable online payment and work with professional couriers, a legal structure (company or self-employed status depending on the activity) is needed in practice. Have your situation checked by an accountant.',
          },
          {
            question: 'Shopify or WooCommerce to start?',
            answer:
              'Shopify is often faster to launch and maintain; WooCommerce gives more freedom but requires managing hosting, security and updates. The choice depends on your catalogue, integrations and technical resources.',
          },
          {
            question: 'How can I reduce unfulfilled cash-on-delivery orders?',
            answer:
              'Confirm each order by phone or WhatsApp, display lead times and fees clearly, and offer a discount or free delivery for online payment. Track the confirmation rate by traffic source.',
          },
        ],
      },
      ar: {
        title: 'كيفية إنشاء متجر إلكتروني في المغرب: دليل خطوة بخطوة',
        slug: 'كيفية-انشاء-متجر-الكتروني',
        keyword: 'إنشاء متجر إلكتروني',
        seoTitle: 'كيفية إنشاء متجر إلكتروني في المغرب خطوة بخطوة',
        seoDescription:
          'العرض والمنصة والدفع عند الاستلام أو عبر CMI والتوصيل وصفحات المنتجات والاكتساب والمردودية: الدليل الكامل لإطلاق تجارتك الإلكترونية في المغرب.',
        excerpt:
          'في المغرب، يتوقف نجاح المتجر الإلكتروني على التوصيل والدفع والثقة بقدر ما يتوقف على الموقع. إليك الخطوات بالترتيب الصحيح.',
        body: `
يتم إنشاء متجر إلكتروني في المغرب في سبع خطوات: التحقق من العرض والهامش، واختيار المنصة، وتنظيم الدفع، وإعداد التوصيل والإرجاع، وكتابة صفحات منتجات مقنعة، وإطلاق الاكتساب، ثم إدارة المردودية. الموقع مجرد جزء، فالمتاجر تفشل غالبا بسبب هامش ضعيف أو نسبة إرجاع مرتفعة أكثر مما تفشل بسبب التصميم.

## 1. تحقق من العرض والهامش

قبل أي تطوير، احسب الهامش لكل طلب بعد تكلفة المنتج والتغليف والتوصيل ومصاريف الدفع والإرجاع. هذا الهامش هو الذي يحدد المبلغ الذي يمكنك دفعه لاكتساب عميل. تعطيك حاسبة ROAS عتبة المردودية الإعلانية انطلاقا من هامشك.

## 2. اختر المنصة

- **Shopify**: إطلاق سريع والاستضافة مشمولة وتطبيقات كثيرة، مع اشتراك شهري وتكاليف تطبيقات.
- **WooCommerce مع WordPress**: مرونة كبيرة دون اشتراك منصة، لكن الاستضافة والأمان والتحديثات على عاتقك.
- **تطوير مخصص**: للكتالوجات أو الربط المعقد (نظام تسيير المقاولة أو عدة مخازن).

يتوقف الاختيار على حجم الكتالوج والربط المطلوب ومن سيتكفل بالصيانة.

## 3. نظّم الدفع

في المغرب ما يزال الدفع عند الاستلام مطلوبا بكثرة، لكنه يرفع عدد الطلبات غير المستلمة. اعرضه مع ضمانات (تأكيد بالهاتف أو واتساب، أداء مصاريف التوصيل مسبقا لبعض المنتجات)، وأضف الدفع بالبطاقة عبر بوابة مرتبطة بمركز النقديات بين البنوك (CMI) أو مزود معتمد. تحقق من شروط بنكك لتفعيل الدفع الإلكتروني.

## 4. أعدّ التوصيل والإرجاع

قارن شركات التوصيل في ثلاث نقاط: تغطية المدن، والمدة الفعلية، وتدبير المرتجعات والمبالغ المحصلة. اعرض المدة والمصاريف لكل مدينة قبل الدفع، مع سياسة إرجاع بسيطة. العميل الذي لا يعرف موعد التوصيل يتخلى عن سلته.

## 5. اكتب صفحات منتجات تبيع

- صور حقيقية من عدة زوايا على خلفية محايدة وفي سياق الاستعمال.
- عنوان واضح يتضمن الخاصية الأساسية (المادة أو المقاس أو الاستعمال).
- وصف يجيب عن الاعتراضات: المقاسات والعناية والتوافق والضمان.
- تقييمات عملاء **حقيقية** فقط.
- السعر ومصاريف التوصيل والمدة ظاهرة دون نقر.

## 6. أطلق الاكتساب

- **إعلانات Meta** (فيسبوك وإنستغرام): فعالة للتعريف بالمنتجات المرئية.
- **Google Shopping وPerformance Max**: تلتقط من يبحث عن المنتج أصلا، وتتطلب ملف منتجات في Google Merchant Center.
- **SEO**: صفحات فئات محسنة وأدلة شراء لزيارات دائمة.
- **واتساب والبريد الإلكتروني**: استرجاع السلال المتروكة وتعزيز الولاء.

استعمل روابط UTM لمعرفة الحملة التي تحقق المبيعات فعلا.

## 7. أدر المردودية

تابع أسبوعيا: معدل التحويل ومتوسط السلة وتكلفة الاكتساب ونسبة تأكيد الطلبات عند الاستلام ونسبة الإرجاع والقيمة الدائمة للعميل. تساعدك حاسبة القيمة الدائمة على تحديد تكلفة اكتساب ممكنة عندما يشتري عملاؤك أكثر من مرة.

## مثال عملي

علامة مستحضرات تجميل طبيعية في الدار البيضاء تطلق 25 منتجا. الاختيارات: Shopify للانطلاق بسرعة، والدفع عند الاستلام مع تأكيد عبر واتساب إضافة إلى الدفع بالبطاقة، وشركتا توصيل حسب المدن. الاكتساب: فيديوهات قصيرة على إنستغرام وتيك توك، وGoogle Shopping للمنتجات الأكثر مبيعا، وسلسلة رسائل لاسترجاع السلال. ومتابعة أسبوعية لنسبة الطلبات المؤكدة لأنها تحدد التكلفة الحقيقية لكل بيع.

## أخطاء شائعة

- إطلاق الإعلانات قبل حساب الهامش الحقيقي لكل طلب.
- إخفاء مصاريف التوصيل حتى المرحلة الأخيرة.
- عدم تأكيد طلبات الدفع عند الاستلام.
- استعمال صور المورد نفسها التي يستعملها المنافسون.
- عدم تتبع المبيعات حسب القناة.
`,
        faqs: [
          {
            question: 'هل أحتاج إلى شركة للبيع عبر الإنترنت في المغرب؟',
            answer:
              'لإصدار الفواتير وتفعيل الدفع الإلكتروني والتعامل مع شركات التوصيل، تحتاج عمليا إلى إطار قانوني (شركة أو نظام المقاول الذاتي حسب النشاط). اعرض وضعيتك على محاسب.',
          },
          {
            question: 'Shopify أم WooCommerce للبداية؟',
            answer:
              'غالبا ما يكون Shopify أسرع في الإطلاق والصيانة، بينما يمنح WooCommerce حرية أكبر لكنه يتطلب تدبير الاستضافة والأمان والتحديثات. يتوقف الاختيار على كتالوجك والربط المطلوب ومواردك التقنية.',
          },
          {
            question: 'كيف أقلل الطلبات غير المستلمة في الدفع عند الاستلام؟',
            answer:
              'أكد كل طلب بالهاتف أو واتساب، واعرض المدة والمصاريف بوضوح، واقترح تخفيضا أو توصيلا مجانيا عند الدفع الإلكتروني، وتابع نسبة التأكيد حسب مصدر الزيارات.',
          },
        ],
      },
    },
  },
  {
    key: 'shopify',
    opps: [98, 181],
    category: 'ecommerce',
    services: [112],
    tools: ['roas', 'utm', 'conversion-rate'],
    kp: 'shopify|شوبيفاي',
    sources: [
      { title: 'Shopify — Centre d’aide', url: 'https://help.shopify.com/' },
      { title: 'Google Merchant Center — Aide', url: 'https://support.google.com/merchants/' },
      {
        title: 'Meta — Centre d’aide Business (catalogue et pixel)',
        url: 'https://www.facebook.com/business/help',
      },
    ],
    loc: {
      fr: {
        title: 'Créer une boutique Shopify : configuration, paiement et lancement',
        slug: 'creer-boutique-shopify-guide',
        keyword: 'créer une boutique shopify',
        seoTitle: 'Créer une boutique Shopify : configuration et lancement',
        seoDescription:
          'Compte, thème, produits, paiement et livraison au Maroc, domaine, SEO, pixel Meta et Google Merchant Center : la check-list pour créer une boutique Shopify.',
        excerpt:
          'Shopify permet de lancer une boutique en quelques jours, à condition de configurer correctement paiement, livraison, suivi et référencement. Voici la check-list complète.',
        body: `
Créer une boutique Shopify demande de configurer six blocs dans l’ordre : le compte et les paramètres de base, le thème, le catalogue, le paiement et la livraison, le référencement, puis le suivi des conversions. La plateforme est simple, mais une boutique mal paramétrée perd des ventes en silence : frais de livraison incohérents, pixel absent, pages produits dupliquées.

## 1. Paramètres de base

- Créez le compte au nom de l’entreprise, avec une adresse e-mail professionnelle.
- Renseignez la raison sociale, l’adresse et la devise (MAD si vous vendez au Maroc).
- Ajoutez les collaborateurs avec des accès personnels : ne partagez jamais le compte propriétaire.
- Rédigez les pages obligatoires : mentions légales, conditions de vente, livraison, retours, confidentialité.

## 2. Choisir et adapter le thème

Partez d’un thème officiel rapide plutôt que d’un thème très chargé. Vérifiez l’affichage mobile, la lisibilité en arabe si vous l’utilisez (sens de lecture droite-gauche) et la vitesse de chargement. Limitez les applications : chacune ajoute du code qui ralentit la boutique.

## 3. Structurer le catalogue

- Organisez les collections comme vos clients cherchent (par usage, type, gamme).
- Utilisez les variantes (taille, couleur) plutôt que des produits dupliqués.
- Rédigez une description unique par produit ; n’importez pas celle du fournisseur telle quelle.
- Renseignez poids et SKU pour la logistique et les flux publicitaires.

## 4. Paiement et livraison au Maroc

Vérifiez quels prestataires de paiement sont disponibles pour votre compte et votre pays de facturation : l’offre native Shopify Payments n’est pas disponible partout, et il faut souvent passer par un prestataire tiers compatible ou une solution locale. Pour le paiement à la livraison, activez le mode « paiement manuel » et mettez en place une confirmation par téléphone ou WhatsApp.

Configurez des zones de livraison par ville ou région avec des frais et délais réalistes, et affichez-les sur la fiche produit et dans le panier.

## 5. Domaine et référencement

- Connectez votre domaine (.ma ou .com) et activez le certificat SSL.
- Personnalisez title et meta description des produits et collections.
- Ajoutez des textes d’introduction utiles sur les pages collections.
- Soumettez le sitemap généré par Shopify dans Google Search Console.
- Ajoutez des textes alternatifs aux images.

## 6. Suivi et canaux publicitaires

Installez le canal Google & YouTube pour synchroniser le catalogue avec Google Merchant Center, et le canal Facebook & Instagram pour le pixel et le catalogue Meta. Vérifiez que les événements clés (ajout au panier, début de commande, achat) remontent correctement avant de lancer la moindre campagne. Taguez vos liens d’influence ou d’e-mail avec des UTM.

## Check-list avant lancement

- Commande test complète avec chaque mode de paiement.
- Frais et délais de livraison vérifiés pour trois villes.
- E-mails de confirmation traduits et personnalisés.
- Pages légales relues.
- Pixel Meta et conversions Google testés.
- Vitesse mobile contrôlée sur les pages produit principales.

## Exemple pratique

Un artisan de Fès vend des articles en cuir. Il crée trois collections (sacs, babouches, accessoires), des variantes de couleur au lieu de doublons, une zone de livraison « Maroc » avec frais différenciés pour les grandes villes, le paiement à la livraison confirmé par WhatsApp et un catalogue synchronisé avec Meta pour des publicités dynamiques. Résultat attendu : des campagnes mesurables dès le premier jour, sans fiches dupliquées.

## Erreurs fréquentes

- Installer une dizaine d’applications « au cas où ».
- Lancer des publicités sans avoir testé le pixel et les conversions.
- Créer un produit par couleur au lieu d’utiliser les variantes.
- Laisser les descriptions du fournisseur, identiques sur des dizaines de sites.
`,
        faqs: [
          {
            question: 'Peut-on utiliser Shopify au Maroc ?',
            answer:
              'Oui. Shopify est utilisable depuis le Maroc ; il faut en revanche vérifier les prestataires de paiement disponibles pour votre compte et prévoir, si besoin, un prestataire compatible ou le paiement à la livraison.',
          },
          {
            question: 'Combien de temps pour lancer une boutique Shopify ?',
            answer:
              'Une petite boutique avec un thème officiel et un catalogue prêt peut être lancée en quelques jours à quelques semaines. Le délai dépend surtout de la préparation des photos, des textes et des tests de paiement et de livraison.',
          },
          {
            question: 'Shopify est-il bon pour le SEO ?',
            answer:
              'Shopify gère les bases techniques (sitemap, balises, SSL). La performance SEO dépend surtout de la structure des collections, de contenus uniques et de la vitesse, que vous devez travailler.',
          },
        ],
      },
      en: {
        title: 'Building a Shopify store: set-up, payment and launch',
        slug: 'build-shopify-store-guide',
        keyword: 'create shopify store',
        seoTitle: 'Building a Shopify store: set-up and launch checklist',
        seoDescription:
          'Account, theme, products, payment and delivery in Morocco, domain, SEO, Meta pixel and Google Merchant Center: the checklist to build a Shopify store.',
        excerpt:
          'Shopify lets you launch a store within days, provided payment, delivery, tracking and SEO are configured properly. Here is the full checklist.',
        body: `
Building a Shopify store means configuring six blocks in order: account and basic settings, theme, catalogue, payment and delivery, SEO, then conversion tracking. The platform is simple, but a poorly configured store loses sales silently: inconsistent delivery fees, missing pixel, duplicated product pages.

## 1. Basic settings

- Create the account in the company’s name with a business email.
- Enter the legal name, address and currency (MAD if you sell in Morocco).
- Add staff with individual access: never share the owner account.
- Write the required pages: legal notice, terms of sale, shipping, returns, privacy.

## 2. Choose and adapt the theme

Start from a fast official theme rather than a heavy one. Check mobile display, Arabic readability if you use it (right-to-left layout) and loading speed. Keep apps to a minimum: each adds code that slows the store.

## 3. Structure the catalogue

- Organise collections the way customers search (by use, type, range).
- Use variants (size, colour) rather than duplicate products.
- Write a unique description per product; do not import the supplier’s text as is.
- Fill in weight and SKU for logistics and ad feeds.

## 4. Payment and delivery in Morocco

Check which payment providers are available for your account and billing country: Shopify Payments is not available everywhere, so you often need a compatible third-party provider or a local solution. For cash on delivery, enable a manual payment method and set up phone or WhatsApp confirmation.

Configure shipping zones by city or region with realistic fees and lead times, and display them on product pages and in the cart.

## 5. Domain and SEO

- Connect your domain (.ma or .com) and enable SSL.
- Customise titles and meta descriptions for products and collections.
- Add useful introductory text to collection pages.
- Submit the Shopify-generated sitemap in Google Search Console.
- Add alt text to images.

## 6. Tracking and ad channels

Install the Google & YouTube channel to sync the catalogue with Google Merchant Center, and the Facebook & Instagram channel for the pixel and Meta catalogue. Check that key events (add to cart, checkout started, purchase) are recorded correctly before launching any campaign. Tag influencer or email links with UTMs.

## Pre-launch checklist

- A full test order with each payment method.
- Delivery fees and lead times checked for three cities.
- Confirmation emails translated and customised.
- Legal pages reviewed.
- Meta pixel and Google conversions tested.
- Mobile speed checked on the main product pages.

## Practical example

A craftsman in Fez sells leather goods. He creates three collections (bags, babouches, accessories), colour variants instead of duplicates, a “Morocco” shipping zone with different fees for major cities, WhatsApp-confirmed cash on delivery and a catalogue synced with Meta for dynamic ads. Expected outcome: measurable campaigns from day one, without duplicated product pages.

## Common mistakes

- Installing a dozen apps “just in case”.
- Running ads before testing the pixel and conversions.
- Creating one product per colour instead of using variants.
- Keeping supplier descriptions found on dozens of other sites.
`,
        faqs: [
          {
            question: 'Can Shopify be used in Morocco?',
            answer:
              'Yes. Shopify can be used from Morocco; you do need to check which payment providers are available for your account and plan, if needed, a compatible provider or cash on delivery.',
          },
          {
            question: 'How long does it take to launch a Shopify store?',
            answer:
              'A small store with an official theme and a ready catalogue can launch within days to a few weeks. Timing depends mostly on preparing photos, copy and testing payment and delivery.',
          },
          {
            question: 'Is Shopify good for SEO?',
            answer:
              'Shopify handles the technical basics (sitemap, tags, SSL). SEO performance depends mostly on collection structure, unique content and speed, which you need to work on.',
          },
        ],
      },
      ar: {
        title: 'إنشاء متجر Shopify: الإعداد والدفع والإطلاق',
        slug: 'انشاء-متجر-شوبيفاي',
        keyword: 'عمل متجر شوبيفاي',
        seoTitle: 'إنشاء متجر Shopify: الإعداد والإطلاق خطوة بخطوة',
        seoDescription:
          'الحساب والقالب والمنتجات والدفع والتوصيل في المغرب والنطاق وSEO وبكسل Meta وGoogle Merchant Center: قائمة التحقق لإنشاء متجر Shopify.',
        excerpt:
          'يتيح Shopify إطلاق متجر خلال أيام، شرط ضبط الدفع والتوصيل والتتبع وSEO بشكل صحيح. إليك قائمة التحقق الكاملة.',
        body: `
يتطلب إنشاء متجر Shopify ضبط ست كتل بالترتيب: الحساب والإعدادات الأساسية، ثم القالب، ثم الكتالوج، ثم الدفع والتوصيل، ثم SEO، وأخيرا تتبع التحويلات. المنصة بسيطة، لكن المتجر المضبوط بشكل سيئ يخسر المبيعات بصمت: مصاريف توصيل غير منطقية، بكسل غائب، صفحات منتجات مكررة.

## 1. الإعدادات الأساسية

- أنشئ الحساب باسم الشركة وببريد إلكتروني مهني.
- أدخل الاسم القانوني والعنوان والعملة (الدرهم إذا كنت تبيع في المغرب).
- أضف المتعاونين بصلاحيات شخصية، ولا تشارك أبدا حساب المالك.
- اكتب الصفحات الضرورية: الإشعار القانوني وشروط البيع والتوصيل والإرجاع والخصوصية.

## 2. اختر القالب وكيّفه

انطلق من قالب رسمي سريع بدل قالب مثقل. تحقق من العرض على الهاتف ووضوح العربية إن استعملتها (الكتابة من اليمين إلى اليسار) وسرعة التحميل. قلل التطبيقات، فكل تطبيق يضيف شفرة تبطئ المتجر.

## 3. نظّم الكتالوج

- رتب المجموعات كما يبحث عملاؤك (حسب الاستعمال أو النوع أو التشكيلة).
- استعمل الخيارات (المقاس واللون) بدل تكرار المنتجات.
- اكتب وصفا فريدا لكل منتج ولا تستورد نص المورد كما هو.
- أدخل الوزن ورمز المنتج من أجل التوصيل وملفات الإعلانات.

## 4. الدفع والتوصيل في المغرب

تحقق من مزودي الدفع المتاحين لحسابك وبلد الفوترة، فخدمة Shopify Payments ليست متاحة في كل البلدان، وغالبا ما يلزم المرور بمزود متوافق أو حل محلي. بالنسبة للدفع عند الاستلام، فعّل طريقة الدفع اليدوي وأعدّ تأكيدا بالهاتف أو واتساب.

اضبط مناطق التوصيل حسب المدن أو الجهات بمصاريف ومدد واقعية، واعرضها في صفحة المنتج والسلة.

## 5. النطاق وSEO

- اربط نطاقك (.ma أو .com) وفعّل شهادة SSL.
- خصص العنوان والوصف للمنتجات والمجموعات.
- أضف نصوص تقديم مفيدة في صفحات المجموعات.
- أرسل خريطة الموقع التي يولدها Shopify إلى Google Search Console.
- أضف نصا بديلا للصور.

## 6. التتبع وقنوات الإعلان

ثبّت قناة Google وYouTube لمزامنة الكتالوج مع Google Merchant Center، وقناة فيسبوك وإنستغرام للبكسل وكتالوج Meta. تحقق من تسجيل الأحداث الأساسية (الإضافة إلى السلة وبدء الطلب والشراء) قبل إطلاق أي حملة. وأضف UTM إلى روابط المؤثرين والبريد الإلكتروني.

## قائمة التحقق قبل الإطلاق

- طلب تجريبي كامل بكل طريقة دفع.
- التحقق من مصاريف ومدد التوصيل لثلاث مدن.
- ترجمة وتخصيص رسائل التأكيد.
- مراجعة الصفحات القانونية.
- اختبار بكسل Meta وتحويلات Google.
- التحقق من السرعة على الهاتف في صفحات المنتجات الرئيسية.

## مثال عملي

حرفي من فاس يبيع منتجات جلدية. ينشئ ثلاث مجموعات (حقائب وبلاغي وإكسسوارات)، وخيارات ألوان بدل التكرار، ومنطقة توصيل «المغرب» بمصاريف مختلفة للمدن الكبرى، والدفع عند الاستلام مع تأكيد عبر واتساب، وكتالوجا متزامنا مع Meta للإعلانات الديناميكية. النتيجة المنتظرة: حملات قابلة للقياس منذ اليوم الأول ودون صفحات مكررة.

## أخطاء شائعة

- تثبيت عشرات التطبيقات «احتياطا».
- إطلاق الإعلانات دون اختبار البكسل والتحويلات.
- إنشاء منتج لكل لون بدل استعمال الخيارات.
- الإبقاء على أوصاف المورد الموجودة في عشرات المواقع.
`,
        faqs: [
          {
            question: 'هل يمكن استعمال Shopify في المغرب؟',
            answer:
              'نعم، يمكن استعمال Shopify من المغرب، لكن يجب التحقق من مزودي الدفع المتاحين لحسابك، والتخطيط عند الحاجة لمزود متوافق أو للدفع عند الاستلام.',
          },
          {
            question: 'كم يستغرق إطلاق متجر Shopify؟',
            answer:
              'يمكن إطلاق متجر صغير بقالب رسمي وكتالوج جاهز خلال أيام إلى بضعة أسابيع. تتوقف المدة أساسا على تحضير الصور والنصوص واختبار الدفع والتوصيل.',
          },
          {
            question: 'هل Shopify جيد لـ SEO؟',
            answer:
              'يتكفل Shopify بالأسس التقنية (خريطة الموقع والوسوم وSSL)، أما الأداء في SEO فيتوقف أساسا على بنية المجموعات والمحتوى الفريد والسرعة، وهي أمور يجب الاشتغال عليها.',
          },
        ],
      },
    },
  },
]
