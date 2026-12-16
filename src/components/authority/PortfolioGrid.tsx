'use client'
import { useState } from 'react'

export type PortfolioCard = { id: number; title: string; href: string | null; image: string | null; client: string | null; categories: string[]; summary: string | null }

/** Grille filtrable : le filtre agit dans la page (aucune URL supplémentaire à indexer). */
export function PortfolioGrid({ cards, categories, labels, allLabel }: { cards: PortfolioCard[]; categories: string[]; labels: Record<string, string>; allLabel: string }) {
  const [active, setActive] = useState<string | null>(null)
  const shown = active ? cards.filter((c) => c.categories.includes(active)) : cards
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${on ? 'border-violet bg-violet text-white' : 'border-line bg-white text-ink hover:border-violet hover:text-violet'}`
  return (
    <>
      {categories.length > 1 ? (
        <div role="toolbar" className="flex flex-wrap gap-2" data-portfolio-filters>
          <button type="button" className={chip(!active)} aria-pressed={!active} onClick={() => setActive(null)}>{allLabel}</button>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(active === c)} aria-pressed={active === c} onClick={() => setActive(c)}>{labels[c]}</button>
          ))}
        </div>
      ) : null}
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-portfolio-grid>
        {shown.map((c) => {
          const body = (
            <>
              <div className="aspect-[16/10] overflow-hidden bg-[radial-gradient(80%_90%_at_70%_20%,#8b6cff_0%,#4b33c9_45%,#1a1462_100%)]">
                {c.image ? <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" /> : null}
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-violet">{c.categories.map((k) => labels[k]).filter(Boolean).join(' · ')}</p>
                <h2 className="mt-2 text-lg font-semibold text-midnight">{c.title}</h2>
                {c.client ? <p className="mt-1 text-sm text-muted">{c.client}</p> : null}
                {c.summary ? <p className="mt-2 line-clamp-3 text-sm text-ink/80">{c.summary}</p> : null}
              </div>
            </>
          )
          return (
            <li key={c.id} className="group overflow-hidden rounded-2xl border border-lavande bg-white shadow-sm" data-portfolio-project>
              {c.href ? <a href={c.href} className="block h-full">{body}</a> : body}
            </li>
          )
        })}
      </ul>
    </>
  )
}
