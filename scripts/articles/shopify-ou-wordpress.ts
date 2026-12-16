/**
 * Article Insights — « Shopify ou WordPress (WooCommerce) pour un site e-commerce au Maroc »
 * Méthode : .claude/skills/redaction-article-seo (Google contenu utile + Semrush 4 étapes).
 * Sources consultées le 16/12/2026. Aucun chiffre sans source ; aucun tarif Hooked.
 *
 * Mots-clés réels (Keyword Planner, Maroc, 10–100/mois chacun) regroupés sur cette seule URL :
 * creer un site e commerce avec shopify · creer un site e commerce avec wordpress · creer un site ecommerce wordpress ·
 * creer boutique woocommerce · creer une boutique avec woocommerce · créer sa boutique shopify · creer une boutique sur shopify ·
 * prix d un site e commerce shopify · combien coute un site wordpress · créer un site avec paiement en ligne.
 * La requête exacte « shopify ou wordpress » n'est pas mesurée dans Keyword Planner (Maroc) : à suivre dans Search Console.
 *
 * Anti-cannibalisation : intention « choisir une plateforme » (informationnelle / comparaison).
 * Ne vise pas « agence shopify », « agence wordpress », « création site e-commerce » (pages services) — liens vers elles.
 */
export const ARTICLE = {
  key: 'shopify-ou-wordpress',
  kind: 'commercial' as const,
  categories: ['e-commerce', 'sites-web'], // slugs FR des catégories Insights (servent de tags)
  relatedServices: ['creation-site-e-commerce', 'agence-shopify', 'agence-wordpress', 'seo-e-commerce'], // slugs FR
  fr: {
    title: 'Shopify ou WordPress pour un site e-commerce au Maroc : comment choisir',
    slug: 'shopify-ou-wordpress-site-e-commerce-maroc',
    excerpt:
      'Shopify ou WordPress avec WooCommerce : coûts réels, paiement au Maroc (carte, CMI, paiement à la livraison), SEO, arabe, maintenance. Une grille simple pour choisir la bonne plateforme selon votre projet.',
    seo: {
      title: 'Shopify ou WordPress (WooCommerce) : que choisir au Maroc ?',
      description:
        'Shopify ou WooCommerce pour vendre en ligne au Maroc ? Coûts, paiement CMI et à la livraison, SEO, maintenance : la grille pour choisir sans regret.',
      primaryKeyword: 'shopify ou wordpress',
      secondaryKeywords: [
        'shopify ou woocommerce',
        'creer un site e commerce avec shopify',
        'creer un site e commerce avec wordpress',
        'creer boutique woocommerce',
        'créer sa boutique shopify',
        'prix d un site e commerce shopify',
        'combien coute un site wordpress',
        'créer un site avec paiement en ligne',
      ],
      intent: 'informational' as const,
    },
    cta: {
      title: 'Vous hésitez encore entre Shopify et WooCommerce ?',
      text: 'Décrivez votre catalogue, votre budget et vos moyens de paiement : nous vous recommandons la plateforme adaptée, sans engagement.',
    },
    body: `
**En bref :** choisissez **Shopify** si vous voulez lancer vite une boutique sans gérer l'hébergement, la sécurité ni les mises à jour, et que vous acceptez un abonnement mensuel. Choisissez **WordPress avec WooCommerce** si vous voulez garder le contrôle total du site, publier beaucoup de contenu pour le SEO et intégrer librement des solutions de paiement marocaines. Au Maroc, la question du paiement pèse souvent plus que le design : c'est elle qu'il faut trancher en premier.

## Shopify et WooCommerce en deux phrases

**Shopify** est une plateforme hébergée : vous payez un abonnement, Shopify s'occupe des serveurs, de la sécurité et des mises à jour, et vous gérez votre boutique depuis son interface.

**WooCommerce** est une extension e-commerce gratuite et open source pour WordPress : vous installez le site sur votre propre hébergement, vous en êtes propriétaire, mais vous êtes aussi responsable de sa maintenance. WooCommerce se présente comme une plateforme open source sans frais mensuels de plateforme ([site officiel WooCommerce](https://woocommerce.com/woocommerce/)).

## Comparatif critère par critère

### Prise en main
- **Shopify :** interface unique, pensée pour vendre. Une boutique simple peut être prête rapidement, sans compétence technique.
- **WooCommerce :** plus de réglages (hébergement, thème, extensions). Plus souple, mais demande un prestataire ou un peu de pratique.

### Coût mensuel et frais
- **Shopify :** abonnement mensuel. Sur la page officielle des tarifs, le plan Basic est affiché à 39 $ par mois en paiement mensuel (29 $ par mois en paiement annuel), Grow à 105 $ (79 $) et Advanced à 399 $ (299 $), hors applications et thèmes payants ([tarifs Shopify](https://www.shopify.com/pricing), consultés le 16/12/2026).
- **WooCommerce :** le logiciel est gratuit, mais vous payez l'hébergement, le nom de domaine, éventuellement un thème et des extensions premium, et la maintenance.

### Paiement en ligne au Maroc
C'est le point qui fait souvent la différence :
- **Shopify Payments n'est pas disponible au Maroc :** il n'apparaît pas dans la liste officielle des pays pris en charge, et Shopify indique qu'il faut alors passer par un prestataire de paiement tiers ([pays pris en charge par Shopify Payments](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries)).
- **Frais Shopify sur les paiements tiers :** quand un prestataire tiers encaisse la commande, Shopify prélève en plus des frais de transaction de 2 % (Basic), 1 % (Grow) ou 0,6 % (Advanced), en plus des frais du prestataire ([tarifs Shopify](https://www.shopify.com/pricing)).
- **Paiement à la livraison sur Shopify :** il est proposé comme « paiement manuel », et Shopify ne facture pas de frais de transaction tiers sur les paiements manuels ([paiements manuels Shopify](https://help.shopify.com/en/manual/payments/manual-payments)).
- **WooCommerce :** aucune commission de plateforme. Des modules existent pour connecter des passerelles de paiement, et le paiement à la livraison est disponible.
- **Carte bancaire marocaine (CMI) :** sur les deux plateformes, l'encaissement passe par un contrat avec votre banque et un prestataire de paiement. Avant de choisir, demandez à votre banque ou à votre prestataire quelle plateforme il prend en charge et sous quelles conditions ([Centre Monétique Interbancaire](https://www.cmi.co.ma/)).

Le paiement à la livraison reste un réflexe pour une grande partie des acheteurs marocains ([Le Matin, mai 2026](https://lematin.ma/societe/e-commerce-le-maroc-peut-il-creer-son-propre-paypal/346218/amp)). Prévoyez-le dès le départ, avec une étape de confirmation des commandes.

### SEO et contenu
- **Shopify :** les bases du SEO sont gérées (titres, descriptions, sitemap). La structure des URL et certaines personnalisations avancées sont plus encadrées.
- **WordPress :** c'est d'abord un outil de publication. Si votre stratégie repose sur des guides, des comparatifs et beaucoup de pages de contenu, WordPress offre plus de liberté.

Dans les deux cas, ce sont les fiches produits, la vitesse du site et le contenu qui font le classement, pas la plateforme seule.

### Arabe et multilingue
Les deux plateformes permettent de vendre en plusieurs langues, mais l'affichage en arabe (de droite à gauche) dépend du **thème** choisi. Testez le thème en arabe, sur mobile, avant de l'acheter.

### Maintenance et sécurité
- **Shopify :** l'hébergement, la sécurité et les mises à jour sont gérés par la plateforme.
- **WooCommerce :** mises à jour de WordPress, du thème et des extensions, sauvegardes et sécurité sont à votre charge, ou à celle de votre prestataire. Prévoyez un [contrat de maintenance](/fr/maintenance-site-web).

### Propriété et liberté
- **Shopify :** vous êtes propriétaire de vos données (produits, clients, commandes) et pouvez les exporter, mais le site fonctionne dans l'environnement Shopify.
- **WooCommerce :** le code, la base de données et l'hébergement vous appartiennent. Vous pouvez changer de prestataire ou d'hébergeur librement.

## Quel choix selon votre profil

- **Première boutique, petit catalogue, besoin d'aller vite :** Shopify, avec le paiement à la livraison activé dès le départ.
- **Marque qui vend surtout à l'étranger :** Shopify reste simple à opérer, à condition de vérifier le prestataire de paiement et les frais de transaction tiers.
- **Stratégie de contenu et SEO forte :** WordPress avec WooCommerce.
- **Besoins spécifiques (configurateur, tarifs B2B, intégration ERP ou CRM) :** WooCommerce, ou Shopify sur un plan supérieur, selon les intégrations disponibles.
- **Budget mensuel serré mais compétences techniques disponibles :** WooCommerce, sans abonnement de plateforme.

Notre méthode avant toute recommandation : lister vos moyens de paiement réels, votre volume de commandes attendu, la taille du catalogue, les langues et la personne qui gérera la boutique au quotidien. La plateforme découle de ces réponses, pas l'inverse.

## Et les autres plateformes ?

D'autres solutions existent, dont **YouCan**, une plateforme fondée à Rabat en 2020 ([La Vie éco](https://www.lavieeco.com/tech/start-up/youcan-devenir-lepine-dorsale-du-e-commerce-africain/)), qui regroupe la création de boutique, l'acceptation des paiements, la confirmation des commandes, la livraison et le fulfillment ([Le Matin](https://lematin.ma/economie/la-startup-marocaine-youcan-lance-mochi-son-ia-pour-entreprendre-en-ligne/373667)). Comparez-la avec la même grille : paiement, frais, contenu, propriété et évolutivité.

## Peut-on changer de plateforme plus tard ?

Oui. Produits, clients et commandes s'exportent, mais une migration demande de refaire le thème, de reconfigurer les paiements et surtout de **rediriger chaque ancienne URL** vers la nouvelle pour ne pas perdre votre référencement. Mieux vaut choisir en pensant à 2 ou 3 ans.

## Notre recommandation

Commencez par le paiement : qui encaisse, avec quels frais, et comment gérer le paiement à la livraison. Ensuite seulement, comparez le design et les fonctionnalités. Si vous voulez un avis sur votre cas, notre équipe [crée des sites e-commerce](/fr/creation-site-e-commerce) sur [Shopify](/fr/agence-shopify) comme sur [WordPress et WooCommerce](/fr/agence-wordpress), puis les fait connaître grâce au [SEO e-commerce](/fr/seo-e-commerce). Vous pouvez aussi [demander un devis](/fr/devis).
`,
    faqs: [
      {
        question: 'Shopify Payments fonctionne-t-il au Maroc ?',
        answer:
          'Non. Le Maroc ne figure pas dans la liste officielle des pays pris en charge par Shopify Payments. Une boutique Shopify au Maroc doit passer par un prestataire de paiement tiers, ce qui entraîne des frais de transaction Shopify de 2 %, 1 % ou 0,6 % selon le plan, ou proposer des paiements manuels comme le paiement à la livraison.',
      },
      {
        question: 'Peut-on proposer le paiement à la livraison sur Shopify et sur WooCommerce ?',
        answer:
          'Oui, sur les deux. Sur Shopify, le paiement à la livraison est un mode de paiement manuel, sans frais de transaction tiers. Sur WooCommerce, il est disponible parmi les modes de paiement.',
      },
      {
        question: 'WooCommerce est-il vraiment gratuit ?',
        answer:
          'Le logiciel est gratuit et open source. Il faut en revanche payer un hébergement, un nom de domaine, éventuellement un thème et des extensions premium, ainsi que la maintenance du site.',
      },
      {
        question: 'Quelle plateforme est la meilleure pour le SEO ?',
        answer:
          'Les deux permettent un bon référencement. WordPress offre plus de liberté si votre stratégie repose sur beaucoup de contenu (guides, comparatifs). Dans les deux cas, la qualité des fiches produits, la vitesse et le contenu comptent plus que la plateforme.',
      },
      {
        question: 'Peut-on passer de Shopify à WooCommerce, ou l’inverse ?',
        answer:
          'Oui. Les produits, clients et commandes s’exportent. Il faut refaire le thème, reconfigurer les paiements et rediriger chaque ancienne URL vers la nouvelle pour conserver le référencement.',
      },
    ],
  },
  sources: [
    { title: 'Shopify — Plans et tarifs (consulté le 16/12/2026)', url: 'https://www.shopify.com/pricing' },
    { title: 'Shopify — Pays pris en charge par Shopify Payments', url: 'https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries' },
    { title: 'Shopify — Paiements manuels (paiement à la livraison)', url: 'https://help.shopify.com/en/manual/payments/manual-payments' },
    { title: 'WooCommerce — Présentation officielle', url: 'https://woocommerce.com/woocommerce/' },
    { title: 'Centre Monétique Interbancaire (CMI)', url: 'https://www.cmi.co.ma/' },
    { title: 'Le Matin — E-commerce : le Maroc peut-il créer son propre « PayPal » ? (mai 2026)', url: 'https://lematin.ma/societe/e-commerce-le-maroc-peut-il-creer-son-propre-paypal/346218/amp' },
    { title: 'La Vie éco — YouCan', url: 'https://www.lavieeco.com/tech/start-up/youcan-devenir-lepine-dorsale-du-e-commerce-africain/' },
    { title: 'Le Matin — YouCan lance Mochi', url: 'https://lematin.ma/economie/la-startup-marocaine-youcan-lance-mochi-son-ia-pour-entreprendre-en-ligne/373667' },
  ],
}
