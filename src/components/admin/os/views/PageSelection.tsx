'use client'

import { useEffect, useState } from 'react'

/**
 * Multi-sélection du Page Manager : compte les cases cochées et ouvre l'éditeur SEO en masse existant
 * (/admin/seo-bulk) avec la sélection, collection par collection (l'éditeur en masse travaille par collection,
 * en brouillon, avec simulation et validation humaine).
 */
export function PageSelection({ canBulk }: { canBulk: boolean }) {
  const [sel, setSel] = useState<string[]>([])
  useEffect(() => {
    const read = () => setSel([...document.querySelectorAll<HTMLInputElement>('input.hk-pagesel:checked')].map((i) => i.value))
    document.addEventListener('change', read)
    return () => document.removeEventListener('change', read)
  }, [])
  const toggleAll = (on: boolean) => {
    document.querySelectorAll<HTMLInputElement>('input.hk-pagesel').forEach((i) => (i.checked = on))
    setSel(on ? [...document.querySelectorAll<HTMLInputElement>('input.hk-pagesel')].map((i) => i.value) : [])
  }
  const groups = new Map<string, string[]>()
  for (const v of sel) {
    const [c, id] = v.split(':')
    groups.set(c!, [...(groups.get(c!) ?? []), id!])
  }
  return (
    <div className="hk-filters" style={{ alignItems: 'center' }}>
      <button type="button" className="hk-actions__btn" onClick={() => toggleAll(sel.length === 0)}>
        {sel.length ? 'Tout désélectionner' : 'Sélectionner la page affichée'}
      </button>
      <span className="hk-muted" aria-live="polite">
        {sel.length} sélectionnée{sel.length > 1 ? 's' : ''}
      </span>
      {canBulk &&
        [...groups.entries()].map(([c, ids]) => (
          <a key={c} className="hk-actions__btn hk-actions__btn--primary" href={`/admin/seo-bulk?collection=${c}&ids=${ids.join(',')}`}>
            SEO en masse · {c} ({ids.length})
          </a>
        ))}
    </div>
  )
}
