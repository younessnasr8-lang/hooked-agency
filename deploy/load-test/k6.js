// Test de charge contrôlé Hooked (k6) — à lancer UNIQUEMENT sur le staging, après validation du périmètre.
// Paliers : 5 → 20 → 50 utilisateurs simultanés (≈ 10 min au total), puis redescente. Arrêt automatique si le seuil
// d'erreurs est dépassé. Pages lues dans le sitemap (pages publiées réelles), en-têtes d'un navigateur classique.
// Lancement : deploy/load-test/run.sh (ne pas appeler k6 directement).
import http from 'k6/http'
import { check, sleep } from 'k6'
import encoding from 'k6/encoding'

const BASE = __ENV.BASE_URL
const AUTH = __ENV.STAGING_USER ? { Authorization: `Basic ${encoding.b64encode(`${__ENV.STAGING_USER}:${__ENV.STAGING_PASS}`)}` } : {}
const URLS = JSON.parse(open('./urls.json'))
const PEAK = Number(__ENV.PEAK_VUS || 50)

export const options = {
  scenarios: {
    paliers: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '1m', target: 5 },
        { duration: '2m', target: 20 },
        { duration: '3m', target: PEAK },
        { duration: '3m', target: PEAK },
        { duration: '1m', target: 0 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: '30s' }],
    'http_req_duration{kind:page}': ['p(95)<800', 'p(99)<2000'],
    'http_req_duration{kind:static}': ['p(95)<300'],
  },
  summaryTrendStats: ['avg', 'med', 'p(90)', 'p(95)', 'p(99)', 'max'],
}

export default function () {
  const path = URLS[Math.floor(Math.random() * URLS.length)]
  const res = http.get(`${BASE}${path}`, { headers: { ...AUTH, 'Accept-Language': 'fr' }, tags: { kind: 'page' } })
  check(res, { 'statut 200': (r) => r.status === 200, 'H1 présent': (r) => String(r.body).includes('<h1') })
  // Une ressource statique de la page (CSS/JS mis en cache par Nginx) pour un parcours réaliste
  const asset = String(res.body).match(/\/_next\/static\/[^"']+\.css/)
  if (asset) http.get(`${BASE}${asset[0]}`, { headers: AUTH, tags: { kind: 'static' } })
  sleep(1 + Math.random() * 2) // temps de lecture simulé
}
