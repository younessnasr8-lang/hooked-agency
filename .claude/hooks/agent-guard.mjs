#!/usr/bin/env node
// Garde-fou des agents Hooked AI OS (hook PreToolUse). Bloque (code 2) toute écriture ou commande hors périmètre.
//   node .claude/hooks/agent-guard.mjs <périmètre>   périmètre : reports | code
//   reports : écriture uniquement dans reports/agents/ ; commandes de lecture et d'analyse locales.
//   code    : (Security & Developer) écriture dans le code, jamais dans les secrets ; pas de push, pas de déploiement.
import fs from 'node:fs'
import path from 'node:path'

const scope = process.argv[2] === 'code' ? 'code' : 'reports'
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
let input = {}
try {
  input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}')
} catch {
  block('entrée du hook illisible')
}
const tool = input.tool_name || ''
const ti = input.tool_input || {}

function block(msg) {
  process.stderr.write(`Hooked AI OS — action bloquée : ${msg}. Si elle est nécessaire, ajoutez-la à pendingApprovals pour validation humaine.\n`)
  process.exit(2)
}
const SECRET = /(^|\/)(\.env(\..*)?|\.secrets|backups|staging-data|\.git)(\/|$)|\.(pem|key|p12|dump)$/i
const rel = (p) => path.relative(root, path.resolve(root, p)).split(path.sep).join('/')

if (/^(Write|Edit|MultiEdit|NotebookEdit)$/.test(tool)) {
  const p = rel(ti.file_path || ti.notebook_path || '')
  if (!p || p.startsWith('..')) block(`écriture hors du dépôt (${ti.file_path})`)
  if (SECRET.test(p)) block(`écriture dans un fichier sensible (${p})`)
  if (scope === 'reports' && !p.startsWith('reports/agents/')) block(`cet agent n'écrit que dans reports/agents/ (demandé : ${p})`)
  if (scope === 'code' && /^(deploy\/.*\.env|\.github\/workflows\/deploy-)/.test(p)) block(`fichier de déploiement (${p})`)
  process.exit(0)
}

if (tool === 'Bash') {
  const cmd = String(ti.command || '')
  if (/[`]|\$\(/.test(cmd)) block('substitution de commande interdite')
  if (/(\.env\b|\.secrets|backups\/|staging-data|PAYLOAD_SECRET|DATABASE_URL|id_rsa|\.pem\b)/i.test(cmd)) block('accès aux secrets ou sauvegardes')
  if (/\b(psql|pg_dump|pg_restore|dropdb|createdb|redis-cli|valkey-cli|ssh|scp|rsync|sftp|docker|kubectl|sudo|su|chmod|chown|crontab|systemctl|apt|apt-get|pip|gh)\b/.test(cmd)) block('outil système, base de données ou accès distant non autorisé aux agents')
  if (/\bgit\s+(push|reset|rebase|checkout|switch|branch\s+-D|clean|tag|remote|config|filter-branch|commit\s+--amend)/.test(cmd)) block('opération git sensible (push, réécriture, branches)')
  if (/\brm\s+-[a-z]*r|\brm\s+-[a-z]*f/.test(cmd)) block('suppression récursive ou forcée')
  if (/\b(curl|wget)\b/.test(cmd) && !/\b(curl|wget)\b[^|;&]*\bhttps?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\b/.test(cmd)) block('requête réseau hors localhost (utiliser WebFetch pour le web public)')
  if (/\b(curl|wget)\b.*\s-(X|-request)\s*(POST|PUT|PATCH|DELETE)/i.test(cmd)) block('requête d’écriture vers une API')
  if (/\b(npm|npx)\s+(publish|install|i|add|update|uninstall|ci)\b/.test(cmd)) block('modification des dépendances')
  if (/\bpayload\s+migrate\b|seed\b|--apply\b|deploy/.test(cmd)) block('migration, seed, application en base ou déploiement')
  // Redirections : uniquement vers reports/agents/ ou /tmp (agents « reports »)
  for (const m of cmd.matchAll(/(?:^|[^0-9&])>>?\s*([^\s|;&]+)/g)) {
    const t = m[1]
    if (t === '/dev/null' || t.startsWith('/tmp/')) continue
    if (scope === 'reports' && !rel(t).startsWith('reports/agents/')) block(`redirection hors de reports/agents/ (${t})`)
    if (SECRET.test(rel(t))) block(`redirection vers un fichier sensible (${t})`)
  }
  if (scope === 'reports' && /\b(sed\s+-i|tee|mv|cp|ln|touch|mkdir|truncate)\b/.test(cmd) && !/reports\/agents\//.test(cmd)) block('modification de fichiers hors de reports/agents/')
  process.exit(0)
}
process.exit(0)
