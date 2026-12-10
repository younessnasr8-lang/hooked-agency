'use client'

import { useState } from 'react'

/** Import de mots-clés depuis l’écran « Mots-clés & prompts » du dashboard. */
export function KeywordImport() {
  const [status, setStatus] = useState<string>('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setStatus('Import en cours…')
    try {
      const res = await fetch('/api/keywords/import', {
        method: 'POST',
        body: new FormData(e.currentTarget),
        credentials: 'include',
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Erreur')
      setStatus(
        `${json.total} lignes lues : ${json.created} créées, ${json.updated} mises à jour, ${json.skipped} doublons ignorés. ` +
          `Pertinence : ${json.relevance?.target ?? 0} cibles, ${json.relevance?.secondary ?? 0} secondaires, ${json.relevance?.['off-target'] ?? 0} hors cible.` +
          (json.bucketed
            ? ' Volumes en tranches (compte Keyword Planner sans dépense active) : affichés comme fourchettes.'
            : '') +
          (json.maskedMetrics
            ? ' ⚠️ Volumes masqués dans ce fichier (valeurs identiques) : métriques ignorées, seuls les mots-clés sont importés.'
            : '') +
          ' Rechargez la page pour voir la liste.',
      )
    } catch (err) {
      setStatus(`Échec : ${(err as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  const box: React.CSSProperties = {
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  }
  const row: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'end' }
  return (
    <form onSubmit={onSubmit} style={box}>
      <strong>Importer un export de mots-clés (CSV ou XLSX)</strong>
      <p style={{ margin: '6px 0 12px', opacity: 0.75 }}>
        Google Keyword Planner, Ahrefs, Semrush, Keyword Tool ou Search Console. Les colonnes sont
        reconnues automatiquement ; la ville est détectée dans le mot-clé ; l’arabe est détecté
        automatiquement. Aucun volume n’est inventé.
      </p>
      <div style={row}>
        <input type="file" name="file" accept=".csv,.xlsx,.tsv,.txt" required />
        <label>
          Source{' '}
          <select name="source" defaultValue="keyword-planner">
            <option value="keyword-planner">Google Keyword Planner</option>
            <option value="ahrefs">Ahrefs</option>
            <option value="semrush">Semrush</option>
            <option value="keyword-tool">Keyword Tool</option>
            <option value="search-console">Google Search Console</option>
            <option value="other">Autre</option>
          </select>
        </label>
        <label>
          Langue par défaut{' '}
          <select name="language" defaultValue="fr">
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </label>
        <label>
          Zone ciblée{' '}
          <input
            name="dataLocation"
            defaultValue="Maroc"
            style={{ width: 140 }}
            title="Zone choisie dans Keyword Planner (elle n’apparaît pas dans le fichier)"
          />
        </label>
        <label>
          Date de collecte{' '}
          <input
            type="date"
            name="collectedAt"
            defaultValue={new Date().toISOString().slice(0, 10)}
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="btn btn--style-primary btn--size-small"
          style={{ margin: 0 }}
        >
          {busy ? 'Import…' : 'Importer'}
        </button>
      </div>
      {status && <p style={{ marginTop: 12 }}>{status}</p>}
    </form>
  )
}
