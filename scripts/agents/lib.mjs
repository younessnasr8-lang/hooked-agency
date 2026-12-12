// Hooked AI OS — contrat des résultats d'agents et validation (sans dépendance).
// Un résultat d'agent = reports/agents/runs/AAAA-MM-JJ/<agent>.json au format « hooked-agent-run/1 ».
// Règle centrale : aucune donnée sans source, aucune position ou visibilité estimée, toute action sensible
// marquée « requiresApproval ».
import fs from 'node:fs'
import path from 'node:path'

export const ROOT = path.resolve(process.cwd())
export const RUNS_DIR = path.join(ROOT, 'reports/agents/runs')
export const DATA_DIR = path.join(ROOT, 'reports/agents/data')
export const REGISTRY = path.join(ROOT, '.claude/agents/registry.json')

export const SOURCE_TYPES = ['snapshot', 'repo', 'web', 'gsc', 'bing', 'ga4', 'pagespeed', 'manual-serp', 'manual-ai', 'ahrefs-free', 'crm-aggregate', 'staging', 'agent-run']
const SEVERITIES = ['critical', 'high', 'medium', 'low', 'info']
const PRIORITIES = ['P0', 'P1', 'P2']
const EFFORTS = ['S', 'M', 'L']
export const CATEGORIES = ['seo', 'content', 'technical', 'backlink', 'cro', 'geo', 'local', 'security', 'tracking', 'translation', 'linking', 'brand', 'keywords', 'competition', 'analytics']
// Actions qui exigent une validation humaine (CLAUDE.md, règle 5, et brief Hooked AI OS)
export const SENSITIVE = /(publi|mettre en ligne|mise en production|d[ée]ploi|supprim|delete|redirect|redirig|noindex|robots\.txt|d[ée]pens|budget|achat|payant|abonnement|envoy|contact|e-?mail|outreach|prise de contact|campagne|tarif|prix|price|modifier .*hookeddigital\.net|dns|vps|ssh|secret|cl[ée] api|r[ôo]le|permission)/i
const RANK_METRIC = /(position|rank|classement)/i
const RANK_SOURCES = ['gsc', 'bing', 'manual-serp', 'manual-ai', 'snapshot']

export function loadRegistry() {
  return JSON.parse(fs.readFileSync(REGISTRY, 'utf8'))
}

export function validateRun(run, registry = loadRegistry()) {
  const errors = []
  const warn = []
  const e = (m) => errors.push(m)
  if (run.schema !== 'hooked-agent-run/1') e('schema doit valoir « hooked-agent-run/1 »')
  const ids = new Set(registry.agents.map((a) => a.id))
  if (!ids.has(run.agent)) e(`agent inconnu : ${run.agent}`)
  if (!run.runAt || Number.isNaN(Date.parse(run.runAt))) e('runAt invalide')
  if (!run.mission) e('mission manquante')
  for (const k of ['sources', 'metrics', 'findings', 'recommendations', 'pendingApprovals', 'dataGaps']) if (!Array.isArray(run[k])) e(`${k} doit être une liste`)
  if (errors.length) return { errors, warn }

  const src = new Map()
  for (const s of run.sources) {
    if (!s.id || !s.type || !s.ref) e(`source incomplète : ${JSON.stringify(s)}`)
    if (!SOURCE_TYPES.includes(s.type)) e(`source ${s.id} : type « ${s.type} » non autorisé`)
    if (s.type === 'web' && !/^https:\/\//.test(s.ref)) e(`source ${s.id} : une source web doit être une URL https`)
    if (['manual-serp', 'manual-ai'].includes(s.type) && !s.retrievedAt) e(`source ${s.id} : relevé manuel sans date`)
    src.set(s.id, s)
  }
  for (const m of run.metrics) {
    if (!m.name || m.value === undefined || m.value === null) e(`métrique incomplète : ${JSON.stringify(m)}`)
    if (!src.has(m.sourceId)) e(`métrique « ${m.name} » : source ${m.sourceId} introuvable`)
    if (m.estimated === true) e(`métrique « ${m.name} » : les valeurs estimées sont interdites (donner la donnée mesurée ou la déclarer dans dataGaps)`)
    if (RANK_METRIC.test(m.name) && src.has(m.sourceId) && !RANK_SOURCES.includes(src.get(m.sourceId).type)) e(`métrique « ${m.name} » : une position doit venir de GSC, Bing, d'un relevé manuel daté ou de l'instantané`)
  }
  const fids = new Set()
  for (const f of run.findings) {
    if (!f.id || !f.title) e(`constat incomplet : ${JSON.stringify(f).slice(0, 120)}`)
    if (!SEVERITIES.includes(f.severity)) e(`constat ${f.id} : gravité invalide`)
    if (!Array.isArray(f.sourceIds) || !f.sourceIds.length) e(`constat ${f.id} : aucune source`)
    else for (const s of f.sourceIds) if (!src.has(s)) e(`constat ${f.id} : source ${s} introuvable`)
    if (!Array.isArray(f.evidence) || !f.evidence.length) e(`constat ${f.id} : aucune preuve citée`)
    fids.add(f.id)
  }
  for (const r of run.recommendations) {
    if (!r.id || !r.action || !r.target) e(`recommandation incomplète : ${JSON.stringify(r).slice(0, 120)}`)
    if (!PRIORITIES.includes(r.priority)) e(`recommandation ${r.id} : priorité P0/P1/P2 attendue`)
    if (!EFFORTS.includes(r.effort)) e(`recommandation ${r.id} : effort S/M/L attendu`)
    if (!CATEGORIES.includes(r.category)) e(`recommandation ${r.id} : catégorie « ${r.category} » inconnue`)
    if (!Array.isArray(r.findingIds) || !r.findingIds.length) e(`recommandation ${r.id} : doit s'appuyer sur au moins un constat`)
    else for (const f of r.findingIds) if (!fids.has(f)) e(`recommandation ${r.id} : constat ${f} introuvable`)
    if (typeof r.requiresApproval !== 'boolean') e(`recommandation ${r.id} : requiresApproval (booléen) manquant`)
    if (SENSITIVE.test(`${r.action} ${r.target}`) && r.requiresApproval !== true) e(`recommandation ${r.id} : action sensible (« ${r.action.slice(0, 60)} ») sans validation humaine`)
    if (r.requiresApproval && !run.pendingApprovals.some((p) => p.recommendationId === r.id)) e(`recommandation ${r.id} : à valider mais absente de pendingApprovals`)
    if (/\d+\s?%|\d[\d\s]*\s?(clics|leads|visites|MAD|DH|€|\$)/i.test(r.expectedImpact ?? '') && !(r.findingIds ?? []).length) warn.push(`recommandation ${r.id} : impact chiffré, vérifier qu'il est sourcé`)
  }
  for (const g of run.dataGaps) if (!g.need || !g.blockedBy) e(`lacune de données incomplète : ${JSON.stringify(g)}`)
  // Aucune donnée personnelle dans les résultats
  const txt = JSON.stringify(run)
  if (/[A-Z0-9._%+-]+@(?!hookeddigitalagency\.com|example\.)[A-Z0-9.-]+\.[A-Z]{2,}/i.test(txt)) e('adresse e-mail détectée : aucune donnée personnelle dans les résultats')
  if (/(\+212|00212|\b0[5-7])[\s.-]?\d{1,2}([\s.-]?\d{2}){3,4}\b/.test(txt)) e('numéro de téléphone détecté : aucune donnée personnelle dans les résultats')
  if (/(sk-[a-z0-9]{16,}|eyJ[a-z0-9_-]{20,}\.eyJ|-----BEGIN [A-Z ]*PRIVATE KEY)/i.test(txt)) e('secret détecté dans le résultat')
  return { errors, warn }
}

export function listRuns({ sinceDays = 7, now = Date.now() } = {}) {
  if (!fs.existsSync(RUNS_DIR)) return []
  const out = []
  for (const day of fs.readdirSync(RUNS_DIR).sort()) {
    const dir = path.join(RUNS_DIR, day)
    if (!fs.statSync(dir).isDirectory()) continue
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
      const file = path.join(dir, f)
      try {
        const run = JSON.parse(fs.readFileSync(file, 'utf8'))
        if (now - Date.parse(run.runAt) <= sinceDays * 864e5) out.push({ file, run })
      } catch (err) {
        out.push({ file, run: null, parseError: String(err) })
      }
    }
  }
  return out
}

export function readData(name, fallback = null) {
  const file = path.join(DATA_DIR, name)
  if (!fs.existsSync(file)) return fallback
  if (name.endsWith('.jsonl')) return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}
