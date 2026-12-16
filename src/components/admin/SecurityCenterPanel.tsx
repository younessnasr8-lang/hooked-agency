'use client'
import { HookedLoader } from '@/components/brand/HookedLoader'

import { useCallback, useEffect, useState } from 'react'

type Ev = { id: number; createdAt: string; type: string; severity: string; summary?: string; email?: string; ip?: string }
type O = {
  generatedAt: string
  config: Record<string, unknown>
  version: Record<string, string>
  alerts: { level: string; text: string }[]
  users: { id: number; email: string; roles?: string[]; twoFactorEnabled: boolean; locked: boolean; loginAttempts: number; activeSessions: number }[]
  stats: Record<string, number>
  lastLogins: Ev[]
  lastFailures: Ev[]
  suspicious: Ev[]
  incidents: Ev[]
  lastScan: (Ev & { details?: Record<string, unknown> }) | null
  backup: Record<string, unknown>
  certificate: Record<string, unknown>
}
type S = { userId: number; email: string; sessionId: string; createdAt?: string; expiresAt?: string; current: boolean }

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginTop: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontSize: 12 }
const td: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-100)', fontSize: 12, verticalAlign: 'top' }
const fmt = (d?: string) => (d ? new Date(d).toLocaleString('fr-FR') : '—')
const sev = (s: string) => (s === 'critical' ? '🔴 critique' : s === 'warning' ? '🟠 avertissement' : 'information')

function Events({ title, rows }: { title: string; rows: Ev[] }) {
  return (
    <div style={box}>
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {rows.length === 0 ? (
        <p style={{ margin: 0 }}>Aucun événement.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr><th style={th}>Date</th><th style={th}>Gravité</th><th style={th}>Événement</th><th style={th}>IP</th></tr></thead>
          <tbody>{rows.map((e) => <tr key={e.id}><td style={td}>{fmt(e.createdAt)}</td><td style={td}>{sev(e.severity)}</td><td style={td}>{e.summary || e.type}</td><td style={td}>{e.ip || '—'}</td></tr>)}</tbody>
        </table>
      )}
    </div>
  )
}

export function SecurityCenterPanel() {
  const [o, setO] = useState<O | null>(null)
  const [sessions, setSessions] = useState<S[]>([])
  const [err, setErr] = useState('')
  const [incident, setIncident] = useState('')
  const load = useCallback(async () => {
    const [a, b] = await Promise.all([fetch('/api/security/overview', { credentials: 'include' }), fetch('/api/security/sessions', { credentials: 'include' })])
    if (!a.ok) return setErr((await a.json().catch(() => ({}))).error || `Erreur ${a.status}`)
    setO(await a.json())
    setSessions((await b.json()).sessions ?? [])
  }, [])
  useEffect(() => {
    load()
  }, [load])
  const post = async (url: string, body: unknown, confirmText: string) => {
    if (!window.confirm(confirmText)) return
    const r = await fetch(url, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    if (!r.ok) setErr((await r.json().catch(() => ({}))).error || `Erreur ${r.status}`)
    await load()
  }
  if (err) return <p style={{ color: 'var(--theme-error-500)' }}>{err}</p>
  if (!o) return <HookedLoader size={40} />
  const cfg = o.config
  return (
    <div>
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Alertes ({o.alerts.length})</h3>
        {o.alerts.length === 0 ? <p style={{ margin: 0 }}>Aucune alerte active.</p> : <ul style={{ margin: 0 }}>{o.alerts.map((a, i) => <li key={i}>{a.level === 'critique' ? '🔴' : '🟠'} {a.text}</li>)}</ul>}
      </div>
      <div style={{ ...box, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 12 }}>
        <div><strong>{o.stats.loginSuccess7d}</strong><br />connexions réussies (7 j)</div>
        <div><strong>{o.stats.loginFailed24h}</strong><br />échecs d&apos;authentification (24 h)</div>
        <div><strong>{o.stats.rateLimited24h}</strong><br />blocages par IP (24 h)</div>
        <div><strong>{o.stats.critical7d}</strong><br />événements critiques (7 j)</div>
        <div><strong>{sessions.length}</strong><br />sessions actives</div>
      </div>
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Configuration</h3>
        <ul style={{ margin: 0, columns: 2 }}>
          <li>Double authentification obligatoire (admins) : {cfg.twoFactorEnforced ? 'oui' : 'NON'}</li>
          <li>Déconnexion après inactivité : {String(cfg.sessionInactivityMinutes)} min</li>
          <li>Blocage après {String(cfg.loginFailsPerIp)} échecs / IP / 15 min</li>
          <li>Liste d&apos;IP admin : {cfg.adminIpAllowlist ? 'active' : 'non configurée'}</li>
          <li>En-tête IP de confiance : {String(cfg.trustedIpHeader)}</li>
          <li>Alertes externes : {cfg.securityWebhook ? 'configurées' : 'non configurées'}</li>
          <li>Signature des webhooks : {cfg.webhookSigning ? 'active' : 'non configurée'}</li>
          <li>Anti-robots formulaires (Turnstile) : {cfg.turnstile ? 'actif' : 'non configuré'}</li>
          <li>Environnement : {String(cfg.environment)} · indexable : {cfg.indexable ? 'oui' : 'non'}</li>
          <li>Version : {o.version.app} · Node {o.version.node}</li>
        </ul>
      </div>
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Utilisateurs et permissions</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr><th style={th}>Compte</th><th style={th}>Rôles</th><th style={th}>2FA</th><th style={th}>Verrouillé</th><th style={th}>Sessions</th><th style={th}>Actions</th></tr></thead>
          <tbody>
            {o.users.map((u) => (
              <tr key={u.id}>
                <td style={td}>{u.email}</td>
                <td style={td}>{(u.roles ?? []).join(', ')}</td>
                <td style={td}>{u.twoFactorEnabled ? 'active' : '—'}</td>
                <td style={td}>{u.locked ? 'oui' : 'non'}</td>
                <td style={td}>{u.activeSessions}</td>
                <td style={td}>
                  <button type="button" onClick={() => post('/api/security/sessions/revoke', { userId: u.id }, `Révoquer toutes les sessions de ${u.email} ?`)}>Révoquer les sessions</button>{' '}
                  {u.twoFactorEnabled && <button type="button" onClick={() => post('/api/security/2fa/reset', { userId: u.id }, `Réinitialiser la double authentification de ${u.email} ? (ses sessions seront révoquées)`)}>Réinitialiser la 2FA</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Sessions actives</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr><th style={th}>Compte</th><th style={th}>Ouverte le</th><th style={th}>Expire le</th><th style={th} /></tr></thead>
          <tbody>{sessions.map((s) => <tr key={s.sessionId}><td style={td}>{s.email}{s.current ? ' (cette session)' : ''}</td><td style={td}>{fmt(s.createdAt)}</td><td style={td}>{fmt(s.expiresAt)}</td><td style={td}>{!s.current && <button type="button" onClick={() => post('/api/security/sessions/revoke', { userId: s.userId, sessionId: s.sessionId }, 'Révoquer cette session ?')}>Révoquer</button>}</td></tr>)}</tbody>
        </table>
      </div>
      <Events title="Dernières connexions" rows={o.lastLogins} />
      <Events title="Tentatives échouées" rows={o.lastFailures} />
      <Events title="Événements suspects (avertissements et critiques)" rows={o.suspicious} />
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Vulnérabilités, sauvegardes, certificat</h3>
        <ul style={{ margin: 0 }}>
          <li>Dernière analyse : {o.lastScan ? `${fmt(o.lastScan.createdAt)} — ${o.lastScan.summary}` : 'aucune (npm run security:scan)'}</li>
          <li>Sauvegardes : {Object.entries(o.backup).map(([k, v]) => `${k} : ${String(v)}`).join(' · ')}</li>
          <li>Certificat HTTPS : {Object.entries(o.certificate).map(([k, v]) => `${k} : ${String(v)}`).join(' · ')}</li>
        </ul>
      </div>
      <Events title="Historique des incidents" rows={o.incidents} />
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Déclarer un incident</h3>
        <textarea value={incident} onChange={(e) => setIncident(e.target.value)} rows={2} style={{ width: '100%' }} placeholder="Résumé (ex. : tentative de connexion suspecte, fuite présumée…)" />
        <button type="button" disabled={!incident} onClick={async () => { await post('/api/security/incidents', { summary: incident }, 'Enregistrer cet incident dans le journal ?'); setIncident('') }}>Enregistrer</button>
        <p style={{ fontSize: 12, marginBottom: 0 }}>Procédure : INCIDENT-RESPONSE.md. Données générées le {fmt(o.generatedAt)}.</p>
      </div>
    </div>
  )
}
