'use client'
import { useState } from 'react'
import { ProjectShowcase, type ShowcaseLabels } from './ProjectShowcase'
import type { Showcase } from './portfolio-visuals'

export type PortfolioCard = Showcase & { categories: string[] }

/** Grille filtrable : deux grands projets par ligne sur ordinateur, un par ligne sur mobile. Le filtre agit dans la page (aucune URL à indexer). */
export function PortfolioGrid({ cards, categories, labels, allLabel, showcase }: { cards: PortfolioCard[]; categories: string[]; labels: Record<string, string>; allLabel: string; showcase: ShowcaseLabels }) {
  const [active, setActive] = useState<string | null>(null)
  const shown = active ? cards.filter((c) => c.categories.includes(active)) : cards
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${on ? 'border-midnight bg-midnight text-white' : 'border-line bg-white text-ink hover:border-violet hover:text-violet'}`
  return (
    <>
      {categories.length > 1 ? (
        <div role="toolbar" aria-label={allLabel} className="flex flex-wrap gap-2" data-portfolio-filters>
          <button type="button" className={chip(!active)} aria-pressed={!active} onClick={() => setActive(null)}>{allLabel}</button>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(active === c)} aria-pressed={active === c} onClick={() => setActive(c)}>{labels[c]}</button>
          ))}
        </div>
      ) : null}
      <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-2" data-portfolio-grid>
        {shown.map((c) => (
          <li key={c.id} className="min-w-0">
            <ProjectShowcase data={c} labels={showcase} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </>
  )
}
