'use client'
import { HookedLoader } from '@/components/brand/HookedLoader'

import { useEffect, useState } from 'react'

type Status = { authenticated: boolean; email?: string; enabled?: boolean; required?: boolean; verified?: boolean }
const card: React.CSSProperties = { background: '#fff', border: '1px solid #E3E6F2', borderRadius: 14, padding: 22 }
const btn: React.CSSProperties = { background: '#333498', color: '#fff', border: 0, borderRadius: 999, padding: '12px 20px', fontSize: 16, fontWeight: 600, cursor: 'pointer', minHeight: 44 }
const input: React.CSSProperties = { width: '100%', boxSizing: 'border-box', fontSize: 22, letterSpacing: '.3em', padding: '10px 12px', border: '1px solid #C9CDE0', borderRadius: 10, textAlign: 'center' }

/** Sûr : n'accepte qu'un chemin interne de l'administration comme destination. */
const safeNext = () => {
  const n = new URLSearchParams(window.location.search).get('next') || '/admin'
  return /^\/admin(\/[\w\-./%]*)?$/.test(n) ? n : '/admin'
}

/** Mode « nouveaux codes de secours » (?action=codes-secours) : session déjà validée + code de l'application. */
const regenMode = () => new URLSearchParams(window.location.search).get('action') === 'codes-secours'

export function TwoFactorForm() {
  const [st, setSt] = useState<Status | null>(null)
  const [setup, setSetup] = useState<{ secret: string; qr: string } | null>(null)
  const [code, setCode] = useState('')
  const [recoveryMode, setRecoveryMode] = useState(false)
  const [msg, setMsg] = useState('')
  const [codes, setCodes] = useState<string[] | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch('/api/security/2fa/status', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((s: Status) => {
        setSt(s)
        if (s.authenticated && s.verified && !regenMode()) window.location.replace(safeNext())
      })
      .catch(() => setSt({ authenticated: false }))
  }, [])

  async function startSetup() {
    setBusy(true)
    setMsg('')
    const r = await fetch('/api/security/2fa/setup', { method: 'POST', credentials: 'same-origin' })
    const j = await r.json()
    setBusy(false)
    if (!r.ok) return setMsg(j.error || 'Erreur')
    setSetup({ secret: j.secret, qr: j.qr })
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    const url = st?.verified && regenMode() ? '/api/security/2fa/recovery-codes' : recoveryMode ? '/api/security/2fa/recovery' : '/api/security/2fa/verify'
    const r = await fetch(url, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code }) })
    const j = await r.json().catch(() => ({}))
    setBusy(false)
    if (!r.ok) return setMsg(j.error || 'Code refusé')
    if (j.recoveryCodes) return setCodes(j.recoveryCodes)
    window.location.replace(safeNext())
  }

  if (!st) return <HookedLoader size={40} />
  if (!st.authenticated)
    return (
      <div style={card}>
        <p>Votre session a expiré.</p>
        <a href="/admin/login" style={{ ...btn, display: 'inline-block', textDecoration: 'none' }}>Se connecter</a>
      </div>
    )
  if (codes)
    return (
      <div style={card}>
        <h2 style={{ fontSize: 19, marginTop: 0 }}>{regenMode() ? 'Nouveaux codes de secours' : 'Double authentification activée'}</h2>
        <p>Conservez ces <strong>8 codes de secours</strong> hors ligne (gestionnaire de mots de passe). Chacun ne sert qu&apos;une fois et ils ne seront plus affichés.</p>
        <pre style={{ background: '#EDE9FF', padding: 14, borderRadius: 10, fontSize: 16, lineHeight: 1.7 }}>{codes.join('\n')}</pre>
        <button style={btn} onClick={() => window.location.replace(safeNext())}>J&apos;ai enregistré mes codes — continuer</button>
      </div>
    )

  const regen = Boolean(st.verified && st.enabled && regenMode())
  const needsEnrollment = !st.enabled && !setup
  return (
    <div style={card}>
      <p style={{ marginTop: 0, color: '#4A4E6A' }}>Compte : <strong>{st.email}</strong></p>
      {regen && <p>Nouveaux codes de secours : saisissez le code actuel de votre application. Les anciens codes seront tous invalidés.</p>}
      {needsEnrollment ? (
        <>
          <p>La double authentification est obligatoire pour votre compte. Installez une application d&apos;authentification (Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden…), puis :</p>
          <button style={btn} onClick={startSetup} disabled={busy}>Configurer maintenant</button>
        </>
      ) : (
        <form onSubmit={submit}>
          {setup && (
            <>
              <p>Scannez ce QR code avec votre application, puis saisissez le code à 6 chiffres affiché.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={setup.qr} alt="QR code de configuration de la double authentification" width={220} height={220} style={{ display: 'block', margin: '8px auto' }} />
              <p style={{ fontSize: 13, color: '#4A4E6A', wordBreak: 'break-all' }}>Saisie manuelle : <code>{setup.secret}</code></p>
            </>
          )}
          <label htmlFor="code" style={{ display: 'block', margin: '10px 0 6px', fontWeight: 600 }}>{recoveryMode ? 'Code de secours' : 'Code à 6 chiffres'}</label>
          <input id="code" style={input} inputMode={recoveryMode ? 'text' : 'numeric'} autoComplete="one-time-code" autoFocus value={code} onChange={(e) => setCode(e.target.value)} maxLength={recoveryMode ? 11 : 6} required />
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 16, flexWrap: 'wrap' }}>
            <button style={btn} type="submit" disabled={busy}>Valider</button>
            {st.enabled && !regen && (
              <button type="button" onClick={() => { setRecoveryMode(!recoveryMode); setCode(''); setMsg('') }} style={{ background: 'none', border: 0, color: '#333498', textDecoration: 'underline', cursor: 'pointer', fontSize: 15, minHeight: 44 }}>
                {recoveryMode ? 'Utiliser l\'application' : 'Utiliser un code de secours'}
              </button>
            )}
          </div>
        </form>
      )}
      {msg && <p role="alert" style={{ color: '#B42318', marginBottom: 0 }}>{msg}</p>}
      <p style={{ fontSize: 13, color: '#4A4E6A', marginBottom: 0 }}><a href="/admin/logout" style={{ color: '#333498' }}>Se déconnecter</a></p>
    </div>
  )
}
