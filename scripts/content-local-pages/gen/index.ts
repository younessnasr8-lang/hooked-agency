import { commonFaqs, FACTS, type Faq, type LocalePage, type Loc } from '../types'
import type { LocalDef } from '../p3'
import { CITIES, type CityProfile } from './cities'
import { SECTOR_NAME } from './sectors'
import type { Category, CategoryKey, ServiceDef } from './types'
import { GENERALIST } from './cat-generalist'
import { ADS } from './cat-ads'
import { SEO } from './cat-seo'
import { WEB } from './cat-web'
import { SOCIAL } from './cat-social'
import { CONTENT } from './cat-content'
import { AI } from './cat-ai'
import { angle } from './angles'
import { SERVICES } from './services'

/**
 * Programme « 32 familles » (décision de la direction du 19/12/2026) : pages service × ville composées à partir de
 * trois sources indépendantes — le service (intention, livrables, FAQ propres, différences avec les services voisins),
 * la lecture du marché local propre à la catégorie et à la ville, et les trois secteurs dominants de la ville traités
 * sous l'angle de la catégorie. Deux pages d'un même service ne partagent donc ni le marché, ni les secteurs, ni les
 * problématiques, ni les FAQ locales ; le contrôle de similarité de scripts/apply-32-families.ts le vérifie.
 */
const CATEGORIES: Record<CategoryKey, Category> = { generalist: GENERALIST, ads: ADS, seo: SEO, web: WEB, social: SOCIAL, content: CONTENT, ai: AI }
const LOCS: Loc[] = ['fr', 'en', 'ar']

const PROPER = /^(Google|Meta|TikTok|LinkedIn|WordPress|Shopify|Souss|[A-Z]{2})/
const lcFirst = (s: string, l: Loc) => (l === 'ar' || PROPER.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1))
/** Article anglais devant un nom de service : « an AI agency », « an SEO agency ». */
const enArticle = (s: string) => s.replace(/\ba (?=(?:AI|SEO|SEA|influencer|e-commerce|advertising)\b)/g, 'an ')
const ucFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const of = (c: CityProfile, l: Loc) => (l === 'fr' ? (/^[AEIOUÉ]/.test(c.name.fr) ? `d’${c.name.fr}` : `de ${c.name.fr}`) : l === 'en' ? c.name.en : c.name.ar)
const and = (a: string[], l: Loc) => a.join(l === 'ar' ? '، ' : ', ')

function title(h1: string) {
  for (const t of [`${h1} | Hooked Agency`, `${h1} | Hooked`, h1]) if (t.length <= 65) return t
  return h1.slice(0, 65)
}
function description(s: ServiceDef, c: CityProfile, l: Loc, h1: string) {
  const labels = c.themes.map((t) => lcFirst(t.label[l], l))
  const first = { fr: ucFirst(labels[0]), en: ucFirst(labels[0]), ar: labels[0] }[l]
  const second = { fr: ucFirst(and(labels.slice(0, 2), l)), en: ucFirst(and(labels.slice(0, 2), l)), ar: and(labels.slice(0, 2), l) }[l]
  const tail = { fr: 'Devis sur demande.', en: 'Request a quote.', ar: 'اطلب عرض سعر.' }[l]
  const cands = [
    `${h1} : ${s.scope[l]}. ${second}. ${tail}`,
    `${h1} : ${s.scope[l]}. ${first}. ${tail}`,
    `${h1} : ${s.scope[l]}. ${tail}`,
    `${h1} : ${s.scope[l]}.`,
  ].map((x) => (l === 'en' ? x.replace(' : ', ': ') : l === 'ar' ? x.replace(' : ', ': ') : x))
  return cands.find((x) => x.length >= 110 && x.length <= 165) ?? cands.find((x) => x.length <= 165) ?? cands[cands.length - 1].slice(0, 165)
}

const OFFICE: Record<Loc, Faq> = {
  fr: { question: 'Hooked Agency a-t-elle un bureau à Casablanca ?', answer: `Oui. Hooked Agency est installée au ${FACTS.fr.hq}. Les rendez-vous, ateliers et tournages peuvent se faire dans nos locaux, chez vous à Casablanca ou à distance, selon ce qui convient le mieux au projet.` },
  en: { question: 'Does Hooked Agency have an office in Casablanca?', answer: `Yes. Hooked Agency is based at the ${FACTS.en.hq}. Meetings, workshops and shoots can take place at our office, at your premises in Casablanca or remotely, whichever suits the project best.` },
  ar: { question: 'هل لدى Hooked Agency مكتب في الدار البيضاء؟', answer: `نعم. مقر Hooked Agency في ${FACTS.ar.hq}. يمكن عقد اللقاءات والورشات وجلسات التصوير في مكاتبنا أو في مقركم بالدار البيضاء أو عن بعد، حسب ما يناسب المشروع.` },
}

function page(s: ServiceDef, c: CityProfile, l: Loc): LocalePage {
  const cat = CATEGORIES[s.category]
  const h1 = `${s.h1[l]} ${c.at[l]}`
  const labels = c.themes.map((t) => lcFirst(t.label[l], l))
  const blocks = c.themes.map((t) => ({ t, b: cat.themes[t.theme][l] }))
  const intro = {
    fr: `${ucFirst(s.scope.fr)} pour les entreprises ${of(c, 'fr')} : ${and(labels, 'fr')}.`,
    en: `${ucFirst(s.scope.en)} for ${c.name.en} businesses: ${and(labels, 'en')}.`,
    ar: `${s.scope.ar} للشركات ${c.at.ar}: ${and(labels, 'ar')}.`,
  }[l]
  const directAnswer = {
    fr: `Hooked Agency accompagne les entreprises ${of(c, 'fr')} en ${lcFirst(s.label.fr, 'fr')} : ${s.scope.fr}. Principaux secteurs concernés : ${and(labels, 'fr')}. Le travail se fait ${FACTS.fr.languages}, avec des objectifs définis avant le lancement et un suivi transparent des résultats.`,
    en: `Hooked Agency supports ${c.name.en} businesses with ${lcFirst(s.label.en, 'en')}: ${s.scope.en}. Main sectors concerned: ${and(labels, 'en')}. We work ${FACTS.en.languages}, with objectives set before launch and transparent reporting on results.`,
    ar: `ترافق Hooked Agency الشركات ${c.at.ar} في ${s.label.ar}: ${s.scope.ar}. أهم القطاعات المعنية: ${and(labels, 'ar')}. نعمل ${FACTS.ar.languages}، مع أهداف محددة قبل الانطلاق وتتبع شفاف للنتائج.`,
  }[l]
  const aboutHooked = {
    fr: `Hooked Agency est une société marocaine, ${FACTS.fr.entity}, basée au ${FACTS.fr.hq}. ${c.support.fr} Vous gardez l’accès à vos comptes, à vos fichiers et à vos données.`,
    en: `Hooked Agency is a Moroccan company, ${FACTS.en.entity}, based at the ${FACTS.en.hq}. ${c.support.en} You keep access to your accounts, files and data.`,
    ar: `Hooked Agency شركة مغربية، ${FACTS.ar.entity}، مقرها في ${FACTS.ar.hq}. ${c.support.ar} تحتفظون بالولوج إلى حساباتكم وملفاتكم وبياناتكم.`,
  }[l]
  const localContent = [cat.market[c.key][l], angle(s.service, c.key, l), s.intent[l]].filter(Boolean).join('\n\n')
  const localSectors = blocks.map(({ t, b }) => ({ title: SECTOR_NAME[t.theme][l], text: `${t.label[l]}. ${b.sector}` }))
  const localProblems = blocks.map(({ b }) => b.problem)
  const localSolutions = [...s.solutions[l], blocks[0].b.solution, blocks[1].b.solution]
  const proof = s.proof[l]
  const common = commonFaqs(l, { service: s.label[l], serviceShort: s.short[l], city: c.name[l], proof }).map((f) => ({
    ...f,
    answer: enArticle(f.answer.replace(s.label[l].toLowerCase(), lcFirst(s.label[l], l))).replace(/ de (Agadir)/g, ' d’$1'),
  }))
  if (c.hq) common[3] = OFFICE[l]
  const sectorsFaq: Faq = {
    fr: { question: `Avec quels secteurs travaillez-vous à ${c.name.fr} en ${lcFirst(s.label.fr, 'fr')} ?`, answer: `À ${c.name.fr}, les principaux secteurs visés sont : ${and(labels, 'fr')}. ${blocks[1].b.solution.text} Les secteurs cités décrivent le tissu économique local ; ce ne sont pas des références clients.` },
    en: { question: `Which sectors do you work with in ${c.name.en} for ${lcFirst(s.label.en, 'en')}?`, answer: `In ${c.name.en}, the main sectors we address are: ${and(labels, 'en')}. ${blocks[1].b.solution.text} These sectors describe the local economy; they are not client references.` },
    ar: { question: `مع أي قطاعات تعملون في ${c.name.ar} في مجال ${s.label.ar}؟`, answer: `في ${c.name.ar}، أهم القطاعات المستهدفة هي: ${and(labels, 'ar')}. ${blocks[1].b.solution.text} القطاعات المذكورة تصف النسيج الاقتصادي المحلي، وليست مراجع لعملاء.` },
  }[l]
  const faqs = [...common, ...s.faqs[l], sectorsFaq]
  return {
    slug: `${s.slugBase[l]}-${c.slug[l]}`,
    h1,
    intro,
    directAnswer,
    aboutHooked,
    localContent,
    localSectors,
    localProblems,
    localSolutions,
    faqs,
    seo: { title: title(h1), description: description(s, c, l, h1) },
  }
}

export type GenDef = LocalDef & { family: number; secondary?: Record<Loc, string[]> }
export function generate(): GenDef[] {
  const out: GenDef[] = []
  for (const s of SERVICES)
    for (const c of CITIES)
      out.push({
        family: s.family,
        service: s.service,
        city: c.page,
        kw: Object.fromEntries(LOCS.map((l) => [l, `${s.kw[l]} ${l === 'ar' ? c.name.ar : c.name[l].toLowerCase()}`])) as Record<Loc, string>,
        secondary: Object.fromEntries(LOCS.map((l) => [l, [...new Set([`${s.h1[l]} ${c.name[l]}`, `${s.label[l]} ${c.name[l]}`].map((x) => x.toLowerCase()))].filter((x) => x !== `${s.kw[l]} ${c.name[l]}`.toLowerCase())])) as Record<Loc, string[]>,
        loc: Object.fromEntries(LOCS.map((l) => [l, page(s, c, l)])) as Record<Loc, LocalePage>,
      })
  return out
}
