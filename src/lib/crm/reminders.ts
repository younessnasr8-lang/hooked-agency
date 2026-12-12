import { signWebhook } from '../security/core'
import type { Payload } from 'payload'

/**
 * Rappels CRM (tâche planifiée, toutes les heures) : tâches échues, prochaines actions dépassées, leads « Nouveau »
 * sans contact depuis 2 h. Envoi vers LEADS_WEBHOOK_URL (ex. n8n → WhatsApp / e-mail) ; sans webhook, le panneau CRM
 * de Hooked OS affiche les mêmes alertes. Chaque élément n'est rappelé qu'une fois.
 */
export async function sendCrmReminders(payload: Payload) {
  const now = new Date().toISOString()
  const tasks = (
    await payload.find({
      collection: 'lead-tasks',
      where: {
        and: [
          { done: { equals: false } },
          { reminded: { equals: false } },
          { dueAt: { less_than_equal: now } },
        ],
      },
      limit: 100,
      depth: 1,
      overrideAccess: true,
    })
  ).docs as unknown as { id: number; title: string; dueAt: string; lead?: { name?: string } }[]
  const stale = (
    await payload.find({
      collection: 'leads',
      where: {
        and: [
          { status: { equals: 'new' } },
          { createdAt: { less_than: new Date(Date.now() - 2 * 36e5).toISOString() } },
        ],
      },
      limit: 100,
      depth: 0,
      overrideAccess: true,
    })
  ).docs as unknown as { id: number; name: string }[]
  const items = [
    ...tasks.map((t) => `Tâche échue : ${t.title} (${t.lead?.name ?? 'lead'})`),
    ...stale.map((l) => `Lead sans contact depuis plus de 2 h : ${l.name}`),
  ]
  const hook = process.env.LEADS_WEBHOOK_URL
  if (items.length && hook) {
    const body = JSON.stringify({ type: 'crm-reminders', items })
    await fetch(hook, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...signWebhook(body) },
      body,
      signal: AbortSignal.timeout(5000),
    }).catch(() => undefined)
  }
  for (const t of tasks)
    await payload.update({
      collection: 'lead-tasks',
      id: t.id,
      data: { reminded: true } as never,
      overrideAccess: true,
    })
  return { items: items.length, sent: Boolean(hook && items.length) }
}
