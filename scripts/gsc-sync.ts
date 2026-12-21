/**
 * Synchronisation Search Console en ligne de commande (image « tools »), lecture seule :
 *   npx tsx scripts/gsc-sync.ts            → 5 derniers jours + jours manquants (60 au plus)
 *   npx tsx scripts/gsc-sync.ts backfill   → tout l'historique disponible chez Google (16 mois au maximum)
 *   npx tsx scripts/gsc-sync.ts check      → vérifie la connexion (aucune écriture) : propriété accessible, niveau d'accès, sitemaps
 * N'affiche jamais la clé : seulement l'adresse du compte de service.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { googleToken } from '../src/lib/google/serviceAccount'
import { gscConfigured, gscServiceAccountEmail, gscSite } from '../src/lib/indexation/config'
import { syncSearchConsole } from '../src/lib/searchconsole/sync'
import { ensureGscOAuth } from '../src/lib/searchconsole/oauth'

const mode = process.argv[2] ?? 'daily'

async function check() {
  const payload = await getPayload({ config })
  await ensureGscOAuth(payload, true)
  console.log(`propriété : ${gscSite()} · compte : ${gscServiceAccountEmail() ?? 'aucune clé lisible'}`)
  if (!gscConfigured()) process.exit(2)
  const token = await googleToken('https://www.googleapis.com/auth/webmasters.readonly')
  const r = await fetch('https://www.googleapis.com/webmasters/v3/sites', { headers: { authorization: `Bearer ${token}` } })
  const j = (await r.json()) as { siteEntry?: { siteUrl: string; permissionLevel: string }[]; error?: { message: string } }
  if (!r.ok) throw new Error(j.error?.message ?? `HTTP ${r.status}`)
  for (const s of j.siteEntry ?? []) console.log(`accès : ${s.siteUrl} → ${s.permissionLevel}`)
  const own = j.siteEntry?.find((s) => s.siteUrl === gscSite())
  console.log(own ? `OK : ${own.siteUrl} accessible (${own.permissionLevel})` : `ÉCHEC : ${gscSite()} non partagée avec ce compte de service`)
  process.exit(own ? 0 : 3)
}

if (mode === 'check') {
  await check().catch((e) => {
    console.error(`ÉCHEC : ${(e as Error).message}`)
    process.exit(1)
  })
} else {
  const payload = await getPayload({ config })
  const r = await syncSearchConsole(payload, mode === 'backfill' ? 'backfill' : 'daily')
  console.log(`${r.status} · ${r.imported} lignes · ${r.message}`)
  process.exit(r.status === 'error' ? 1 : 0)
}
