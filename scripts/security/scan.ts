/**
 * Analyse de sécurité locale (gratuite, sans service externe) — `npm run security:scan`
 * 1. npm audit (dépendances de production) ;
 * 2. secrets dans tout l'historique Git (motifs inspirés de Gitleaks) ;
 * 3. motifs de code dangereux (inspirés de Semgrep) : eval / new Function, child_process, SQL brut, rendu HTML brut,
 *    fetch vers une URL issue de la requête, désactivation TLS, Math.random pour des secrets.
 * Résultat : reports/security/scan-summary.json + événement « scan » dans le journal (Security Center).
 * En CI, Gitleaks / Semgrep / Trivy officiels tournent en plus (.github/workflows/security.yml).
 */
import { execSync } from 'node:child_process'
import fs from 'node:fs'

const sh = (c: string) => {
  try {
    return execSync(c, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] })
  } catch (e) {
    return String((e as { stdout?: string }).stdout ?? '')
  }
}
const audit = JSON.parse(sh('npm audit --omit=dev --json') || '{}') as { metadata?: { vulnerabilities?: Record<string, number> }; vulnerabilities?: Record<string, { severity: string; via: unknown[] }> }
const v = audit.metadata?.vulnerabilities ?? {}
const SECRET = /(-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{50,}|xox[baprs]-[A-Za-z0-9-]{10,}|sk_live_[A-Za-z0-9]{20,}|sk-ant-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{32,}|EAA[A-Za-z0-9]{40,}|eyJ[A-Za-z0-9_-]{20,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}|postgres(ql)?:\/\/[^:/ ]+:[^@ $]{6,}@|(PAYLOAD_SECRET|POSTGRES_PASSWORD|SMTP_PASS(WORD)?|META_CAPI_TOKEN|BING_WEBMASTER_API_KEY|PAGESPEED_API_KEY|DEEPL_API_KEY|ANTHROPIC_API_KEY|WEBHOOK_SIGNING_SECRET|TURNSTILE_SECRET_KEY)=[^ $"'<{]{8,})/
const ALLOW = /postgres:postgres@|ci-secret-not-used|CHANGE_ME|build:build@|example|xxxx|<|\.\.\./
const history = sh('git log -p --all --no-color -U0')
const secrets = history.split('\n').filter((l) => l.startsWith('+') && SECRET.test(l) && !ALLOW.test(l)).map((l) => l.slice(0, 120))
// Anciens mots de passe de test (révoqués) : détectés, jamais réaffichés en clair
const testPasswords = [...new Set(history.split('\n').filter((l) => l.startsWith('+')).flatMap((l) => l.match(/QaTest-20\d\d!x|RoleTest-20\d\d!x/g) ?? []))].map((x) => `${x.slice(0, 3)}… (révoqué)`)
const PATTERNS: [string, RegExp, string][] = [
  ['eval', /\beval\(|new Function\(/, 'Exécution de code dynamique'],
  ['child_process', /from 'node:child_process'|require\('child_process'\)/, 'Exécution de commandes système'],
  ['sql-brut', /sql\.raw\(|\.execute\(\s*`|db\.drizzle\.execute|query\(\s*`[^`]*\$\{/, 'SQL construit à la main'],
  ['html-brut', /dangerouslySetInnerHTML/, 'Rendu HTML brut'],
  ['tls-off', /rejectUnauthorized:\s*false|NODE_TLS_REJECT_UNAUTHORIZED/, 'Vérification TLS désactivée'],
  ['random-faible', /Math\.random\(\)[^\n]*(token|secret|password|code)/i, 'Aléa non cryptographique pour un secret'],
  ['fetch-requete', /fetch\(\s*(req\.|body\.|b\.|searchParams|url\b)/, 'Requête sortante vers une URL fournie par l\'utilisateur (SSRF)'],
]
const files = sh("git ls-files 'src/**/*.ts' 'src/**/*.tsx'").split('\n').filter(Boolean)
const code: { rule: string; file: string; line: number; text: string; note: string }[] = []
for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n')
  lines.forEach((t, i) => {
    for (const [rule, re, note] of PATTERNS) if (re.test(t)) code.push({ rule, file: f, line: i + 1, text: t.trim().slice(0, 140), note })
  })
}
const summary = {
  date: new Date().toISOString(),
  npmAudit: v,
  high: v.high ?? 0,
  critical: v.critical ?? 0,
  moderate: v.moderate ?? 0,
  vulnerablePackages: Object.entries(audit.vulnerabilities ?? {}).map(([n, x]) => `${n} (${x.severity})`),
  gitCommits: Number(sh('git rev-list --all --count').trim()),
  secretsInHistory: secrets.length,
  secretSamples: secrets.slice(0, 10),
  exposedTestPasswords: testPasswords,
  codeFindings: code,
}
fs.mkdirSync('reports/security', { recursive: true })
fs.writeFileSync('reports/security/scan-summary.json', JSON.stringify(summary, null, 1))
console.log(`npm audit : critique ${summary.critical}, élevée ${summary.high}, modérée ${summary.moderate}`)
console.log(`Historique Git : ${summary.gitCommits} commits, ${summary.secretsInHistory} secret(s) ; mots de passe de test exposés (révoqués) : ${testPasswords.join(', ') || 'aucun'}`)
console.log(`Motifs de code à revoir : ${code.length}`)
for (const c of code) console.log(`  [${c.rule}] ${c.file}:${c.line}  ${c.text}`)
if (process.env.DATABASE_URL && process.env.PAYLOAD_SECRET && !process.argv.includes('--no-db')) {
  const { getPayload } = await import('payload')
  const config = (await import('../../src/payload.config')).default
  const { logSecurityEvent } = await import('../../src/lib/security/events')
  const payload = await getPayload({ config })
  await logSecurityEvent(payload, {
    type: 'scan',
    severity: summary.critical + summary.high > 0 || summary.secretsInHistory > 0 ? 'critical' : 'info',
    summary: `Analyse : ${summary.critical} critique(s), ${summary.high} élevée(s), ${summary.moderate} modérée(s) ; ${summary.secretsInHistory} secret(s) dans Git ; ${code.length} motif(s) de code`,
    details: { kind: process.argv.includes('--audit') ? 'audit' : 'scan', high: summary.high, critical: summary.critical, moderate: summary.moderate, secrets: summary.secretsInHistory, codeFindings: code.length },
    sync: true,
  })
  console.log('Résultat enregistré dans le journal de sécurité.')
}
process.exit(0)
