/**
 * Repositionnement de pages existantes (URL, id et contenus conservés) pour éviter la cannibalisation avec les
 * services créés en phase 2.
 *
 * 106 « Vidéo & UGC » : jusqu'ici ciblée sur « production vidéo maroc » (FR/EN/AR) alors que son contenu porte sur
 * les vidéos courtes, Reels et UGC. La requête « production vidéo » passe à la nouvelle page « Production vidéo » ;
 * 106 devient « Création de contenu UGC » (décision client du 15/12/2026 : services distincts).
 * Les cartes de sous-services renvoient vers les pages dédiées (Production vidéo, Motion Design, Photographie).
 */
import type { Loc } from '../content-services-v2/types'

type Fields = { title: string; h1: string; cardDescription: string; intro: string; directAnswer: string; seo: { title: string; description: string; primaryKeyword: string; secondaryKeywords: string[] } }

export const REPOSITION: Record<number, { reason: string; subServiceLinks: Record<number, string>; fields: Record<Loc, Fields> }> = {
  106: {
    reason: 'Requête « production vidéo » transférée à la page Production vidéo ; page recentrée sur l’UGC (contenu existant déjà orienté Reels, TikTok, UGC).',
    // index du sous-service (ordre affiché, à partir de 0) → clé du service dédié
    subServiceLinks: { 0: 'production-video', 3: 'motion-design', 4: 'photographie-professionnelle' },
    fields: {
      fr: {
        title: 'Création de contenu UGC',
        h1: 'Création de contenu UGC au Maroc : vidéos authentiques qui convertissent',
        cardDescription: 'Vidéos UGC, démonstrations, témoignages, Reels et TikTok tournés avec des créateurs, pour les réseaux et la publicité.',
        intro:
          'Les clients font davantage confiance à une personne qui montre un produit qu’à une publicité trop léchée. Hooked Agency produit vos contenus UGC avec des créateurs : démonstrations, avis, déballages, tutoriels et vidéos courtes pensées pour Instagram, TikTok et vos campagnes publicitaires.',
        directAnswer:
          'Hooked Agency est une agence basée au Technopark de Casablanca qui crée des contenus UGC pour les marques au Maroc : vidéos tournées par des créateurs, démonstrations de produits, témoignages, Reels, TikTok et publicités vidéo courtes orientées conversion. L’agence écrit les briefs, sélectionne les créateurs, encadre les tournages, monte les vidéos et les décline pour la publicité. Les marques obtiennent des contenus authentiques, testables en campagne et conformes aux règles de transparence publicitaire.',
        seo: {
          title: 'Création de contenu UGC au Maroc : vidéos | Hooked',
          description: 'Contenus UGC au Maroc : vidéos de créateurs, démonstrations, témoignages, Reels et TikTok pour les réseaux sociaux et les publicités qui convertissent.',
          primaryKeyword: 'création contenu ugc',
          secondaryKeywords: ['contenu ugc maroc', 'vidéo ugc', 'créateur ugc', 'agence ugc', 'création reels'],
        },
      },
      en: {
        title: 'UGC content creation',
        h1: 'UGC content creation in Morocco: authentic videos that convert',
        cardDescription: 'UGC videos, demos, testimonials, Reels and TikTok filmed with creators, for social media and advertising.',
        intro:
          'Customers trust a person showing a product more than an overly polished ad. Hooked Agency produces your UGC content with creators: demos, reviews, unboxings, tutorials and short videos designed for Instagram, TikTok and your ad campaigns.',
        directAnswer:
          'Hooked Agency is an agency based at Casablanca Technopark that creates UGC content for brands in Morocco: creator-filmed videos, product demonstrations, testimonials, Reels, TikTok and short conversion-focused video ads. The agency writes briefs, selects creators, supervises shoots, edits the videos and adapts them for advertising. Brands get authentic content that can be tested in campaigns and complies with advertising transparency rules.',
        seo: {
          title: 'UGC content creation in Morocco: videos | Hooked',
          description: 'UGC content in Morocco: creator videos, product demos, testimonials, Reels and TikTok for social media and ads that convert, by Hooked Agency.',
          primaryKeyword: 'ugc content creation',
          secondaryKeywords: ['ugc content agency', 'ugc videos', 'ugc creators morocco', 'reels production'],
        },
      },
      ar: {
        title: 'صناعة محتوى UGC',
        h1: 'صناعة محتوى UGC في المغرب: فيديوهات عفوية تحقق التحويل',
        cardDescription: 'فيديوهات UGC وعروض توضيحية وشهادات وReels وTikTok يصورها صناع محتوى لوسائل التواصل والإعلانات.',
        intro:
          'يثق العملاء بشخص يعرض منتجا أكثر من ثقتهم بإعلان مصقول أكثر من اللازم. تنتج Hooked Agency محتوى UGC الخاص بك مع صناع محتوى: عروض توضيحية وآراء وفتح للعلب وشروحات وفيديوهات قصيرة مصممة لـ Instagram وTikTok وحملاتك الإعلانية.',
        directAnswer:
          'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تصنع محتوى UGC للعلامات في المغرب: فيديوهات يصورها صناع محتوى، وعروض توضيحية للمنتجات، وشهادات، وReels وTikTok، وإعلانات فيديو قصيرة موجهة للتحويل. تكتب الوكالة الإحاطات وتختار صناع المحتوى وتؤطر التصوير وتركب الفيديوهات وتكيفها للإعلانات. تحصل العلامات على محتوى عفوي قابل للاختبار في الحملات ومطابق لقواعد الشفافية الإعلانية.',
        seo: {
          title: 'صناعة محتوى UGC في المغرب | Hooked Agency',
          description: 'محتوى UGC في المغرب: فيديوهات صناع المحتوى وعروض المنتجات والشهادات وReels وTikTok لوسائل التواصل والإعلانات التي تحقق التحويل.',
          primaryKeyword: 'محتوى UGC المغرب',
          secondaryKeywords: ['صناعة محتوى UGC', 'فيديوهات UGC', 'صناع محتوى UGC', 'إنتاج ريلز'],
        },
      },
    },
  },
}
