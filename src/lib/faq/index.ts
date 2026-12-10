import { cache } from 'react'
import type { Where } from 'payload'
import type { Locale } from '@/i18n/config'
import { getPayloadClient } from '../payload'

type Faq = { question: string; answer: string }
export type FaqTarget = { service?: number; city?: number; sector?: number }

const norm = (q: string) =>
  q
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

/**
 * Moteur FAQ central. Une question n'apparaît que sur la page la plus précise qui correspond à son ciblage
 * (service + ville → page service × ville ; service seul → page service ; ville seule → page ville ;
 * secteur seul → page secteur), jamais sur plusieurs pages concurrentes. Les doublons avec les FAQ propres à la page
 * sont retirés. Visible en HTML et balisée FAQPage par le template.
 */
export const centralFaqs = cache(
  async (locale: Locale, target: FaqTarget, limit = 8): Promise<Faq[]> => {
    const payload = await getPayloadClient()
    const eq = (field: string, v?: number): Where =>
      v ? { [field]: { equals: v } } : { [field]: { exists: false } }
    const where: Where = {
      and: [
        { status: { equals: 'published' } },
        eq('service', target.service),
        eq('city', target.city),
        eq('sector', target.sector),
      ],
    }
    const r = await payload.find({
      collection: 'faqs',
      locale,
      fallbackLocale: false,
      where,
      sort: 'order',
      limit,
      depth: 0,
    })
    return (r.docs as unknown as Faq[]).filter((f) => f.question && f.answer)
  },
)

/** FAQ de la page + FAQ centrales, sans doublon (question normalisée). */
export function mergeFaqs(own: Faq[] | null | undefined, central: Faq[]): Faq[] {
  const seen = new Set<string>()
  const out: Faq[] = []
  for (const f of [...central, ...(own ?? [])]) {
    const k = norm(f.question)
    if (!k || seen.has(k)) continue
    seen.add(k)
    out.push({ question: f.question, answer: f.answer })
  }
  return out
}
