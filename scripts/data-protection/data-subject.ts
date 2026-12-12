/**
 * Droits des personnes (loi 09-08 : accès, rectification, opposition, suppression) — DATA-PROTECTION.md.
 *   Accès        : npx tsx scripts/data-protection/data-subject.ts export  --email=x@y.ma      → fichier JSON (hors Git)
 *   Rectification: npx tsx scripts/data-protection/data-subject.ts rectify --email=x@y.ma --set='{"phone":"+212…"}' --confirm=RECTIFIER
 *   Suppression  : npx tsx scripts/data-protection/data-subject.ts erase   --email=x@y.ma --confirm=SUPPRIMER
 * Sans --confirm : simulation. Chaque action est tracée dans le journal de sécurité (sans copier les données).
 * La suppression anonymise le lead et ses tâches (traçabilité de la demande conservée), après export préalable.
 */
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { logSecurityEvent } from '../../src/lib/security/events'

const [action] = process.argv.slice(2)
const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3)
const email = (arg('email') || '').toLowerCase().trim()
if (!['export', 'rectify', 'erase'].includes(action) || !email) {
  console.error('Usage : export|rectify|erase --email=… [--set=JSON] [--confirm=RECTIFIER|SUPPRIMER]')
  process.exit(2)
}
const payload = await getPayload({ config })
const leads = (await payload.find({ collection: 'leads', overrideAccess: true, depth: 0, limit: 100, where: { email: { equals: email } } })).docs as unknown as Record<string, unknown>[]
const ids = leads.map((l) => l.id as number)
const tasks = ids.length ? (await payload.find({ collection: 'lead-tasks', overrideAccess: true, depth: 0, limit: 1000, where: { lead: { in: ids } } })).docs : []
console.log(`${leads.length} lead(s), ${tasks.length} tâche(s) pour ${email}`)
fs.mkdirSync('.secrets/dsr', { recursive: true, mode: 0o700 })
const file = `.secrets/dsr/${new Date().toISOString().slice(0, 10)}-${email.replace(/[^a-z0-9]/g, '_')}.json`
if (action === 'export' || action === 'erase') {
  fs.writeFileSync(file, JSON.stringify({ email, exportedAt: new Date().toISOString(), leads, tasks }, null, 1), { mode: 0o600 })
  console.log(`Export : ${file} (à transmettre à la personne par un canal sûr, puis supprimer)`)
}
if (action === 'rectify') {
  const set = JSON.parse(arg('set') || '{}') as Record<string, unknown>
  const allowed = Object.fromEntries(Object.entries(set).filter(([k]) => ['name', 'email', 'phone', 'company', 'city'].includes(k)))
  if (arg('confirm') !== 'RECTIFIER') {
    console.log('Simulation : champs à rectifier', Object.keys(allowed))
    process.exit(0)
  }
  for (const id of ids) await payload.update({ collection: 'leads', id, overrideAccess: true, data: allowed as never })
}
if (action === 'erase') {
  if (arg('confirm') !== 'SUPPRIMER') {
    console.log('Simulation : rien n\'a été effacé (--confirm=SUPPRIMER après sauvegarde).')
    process.exit(0)
  }
  for (const id of ids)
    await payload.update({ collection: 'leads', id, overrideAccess: true, data: { name: 'Effacé (demande 09-08)', email: `lead-${id}@efface.invalid`, phone: '—', company: null, message: '(données effacées à la demande de la personne)', attribution: { referrer: null, gclid: null, fbclid: null, eventId: null } } as never })
  for (const t of tasks as unknown as { id: number }[]) await payload.update({ collection: 'lead-tasks', id: t.id, overrideAccess: true, data: { title: 'Tâche effacée (demande 09-08)', notes: null } as never })
}
await logSecurityEvent(payload, { type: action === 'export' ? 'export' : 'lead-changed', severity: 'warning', summary: `Demande 09-08 « ${action} » traitée pour ${ids.length} lead(s)`, details: { leadIds: ids }, sync: true })
process.exit(0)
