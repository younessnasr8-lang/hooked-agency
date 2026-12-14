import type { AdminViewServerProps } from 'payload'
import { Bot, CalendarClock, ShieldCheck } from 'lucide-react'
import registry from '../../../../../.claude/agents/registry.json'
import { Badge, OsPage, Section } from '../ui'

type Agent = {
  id: string
  name: string
  role: string
  status?: string
  missions?: string[]
  data?: string[]
  external?: string[]
  blockedBy?: string[]
  frequency?: string
  trigger?: string
  output?: string
  costControl?: { maxTurns?: number; model?: string }
  permissions?: Record<string, string>
}
type Registry = { updated?: string; execution?: Record<string, string>; schedule?: Record<string, string[]>; approvalRequired?: string[]; agents: Agent[] }

/**
 * Agents IA & Automatisations → AI Director et agents. Source : registre versionné (.claude/agents/registry.json).
 * Les agents s'exécutent dans Claude Code, sur demande et avec validation humaine : aucun agent ne tourne sur le serveur,
 * aucune API IA payante n'est appelée et aucune modification de production n'est autonome. Les rapports d'exécution
 * restent hors du serveur (reports/agents) : l'historique n'est donc pas affiché ici.
 */
export function AgentsView(props: AdminViewServerProps) {
  const r = registry as unknown as Registry
  const director = r.agents.find((a) => a.role === 'orchestrator')
  const agents = r.agents.filter((a) => a.role !== 'orchestrator')
  return (
    <OsPage
      props={props}
      itemId="ai-director"
      eyebrow="10 · Agents IA & Automatisations"
      title="AI Director et agents"
      lead={`Registre des agents mis à jour le ${r.updated ?? '—'}. Statuts déclarés dans le registre ; les exécutions ont lieu dans Claude Code et leurs rapports ne sont pas stockés sur le serveur.`}
    >
      <div className="hk-note" data-tone="warning">
        Dernière et prochaine exécution, coût réel et historique : non disponibles dans Hooked OS. Les agents sont lancés manuellement ou par la tâche hebdomadaire de Claude Code ; leurs résultats sont
        validés par <code>npm run agents:validate</code> puis versés dans le Centre d’actions sur décision humaine.
      </div>

      {director && (
        <Section id="director" title={director.name} icon={<Bot size={18} aria-hidden />}>
          <div className="hk-grid hk-grid--2">
            <div className="hk-card">
              <div className="hk-card__label">Missions</div>
              <ul style={{ margin: '8px 0 0', paddingInlineStart: 18 }}>
                {(director.missions ?? []).map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <div className="hk-card__foot">
                <Badge tone="accent">{director.status ?? 'statut non déclaré'}</Badge>
                {director.costControl?.model && <Badge>Modèle {director.costControl.model}</Badge>}
              </div>
            </div>
            <div className="hk-card">
              <div className="hk-card__label">
                <CalendarClock size={14} aria-hidden /> Calendrier déclaré
              </div>
              <dl className="hk-dl">
                {Object.entries(r.schedule ?? {}).map(([k, v]) => (
                  <div key={k} style={{ display: 'contents' }}>
                    <dt>{k === 'monday' ? 'Chaque lundi' : k === 'monthly' ? 'Chaque mois' : 'À la demande'}</dt>
                    <dd>{v.join(', ')}</dd>
                  </div>
                ))}
              </dl>
              <p className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)', margin: '8px 0 0' }}>
                {r.execution?.runtime} · {r.execution?.scheduled}
              </p>
            </div>
          </div>
        </Section>
      )}

      <Section id="approbations" title="Actions soumises à validation humaine" icon={<ShieldCheck size={18} aria-hidden />}>
        <div className="hk-filters">
          {(r.approvalRequired ?? []).map((a) => (
            <Badge key={a} tone="warning">
              {a}
            </Badge>
          ))}
        </div>
      </Section>

      <Section id="agents" title={`Agents spécialisés (${agents.length})`} icon={<Bot size={18} aria-hidden />}>
        <div className="hk-grid hk-grid--2">
          {agents.map((a, i) => (
            <article key={a.id} className="hk-card" style={{ '--i': i } as React.CSSProperties} aria-labelledby={`ag-${a.id}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                <h3 id={`ag-${a.id}`} style={{ margin: 0, fontSize: 'var(--hk-text-lg)' }}>
                  {a.name}
                </h3>
                {(a.blockedBy ?? []).length ? <Badge tone="warning">Accès en attente</Badge> : <Badge tone="success">Prêt</Badge>}
              </div>
              <p className="hk-muted" style={{ margin: '4px 0 8px', fontSize: 'var(--hk-text-sm)' }}>
                {a.status}
              </p>
              <dl className="hk-dl">
                <dt>Mission</dt>
                <dd>{(a.missions ?? []).slice(0, 3).join(' · ')}</dd>
                <dt>Fréquence</dt>
                <dd>{a.frequency ?? a.trigger ?? '—'}</dd>
                <dt>Données</dt>
                <dd>{(a.data ?? []).join(', ') || '—'}</dd>
                {(a.external ?? []).length > 0 && (
                  <>
                    <dt>Sources externes</dt>
                    <dd>{a.external!.join(', ')}</dd>
                  </>
                )}
                {(a.blockedBy ?? []).length > 0 && (
                  <>
                    <dt>Bloqué par</dt>
                    <dd>{a.blockedBy!.join(', ')}</dd>
                  </>
                )}
                <dt>Coût maîtrisé</dt>
                <dd>{a.costControl ? `${a.costControl.model ?? '—'}, ${a.costControl.maxTurns ?? '—'} tours max.` : '—'}</dd>
                <dt>Dernière exécution</dt>
                <dd className="hk-muted">Non enregistrée dans Hooked OS</dd>
              </dl>
            </article>
          ))}
        </div>
      </Section>
    </OsPage>
  )
}
