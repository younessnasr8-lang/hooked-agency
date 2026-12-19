import type { Loc } from '../types'
import type { CategoryKey, ServiceDef } from './types'

type Pair = [string, string]
/** Saisie compacte d'un service dans une langue ; `def` la déplie au format ServiceDef. */
export type LocText = {
  slug: string
  h1: string
  kw: string
  short: string
  label: string
  proof: string
  intent: string
  scope: string
  sol: [Pair, Pair]
  faq: [Pair, Pair, Pair]
}

export function def(family: number, service: string, category: CategoryKey, t: Record<Loc, LocText>): ServiceDef {
  const pick = <T,>(f: (x: LocText) => T): Record<Loc, T> => ({ fr: f(t.fr), en: f(t.en), ar: f(t.ar) })
  return {
    family,
    service,
    category,
    slugBase: pick((x) => x.slug),
    h1: pick((x) => x.h1),
    kw: pick((x) => x.kw),
    short: pick((x) => x.short),
    label: pick((x) => x.label),
    proof: pick((x) => x.proof),
    intent: pick((x) => x.intent),
    scope: pick((x) => x.scope),
    solutions: pick((x) => x.sol.map(([title, text]) => ({ title, text }))),
    faqs: pick((x) => x.faq.map(([question, answer]) => ({ question, answer }))),
  }
}
