/**
 * Section « Données Google Business Profile » de la politique de confidentialité (FR / EN / AR).
 * À VALIDER par la direction avant publication : appliquée en BROUILLON par scripts/apply-privacy-gbp.ts.
 * Vérifiée le 16/12/2026 contre : Règlement Google sur les données utilisateur des services d'API
 * (https://developers.google.com/terms/api-services-user-data-policy) et politiques des API Business Profile
 * (https://developers.google.com/my-business/content/policies : conservation ≤ 30 jours, attribution, fiches gérées).
 * Insérée avant la rubrique « Vos droits » de chaque langue.
 */
export const PRIVACY_GBP = {
  fr: {
    before: 'Vos droits',
    md: `## Données Google Business Profile (avis Google)
Pour afficher sur ce site les avis publiés sur la fiche Google de Hooked Digital et y répondre, nous utilisons l’API Google Business Profile, avec l’autorisation du compte qui gère notre fiche.
- **Données traitées** : uniquement pour la fiche Hooked Digital (Technopark Casablanca) : note moyenne et nombre d’avis, texte et note de chaque avis, nom d’affichage de son auteur tel qu’il apparaît sur Google, dates, et nos réponses. Aucune autre fiche n’est consultée. Nous ne recevons ni l’adresse e-mail ni les coordonnées des auteurs d’avis.
- **Finalités** : afficher des avis authentiques sur nos pages, avec la mention « Avis Google » et un lien vers la fiche ; suivre notre réputation dans notre outil interne ; publier nos réponses, toujours après validation humaine.
- **Base légale** : notre intérêt légitime à présenter des avis authentiques sur nos services ; ces avis ont été publiés publiquement par leurs auteurs sur Google.
- **Conservation** : les données obtenues par l’API sont actualisées chaque jour et supprimées automatiquement au plus tard 30 jours après leur dernière mise à jour, conformément aux règles de Google. Un avis supprimé sur Google disparaît de notre site au plus tard à la synchronisation suivante.
- **Sécurité et partage** : stockage sur nos serveurs (accès restreint, jeton d’accès chiffré). Aucune vente, aucun usage publicitaire, aucune transmission à des tiers. L’utilisation et le transfert des informations reçues des API Google respectent le [Règlement de Google sur les données utilisateur des services d’API](https://developers.google.com/terms/api-services-user-data-policy), y compris ses exigences d’utilisation limitée.
- **Vos choix** : l’auteur d’un avis peut le modifier ou le supprimer sur Google, ou nous demander de ne plus l’afficher sur notre site en écrivant à contact@hookeddigitalagency.com. L’autorisation accordée à notre outil peut être retirée à tout moment depuis [les autorisations du compte Google](https://myaccount.google.com/permissions).`,
  },
  en: {
    before: 'Your rights',
    md: `## Google Business Profile data (Google reviews)
To display on this website the reviews published on the Hooked Digital Google profile and to reply to them, we use the Google Business Profile API, with the authorisation of the account that manages our profile.
- **Data processed**: only for the Hooked Digital profile (Technopark Casablanca): average rating and number of reviews, the text and rating of each review, the author’s display name as shown on Google, dates, and our replies. No other profile is accessed. We do not receive reviewers’ email addresses or contact details.
- **Purposes**: displaying genuine reviews on our pages, labelled “Google reviews” with a link to the profile; monitoring our reputation in our internal tool; publishing our replies, always after human approval.
- **Legal basis**: our legitimate interest in presenting genuine reviews of our services; these reviews were published publicly by their authors on Google.
- **Retention**: data obtained through the API is refreshed daily and automatically deleted no later than 30 days after its last update, in line with Google’s rules. A review deleted on Google disappears from our website at the latest at the next synchronisation.
- **Security and sharing**: stored on our servers (restricted access, encrypted access token). No sale, no advertising use, no transfer to third parties. Our use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.
- **Your choices**: a reviewer can edit or delete their review on Google, or ask us to stop displaying it on our website by writing to contact@hookeddigitalagency.com. The authorisation granted to our tool can be withdrawn at any time from [Google Account permissions](https://myaccount.google.com/permissions).`,
  },
  ar: {
    before: 'حقوقك',
    md: `## معطيات Google Business Profile (تقييمات Google)
لعرض التقييمات المنشورة على صفحة Hooked Digital في Google على هذا الموقع والرد عليها، نستعمل واجهة Google Business Profile البرمجية، بإذن من الحساب الذي يدير صفحتنا.
- **المعطيات المعالَجة**: تخص صفحة Hooked Digital فقط (تكنوبارك الدار البيضاء): متوسط التقييم وعدد التقييمات، ونص كل تقييم ونقطته، واسم العرض لصاحبه كما يظهر على Google، والتواريخ، وردودنا. لا يتم الاطلاع على أي صفحة أخرى، ولا نتوصل بالبريد الإلكتروني أو بمعطيات الاتصال الخاصة بأصحاب التقييمات.
- **الغايات**: عرض تقييمات حقيقية على صفحاتنا مع إشارة «تقييمات Google» ورابط نحو الصفحة؛ تتبع سمعتنا في أداتنا الداخلية؛ نشر ردودنا دائما بعد موافقة بشرية.
- **الأساس القانوني**: مصلحتنا المشروعة في عرض تقييمات حقيقية لخدماتنا؛ وقد نشرها أصحابها علنا على Google.
- **مدة الحفظ**: تُحدَّث المعطيات المحصل عليها عبر الواجهة البرمجية يوميا وتُحذف تلقائيا في أجل أقصاه 30 يوما بعد آخر تحديث، طبقا لقواعد Google. ويختفي من موقعنا أي تقييم حُذف على Google في أجل أقصاه المزامنة الموالية.
- **الأمان والمشاركة**: تُحفظ المعطيات على خوادمنا (ولوج محدود، رمز ولوج مشفّر). لا بيع ولا استعمال إشهاري ولا نقل إلى أغيار. ويحترم استعمالنا ونقلنا للمعلومات المتوصل بها من واجهات Google البرمجية [سياسة Google لمعطيات مستخدمي خدمات الواجهات البرمجية](https://developers.google.com/terms/api-services-user-data-policy)، بما في ذلك متطلبات الاستعمال المحدود.
- **اختياراتك**: يمكن لصاحب التقييم تعديله أو حذفه على Google، أو مطالبتنا بالتوقف عن عرضه على موقعنا عبر contact@hookeddigitalagency.com. ويمكن سحب الإذن الممنوح لأداتنا في أي وقت من [أذونات حساب Google](https://myaccount.google.com/permissions).`,
  },
} as const
