import type { Payload } from 'payload'
import { OPEN_STAGES, PIPELINE, QUALIFIED_STAGES } from './pipeline'

type L = {
  id: number
  status: string
  channel?: string
  createdAt: string
  firstResponseAt?: string
  dealValue?: number
  score?: number
  nextActionAt?: string
  name: string
  company?: string
  assignedTo?: number | { id: number; email?: string }
}

/**
 * Reporting CRM sur les N derniers mois : leads par étape et par canal, taux de conversion, délai de premier contact,
 * CPL et coût par lead qualifié (à partir des dépenses saisies). Les leads « spam » sont exclus des taux.
 */
export async function crmReport(payload: Payload, months = 6) {
  const since = new Date()
  since.setMonth(since.getMonth() - months)
  const leads = (
    await payload.find({
      collection: 'leads',
      where: { createdAt: { greater_than: since.toISOString() } },
      limit: 10000,
      depth: 1,
      overrideAccess: true,
      pagination: false,
    })
  ).docs as unknown as L[]
  const real = leads.filter((l) => l.status !== 'spam')
  const byStage = Object.fromEntries(
    PIPELINE.map((p) => [p.value, leads.filter((l) => l.status === p.value).length]),
  )
  const qualified = real.filter((l) => QUALIFIED_STAGES.includes(l.status as never)).length
  const won = real.filter((l) => l.status === 'won')
  const lost = real.filter((l) => l.status === 'lost').length
  const responses = real
    .filter((l) => l.firstResponseAt)
    .map((l) => (new Date(l.firstResponseAt!).getTime() - new Date(l.createdAt).getTime()) / 36e5)
  const spend = (
    await payload.find({
      collection: 'ad-spend',
      limit: 1000,
      depth: 0,
      overrideAccess: true,
      pagination: false,
    })
  ).docs as unknown as { month: string; channel: string; amount: number }[]
  const sinceMonth = since.toISOString().slice(0, 7)
  const channels = ['paid-search', 'paid-social', 'organic', 'ai', 'referral', 'direct']
  const byChannel = channels.map((ch) => {
    const ls = real.filter((l) => (l.channel ?? 'direct') === ch)
    const q = ls.filter((l) => QUALIFIED_STAGES.includes(l.status as never)).length
    const cost = spend
      .filter((s) => s.channel === ch && s.month >= sinceMonth)
      .reduce((a, s) => a + s.amount, 0)
    return {
      channel: ch,
      leads: ls.length,
      qualified: q,
      won: ls.filter((l) => l.status === 'won').length,
      cost,
      cpl: cost && ls.length ? cost / ls.length : null,
      cpql: cost && q ? cost / q : null,
    }
  })
  const totalCost = byChannel.reduce((a, c) => a + c.cost, 0)
  const now = Date.now()
  const overdue = leads
    .filter(
      (l) =>
        OPEN_STAGES.includes(l.status as never) &&
        l.nextActionAt &&
        new Date(l.nextActionAt).getTime() < now,
    )
    .map((l) => ({
      id: l.id,
      name: l.name,
      company: l.company,
      nextActionAt: l.nextActionAt,
      status: l.status,
    }))
  const untouched = leads
    .filter((l) => l.status === 'new' && now - new Date(l.createdAt).getTime() > 24 * 36e5)
    .map((l) => ({ id: l.id, name: l.name, createdAt: l.createdAt }))
  return {
    months,
    total: leads.length,
    real: real.length,
    spam: byStage.spam,
    byStage,
    qualified,
    won: won.length,
    lost,
    conversion: {
      leadToQualified: real.length ? qualified / real.length : null,
      closedWonRate: won.length + lost ? won.length / (won.length + lost) : null,
      leadToWon: real.length ? won.length / real.length : null,
    },
    revenueWon: won.reduce((a, l) => a + (l.dealValue ?? 0), 0),
    pipelineValue: real
      .filter((l) => OPEN_STAGES.includes(l.status as never))
      .reduce((a, l) => a + (l.dealValue ?? 0), 0),
    avgFirstResponseHours: responses.length
      ? responses.reduce((a, b) => a + b, 0) / responses.length
      : null,
    byChannel,
    totalCost,
    cpl: totalCost && real.length ? totalCost / real.length : null,
    cpql: totalCost && qualified ? totalCost / qualified : null,
    overdue,
    untouched,
  }
}
