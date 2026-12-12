/**
 * Politique de conservation des prospects (loi 09-08, DATA-PROTECTION.md).
 * Leads « perdus » ou « sans suite » sans activité depuis LEAD_RETENTION_MONTHS (défaut 24) : anonymisation
 * (nom, e-mail, téléphone, entreprise, message, IP d'attribution) — les statistiques agrégées sont conservées.
 * Leads clients (gagnés) : non concernés (obligations comptables et contractuelles).
 * SIMULATION par défaut. Application : --apply --confirm=ANONYMISER (après sauvegarde : deploy/backup.sh).
 */
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { logSecurityEvent } from '../../src/lib/security/events'

const months = Number(process.env.LEAD_RETENTION_MONTHS || 24)
const apply = process.argv.includes('--apply') && process.argv.includes('--confirm=ANONYMISER')
const cutoff = new Date(Date.now() - months * 30.44 * 86_400_000).toISOString()
const payload = await getPayload({ config })
const res = await payload.find({
  collection: 'leads',
  overrideAccess: true,
  depth: 0,
  limit: 10000,
  pagination: false,
  where: { and: [{ updatedAt: { less_than: cutoff } }, { status: { in: ['lost', 'spam'] } }, { email: { not_like: '@anonymise.invalid' } }] },
})
console.log(`${res.docs.length} lead(s) sans activité depuis ${months} mois (avant ${cutoff.slice(0, 10)}), statut perdu / sans suite.`)
if (!apply) {
  console.log('Simulation : aucune donnée modifiée. Application : --apply --confirm=ANONYMISER (après sauvegarde).')
  process.exit(0)
}
for (const l of res.docs as unknown as { id: number }[]) {
  await payload.update({
    collection: 'leads',
    id: l.id,
    overrideAccess: true,
    data: { name: 'Anonymisé', email: `lead-${l.id}@anonymise.invalid`, phone: '—', company: null, message: '(anonymisé — durée de conservation dépassée)', attribution: { referrer: null, gclid: null, fbclid: null, eventId: null } } as never,
  })
}
await logSecurityEvent(payload, { type: 'lead-changed', severity: 'warning', summary: `Conservation : ${res.docs.length} lead(s) anonymisé(s) (> ${months} mois)`, sync: true })
console.log(`${res.docs.length} lead(s) anonymisé(s).`)
process.exit(0)
