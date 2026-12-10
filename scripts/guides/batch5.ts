import type { Guide } from './types'

/** Lot 5 : site immobilier, médias digitaux, partenaire e-commerce, certification Google Ads. */
export const BATCH5: Guide[] = [
  {
    key: 'site-immobilier',
    opps: [52],
    category: 'web',
    services: [105],
    tools: ['local-schema', 'whatsapp-link', 'conversion-rate', 'serp-preview'],
    kp: '(immobilier|real estate|عقار).*(site|web|موقع)|(site|web).*(immobilier|real estate)',
    sources: [
      {
        title: 'Google Search Central — Données structurées (introduction)',
        url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data',
      },
      { title: 'web.dev — Optimiser les images', url: 'https://web.dev/learn/images' },
      {
        title: 'CNDP — Formulaires et données personnelles (loi 09-08)',
        url: 'https://www.cndp.ma/',
      },
    ],
    loc: {
      fr: {
        title: 'Site web immobilier : ce dont les agences et promoteurs ont besoin',
        slug: 'site-web-immobilier-agences-promoteurs',
        keyword: 'site web immobilier',
        seoTitle: 'Site web immobilier : les besoins des agences et promoteurs',
        seoDescription:
          'Recherche de biens, fiches détaillées, pages quartiers, programmes neufs, demandes de visite, WhatsApp et SEO local : les fonctions clés d’un site immobilier.',
        excerpt:
          'Un site immobilier doit d’abord aider l’acheteur à trouver le bon bien et à demander une visite. Voici les fonctions indispensables pour une agence ou un promoteur au Maroc.',
        body: `
Un site web immobilier efficace remplit trois missions : permettre de trouver rapidement un bien pertinent, donner assez d’informations fiables pour décider de visiter, et transformer cet intérêt en demande de visite ou de rappel. Pour une agence, la priorité est la recherche et la fraîcheur des annonces ; pour un promoteur, la présentation détaillée de chaque programme et la qualification des acheteurs.

## 1. Une recherche simple et rapide

- Filtres essentiels : ville, quartier, type de bien, budget, surface, nombre de chambres, vente ou location.
- Résultats lisibles sur mobile avec photo, prix, surface et quartier.
- Tri par prix ou date de publication.
- URL propres pour les recherches importantes (par exemple, appartements à vendre dans un quartier donné) qui peuvent devenir des pages indexables.

## 2. Des fiches biens complètes

Chaque fiche doit répondre aux questions posées par téléphone : prix, surface, étage, orientation, charges, stationnement, état, disponibilité, statut juridique si pertinent. Ajoutez des photos réelles et récentes, un plan, une vidéo ou une visite virtuelle, et une carte du quartier. Retirez rapidement les biens vendus ou loués : une annonce périmée détruit la confiance.

## 3. Des pages quartiers et villes utiles

Les acheteurs cherchent par quartier. Une page par quartier réellement couvert, avec des informations concrètes (écoles, transports, commerces, type de biens disponibles) et la liste des annonces, répond à ces recherches. Évitez les pages générées automatiquement avec le même texte pour chaque quartier.

## 4. Pour les promoteurs : une page par programme

- Présentation du projet, localisation, typologies et surfaces.
- Plans, avancement des travaux, date de livraison annoncée.
- Conditions de réservation et contact du service commercial.
- Formulaire qui qualifie : typologie recherchée, budget, financement, délai.

## 5. Des conversions adaptées

- Bouton « demander une visite » visible sur chaque fiche.
- Lien WhatsApp préremplis avec la référence du bien.
- Appel en un clic sur mobile.
- Formulaire court, avec consentement conforme à la loi 09-08.
- Alerte e-mail pour les nouveaux biens correspondant aux critères.

## 6. Référencement et local

Créez une fiche Google Business Profile complète pour l’agence, avec des avis authentiques. Utilisez des données structurées adaptées à votre organisation et à vos annonces, et soignez les titles des pages quartiers et programmes. Les photos doivent être compressées : un site immobilier est très chargé en images et la vitesse sur mobile en dépend.

## 7. Mesure et CRM

Suivez les demandes de visite par bien, par quartier et par source (SEO, Google Ads, Meta, portails). Reliez les formulaires à un CRM pour attribuer chaque demande à un conseiller et suivre jusqu’à la signature.

## Exemple pratique

Une agence à Rabat gère des biens dans quatre quartiers. Le site propose une recherche par quartier et budget, une page par quartier avec ses annonces et des informations utiles, des fiches complètes avec bouton WhatsApp incluant la référence du bien, et une alerte e-mail. Chaque demande arrive dans le CRM avec le bien concerné, ce qui permet de rappeler en quelques minutes.

## Erreurs fréquentes

- Laisser en ligne des biens déjà vendus.
- Publier des photos floues ou trompeuses.
- Masquer le prix sans explication sur tous les biens.
- Créer des centaines de pages quartiers identiques.
- Ne pas indiquer la référence du bien dans les demandes reçues.
`,
        faqs: [
          {
            question: 'Un site immobilier doit-il afficher les prix ?',
            answer:
              'Afficher le prix ou une fourchette réduit les demandes non qualifiées. Si vous ne pouvez pas l’afficher pour certains biens, expliquez pourquoi et proposez un contact rapide.',
          },
          {
            question: 'Faut-il un site si l’on publie déjà sur les portails immobiliers ?',
            answer:
              'Les portails apportent de la visibilité, mais votre site vous permet de présenter votre marque, de capter les demandes sans intermédiaire, de construire votre référencement et de garder la relation avec vos clients.',
          },
          {
            question: 'Comment générer des demandes de visite qualifiées ?',
            answer:
              'Des fiches complètes avec prix, des photos réelles, un formulaire qui demande budget et délai, et un rappel rapide par un conseiller améliorent nettement la qualité des demandes.',
          },
        ],
      },
      en: {
        title: 'Real-estate website design: what agents and developers need',
        slug: 'real-estate-website-design-guide',
        keyword: 'real estate agent web design',
        seoTitle: 'Real-estate website design: what agents and developers need',
        seoDescription:
          'Property search, detailed listings, neighbourhood pages, new developments, viewing requests, WhatsApp and local SEO: key features of a real-estate website.',
        excerpt:
          'A real-estate website must first help buyers find the right property and request a viewing. Here are the essential features for an agency or developer in Morocco.',
        body: `
An effective real-estate website does three jobs: help people quickly find a relevant property, give enough reliable information to decide to visit, and turn that interest into a viewing or call-back request. For an agency, search and listing freshness come first; for a developer, detailed presentation of each project and buyer qualification.

## 1. Simple, fast search

- Essential filters: city, neighbourhood, property type, budget, area, bedrooms, sale or rent.
- Mobile-friendly results with photo, price, area and neighbourhood.
- Sorting by price or date.
- Clean URLs for key searches (e.g. apartments for sale in a given neighbourhood) that can become indexable pages.

## 2. Complete listings

Each listing should answer the questions asked by phone: price, area, floor, orientation, service charges, parking, condition, availability, legal status where relevant. Add real, recent photos, a floor plan, a video or virtual tour and a neighbourhood map. Remove sold or let properties quickly: stale listings destroy trust.

## 3. Useful neighbourhood and city pages

Buyers search by neighbourhood. One page per neighbourhood you genuinely cover, with concrete information (schools, transport, shops, types of available property) and the list of listings, answers those searches. Avoid auto-generated pages with the same text for every neighbourhood.

## 4. For developers: one page per project

- Project overview, location, unit types and sizes.
- Plans, construction progress, announced delivery date.
- Reservation conditions and sales contact.
- A qualifying form: unit type, budget, financing, timeline.

## 5. Conversions that fit

- A visible “request a viewing” button on every listing.
- A pre-filled WhatsApp link including the property reference.
- One-tap calling on mobile.
- A short form with Law 09-08-compliant consent.
- Email alerts for new properties matching saved criteria.

## 6. SEO and local presence

Set up a complete Google Business Profile for the agency with authentic reviews. Use structured data suited to your organisation and listings, and refine titles of neighbourhood and project pages. Compress photos: real-estate sites are image-heavy and mobile speed depends on it.

## 7. Tracking and CRM

Track viewing requests by property, neighbourhood and source (SEO, Google Ads, Meta, portals). Connect forms to a CRM to assign each request to an agent and follow it to signature.

## Practical example

An agency in Rabat manages properties in four neighbourhoods. The site offers search by neighbourhood and budget, one page per neighbourhood with listings and useful information, full listings with a WhatsApp button including the property reference, and email alerts. Each request lands in the CRM with the property attached, so agents can call back within minutes.

## Common mistakes

- Leaving sold properties online.
- Publishing blurry or misleading photos.
- Hiding prices on every property without explanation.
- Creating hundreds of identical neighbourhood pages.
- Not capturing the property reference in incoming requests.
`,
        faqs: [
          {
            question: 'Should a real-estate website show prices?',
            answer:
              'Showing the price or a range reduces unqualified enquiries. If you cannot show it for some properties, explain why and offer a quick contact.',
          },
          {
            question: 'Do I need a website if I already use property portals?',
            answer:
              'Portals bring visibility, but your own site lets you present your brand, capture enquiries without an intermediary, build SEO and keep the client relationship.',
          },
          {
            question: 'How can I get qualified viewing requests?',
            answer:
              'Complete listings with prices, real photos, a form asking for budget and timeline, and a fast call-back from an agent clearly improve enquiry quality.',
          },
        ],
      },
      ar: {
        title: 'موقع إلكتروني عقاري: ما تحتاجه الوكالات والمنعشون العقاريون',
        slug: 'موقع-الكتروني-عقاري',
        keyword: 'موقع عقاري',
        seoTitle: 'موقع إلكتروني عقاري: احتياجات الوكالات والمنعشين',
        seoDescription:
          'البحث عن العقارات والصفحات المفصلة وصفحات الأحياء والمشاريع الجديدة ونماذج الزيارة وواتساب وSEO المحلي والقياس: الوظائف الأساسية لموقع عقاري.',
        excerpt:
          'يجب أن يساعد الموقع العقاري المشتري أولا على إيجاد العقار المناسب وطلب زيارته. إليك الوظائف الضرورية لوكالة أو منعش عقاري في المغرب.',
        body: `
يؤدي الموقع العقاري الفعال ثلاث مهام: تمكين الزائر من إيجاد عقار مناسب بسرعة، وتقديم معلومات موثوقة كافية لاتخاذ قرار الزيارة، وتحويل هذا الاهتمام إلى طلب زيارة أو اتصال. بالنسبة للوكالة، الأولوية للبحث وتحديث الإعلانات، وبالنسبة للمنعش العقاري، للتقديم المفصل لكل مشروع وتأهيل المشترين.

## 1. بحث بسيط وسريع

- مرشحات أساسية: المدينة والحي ونوع العقار والميزانية والمساحة وعدد الغرف والبيع أو الكراء.
- نتائج واضحة على الهاتف بالصورة والسعر والمساحة والحي.
- ترتيب حسب السعر أو تاريخ النشر.
- روابط نظيفة لعمليات البحث المهمة (مثلا شقق للبيع في حي معين) يمكن أن تصبح صفحات قابلة للفهرسة.

## 2. صفحات عقارات كاملة

يجب أن تجيب كل صفحة عن الأسئلة التي تُطرح بالهاتف: السعر والمساحة والطابق والاتجاه والتكاليف والمرآب والحالة والتوفر والوضعية القانونية عند الحاجة. أضف صورا حقيقية وحديثة ومخططا وفيديو أو جولة افتراضية وخريطة للحي. واحذف بسرعة العقارات المبيعة أو المكتراة، فالإعلان المتجاوز يهدم الثقة.

## 3. صفحات أحياء ومدن مفيدة

يبحث المشترون حسب الحي. صفحة لكل حي تغطيه فعلا، بمعلومات ملموسة (المدارس والنقل والمتاجر وأنواع العقارات المتوفرة) ولائحة الإعلانات، تجيب عن عمليات البحث هذه. وتجنب الصفحات المولدة آليا بالنص نفسه لكل حي.

## 4. بالنسبة للمنعشين: صفحة لكل مشروع

- تقديم المشروع والموقع وأنواع الشقق والمساحات.
- المخططات وتقدم الأشغال وتاريخ التسليم المعلن.
- شروط الحجز والاتصال بالمصلحة التجارية.
- نموذج للتأهيل: النوع المطلوب والميزانية والتمويل والأجل.

## 5. تحويلات مناسبة

- زر «طلب زيارة» ظاهر في كل صفحة عقار.
- رابط واتساب جاهز يتضمن مرجع العقار.
- اتصال بنقرة واحدة على الهاتف.
- نموذج قصير مع موافقة مطابقة للقانون 09-08.
- تنبيه بالبريد عند توفر عقارات جديدة تطابق المعايير.

## 6. SEO والحضور المحلي

أنشئ ملف Google Business Profile كاملا للوكالة مع تقييمات حقيقية. واستعمل بيانات منظمة مناسبة لمؤسستك وإعلاناتك، واعتن بعناوين صفحات الأحياء والمشاريع. واضغط الصور، فالموقع العقاري مثقل بالصور وسرعته على الهاتف تتوقف على ذلك.

## 7. القياس ونظام CRM

تابع طلبات الزيارة حسب العقار والحي والمصدر (SEO وإعلانات Google وMeta والبوابات العقارية). واربط النماذج بنظام CRM لإسناد كل طلب إلى مستشار ومتابعته حتى التوقيع.

## مثال عملي

وكالة في الرباط تدير عقارات في أربعة أحياء. يتيح الموقع البحث حسب الحي والميزانية، وصفحة لكل حي بإعلاناته ومعلومات مفيدة، وصفحات كاملة بزر واتساب يتضمن مرجع العقار، وتنبيهات بالبريد. ويصل كل طلب إلى نظام CRM مع العقار المعني، مما يسمح بالاتصال خلال دقائق.

## أخطاء شائعة

- ترك عقارات مبيعة على الموقع.
- نشر صور ضبابية أو مضللة.
- إخفاء السعر في كل العقارات دون تفسير.
- إنشاء مئات صفحات الأحياء المتطابقة.
- عدم تسجيل مرجع العقار في الطلبات المستلمة.
`,
        faqs: [
          {
            question: 'هل يجب عرض الأسعار في الموقع العقاري؟',
            answer:
              'عرض السعر أو مجال سعري يقلل الطلبات غير المؤهلة. وإذا لم تستطع عرضه لبعض العقارات، فاشرح السبب واقترح اتصالا سريعا.',
          },
          {
            question: 'هل أحتاج إلى موقع إذا كنت أنشر في البوابات العقارية؟',
            answer:
              'تمنح البوابات ظهورا، لكن موقعك يتيح تقديم علامتك والحصول على الطلبات دون وسيط وبناء SEO والحفاظ على العلاقة مع العملاء.',
          },
          {
            question: 'كيف أحصل على طلبات زيارة مؤهلة؟',
            answer:
              'تحسن الصفحات الكاملة بالأسعار والصور الحقيقية ونموذج يسأل عن الميزانية والأجل والاتصال السريع من المستشار جودة الطلبات بوضوح.',
          },
        ],
      },
    },
  },
  {
    key: 'medias-digitaux',
    opps: [66],
    category: 'strategy',
    services: [101, 102],
    tools: ['utm', 'roas', 'cpa-target'],
    kp: 'digital media|médias? (digitaux|numériques)|الإعلام الرقمي',
    sources: [
      {
        title: 'Google Analytics 4 — Aide (attribution et canaux)',
        url: 'https://support.google.com/analytics/',
      },
      { title: 'Google Ads — Aide', url: 'https://support.google.com/google-ads/' },
      { title: 'Meta Business — Centre d’aide', url: 'https://www.facebook.com/business/help' },
    ],
    loc: {
      fr: {
        title: 'Médias digitaux en marketing : owned, paid, earned et le bon mix',
        slug: 'medias-digitaux-marketing-owned-paid-earned',
        keyword: 'médias digitaux marketing',
        seoTitle: 'Médias digitaux en marketing : owned, paid, earned',
        seoDescription:
          'Médias possédés, payés et gagnés : rôles, exemples, forces et limites, construction d’un mix digital et mesure de la contribution de chaque canal à vos ventes.',
        excerpt:
          'Site, réseaux sociaux, publicité, presse, avis : tous les médias digitaux ne jouent pas le même rôle. Le cadre owned, paid, earned aide à construire un mix équilibré.',
        body: `
Les médias digitaux se répartissent en trois familles complémentaires : les médias **possédés** (owned), que vous contrôlez, comme votre site ou votre newsletter ; les médias **payés** (paid), où vous achetez de la visibilité, comme Google Ads ou Meta Ads ; et les médias **gagnés** (earned), que d’autres vous accordent, comme les articles de presse, les avis ou les partages. Un bon mix les fait travailler ensemble : le payé accélère, le possédé convertit, le gagné crédibilise.

## Les médias possédés (owned)

Votre site web, votre blog, vos comptes de réseaux sociaux, votre newsletter, votre application, votre fiche Google Business Profile. Vous contrôlez le message et la relation.

- **Forces** : coût marginal faible, contenus durables, données de première main.
- **Limites** : l’audience se construit lentement ; la portée organique des réseaux est limitée.

## Les médias payés (paid)

Recherche payante (Google Ads), publicité sociale (Meta, TikTok, LinkedIn), display et vidéo (YouTube), annonces sur des portails, partenariats sponsorisés.

- **Forces** : visibilité immédiate, ciblage précis, résultats mesurables.
- **Limites** : la visibilité s’arrête avec le budget ; les coûts augmentent avec la concurrence.

## Les médias gagnés (earned)

Articles de presse, mentions dans des blogs, avis clients, recommandations, partages spontanés, citations dans les réponses des assistants IA.

- **Forces** : crédibilité élevée, effet durable sur la notoriété et le référencement.
- **Limites** : difficile à contrôler et à planifier ; dépend de la qualité réelle de votre offre.

## Construire un mix cohérent

1. **Commencer par le possédé** : un site rapide, clair et mesuré, qui convertit. Sans lui, chaque dirham publicitaire est en partie gaspillé.
2. **Ajouter le payé là où l’intention existe** : recherches Google à forte intention, puis réseaux sociaux pour la découverte.
3. **Provoquer le gagné** : demander des avis à chaque client satisfait, publier des contenus dignes d’être cités, entretenir les relations presse.
4. **Faire circuler** : une publicité qui fonctionne devient un contenu organique ; un article de presse est relayé sur vos réseaux et votre site.

## Mesurer la contribution de chaque média

Utilisez des liens UTM pour toutes les campagnes, configurez les conversions dans Google Analytics 4 et comparez les canaux sur le coût par demande et par vente. Gardez en tête que le parcours est souvent multi-canal : une personne voit une vidéo sur Instagram, cherche votre nom sur Google, lit des avis puis demande un devis. Les modèles d’attribution aident à répartir le mérite, sans jamais être parfaits.

## Exemple pratique

Une clinique dentaire à Casablanca structure son mix : site avec une page par soin et formulaire de rendez-vous (possédé), Google Ads sur les recherches de soins dans la ville et vidéos explicatives sur Instagram (payé), avis Google demandés après chaque soin et article dans un média santé local (gagné). Chaque mois, elle compare le coût par rendez-vous par canal et la part des patients venus après avoir lu les avis.

## Erreurs fréquentes

- Tout miser sur la publicité sans site capable de convertir.
- Négliger les avis clients, pourtant décisifs.
- Juger chaque canal isolément sans regarder le parcours complet.
- Publier sur les réseaux sans objectif ni mesure.
`,
        faqs: [
          {
            question: 'Que signifie owned, paid et earned media ?',
            answer:
              'Owned désigne les médias que vous possédez (site, réseaux, newsletter), paid ceux où vous payez pour être visible (publicité), earned la visibilité que d’autres vous accordent (presse, avis, partages).',
          },
          {
            question: 'Quel média digital privilégier pour une PME ?',
            answer:
              'Commencez par un site qui convertit et une fiche Google complète, ajoutez la publicité sur les recherches à forte intention, puis développez avis et contenus. L’équilibre dépend de votre marché et de votre budget.',
          },
          {
            question: 'Comment savoir quel canal rapporte le plus ?',
            answer:
              'Taguez les liens avec des UTM, suivez les conversions dans Google Analytics et comparez le coût par demande ou par vente de chaque canal, en tenant compte des parcours multi-canaux.',
          },
        ],
      },
      en: {
        title: 'Digital media in marketing: owned, paid, earned and the right mix',
        slug: 'digital-media-in-marketing',
        keyword: 'digital media in marketing',
        seoTitle: 'Digital media in marketing: owned, paid, earned explained',
        seoDescription:
          'Owned, paid and earned media: roles, examples, strengths and limits, building a digital mix and measuring each channel’s contribution to your sales.',
        excerpt:
          'Website, social media, ads, press, reviews: digital media do not all play the same role. The owned, paid, earned framework helps build a balanced mix.',
        body: `
Digital media fall into three complementary families: **owned** media you control, such as your website or newsletter; **paid** media where you buy visibility, such as Google Ads or Meta Ads; and **earned** media others give you, such as press articles, reviews or shares. A good mix makes them work together: paid accelerates, owned converts, earned builds credibility.

## Owned media

Your website, blog, social accounts, newsletter, app and Google Business Profile. You control the message and the relationship.

- **Strengths**: low marginal cost, lasting content, first-party data.
- **Limits**: audiences build slowly; organic social reach is limited.

## Paid media

Paid search (Google Ads), social ads (Meta, TikTok, LinkedIn), display and video (YouTube), portal listings, sponsored partnerships.

- **Strengths**: immediate visibility, precise targeting, measurable results.
- **Limits**: visibility stops with the budget; costs rise with competition.

## Earned media

Press articles, blog mentions, customer reviews, referrals, spontaneous shares, citations in AI assistants’ answers.

- **Strengths**: high credibility, lasting effect on awareness and SEO.
- **Limits**: hard to control and plan; depends on the real quality of your offer.

## Building a coherent mix

1. **Start with owned**: a fast, clear, tracked website that converts. Without it, part of every advertising dirham is wasted.
2. **Add paid where intent exists**: high-intent Google searches first, then social media for discovery.
3. **Encourage earned**: ask every satisfied customer for a review, publish content worth citing, maintain press relations.
4. **Make them circulate**: a winning ad becomes organic content; a press article is shared on your channels and site; a strong review is quoted, with permission, on the relevant service page.
5. **Review the balance quarterly**: shift budget towards the channels whose cost per enquiry and per sale improve, and keep investing in owned assets that compound over time.

## Measuring each medium’s contribution

Use UTM links for every campaign, set up conversions in Google Analytics 4 and compare channels on cost per enquiry and per sale. Remember journeys are often multi-channel: someone sees an Instagram video, searches your name on Google, reads reviews, then requests a quote. Attribution models help share credit, but are never perfect.

## Practical example

A dental clinic in Casablanca structures its mix: a website with one page per treatment and an appointment form (owned), Google Ads on treatment searches in the city and explainer videos on Instagram (paid), Google reviews requested after each treatment and an article in a local health outlet (earned). Each month it compares cost per appointment by channel and the share of patients who came after reading reviews.

## Common mistakes

- Betting everything on ads without a site that converts.
- Neglecting customer reviews, which are decisive.
- Judging each channel in isolation without looking at the full journey.
- Posting on social media without goals or tracking.
`,
        faqs: [
          {
            question: 'What do owned, paid and earned media mean?',
            answer:
              'Owned media are those you own (website, social accounts, newsletter), paid media those where you pay for visibility (ads), earned media the visibility others give you (press, reviews, shares).',
          },
          {
            question: 'Which digital medium should an SME prioritise?',
            answer:
              'Start with a converting website and a complete Google profile, add ads on high-intent searches, then grow reviews and content. The balance depends on your market and budget.',
          },
          {
            question: 'How do I know which channel pays off most?',
            answer:
              'Tag links with UTMs, track conversions in Google Analytics and compare each channel’s cost per enquiry or sale, taking multi-channel journeys into account.',
          },
        ],
      },
      ar: {
        title: 'الوسائط الرقمية في التسويق: المملوكة والمدفوعة والمكتسبة',
        slug: 'الوسائط-الرقمية-في-التسويق',
        keyword: 'الإعلام الرقمي في التسويق',
        seoTitle: 'الوسائط الرقمية في التسويق: المملوكة والمدفوعة والمكتسبة',
        seoDescription:
          'الوسائط المملوكة والمدفوعة والمكتسبة: الأدوار والأمثلة ونقاط القوة والحدود وبناء مزيج رقمي وقياس مساهمة كل قناة في مبيعاتك.',
        excerpt:
          'الموقع ووسائل التواصل والإعلانات والصحافة والتقييمات: لا تؤدي كل الوسائط الرقمية الدور نفسه. يساعد إطار المملوك والمدفوع والمكتسب على بناء مزيج متوازن.',
        body: `
تنقسم الوسائط الرقمية إلى ثلاث عائلات متكاملة: الوسائط **المملوكة** التي تتحكم فيها مثل موقعك أو نشرتك البريدية، والوسائط **المدفوعة** التي تشتري فيها الظهور مثل إعلانات Google وMeta، والوسائط **المكتسبة** التي يمنحك إياها الآخرون مثل المقالات الصحفية والتقييمات والمشاركات. المزيج الجيد يجعلها تعمل معا: المدفوع يسرّع، والمملوك يحوّل، والمكتسب يمنح المصداقية.

## الوسائط المملوكة

موقعك ومدونتك وحساباتك على وسائل التواصل ونشرتك البريدية وتطبيقك وملف Google Business Profile. أنت من يتحكم في الرسالة والعلاقة.

- **نقاط القوة**: تكلفة إضافية ضعيفة ومحتوى دائم وبيانات مباشرة.
- **الحدود**: الجمهور يُبنى ببطء، والوصول الطبيعي في وسائل التواصل محدود.

## الوسائط المدفوعة

البحث المدفوع (إعلانات Google)، والإعلانات الاجتماعية (Meta وتيك توك ولينكدإن)، والإعلانات المصورة والفيديو (يوتيوب)، والإعلانات في البوابات، والشراكات الممولة.

- **نقاط القوة**: ظهور فوري واستهداف دقيق ونتائج قابلة للقياس.
- **الحدود**: يتوقف الظهور بتوقف الميزانية، وترتفع التكاليف مع المنافسة.

## الوسائط المكتسبة

المقالات الصحفية والإشارات في المدونات وتقييمات العملاء والتوصيات والمشاركات العفوية والاستشهاد في إجابات مساعدات الذكاء الاصطناعي.

- **نقاط القوة**: مصداقية عالية وأثر دائم على الشهرة وSEO.
- **الحدود**: يصعب التحكم فيها والتخطيط لها، وتتوقف على الجودة الحقيقية لعرضك.

## بناء مزيج متناسق

1. **ابدأ بالمملوك**: موقع سريع وواضح ومقاس يحوّل الزوار، فبدونه يضيع جزء من كل درهم إعلاني.
2. **أضف المدفوع حيث توجد النية**: عمليات البحث ذات النية القوية على Google أولا، ثم وسائل التواصل للاكتشاف.
3. **شجّع المكتسب**: اطلب تقييما من كل عميل راض، وانشر محتوى يستحق الاستشهاد، وحافظ على العلاقات الصحفية.
4. **اجعلها تتكامل**: الإعلان الناجح يصبح محتوى طبيعيا، والمقال الصحفي يُنشر في قنواتك وموقعك.

## قياس مساهمة كل وسيط

استعمل روابط UTM في كل الحملات، واضبط التحويلات في Google Analytics 4، وقارن القنوات حسب تكلفة الطلب والبيع. وتذكر أن مسار العميل غالبا متعدد القنوات: يشاهد فيديو على إنستغرام، ثم يبحث عن اسمك في Google، ويقرأ التقييمات، ثم يطلب عرض سعر. تساعد نماذج النسب على توزيع الفضل دون أن تكون مثالية أبدا.

## مثال عملي

عيادة أسنان في الدار البيضاء تنظم مزيجها: موقع بصفحة لكل علاج ونموذج موعد (مملوك)، وإعلانات Google على عمليات البحث عن العلاجات في المدينة وفيديوهات توضيحية على إنستغرام (مدفوع)، وتقييمات Google تُطلب بعد كل علاج ومقال في منبر صحي محلي (مكتسب). وتقارن كل شهر تكلفة الموعد حسب القناة ونسبة المرضى الذين جاؤوا بعد قراءة التقييمات.

## أخطاء شائعة

- المراهنة على الإعلانات وحدها دون موقع قادر على التحويل.
- إهمال تقييمات العملاء رغم أهميتها الحاسمة.
- الحكم على كل قناة بمعزل عن المسار الكامل.
- النشر في وسائل التواصل دون هدف أو قياس.
`,
        faqs: [
          {
            question: 'ماذا تعني الوسائط المملوكة والمدفوعة والمكتسبة؟',
            answer:
              'المملوكة هي التي تملكها (الموقع والحسابات والنشرة)، والمدفوعة هي التي تدفع فيها مقابل الظهور (الإعلانات)، والمكتسبة هي الظهور الذي يمنحك إياه الآخرون (الصحافة والتقييمات والمشاركات).',
          },
          {
            question: 'ما الوسيط الرقمي الذي يجب أن تبدأ به مقاولة صغيرة؟',
            answer:
              'ابدأ بموقع يحوّل الزوار وملف Google كامل، ثم أضف الإعلانات على عمليات البحث ذات النية القوية، ثم طوّر التقييمات والمحتوى. ويتوقف التوازن على سوقك وميزانيتك.',
          },
          {
            question: 'كيف أعرف القناة الأكثر مردودية؟',
            answer:
              'ضع UTM على الروابط، وتتبع التحويلات في Google Analytics، وقارن تكلفة الطلب أو البيع لكل قناة مع مراعاة المسارات متعددة القنوات.',
          },
        ],
      },
    },
  },
  {
    key: 'partenaire-ecommerce',
    opps: [86],
    category: 'ecommerce',
    services: [115, 112],
    tools: ['roas', 'conversion-rate', 'clv'],
    kp: '(ecommerce|e-commerce).*(develop|agence|agency|company|developer)|(agence|agency).*(e-?commerce)',
    sources: [
      { title: 'Shopify — Centre d’aide', url: 'https://help.shopify.com/' },
      { title: 'WooCommerce — Documentation', url: 'https://woocommerce.com/documentation/' },
      {
        title: 'OWASP — Top 10 des risques de sécurité web',
        url: 'https://owasp.org/www-project-top-ten/',
      },
    ],
    loc: {
      fr: {
        title: 'Choisir un prestataire de développement e-commerce : critères et méthode',
        slug: 'choisir-prestataire-developpement-ecommerce',
        keyword: 'agence création site ecommerce',
        seoTitle: 'Choisir un prestataire e-commerce : critères et méthode',
        seoDescription:
          'Cahier des charges, plateforme, références, intégrations, sécurité, propriété du code et maintenance : comment choisir votre prestataire e-commerce.',
        excerpt:
          'Une boutique en ligne est un projet technique et commercial. Voici comment rédiger le besoin, comparer les prestataires et sécuriser le contrat.',
        body: `
Choisir un prestataire de développement e-commerce se fait en cinq étapes : formaliser le besoin dans un cahier des charges court, vérifier la maîtrise de la plateforme adaptée, contrôler les références réelles, évaluer la méthode (sécurité, performance, tests) et sécuriser le contrat (propriété, maintenance, réversibilité). Le prix seul est un mauvais critère : une boutique lente ou instable coûte bien plus en ventes perdues.

## 1. Écrire un cahier des charges utile

Une à trois pages suffisent si elles répondent aux bonnes questions :

- Taille du catalogue, variantes, nombre de langues et de devises.
- Modes de paiement (carte via passerelle locale, paiement à la livraison) et livraison.
- Intégrations : ERP, gestion de stock, transporteurs, CRM, comptabilité.
- Fonctions spécifiques : B2B avec prix par client, abonnements, marketplace.
- Objectifs : volume de commandes attendu, délais, budget.

## 2. Vérifier la plateforme proposée

Le prestataire doit expliquer pourquoi il recommande Shopify, WooCommerce, une autre plateforme ou un développement sur mesure pour votre cas précis, avec les coûts récurrents associés (abonnements, applications, hébergement). Méfiez-vous d’un prestataire qui propose toujours la même solution quel que soit le besoin.

## 3. Contrôler les références

- Demandez des boutiques en ligne actives, comparables à votre projet.
- Testez-les vous-même sur mobile : vitesse, recherche, tunnel de commande.
- Contactez un ou deux clients avec l’accord du prestataire.
- Vérifiez la réalité des avis publiés et des certifications annoncées.

## 4. Évaluer la méthode

- **Sécurité** : mises à jour, sauvegardes, gestion des accès, bonnes pratiques face aux risques courants (OWASP).
- **Performance** : objectifs de vitesse sur mobile, optimisation des images, limitation des scripts.
- **Tests** : commandes test sur chaque moyen de paiement et chaque zone de livraison.
- **SEO** : migration des URL et redirections si vous remplacez un site existant.
- **Mesure** : suivi des ventes dans Google Analytics, pixel Meta, Google Merchant Center.
- **Formation** : votre équipe doit savoir gérer produits, commandes et promotions.

## 5. Sécuriser le contrat

- Propriété du nom de domaine, des comptes et du code ou des thèmes développés.
- Accès administrateur à votre nom dès le départ.
- Périmètre précis, planning, recette et conditions de paiement par étapes.
- Maintenance : délais d’intervention, mises à jour, coût mensuel.
- Réversibilité : remise des fichiers et accès en fin de collaboration.

## Comparer les offres

Placez les devis dans un tableau : plateforme, fonctionnalités incluses, intégrations, délais, maintenance, coûts récurrents, propriété. Deux devis éloignés couvrent rarement le même périmètre.

## Exemple pratique

Un distributeur de matériel électrique à Casablanca veut vendre aux particuliers et aux installateurs. Cahier des charges : 2 000 références, prix professionnels après connexion, synchronisation du stock avec l’ERP, paiement par carte et à la livraison. Trois prestataires consultés ; celui retenu a présenté une boutique B2B comparable, un plan de tests détaillé et un contrat qui laisse la propriété du code au client.

## Erreurs fréquentes

- Choisir sur le prix sans comparer les périmètres.
- Ne pas prévoir la maintenance après la mise en ligne.
- Laisser le domaine et les comptes au nom du prestataire.
- Oublier les redirections lors d’une refonte.
`,
        faqs: [
          {
            question: 'Combien de temps dure un projet e-commerce ?',
            answer:
              'Cela dépend du catalogue, des intégrations et de la disponibilité des contenus : de quelques semaines pour une boutique simple sur une plateforme existante à plusieurs mois pour un projet avec ERP et fonctions B2B.',
          },
          {
            question: 'Faut-il un développement sur mesure ?',
            answer:
              'Rarement au départ. Une plateforme éprouvée couvre la majorité des besoins ; le sur-mesure se justifie pour des intégrations ou des fonctions métier spécifiques.',
          },
          {
            question: 'Que doit inclure la maintenance ?',
            answer:
              'Les mises à jour de sécurité, les sauvegardes, la surveillance, la correction des anomalies et un délai d’intervention défini, avec un coût mensuel clair.',
          },
        ],
      },
      en: {
        title: 'Choosing an e-commerce development partner: criteria and process',
        slug: 'choosing-ecommerce-development-partner',
        keyword: 'ecommerce software development company',
        seoTitle: 'Choosing an e-commerce development partner: criteria',
        seoDescription:
          'Brief, platform, references, integrations, security, code ownership, maintenance and contract: how to choose your e-commerce development partner.',
        excerpt:
          'An online store is a technical and commercial project. Here is how to write the brief, compare providers and secure the contract.',
        body: `
Choosing an e-commerce development partner takes five steps: write a short brief, check mastery of the right platform, verify real references, assess method (security, performance, testing) and secure the contract (ownership, maintenance, reversibility). Price alone is a poor criterion: a slow or unstable store costs far more in lost sales.

## 1. Write a useful brief

One to three pages are enough if they answer the right questions:

- Catalogue size, variants, number of languages and currencies.
- Payment methods (cards via a local gateway, cash on delivery) and delivery.
- Integrations: ERP, stock management, couriers, CRM, accounting.
- Specific features: B2B pricing per customer, subscriptions, marketplace.
- Goals: expected order volume, timeline, budget.

## 2. Check the proposed platform

The provider should explain why they recommend Shopify, WooCommerce, another platform or a custom build for your specific case, with associated recurring costs (subscriptions, apps, hosting). Be wary of a provider who always proposes the same solution regardless of the need.

## 3. Verify references

- Ask for live stores comparable to your project.
- Test them yourself on mobile: speed, search, checkout.
- Contact one or two clients with the provider’s agreement.
- Check that published reviews and claimed certifications are real.

## 4. Assess the method

- **Security**: updates, backups, access management, good practice against common risks (OWASP).
- **Performance**: mobile speed targets, image optimisation, limited scripts.
- **Testing**: test orders with every payment method and delivery zone.
- **SEO**: URL migration and redirects if replacing an existing site.
- **Tracking**: sales in Google Analytics, Meta pixel, Google Merchant Center.
- **Training**: your team must be able to manage products, orders and promotions.

## 5. Secure the contract

- Ownership of the domain, accounts and developed code or themes.
- Admin access in your name from the start.
- Precise scope, schedule, acceptance testing and staged payments.
- Maintenance: response times, updates, monthly cost.
- Reversibility: handover of files and access at the end.

## Compare offers

Put quotes in a table: platform, included features, integrations, timeline, maintenance, recurring costs, ownership. Two very different quotes rarely cover the same scope.

## Practical example

An electrical supplies distributor in Casablanca wants to sell to consumers and installers. Brief: 2,000 SKUs, trade prices after login, stock sync with the ERP, card and cash-on-delivery payment. Three providers consulted; the one selected showed a comparable B2B store, a detailed test plan and a contract leaving code ownership with the client.

## Common mistakes

- Choosing on price without comparing scope.
- Not planning maintenance after launch.
- Leaving domain and accounts in the provider’s name.
- Forgetting redirects during a redesign.
`,
        faqs: [
          {
            question: 'How long does an e-commerce project take?',
            answer:
              'It depends on catalogue, integrations and content readiness: from a few weeks for a simple store on an existing platform to several months for a project with ERP and B2B features.',
          },
          {
            question: 'Do I need a custom build?',
            answer:
              'Rarely at first. A proven platform covers most needs; custom development is justified for specific integrations or business features.',
          },
          {
            question: 'What should maintenance include?',
            answer:
              'Security updates, backups, monitoring, bug fixing and a defined response time, with a clear monthly cost.',
          },
        ],
      },
      ar: {
        title: 'اختيار شريك لتطوير التجارة الإلكترونية: المعايير والمنهجية',
        slug: 'اختيار-شريك-تطوير-التجارة-الالكترونية',
        keyword: 'شركة تطوير متجر الكتروني',
        seoTitle: 'اختيار شريك لتطوير التجارة الإلكترونية: المعايير',
        seoDescription:
          'دفتر التحملات والمنصة والمراجع القابلة للتحقق والربط والأمان والأداء وملكية الشفرة والصيانة والعقد: كيف تختار شريكك في التجارة الإلكترونية.',
        excerpt:
          'المتجر الإلكتروني مشروع تقني وتجاري. إليك كيف تكتب حاجتك وتقارن بين مقدمي الخدمة وتؤمّن العقد.',
        body: `
يمر اختيار شريك لتطوير التجارة الإلكترونية بخمس مراحل: كتابة الحاجة في دفتر تحملات قصير، والتحقق من إتقان المنصة المناسبة، ومراقبة المراجع الحقيقية، وتقييم المنهجية (الأمان والأداء والاختبارات)، ثم تأمين العقد (الملكية والصيانة وإمكانية الانتقال). السعر وحده معيار سيئ، فالمتجر البطيء أو غير المستقر يكلف أكثر بكثير في المبيعات الضائعة.

## 1. اكتب دفتر تحملات مفيدا

تكفي صفحة إلى ثلاث صفحات إذا أجابت عن الأسئلة الصحيحة:

- حجم الكتالوج والخيارات وعدد اللغات والعملات.
- طرق الدفع (البطاقة عبر بوابة محلية والدفع عند الاستلام) والتوصيل.
- الربط: نظام تسيير المقاولة وتدبير المخزون وشركات التوصيل ونظام CRM والمحاسبة.
- وظائف خاصة: أسعار مهنية لكل عميل، اشتراكات، سوق متعدد البائعين.
- الأهداف: حجم الطلبات المتوقع والآجال والميزانية.

## 2. تحقق من المنصة المقترحة

يجب أن يشرح مقدم الخدمة لماذا يوصي بـ Shopify أو WooCommerce أو منصة أخرى أو تطوير مخصص في حالتك بالذات، مع التكاليف المتكررة (الاشتراكات والتطبيقات والاستضافة). واحذر ممن يقترح دائما الحل نفسه مهما كانت الحاجة.

## 3. راقب المراجع

- اطلب متاجر إلكترونية نشطة مشابهة لمشروعك.
- جربها بنفسك على الهاتف: السرعة والبحث ومسار الطلب.
- تواصل مع عميل أو اثنين بموافقة مقدم الخدمة.
- تحقق من حقيقة التقييمات المنشورة والشهادات المعلنة.

## 4. قيّم المنهجية

- **الأمان**: التحديثات والنسخ الاحتياطية وتدبير الصلاحيات والممارسات الجيدة أمام المخاطر الشائعة (OWASP).
- **الأداء**: أهداف السرعة على الهاتف وتحسين الصور وتقليل السكريبتات.
- **الاختبارات**: طلبات تجريبية بكل طريقة دفع وكل منطقة توصيل.
- **SEO**: نقل الروابط وإعادة التوجيه عند تعويض موقع قائم.
- **القياس**: تتبع المبيعات في Google Analytics وبكسل Meta وGoogle Merchant Center.
- **التكوين**: يجب أن يعرف فريقك تدبير المنتجات والطلبات والعروض.

## 5. أمّن العقد

- ملكية اسم النطاق والحسابات والشفرة أو القوالب المطورة.
- صلاحية المدير باسمك منذ البداية.
- نطاق دقيق وجدول زمني واختبار للتسلم وأداء على مراحل.
- الصيانة: آجال التدخل والتحديثات والتكلفة الشهرية.
- إمكانية الانتقال: تسليم الملفات والصلاحيات في نهاية التعاون.

## قارن العروض

ضع العروض في جدول: المنصة والوظائف المشمولة والربط والآجال والصيانة والتكاليف المتكررة والملكية. نادرا ما يغطي عرضان متباعدان جدا النطاق نفسه.

## مثال عملي

موزع معدات كهربائية في الدار البيضاء يريد البيع للأفراد والمركّبين. دفتر التحملات: 2000 مرجع، وأسعار مهنية بعد تسجيل الدخول، ومزامنة المخزون مع نظام التسيير، والدفع بالبطاقة وعند الاستلام. استُشير ثلاثة مقدمي خدمة، واختير من قدم متجرا مهنيا مشابها وخطة اختبارات مفصلة وعقدا يترك ملكية الشفرة للعميل.

## أخطاء شائعة

- الاختيار حسب السعر دون مقارنة النطاق.
- عدم التخطيط للصيانة بعد الإطلاق.
- ترك النطاق والحسابات باسم مقدم الخدمة.
- نسيان إعادة التوجيه عند إعادة تصميم الموقع.
`,
        faqs: [
          {
            question: 'كم يستغرق مشروع تجارة إلكترونية؟',
            answer:
              'يتوقف ذلك على الكتالوج والربط وجاهزية المحتوى: من بضعة أسابيع لمتجر بسيط على منصة قائمة إلى عدة أشهر لمشروع يتضمن نظام تسيير ووظائف مهنية.',
          },
          {
            question: 'هل أحتاج إلى تطوير مخصص؟',
            answer:
              'نادرا في البداية، فالمنصات المجربة تغطي أغلب الحاجات، ويُبرَّر التطوير المخصص بربط أو وظائف مهنية خاصة.',
          },
          {
            question: 'ماذا يجب أن تشمل الصيانة؟',
            answer:
              'تحديثات الأمان والنسخ الاحتياطية والمراقبة وتصحيح الأعطال وأجل تدخل محدد بتكلفة شهرية واضحة.',
          },
        ],
      },
    },
  },
  {
    key: 'certification-google-ads',
    opps: [99],
    category: 'google-ads',
    services: [110],
    tools: ['ads-budget', 'roas', 'utm'],
    kp: '(certif).*(google ads|adwords)|google ads certif|شهادة.*(جوجل|google)',
    sources: [
      {
        title: 'Google Skillshop — Certifications Google Ads',
        url: 'https://skillshop.withgoogle.com/',
      },
      { title: 'Google Ads — Centre d’aide', url: 'https://support.google.com/google-ads/' },
    ],
    loc: {
      fr: {
        title: 'Certification Google Ads : ce qu’elle couvre et ce qu’elle signifie',
        slug: 'certification-google-ads-guide',
        keyword: 'certification google ads',
        seoTitle: 'Certification Google Ads : contenu, préparation et valeur',
        seoDescription:
          'Skillshop, types de certifications, préparation, validité, statut Google Partner et ce que la certification garantit vraiment pour choisir une agence.',
        excerpt:
          'Les certifications Google Ads sont gratuites et utiles, mais elles ne garantissent pas des résultats. Voici ce qu’elles couvrent, comment les préparer et comment les interpréter.',
        body: `
Les certifications Google Ads sont des examens en ligne gratuits proposés par Google sur sa plateforme de formation Skillshop. Elles attestent la connaissance des produits publicitaires de Google (Search, Display, vidéo, Shopping, applications, mesure, campagnes basées sur l’IA) et doivent être renouvelées régulièrement. Elles prouvent un niveau de connaissance, pas une performance : pour choisir un prestataire, il faut les compléter par des résultats vérifiables.

## Ce que couvrent les certifications

Chaque certification porte sur un type de campagne ou une compétence : réseau de Recherche, Display, vidéo sur YouTube, Shopping, campagnes pour applications, mesure des performances, campagnes utilisant l’automatisation et l’IA comme Performance Max. Les intitulés évoluent avec les produits : consultez la liste à jour sur Skillshop.

## Comment se préparer

- Créez un compte Skillshop et suivez le parcours de formation correspondant à la certification visée.
- Pratiquez dans un vrai compte : structure de campagne, enchères, extensions (assets), suivi des conversions.
- Révisez les notions qui reviennent : stratégies d’enchères automatiques, types de correspondance des mots-clés, Quality Score, attribution, audiences.
- Passez l’examen dans un endroit calme : il est chronométré et les questions portent souvent sur des cas pratiques.

## Combien de temps reste-t-elle valable ?

Les certifications ont une durée de validité limitée (généralement un an) et doivent être repassées pour rester actives, car les produits évoluent vite. Une certification expirée n’est plus affichée comme valide.

## Certification individuelle et statut Google Partner

La certification concerne une personne. Le statut **Google Partner** concerne une agence : il repose notamment sur la performance des comptes gérés, un niveau de dépenses publicitaires et un nombre de collaborateurs certifiés, selon les critères publiés par Google. Une agence peut afficher le badge Partner seulement si elle remplit ces conditions ; vous pouvez vérifier les informations publiées par Google.

## Ce qu’une certification garantit… et ce qu’elle ne garantit pas

- **Elle garantit** une connaissance à jour des produits et des bonnes pratiques recommandées par Google.
- **Elle ne garantit pas** une expertise de votre secteur, la qualité des annonces, la pertinence de la stratégie ni des résultats.

Pour évaluer une agence ou un consultant, demandez aussi : comment sera mesuré le coût par lead ou par vente, qui possède le compte publicitaire, quelle est la fréquence des optimisations et du reporting, et des exemples de résultats vérifiables avec autorisation des clients.

## Faut-il passer la certification si l’on gère sa propre publicité ?

C’est utile : le parcours de formation est gratuit et structure les connaissances. Mais la pratique compte davantage : mesurer correctement les conversions, rédiger des annonces pertinentes et analyser les termes de recherche apportent plus que le certificat lui-même.

## Exemple pratique

Un responsable marketing d’une école privée à Rabat suit le parcours Search sur Skillshop, obtient la certification, puis applique les notions dans le compte de l’école : séparation des campagnes par formation, suivi des demandes d’inscription comme conversions, exclusion des recherches non pertinentes. Il utilise ensuite ses connaissances pour challenger l’agence qui gère les campagnes vidéo.

## Erreurs fréquentes

- Choisir une agence uniquement sur la base de certifications affichées.
- Confondre certification individuelle et statut Google Partner.
- Considérer la certification comme acquise pour toujours.
- Négliger la pratique au profit des examens.
`,
        faqs: [
          {
            question: 'La certification Google Ads est-elle gratuite ?',
            answer:
              'Oui. Les formations et les examens sont proposés gratuitement par Google sur la plateforme Skillshop.',
          },
          {
            question: 'Une agence certifiée obtient-elle de meilleurs résultats ?',
            answer:
              'Pas nécessairement. La certification prouve la connaissance des produits ; les résultats dépendent de la stratégie, de la qualité des annonces, des pages de destination et de la mesure. Demandez des résultats vérifiables.',
          },
          {
            question: 'Quelle différence entre certifié Google Ads et Google Partner ?',
            answer:
              'La certification est individuelle et atteste des connaissances. Le statut Google Partner s’applique à une entreprise qui remplit des critères de performance, de dépenses et de certification définis par Google.',
          },
        ],
      },
      en: {
        title: 'Google Ads certification: what it covers and what it means',
        slug: 'google-ads-certification-guide',
        keyword: 'get certified in google ads',
        seoTitle: 'Google Ads certification: content, preparation, value',
        seoDescription:
          'Skillshop, certification types, preparation, validity, Google Partner status and what a certification really guarantees when choosing a Google Ads agency.',
        excerpt:
          'Google Ads certifications are free and useful, but they do not guarantee results. Here is what they cover, how to prepare and how to interpret them.',
        body: `
Google Ads certifications are free online exams offered by Google on its Skillshop learning platform. They attest knowledge of Google’s advertising products (Search, Display, video, Shopping, apps, measurement, AI-powered campaigns) and must be renewed regularly. They prove knowledge, not performance: when choosing a provider, complement them with verifiable results.

## What the certifications cover

Each certification covers a campaign type or skill: Search, Display, YouTube video, Shopping, app campaigns, measurement, and automation- and AI-driven campaigns such as Performance Max. Titles change as products evolve: check the current list on Skillshop.

## How to prepare

- Create a Skillshop account and follow the learning path for your target certification.
- Practise in a real account: campaign structure, bidding, assets, conversion tracking.
- Review recurring topics: automated bidding strategies, keyword match types, Quality Score, attribution, audiences.
- Take the exam somewhere quiet: it is timed and questions often use practical scenarios.

## How long does it stay valid?

Certifications have limited validity (generally one year) and must be retaken to stay active, as products change quickly. An expired certification is no longer shown as valid.

## Individual certification vs Google Partner status

Certification applies to a person. **Google Partner** status applies to an agency: it relies on, among other things, the performance of managed accounts, an ad-spend threshold and a number of certified staff, according to criteria published by Google. An agency may display the Partner badge only if it meets those conditions; you can check the information Google publishes.

## What a certification guarantees — and what it does not

- **It guarantees** up-to-date knowledge of products and Google-recommended practices.
- **It does not guarantee** expertise in your industry, ad quality, sound strategy or results.

To assess an agency or consultant, also ask how cost per lead or sale will be measured, who owns the ad account, how often optimisation and reporting happen, and for verifiable results shared with clients’ permission.

## Should you get certified if you run your own ads?

It helps: the learning path is free and structures knowledge. But practice matters more: measuring conversions correctly, writing relevant ads and analysing search terms bring more than the certificate itself.

## Practical example

The marketing manager of a private school in Rabat follows the Search path on Skillshop, gets certified, then applies it in the school’s account: separate campaigns per programme, enrolment enquiries tracked as conversions, irrelevant searches excluded. He then uses his knowledge to challenge the agency running video campaigns.

## Common mistakes

- Choosing an agency only on displayed certifications.
- Confusing individual certification with Google Partner status.
- Treating certification as permanent.
- Neglecting practice in favour of exams.
`,
        faqs: [
          {
            question: 'Is Google Ads certification free?',
            answer: 'Yes. Training and exams are offered free of charge by Google on Skillshop.',
          },
          {
            question: 'Does a certified agency get better results?',
            answer:
              'Not necessarily. Certification proves product knowledge; results depend on strategy, ad quality, landing pages and measurement. Ask for verifiable results.',
          },
          {
            question: 'What is the difference between Google Ads certified and Google Partner?',
            answer:
              'Certification is individual and attests knowledge. Google Partner status applies to a company meeting performance, spend and certification criteria set by Google.',
          },
        ],
      },
      ar: {
        title: 'شهادة إعلانات Google: ماذا تغطي وماذا تعني',
        slug: 'شهادة-اعلانات-جوجل',
        keyword: 'شهادة جوجل ادز',
        seoTitle: 'شهادة إعلانات Google: المحتوى والتحضير والقيمة',
        seoDescription:
          'منصة Skillshop وأنواع الشهادات والتحضير والصلاحية وصفة Google Partner وما تضمنه الشهادة فعلا عند اختيار وكالة إعلانات Google.',
        excerpt:
          'شهادات إعلانات Google مجانية ومفيدة، لكنها لا تضمن النتائج. إليك ما تغطيه وكيف تستعد لها وكيف تفسرها.',
        body: `
شهادات إعلانات Google امتحانات مجانية عبر الإنترنت تقدمها Google على منصة التكوين Skillshop. تثبت معرفة المنتجات الإعلانية لـ Google (البحث والإعلانات المصورة والفيديو وShopping والتطبيقات والقياس والحملات المعتمدة على الذكاء الاصطناعي)، ويجب تجديدها بانتظام. إنها تثبت مستوى معرفة لا أداء، لذلك يجب إكمالها بنتائج قابلة للتحقق عند اختيار مقدم الخدمة.

## ما تغطيه الشهادات

تتعلق كل شهادة بنوع حملة أو مهارة: شبكة البحث، والإعلانات المصورة، وفيديو يوتيوب، وShopping، وحملات التطبيقات، وقياس الأداء، والحملات المعتمدة على الأتمتة والذكاء الاصطناعي مثل Performance Max. وتتغير التسميات مع تطور المنتجات، فراجع اللائحة المحدثة على Skillshop.

## كيف تستعد

- أنشئ حسابا على Skillshop وتابع مسار التكوين الخاص بالشهادة المستهدفة.
- تدرب في حساب حقيقي: هيكلة الحملة والمزايدات والأصول وتتبع التحويلات.
- راجع المفاهيم المتكررة: استراتيجيات المزايدة التلقائية وأنواع مطابقة الكلمات ونقاط الجودة والنسب والجماهير.
- اجتز الامتحان في مكان هادئ، فهو محدد بوقت والأسئلة تعتمد غالبا على حالات عملية.

## كم تبقى صالحة؟

للشهادات مدة صلاحية محدودة (سنة عموما)، ويجب اجتيازها من جديد للحفاظ عليها لأن المنتجات تتطور بسرعة. والشهادة المنتهية لا تُعرض بعد ذلك كشهادة صالحة.

## الشهادة الفردية وصفة Google Partner

الشهادة تخص شخصا، أما صفة **Google Partner** فتخص وكالة، وتعتمد خصوصا على أداء الحسابات المُدارة ومستوى الإنفاق الإعلاني وعدد المتعاونين الحاصلين على الشهادة حسب المعايير التي تنشرها Google. ولا يحق للوكالة عرض شارة Partner إلا إذا استوفت هذه الشروط، ويمكنك التحقق من المعلومات التي تنشرها Google.

## ما تضمنه الشهادة وما لا تضمنه

- **تضمن** معرفة محدثة بالمنتجات والممارسات التي توصي بها Google.
- **لا تضمن** خبرة في قطاعك ولا جودة الإعلانات ولا ملاءمة الاستراتيجية ولا النتائج.

لتقييم وكالة أو مستشار، اسأل أيضا: كيف ستُقاس تكلفة العميل المحتمل أو البيع، ومن يملك الحساب الإعلاني، وما وتيرة التحسين والتقارير، واطلب أمثلة نتائج قابلة للتحقق بموافقة العملاء.

## هل يجب اجتياز الشهادة إذا كنت تدير إعلاناتك بنفسك؟

ذلك مفيد، فمسار التكوين مجاني ويهيكل المعارف. لكن الممارسة أهم: القياس الصحيح للتحويلات وكتابة إعلانات ملائمة وتحليل عبارات البحث تفيد أكثر من الشهادة نفسها.

## مثال عملي

مسؤول تسويق في مدرسة خاصة بالرباط يتابع مسار البحث على Skillshop ويحصل على الشهادة، ثم يطبق المفاهيم في حساب المدرسة: فصل الحملات حسب التكوين، وتتبع طلبات التسجيل كتحويلات، واستبعاد عمليات البحث غير الملائمة. ثم يستعمل معارفه لمناقشة الوكالة التي تدير حملات الفيديو.

## أخطاء شائعة

- اختيار وكالة بناء على الشهادات المعروضة فقط.
- الخلط بين الشهادة الفردية وصفة Google Partner.
- اعتبار الشهادة دائمة.
- إهمال الممارسة لصالح الامتحانات.
`,
        faqs: [
          {
            question: 'هل شهادة إعلانات Google مجانية؟',
            answer: 'نعم، تقدم Google التكوينات والامتحانات مجانا على منصة Skillshop.',
          },
          {
            question: 'هل تحقق الوكالة الحاصلة على الشهادة نتائج أفضل؟',
            answer:
              'ليس بالضرورة، فالشهادة تثبت معرفة المنتجات، أما النتائج فتتوقف على الاستراتيجية وجودة الإعلانات وصفحات الهبوط والقياس. اطلب نتائج قابلة للتحقق.',
          },
          {
            question: 'ما الفرق بين الحاصل على الشهادة وGoogle Partner؟',
            answer:
              'الشهادة فردية وتثبت المعارف، بينما تُمنح صفة Google Partner لشركة تستوفي معايير الأداء والإنفاق والشهادات التي تحددها Google.',
          },
        ],
      },
    },
  },
]
