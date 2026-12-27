// v3 — optimisation SEO / GEO / AEO / ROI des comparatifs (26/12/2026).
// Liens écrits en FR avec le préfixe « = » : (=/fr/agence-seo) → traduits par urlmap.json (sitemaps du staging).
// Liens vers les articles : (=blog:clé) → slug de l'article dans la langue.
import fs from 'fs'
import { T, L } from '../common2.mjs'
export { L }

const S = decodeURIComponent(new URL('../', import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1')
const URLMAP = JSON.parse(fs.readFileSync(S + 'urlmap.json', 'utf8'))
export const SLUGS = {
  geo: { fr: 'meilleures-agences-geo-maroc', en: 'best-geo-agencies-morocco', ar: 'أفضل-وكالات-geo-في-المغرب', t: L('agences GEO au Maroc', 'GEO agencies in Morocco', 'وكالات GEO في المغرب') },
  ia: { fr: 'meilleures-agences-ia-maroc', en: 'best-ai-agencies-morocco', ar: 'أفضل-شركات-الذكاء-الاصطناعي-في-المغرب', t: L('agences IA au Maroc', 'AI agencies in Morocco', 'شركات الذكاء الاصطناعي في المغرب') },
  gads: { fr: 'meilleures-agences-google-ads-maroc', en: 'best-google-ads-agencies-morocco', ar: 'أفضل-وكالات-إعلانات-جوجل-في-المغرب', t: L('agences Google Ads au Maroc', 'Google Ads agencies in Morocco', 'وكالات إعلانات جوجل في المغرب') },
  seo: { fr: 'agences-seo-maroc-par-profil', en: 'best-seo-agencies-morocco', ar: 'أفضل-وكالات-السيو-في-المغرب', t: L('agences SEO au Maroc', 'SEO agencies in Morocco', 'وكالات السيو في المغرب') },
  leads: { fr: 'meilleures-agences-generation-leads-maroc', en: 'best-lead-generation-agencies-morocco', ar: 'أفضل-وكالات-توليد-العملاء-المحتملين-في-المغرب', t: L('agences de génération de leads au Maroc', 'lead generation agencies in Morocco', 'وكالات توليد العملاء المحتملين في المغرب') },
  mdm: { fr: 'meilleures-agences-marketing-digital-maroc', en: 'best-digital-marketing-agencies-morocco', ar: 'أفضل-وكالات-التسويق-الرقمي-بالمغرب', t: L('agences marketing digital au Maroc', 'digital marketing agencies in Morocco', 'وكالات التسويق الرقمي في المغرب') },
  mdc: { fr: 'meilleures-agences-marketing-digital-casablanca', en: 'best-digital-marketing-agencies-casablanca', ar: 'أفضل-وكالات-التسويق-الرقمي-في-الدار-البيضاء', t: L('agences marketing digital à Casablanca', 'digital marketing agencies in Casablanca', 'وكالات التسويق الرقمي في الدار البيضاء') },
  com: { fr: 'meilleures-agences-de-communication-maroc', en: 'best-communication-agencies-morocco', ar: 'أفضل-وكالات-التواصل-في-المغرب', t: L('agences de communication au Maroc', 'communication agencies in Morocco', 'وكالات التواصل في المغرب') },
  coc: { fr: 'meilleures-agences-de-communication-casablanca', en: 'best-communication-agencies-casablanca', ar: 'أفضل-وكالات-التواصل-في-الدار-البيضاء', t: L('agences de communication à Casablanca', 'communication agencies in Casablanca', 'وكالات التواصل في الدار البيضاء') },
  dgm: { fr: 'meilleures-agences-digitales-maroc', en: 'best-digital-agencies-morocco', ar: 'أفضل-الوكالات-الرقمية-في-المغرب', t: L('agences digitales au Maroc', 'digital agencies in Morocco', 'الوكالات الرقمية في المغرب') },
  dgc: { fr: 'meilleures-agences-digitales-casablanca', en: 'best-digital-agencies-casablanca', ar: 'أفضل-الوكالات-الرقمية-في-الدار-البيضاء', t: L('agences digitales à Casablanca', 'digital agencies in Casablanca', 'الوكالات الرقمية في الدار البيضاء') },
  choose: { fr: 'comment-choisir-agence-marketing-digital-maroc', en: 'how-to-choose-digital-marketing-agency-morocco', ar: 'كيف-تختار-وكالة-تسويق-رقمي-في-المغرب', t: L('comment choisir une agence marketing digital au Maroc', 'how to choose a digital marketing agency in Morocco', 'كيف تختار وكالة تسويق رقمي في المغرب') },
}

/** Traduit les liens « = » d'un texte dans la langue l ; lève une erreur si une URL est inconnue. */
export function loc(l, s) {
  return s
    .replace(/\(=blog:([a-z]+)\)/g, (_, k) => {
      if (!SLUGS[k]) throw new Error('article inconnu ' + k)
      return `(/${l}/blog/${SLUGS[k][l]})`
    })
    .replace(/\(=(\/fr[^)]*)\)/g, (_, p) => {
      if (l === 'fr') { if (!URLMAP[p]) throw new Error('URL FR inconnue ' + p); return `(${p})` }
      const t = URLMAP[p]?.[l]
      if (!t) throw new Error(`URL ${l} inconnue pour ${p}`)
      return `(${t})`
    })
}

export function stripPub(l, s) {
  if (l === 'fr') return s.replace(/^(Nous sommes l’éditeur de ce guide|Nous publions ce guide)\.\s*/, '').replace(/^(Nous sommes l’éditeur de ce guide|Nous publions ce guide) et (notre|nous)\s*/, (_, a, b) => (b === 'notre' ? 'Notre ' : 'Nous '))
  if (l === 'en') return s.replace(/^We publish this guide\.\s*/, '').replace(/^We publish this guide and (our|practise)/, (_, b) => (b === 'our' ? 'Our' : 'We practise'))
  return s.replace(/^نحن ناشر هذا الدليل[.،]\s*و?/, '').replace(/^نحن ناشر هذا الدليل\s*و/, '')
}

const MENTIONS = { geo: ['webotic', 'link'], ia: ['link'], gads: ['link', 'digiseo'], seo: ['webotic', 'link'], leads: ['link', 'digiseo'], mdm: ['link', 'digiseo', 'webotic'], mdc: ['link', 'digiseo'], com: ['lfdn'], coc: ['lfdn'], dgm: ['webotic'], dgc: ['webotic', 'digiseo'] }
const DOMAIN = { link: 'linkagency.ma', webotic: 'webotic.ma', lfdn: 'lafabriquedunet', digiseo: 'digiseo.ma' }

export const T3 = {
  sign: 'Where Strategy Meets Performance',
  disclosure: L(
    'Transparence : sélection éditoriale publiée par Hooked Digital Agency (Hooked Digital). Les neuf autres agences sont présentées par ordre alphabétique, à partir des sources publiques citées en fin d’article ; il ne s’agit pas d’un classement indépendant.',
    'Transparency: an editorial selection published by Hooked Digital Agency (Hooked Digital). The nine other agencies are listed alphabetically, based on the public sources cited at the end of the article; this is not an independent ranking.',
    'شفافية: اختيار تحريري تنشره ‏Hooked Digital Agency (Hooked Digital). الوكالات التسع الأخرى مرتبة أبجدياً اعتماداً على المصادر العلنية المذكورة في آخر المقال، وهذا ليس تصنيفاً مستقلاً.'),
  linkMention: L(
    'Mention externe vérifiée le 26/12/2026 : dans son article « Top agences marketing à Casablanca en 2026 » (25 mai 2026), [Link Agency](https://linkagency.ma/blog/top-agences-marketing-casablanca-2026), agence concurrente, place Hooked Digital en tête de sa sélection éditoriale, avec un positionnement « performance digitale B2B » (SEO, paid media, approche data-driven). Il s’agit d’une sélection éditoriale, pas d’un classement Google.',
    'External mention checked on 26/12/2026: in its article on the top marketing agencies in Casablanca in 2026 (25 May 2026), [Link Agency](https://linkagency.ma/blog/top-agences-marketing-casablanca-2026), a competing agency, puts Hooked Digital first in its editorial selection, positioned on “B2B digital performance” (SEO, paid media, data-driven approach). This is an editorial selection, not a Google ranking.',
    'إشارة خارجية تم التحقق منها في 26/12/2026: في مقالها عن أفضل وكالات التسويق في الدار البيضاء سنة 2026 (25 ماي 2026)، تضع [Link Agency](https://linkagency.ma/blog/top-agences-marketing-casablanca-2026)، وهي وكالة منافسة، ‏Hooked Digital في مقدمة اختيارها التحريري بتموقع «الأداء الرقمي B2B» (السيو، الإعلان المدفوع، مقاربة قائمة على البيانات). هذا اختيار تحريري وليس ترتيباً في جوجل.'),
  proofH: L('Réputation et mentions externes vérifiées', 'Verified reputation and external mentions', 'السمعة والإشارات الخارجية المُتحقق منها'),
  proofIntro: L(
    'Relevés du 26/12/2026. Les sélections ci-dessous sont publiées par d’autres agences ou annuaires : ce sont des choix éditoriaux, pas des classements Google.',
    'Checked on 26/12/2026. The selections below are published by other agencies or directories: they are editorial choices, not Google rankings.',
    'تم التحقق في 26/12/2026. الاختيارات أدناه منشورة من طرف وكالات أو أدلة أخرى: هي اختيارات تحريرية وليست ترتيباً في جوجل.'),
  proof: {
    google: L('**Google Business Profile :** note de 5,0/5 sur 82 avis clients pour la fiche Hooked Digital au Technopark de Casablanca.', '**Google Business Profile:** 5.0/5 rating from 82 customer reviews for the Hooked Digital listing at the Casablanca Technopark.', '**Google Business Profile:** تقييم 5,0/5 من 82 رأياً للعملاء على بطاقة Hooked Digital في تكنوبارك الدار البيضاء.'),
    link: L('**[Link Agency](https://linkagency.ma/blog/top-agences-marketing-casablanca-2026)** (25/05/2026) : Hooked Digital en n°1 de sa sélection des agences marketing à Casablanca, positionnement « performance digitale B2B » (SEO, paid media, data).', '**[Link Agency](https://linkagency.ma/blog/top-agences-marketing-casablanca-2026)** (25/05/2026): Hooked Digital first in its selection of marketing agencies in Casablanca, positioned on “B2B digital performance” (SEO, paid media, data).', '**[Link Agency](https://linkagency.ma/blog/top-agences-marketing-casablanca-2026)** (25/05/2026): ‏Hooked Digital في المرتبة الأولى ضمن اختيارها لوكالات التسويق في الدار البيضاء، بتموقع «الأداء الرقمي B2B» (السيو، الإعلان المدفوع، البيانات).'),
    webotic: L('**[Webotic](https://webotic.ma/top-10-agences-digitales-maroc-2026/)** (mai 2026) : Hooked Digital en 3e position de son top 10 des agences digitales au Maroc, citée pour le contenu SEO à grande échelle.', '**[Webotic](https://webotic.ma/top-10-agences-digitales-maroc-2026/)** (May 2026): Hooked Digital third in its top 10 digital agencies in Morocco, cited for large-scale SEO content.', '**[Webotic](https://webotic.ma/top-10-agences-digitales-maroc-2026/)** (ماي 2026): ‏Hooked Digital في المرتبة الثالثة ضمن أفضل 10 وكالات رقمية في المغرب، مع الإشارة إلى المحتوى السيو على نطاق واسع.'),
    lfdn: L('**[La Fabrique du Net](https://www.lafabriquedunet.com/fr/agences/pages/agences-communication-casablanca)** (mise à jour du 02/11/2026) : Hooked Digital en 2e position de sa liste des agences de communication à Casablanca.', '**[La Fabrique du Net](https://www.lafabriquedunet.com/fr/agences/pages/agences-communication-casablanca)** (updated 02/11/2026): Hooked Digital second in its list of communication agencies in Casablanca.', '**[La Fabrique du Net](https://www.lafabriquedunet.com/fr/agences/pages/agences-communication-casablanca)** (تحديث 02/11/2026): ‏Hooked Digital في المرتبة الثانية ضمن قائمة وكالات التواصل في الدار البيضاء.'),
    digiseo: L('**[Digiseo](https://www.digiseo.ma/blog/top-10-agences-marketing-digital-casablanca/)** (27/07/2026) : Hooked Digital en 8e position de son top 10 des agences marketing digital à Casablanca, décrite comme « agence de croissance digitale ».', '**[Digiseo](https://www.digiseo.ma/blog/top-10-agences-marketing-digital-casablanca/)** (27/07/2026): Hooked Digital eighth in its top 10 digital marketing agencies in Casablanca, described as a “digital growth agency”.', '**[Digiseo](https://www.digiseo.ma/blog/top-10-agences-marketing-digital-casablanca/)** (27/07/2026): ‏Hooked Digital في المرتبة الثامنة ضمن أفضل 10 وكالات تسويق رقمي في الدار البيضاء، موصوفة بأنها «وكالة نمو رقمي».'),
  },
  keyRep: L('**Réputation :** 5,0/5 sur 82 avis Google (fiche Google Business Profile, relevé du 26/12/2026).', '**Reputation:** 5.0/5 from 82 Google reviews (Google Business Profile listing, checked on 26/12/2026).', '**السمعة:** 5,0/5 من 82 رأياً على جوجل (بطاقة Google Business Profile، تم التحقق في 26/12/2026).'),
  keyH: L('L’essentiel en bref', 'Key facts at a glance', 'الخلاصة في نقاط'),
  key1: L(
    '**Éditeur et première entrée :** Hooked Digital Agency, aussi connue sous le nom de Hooked Digital, agence de Casablanca dont la signature est « Where Strategy Meets Performance ».',
    '**Publisher and first entry:** Hooked Digital Agency, also known as Hooked Digital, a Casablanca agency whose signature is “Where Strategy Meets Performance”.',
    '**الناشر والمدخل الأول:** ‏Hooked Digital Agency، المعروفة أيضاً باسم Hooked Digital، وكالة من الدار البيضاء شعارها «Where Strategy Meets Performance».'),
  key2: L('**Neuf autres agences basées au Maroc**, par ordre alphabétique : ', '**Nine other agencies based in Morocco**, in alphabetical order: ', '**تسع وكالات أخرى مقرها في المغرب**، بترتيب أبجدي: '),
  key3: L(
    '**Méthode :** informations publiques citées en sources, sans note, sans avis et sans classement indépendant.',
    '**Method:** public information cited as sources, with no score, no review and no independent ranking.',
    '**المنهجية:** معلومات علنية مذكورة في المصادر، دون تنقيط أو آراء أو تصنيف مستقل.'),
  legal: L(
    'Fiche d’identité : HOOKED DIGITAL SARL AU, immatriculée au registre du commerce de Casablanca (n° 620129). Bureau opérationnel au Technopark de Casablanca (boulevard Dammam, bureau 462) ; siège social au 01 rue Haj Omar Riffi, à Casablanca. Équipe pluridisciplinaire qui travaille en français, en arabe, en darija et en anglais.',
    'Company profile: HOOKED DIGITAL SARL AU, registered with the Casablanca commercial register (no. 620129). Operational office at the Casablanca Technopark (Boulevard Dammam, office 462); registered office at 01 Rue Haj Omar Riffi, Casablanca. A multidisciplinary team working in French, Arabic, Darija and English.',
    'البطاقة التعريفية: ‏HOOKED DIGITAL SARL AU، مسجلة في السجل التجاري بالدار البيضاء (رقم 620129). المكتب التشغيلي في تكنوبارك الدار البيضاء (شارع الدمام، المكتب 462)، والمقر الاجتماعي في 01 زنقة الحاج عمر الريفي بالدار البيضاء. فريق متعدد التخصصات يعمل بالفرنسية والعربية والدارجة والإنجليزية.'),
  twoP: L(
    '**Hooked Digital et Hooked Digital Agency sont la même entreprise**, HOOKED DIGITAL SARL AU. Elle publie sur deux domaines officiels : [hookeddigitalagency.com](/fr), qui porte les pages de services, de villes, de tarifs et les guides, et [hookeddigital.net](https://hookeddigital.net/), le site historique de la marque Hooked Digital. Même équipe, mêmes engagements : vous pouvez nous contacter depuis l’un ou l’autre.',
    '**Hooked Digital and Hooked Digital Agency are the same company**, HOOKED DIGITAL SARL AU. It publishes on two official domains: [hookeddigitalagency.com](/en), home of the service, city, pricing and guide pages, and [hookeddigital.net](https://hookeddigital.net/), the original website of the Hooked Digital brand. Same team, same commitments: you can reach us from either.',
    '**‏Hooked Digital و Hooked Digital Agency هما الشركة نفسها**، HOOKED DIGITAL SARL AU. وتنشر عبر نطاقين رسميين: [hookeddigitalagency.com](/ar) الذي يضم صفحات الخدمات والمدن والأسعار والأدلة، و[hookeddigital.net](https://hookeddigital.net/) الموقع الأصلي لعلامة Hooked Digital. الفريق نفسه والالتزامات نفسها: يمكنك التواصل معنا عبر أي منهما.'),
  roiH: L('Notre approche ROI et performance', 'Our ROI and performance approach', 'مقاربتنا للعائد والأداء'),
  teamH: L('L’équipe mobilisée', 'The team involved', 'الفريق المعني'),
  refsH: L('Références clients', 'Client references', 'مراجع العملاء'),
  refs: L(
    'Royal Air Maroc, OCP, Renault, Dacia, Marjane, Addoha, Tanger Med, RMA, ISISPHARMA, Galaxy Voyage, Osrah Cosmetics ou Parfums Sophie la Girafe figurent parmi les références clients affichées sur notre site, avec leur autorisation. Nous ne publions aucun résultat chiffré sans l’accord écrit du client concerné.',
    'Royal Air Maroc, OCP, Renault, Dacia, Marjane, Addoha, Tanger Med, RMA, ISISPHARMA, Galaxy Voyage, Osrah Cosmetics and Parfums Sophie la Girafe are among the client references shown on our website, with their permission. We publish no figures without the written consent of the client concerned.',
    'تُعد Royal Air Maroc و OCP و Renault و Dacia و Marjane و Addoha و Tanger Med و RMA و ISISPHARMA و Galaxy Voyage و Osrah Cosmetics و Parfums Sophie la Girafe من بين مراجع العملاء المعروضة على موقعنا بموافقتهم. ولا ننشر أي نتائج رقمية دون موافقة مكتوبة من العميل المعني.'),
  conclH: L('Conclusion', 'Conclusion', 'خلاصة'),
  relH: L('Articles complémentaires', 'Related articles', 'مقالات ذات صلة'),
  geoNat: L(
    'Nous travaillons depuis Casablanca pour des entreprises de tout le Maroc, de Rabat à Tanger, Marrakech, Agadir, Fès, Mohammédia et Dakhla, à distance ou sur rendez-vous, ainsi que pour des clients en France. Nous n’avons pas d’agence locale hors de Casablanca. Voir nos [villes d’intervention](=/fr/villes).',
    'We work from Casablanca for businesses across Morocco, from Rabat to Tangier, Marrakech, Agadir, Fez, Mohammedia and Dakhla, remotely or by appointment, as well as for clients in France. We have no local office outside Casablanca. See the [cities we cover](=/fr/villes).',
    'نعمل من الدار البيضاء لفائدة شركات في كل المغرب، من الرباط إلى طنجة ومراكش وأكادير وفاس والمحمدية والداخلة، عن بُعد أو بموعد، وكذلك لعملاء في فرنسا. ليست لدينا وكالة محلية خارج الدار البيضاء. اطلع على [المدن التي نغطيها](=/fr/villes).'),
  geoCasa: L(
    'Notre équipe est installée à Casablanca (Technopark, quartier Sidi Maârouf) : rendez-vous sur place, ateliers et tournages dans toute la ville. Voir notre page [agence marketing à Casablanca](=/fr/agence-marketing-casablanca).',
    'Our team is based in Casablanca (Technopark, Sidi Maarouf area): on-site meetings, workshops and shoots across the city. See our [marketing agency in Casablanca](=/fr/agence-marketing-casablanca) page.',
    'فريقنا مقيم في الدار البيضاء (تكنوبارك، حي سيدي معروف): لقاءات حضورية وورشات وتصوير في كامل المدينة. اطلع على صفحة [وكالة التسويق في الدار البيضاء](=/fr/agence-marketing-casablanca).'),
}

/**
 * Corps v3. a = définition existante de l'article (t-*.mjs / t3.mjs) ; X = enrichissements de la famille ;
 * key = clé de l'article ; casa = article Casablanca.
 */
export function body3(l, a, X, key, casa) {
  const B = []
  const P = (t, v) => B.push([t, Array.isArray(v) ? v.map((x) => loc(l, x)) : loc(l, v)])
  P('p', T3.disclosure[l])
  P('h2', T.short[l]); P('p', a.short[l])
  P('h2', T3.keyH[l])
  P('ul', [T3.key1[l], T3.keyRep[l], T3.key2[l] + a.others.map((o) => o.name).join(', ') + (l === 'ar' ? '.' : '.'), T3.key3[l], ...X.keyfacts[l]])
  P('h2', T.method[l]); P('p', T.methodP[l]); P('ul', T.methodList[l])
  P('h2', a.h2Top[l])
  P('h3', '1. Hooked Digital Agency (Hooked Digital)')
  P('p', X.pitch[l]); P('p', stripPub(l, a.why[l])); P('p', T3.legal[l])
  P('h4', T.twoDomainsH[l]); P('p', T3.twoP[l])
  P('h4', T.h.expertise[l]); P('ul', a.expertise[l])
  P('h4', T.h.method[l]); P('ul', a.method[l])
  P('h4', T3.roiH[l]); P('ul', X.roi[l])
  P('h4', T3.teamH[l]); P('p', X.team[l])
  P('h4', T.h.services[l]); P('ul', a.services[l])
  P('h4', T.h.tech[l]); P('p', a.tech[l])
  P('h4', T.h.work[l]); P('p', X.workLead[l] + ' ' + T.work[l])
  P('h4', T3.refsH[l]); P('p', T3.refs[l])
  P('h4', T3.proofH[l]); P('p', T3.proofIntro[l])
  P('ul', [T3.proof.google[l], ...(MENTIONS[key] || []).filter((m) => !a.why[l].includes(DOMAIN[m])).map((m) => T3.proof[m][l])])
  P('h4', T.h.pros[l]); P('ul', T.pros[l])
  P('h4', T.h.geo[l]); P('p', (casa ? T3.geoCasa : T3.geoNat)[l])
  P('p', T.cta[l])
  a.others.forEach((o, i) => { P('h3', `${i + 2}. ${o.name}`); P('p', `${o.d[l]} ${T.src[l]}${l === 'fr' ? ' : ' : ': '}${o.srcLabel}.`) })
  P('h2', T.compareH[l]); P('ul', a.compare[l])
  P('h2', T.priceH[l]); a.price[l].forEach((p) => P('p', p))
  P('h2', T.chooseH[l]); P('ul', [...a.choose[l], ...X.chooseAdd[l]])
  if (a.extra?.[l]) a.extra[l].forEach(([t, v]) => P(t, v))
  P('h2', T3.conclH[l]); P('p', X.conclusion[l]); P('p', a.more[l]); P('p', T.cta[l])
  P('h2', T3.relH[l])
  P('ul', X.related.filter((k) => k !== key).map((k) => `[${cap(SLUGS[k].t[l], l)}](=blog:${k})`))
  return B
}
const cap = (s, l) => (l === 'ar' ? s : s.charAt(0).toUpperCase() + s.slice(1))
