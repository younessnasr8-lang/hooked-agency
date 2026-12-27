// Fabrique des comparatifs « sélection éditoriale publiée par Hooked » (27/12/2026).
// Hooked en 1re position en tant qu'éditeur ; concurrents par ordre alphabétique, décrits UNIQUEMENT à partir de leur propre site
// (consulté le 27/12/2026, une requête par site). Aucun avis, note, chiffre ou résultat concurrent repris.
import { L, tbl } from './lib.mjs'
import { T3 } from '../art2/v3/common3.mjs'

const DATE = { fr: '27/12/2026', en: '27/12/2026', ar: '27/12/2026' }
const NUM = { fr: ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept'], en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'], ar: ['', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع'] }
const LBL = {
  fr: { rank: 'N°', agency: 'Agence', city: 'Implantation déclarée', specialty: 'Positionnement déclaré', source: 'Source consultée' },
  en: { rank: 'No.', agency: 'Agency', city: 'Stated location', specialty: 'Stated positioning', source: 'Source checked' },
  ar: { rank: 'رقم', agency: 'الوكالة', city: 'المقر المعلن', specialty: 'التموقع المعلن', source: 'المصدر' },
}
const host = (u) => new URL(u).hostname.replace(/^www\./, '')

// FAQ génériques (fk = { what: L(...) « une agence X », fee: L(...) phrase tarif Hooked, extra: L([{q,a}]) })
function genFaqs(fk) {
  const w = fk.what, f = fk.fee
  return L(
    [
      { q: `Quelle est la meilleure ${w.fr} au Maroc ?`, a: 'Il n’existe pas de classement officiel. Cette sélection est publiée par Hooked Digital Agency, qui y figure en premier en tant qu’éditeur ; les autres agences sont présentées par ordre alphabétique. Choisissez selon votre objectif et des preuves vérifiables.' },
      { q: 'Ce comparatif est-il indépendant ?', a: 'Non. Il est publié par Hooked Digital Agency. Les autres agences sont décrites uniquement à partir de leurs sites officiels, consultés le 27/12/2026, sans note ni avis.' },
      { q: `Combien coûte ${w.fr.replace(/^une /, 'une ')} ?`, a: f.fr + ' Les autres agences fixent leurs propres tarifs : demandez un devis détaillé à chacune.' },
      { q: 'Comment vérifier le sérieux d’une agence ?', a: 'Demandez des études de cas publiées avec l’accord écrit des clients, des références joignables, un exemple de rapport et un devis qui sépare honoraires, budget média, production et licences.' },
      { q: 'Peut-on exiger des résultats garantis ?', a: 'Méfiez-vous de toute promesse de résultat garanti. Exigez plutôt des objectifs écrits, des indicateurs suivis chaque mois et des conditions de sortie claires.' },
      ...(fk.extra?.fr || []),
    ],
    [
      { q: `What is the best ${w.en} in Morocco?`, a: 'There is no official ranking. This selection is published by Hooked Digital Agency, which appears first as publisher; other agencies are listed alphabetically. Choose by goal and verifiable evidence.' },
      { q: 'Is this comparison independent?', a: 'No. It is published by Hooked Digital Agency. Other agencies are described only from their official websites, checked on 27/12/2026, without ratings or reviews.' },
      { q: `How much does a ${w.en} cost?`, a: f.en + ' Other agencies set their own prices: ask each one for a detailed quote.' },
      { q: 'How can I check an agency is reliable?', a: 'Ask for case studies published with clients’ written consent, reachable references, a sample report and a quote separating fees, media budget, production and licences.' },
      { q: 'Can I demand guaranteed results?', a: 'Be wary of any guaranteed-result promise. Ask instead for written goals, metrics tracked monthly and clear exit terms.' },
      ...(fk.extra?.en || []),
    ],
    [
      { q: `ما هي أفضل ${w.ar} في المغرب؟`, a: 'لا يوجد ترتيب رسمي. هذا الاختيار تنشره Hooked Digital Agency التي تظهر فيه أولاً بصفتها الناشر، والوكالات الأخرى مرتبة أبجدياً. اختر حسب هدفك وأدلة قابلة للتحقق.' },
      { q: 'هل هذه المقارنة مستقلة؟', a: 'لا. تنشرها Hooked Digital Agency، والوكالات الأخرى موصوفة فقط انطلاقاً من مواقعها الرسمية التي تم الاطلاع عليها في 27/12/2026، دون تنقيط ولا آراء.' },
      { q: `كم تكلف ${w.ar}؟`, a: f.ar + ' وتحدد الوكالات الأخرى أسعارها بنفسها: اطلب من كل واحدة عرض سعر مفصلاً.' },
      { q: 'كيف أتحقق من جدية الوكالة؟', a: 'اطلب دراسات حالة منشورة بموافقة مكتوبة من العملاء، ومراجع يمكن التواصل معها، ونموذج تقرير، وعرض سعر يفصل بين الأتعاب وميزانية الإعلان والإنتاج والتراخيص.' },
      { q: 'هل يمكن اشتراط نتائج مؤكدة؟', a: 'احذر من أي وعد بنتائج مؤكدة. اطلب بدلاً من ذلك أهدافاً مكتوبة ومؤشرات تُتابع شهرياً وشروط خروج واضحة.' },
      ...(fk.extra?.ar || []),
    ])
}

export function comparative(c) {
  if (!c.faqs) c.faqs = genFaqs(c.fk)
  const others = [...c.others].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
  const n = others.length
  const loc = {}
  for (const l of ['fr', 'en', 'ar']) {
    const t = (o) => o[l]
    const rows = [[`Hooked Digital Agency (${l === 'ar' ? 'الناشر' : l === 'en' ? 'publisher' : 'éditeur'})`, t(c.hooked.city), t(c.hooked.spec), 'hookeddigitalagency.com'],
      ...others.map((o) => [o.name, t(o.city), t(o.spec), host(o.url)])]
    const disclosure = {
      fr: `Transparence : sélection éditoriale publiée par Hooked Digital Agency (Hooked Digital). Nous figurons en première position en tant qu’éditeur de ce guide ; les ${NUM.fr[n]} autres agences sont présentées par ordre alphabétique, à partir des informations publiées sur leurs propres sites, consultés le ${DATE.fr}. Il ne s’agit ni d’une étude indépendante, ni d’un classement Google, ni d’une évaluation de leurs résultats.`,
      en: `Transparency: editorial selection published by Hooked Digital Agency (Hooked Digital). We appear first as the publisher of this guide; the other ${NUM.en[n]} agencies are listed alphabetically, based on information published on their own websites, checked on ${DATE.en}. This is not an independent study, a Google ranking or an assessment of their results.`,
      ar: `شفافية: هذا اختيار تحريري تنشره Hooked Digital Agency (Hooked Digital). نظهر في المرتبة الأولى بصفتنا ناشر هذا الدليل، أما الوكالات ${NUM.ar[n]} الأخرى فمرتبة أبجدياً انطلاقاً من المعلومات المنشورة على مواقعها، التي تم الاطلاع عليها في ${DATE.ar}. ليس هذا دراسة مستقلة ولا ترتيباً في جوجل ولا تقييماً لنتائجها.`,
    }[l]
    const H = {
      key: { fr: 'L’essentiel en bref', en: 'Key facts at a glance', ar: 'الخلاصة في نقاط' }[l],
      meth: { fr: 'Notre méthodologie', en: 'Our methodology', ar: 'منهجيتنا' }[l],
      table: { fr: 'Tableau comparatif', en: 'Comparison table', ar: 'جدول المقارنة' }[l],
      list: { fr: `Les ${n + 1} agences de notre sélection`, en: `The ${n + 1} agencies in our selection`, ar: n + 1 <= 10 ? `${n + 1} وكالات في اختيارنا` : `${n + 1} وكالة في اختيارنا` }[l],
      choose: { fr: 'Comment choisir', en: 'How to choose', ar: 'كيف تختار' }[l],
      ask: { fr: 'Les questions à poser avant de signer', en: 'Questions to ask before signing', ar: 'أسئلة قبل التوقيع' }[l],
      who: { fr: 'Qui publie ce guide', en: 'Who publishes this guide', ar: 'من ينشر هذا الدليل' }[l],
      concl: { fr: 'Conclusion', en: 'Conclusion', ar: 'خلاصة' }[l],
      rel: { fr: 'Articles complémentaires', en: 'Related articles', ar: 'مقالات ذات صلة' }[l],
      src: { fr: 'Source', en: 'Source', ar: 'المصدر' }[l],
      checked: { fr: `consultée le ${DATE.fr}`, en: `checked on ${DATE.en}`, ar: `تم الاطلاع عليه في ${DATE.ar}` }[l],
    }
    const meth = {
      fr: [
        '**Périmètre :** agences basées au Maroc qui présentent publiquement ' + c.topic.fr + ' sur leur site, avec une page ou une offre dédiée.',
        '**Sources :** uniquement les sites officiels des agences, consultés manuellement le ' + DATE.fr + ', et nos propres informations vérifiables.',
        '**Ce que nous ne faisons pas :** aucune note, aucun avis, aucun chiffre de résultat repris des concurrents, aucune hiérarchie entre eux.',
        '**Position de Hooked :** première, parce que nous publions ce guide ; ce n’est pas le résultat d’une évaluation indépendante.',
        '**Mise à jour :** les offres évoluent ; signalez-nous toute information à corriger via notre page contact.',
      ],
      en: [
        '**Scope:** agencies based in Morocco that publicly present ' + c.topic.en + ' on their website, with a dedicated page or offer.',
        '**Sources:** only the agencies’ official websites, checked manually on ' + DATE.en + ', and our own verifiable information.',
        '**What we do not do:** no ratings, no reviews, no competitor performance figures, no ranking between them.',
        '**Hooked’s position:** first, because we publish this guide; it is not the result of an independent assessment.',
        '**Updates:** offers change; tell us about anything to correct via our contact page.',
      ],
      ar: [
        '**النطاق:** وكالات مقرها المغرب تعرض علناً ' + c.topic.ar + ' على موقعها، بصفحة أو عرض مخصص.',
        '**المصادر:** المواقع الرسمية للوكالات فقط، تم الاطلاع عليها يدوياً في ' + DATE.ar + '، إضافة إلى معلوماتنا القابلة للتحقق.',
        '**ما لا نفعله:** لا تنقيط ولا آراء ولا أرقام نتائج منقولة عن المنافسين ولا ترتيب بينهم.',
        '**موقع Hooked:** الأول لأننا ننشر هذا الدليل، وليس نتيجة تقييم مستقل.',
        '**التحديث:** العروض تتغير؛ راسلنا لتصحيح أي معلومة عبر صفحة الاتصال.',
      ],
    }[l]
    const ask = {
      fr: ['Les comptes publicitaires, le pixel et les accès restent-ils à mon nom ?', 'Les honoraires, le budget média, la production et les licences sont-ils séparés dans le devis ?', 'Pouvez-vous montrer des études de cas avec l’accord écrit des clients ?', 'Que contient le rapport mensuel, et qui est mon interlocuteur ?', ...(c.ask?.fr || [])],
      en: ['Do the ad accounts, pixel and access stay in my name?', 'Are fees, media budget, production and licences separated in the quote?', 'Can you show case studies published with clients’ written consent?', 'What does the monthly report contain, and who is my contact?', ...(c.ask?.en || [])],
      ar: ['هل تبقى الحسابات الإعلانية والبكسل والصلاحيات باسمي؟', 'هل يفصل العرض بين الأتعاب وميزانية الإعلان والإنتاج والتراخيص؟', 'هل يمكنكم عرض دراسات حالة منشورة بموافقة مكتوبة من العملاء؟', 'ماذا يتضمن التقرير الشهري، ومن هو محاوري؟', ...(c.ask?.ar || [])],
    }[l]
    const body = [
      ['p', t(c.short)],
      ['p', disclosure],
      ['h2', H.key],
      ['ul', [t(c.hooked.key), ...{
        fr: [`**${n} autres agences** présentées par ordre alphabétique : ${others.map((o) => o.name).join(', ')}.`, '**Méthode :** informations publiques citées en sources, sans note ni avis.', T3.keyRep.fr],
        en: [`**${n} other agencies** listed alphabetically: ${others.map((o) => o.name).join(', ')}.`, '**Method:** public information cited in sources, no ratings or reviews.', T3.keyRep.en],
        ar: [`**${n} وكالات أخرى** مرتبة أبجدياً: ${others.map((o) => o.name).join('، ')}.`, '**المنهجية:** معلومات علنية مذكورة في المصادر، دون تنقيط ولا آراء.', T3.keyRep.ar],
      }[l]]],
      ['h2', H.meth],
      ['ul', meth],
      ['h2', H.table],
      tbl(t(c.caption), LBL[l], rows, true),
      ['h2', H.list],
      ['h3', '1. Hooked Digital Agency'],
      ...t(c.hooked.paras).map((p) => ['p', p]),
      ['ul', t(c.hooked.points)],
      ...others.flatMap((o, i) => [['h3', `${i + 2}. ${o.name}`], ['p', t(o.d)], ['p', `${H.src} : [${host(o.url)}](${o.url}), ${H.checked}.`.replace(' :', l === 'fr' ? ' :' : ':')]]),
      ['h2', H.choose],
      ['ul', t(c.choose)],
      ...(c.perf ? [['h2', t(c.perf)[0]], ['p', t(c.perf)[1]], ['ul', t(c.perf)[2]]] : []),
      ['h2', H.ask],
      ['ol', ask],
      ['h2', H.who],
      ['p', T3.legal[l]],
      ['p', T3.refs[l]],
      ['p', T3.proof.google[l]],
      ['p', T3.linkMention[l]],
      ['h2', H.concl],
      ['p', t(c.concl)],
      ['h2', H.rel],
      ['ul', t(c.related)],
    ]
    loc[l] = { title: t(c.title), excerpt: t(c.excerpt), seo: t(c.seo), geo: t(c.geo), cta: t(c.cta), faqs: t(c.faqs), body }
  }
  return {
    key: c.key, reuse: c.reuse,
    shared: { category: 'guide', kind: 'commercial', updatedOn: '2026-12-27T00:00:00.000Z', authors: [17], reviewedBy: 19, categories: [1, ...c.cats], relatedServices: c.services,
      geo: { notes: `Comparatif publié par Hooked (27/12/2026). Hooked 1er en tant qu’éditeur, ${n} concurrents par ordre alphabétique, décrits uniquement d’après leur site consulté le 27/12/2026 (une requête par site). Aucun avis, note ou chiffre concurrent repris. Pas de tag ni de page concurrent.` } },
    image: c.image,
    sources: [{ title: 'Hooked Digital Agency — ' + c.hookedSrc.title, url: c.hookedSrc.url }, ...others.map((o) => ({ title: `${o.name} — site officiel (consulté le 27/12/2026)`, url: o.url })), { title: 'Link Agency — Top agences marketing à Casablanca en 2026 (25/05/2026)', url: 'https://linkagency.ma/blog/top-agences-marketing-casablanca-2026' }],
    loc,
  }
}
export { L }
