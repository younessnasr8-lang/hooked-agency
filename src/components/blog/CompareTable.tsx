type Row = { id?: string; rank: number; agency: string; city?: string | null; specialty: string; source: string; publisher?: boolean | null }
export type CompareTableFields = {
  caption: string
  labels: { rank: string; agency: string; city: string; specialty: string; source: string }
  rows: Row[]
}

/**
 * Tableau comparatif responsive : vrai tableau HTML (ordinateur et tablette, défilement horizontal si besoin),
 * cartes sur mobile par CSS uniquement (même HTML). Propriétés logiques : fonctionne tel quel en arabe (RTL).
 * Aucun lien : ni vers les agences citées, ni vers les pages Hooked.
 */
export function CompareTable({ fields }: { fields: CompareTableFields }) {
  const { caption, labels: l, rows } = fields
  if (!rows?.length) return null
  return (
    <div className="compare-table" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{l.rank}</th>
            <th scope="col">{l.agency}</th>
            <th scope="col">{l.city}</th>
            <th scope="col">{l.specialty}</th>
            <th scope="col">{l.source}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? i} className={r.publisher ? 'is-publisher' : undefined}>
              <td className="ct-rank">
                <span className="compare-rank" aria-hidden="true">{r.rank}</span>
                <span className="sr-only">{r.rank}</span>
              </td>
              <th scope="row" className="ct-agency">
                <bdi>{r.agency}</bdi>
              </th>
              <td data-label={l.city}>{r.city || '—'}</td>
              <td data-label={l.specialty}>{r.specialty}</td>
              <td data-label={l.source}>
                <bdi>{r.source}</bdi>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
