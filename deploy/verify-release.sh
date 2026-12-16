#!/usr/bin/env bash
# Hooked Agency — contrôles d'une version déployée (lecture seule, sauf une requête de test du suivi des robots).
#
#   bash verify-release.sh staging       contrôle du staging (accès protégé : refus attendu sans identifiants)
#   bash verify-release.sh production    contrôle de la production (https://hookeddigitalagency.com)
#
# Vérifie : version et migrations, sauvegardes, pages publiques FR/EN/AR, robots.txt (19 robots IA), llms.txt,
# llms-full.txt, Schema.org, menu (8 catégories, panneau mobile, langues), accès des robots IA, en-têtes de sécurité,
# zones privées, suivi des robots et classement d'un faux GPTBot (« usurpé »). Code de sortie 1 si un contrôle échoue.
set -uo pipefail
ENV=${1:?staging|production}
case "$ENV" in
  production) APP=/srv/hooked-prod; P=hooked-production; BK=/srv/hooked-backups/production; URL=https://hookeddigitalagency.com ;;
  staging) APP=/srv/hooked-staging; P=hooked-staging; BK=/srv/hooked-backups/staging; URL=https://staging.hookeddigitalagency.com ;;
  *) echo "staging|production"; exit 1 ;;
esac
FAIL=0
ok() { echo "   ✔ $1"; }
ko() { echo "   ✘ $1"; FAIL=1; }
info() { echo "   • $1"; }
psql_() { (cd "$APP" && docker compose -p "$P" --env-file .env.production exec -T db psql -U hooked -d hooked -At -c "$1") 2>/dev/null; }
PORT=$(grep -E '^APP_PORT=' "$APP/.env.production" | cut -d= -f2)
L="http://127.0.0.1:$PORT"            # application directe (contourne la protection du staging)
code() { curl -s -o /dev/null -w '%{http_code}' "$@"; }

echo "== Version et migrations ($ENV)"
info "version : $(grep -E '^APP_VERSION=' "$APP/.env.production" | cut -d= -f2) · code : $(git -C "$APP" rev-parse --short HEAD)"
for m in geo_offensive nav_8_categories nav_8_categories_data ai_traffic_verification gbp_reviews; do
  [ "$(psql_ "select count(*) from payload_migrations where name like '%_$m'")" = 1 ] && ok "migration $m appliquée" || ko "migration $m absente"
done
[ "$(psql_ "select count(*) from service_categories")" = 8 ] && ok "8 catégories de services" || ko "catégories : $(psql_ 'select count(*) from service_categories')"
info "leads en base : $(psql_ 'select count(*) from leads') (doit être conservé d'une version à l'autre)"

echo "== Sauvegardes"
LAST=$(ls -t "$BK"/db-*.dump 2>/dev/null | head -1)
if [ -n "$LAST" ] && [ $(( $(date +%s) - $(stat -c %Y "$LAST") )) -lt 93600 ]; then ok "sauvegarde de moins de 26 h : $(basename "$LAST")"; else ko "pas de sauvegarde récente dans $BK"; fi
LASTU=$(ls -t "$BK"/avant-update-*.dump 2>/dev/null | head -1); [ -n "$LASTU" ] && info "sauvegarde avant mise à jour : $(basename "$LASTU")"
O=$(grep "OK externe : hooked-offsite:$ENV" /var/log/hooked-backup.log 2>/dev/null | tail -1); [ -n "$O" ] && ok "copie externe : ${O%% OK*}" || info "aucune copie externe enregistrée pour $ENV (cron 03:45 ou 03:55)"

echo "== Pages publiques et ressources GEO"
for u in /fr /en /ar /fr/agence-seo /en/seo-agency /fr/devis /robots.txt /llms.txt /llms-full.txt /sitemap.xml; do
  c=$(code "$L$u"); [ "$c" = 200 ] && ok "$c $u" || ko "$c $u"
done
ROB=$(curl -s "$L/robots.txt")
if [ "$ENV" = production ]; then
  n=$(grep -c '^User-agent:' <<<"$ROB"); [ "$n" -ge 20 ] && ok "robots.txt : $n groupes" || ko "robots.txt : $n groupes"
  for bot in GPTBot ClaudeBot Google-Extended MistralAI-User PerplexityBot CCBot; do
    awk -v b="$bot" '$0=="User-agent: "b{f=1;next} f{print;exit}' <<<"$ROB" | grep -q '^Allow: /' && ok "robots.txt autorise $bot" || ko "robots.txt n'autorise pas $bot"
  done
  grep -q '^Disallow: /admin' <<<"$ROB" && grep -q '^Disallow: /api/' <<<"$ROB" && ok "zones privées interdites dans robots.txt" || ko "zones privées absentes de robots.txt"
else
  grep -q '^Disallow: /$' <<<"$ROB" && ok "staging : robots.txt bloque tout (normal)" || ko "staging : robots.txt devrait bloquer tout"
fi
# Pas de « curl | grep -q » : avec pipefail, grep -q s'arrête au 1er résultat et curl (SIGPIPE, code 23) fait échouer le contrôle
grep -q 'HOOKED DIGITAL SARL' <<<"$(curl -s "$L/llms-full.txt")" && ok "llms-full.txt : entité Hooked Agency / HOOKED DIGITAL SARL" || ko "llms-full.txt incomplet"
HOME_HTML=$(curl -s "$L/fr")
grep -q '"alternateName"' <<<"$HOME_HTML" && grep -q '"hasOfferCatalog"' <<<"$HOME_HTML" && ok "Schema.org : alternateName et hasOfferCatalog" || ko "Schema.org incomplet"
grep -q 'CRM &amp; Automatisation\|CRM & Automatisation' <<<"$HOME_HTML" && ok "menu : catégorie CRM & Automatisation présente" || ko "menu : nouvelles catégories absentes"
grep -q 'role="dialog"' <<<"$HOME_HTML" && grep -q 'hrefLang="en"' <<<"$HOME_HTML" && ok "menu mobile et liens de langue dans le HTML" || ko "menu mobile absent du HTML"

echo "== Robots IA : accès (aucun blocage WAF / Traefik / limite de débit)"
for ua in "GPTBot/1.2" "OAI-SearchBot/1.0" "ClaudeBot/1.0" "Claude-User/1.0" "PerplexityBot/1.0" "MistralAI-User/1.0" "DuckAssistBot/1.1" "Amazonbot/0.1"; do
  if [ "$ENV" = production ]; then c=$(code -A "Mozilla/5.0 (compatible; $ua)" "$URL/fr"); else c=$(code -A "Mozilla/5.0 (compatible; $ua)" "$L/fr"); fi
  [ "$c" = 200 ] && ok "$ua → $c" || ko "$ua → $c"
done

echo "== Suivi et classement des robots (requête de test, supprimée ensuite)"
TP="/fr/__controle-suivi-geo-$(date +%s)"
curl -s -o /dev/null -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" "$L$TP"
sleep 4
V=$(psql_ "select verification from ai_traffic where path='$TP' limit 1")
case "$V" in
  spoofed) ok "faux GPTBot (IP du serveur) classé « usurpé »" ;;
  unverifiable) info "faux GPTBot classé « non vérifiable » : la liste officielle d'OpenAI n'a pas pu être téléchargée depuis le serveur" ;;
  verified) ko "faux GPTBot classé « vérifié » : anomalie" ;;
  *) ko "requête de robot non enregistrée (suivi inactif ?)" ;;
esac
psql_ "delete from ai_traffic where path like '/fr/__controle-suivi-geo-%'" >/dev/null

echo "== Zones privées et en-têtes"
c=$(code -X POST -H 'content-type: application/json' -d '{"kind":"bot","agent":"x","path":"/"}' "$L/api/ai-traffic/hit"); [ "$c" = 403 ] && ok "enregistrement non signé refusé (403)" || ko "enregistrement non signé : $c"
# Avis Google (API Business Profile, lecture seule) : aucun accès anonyme, aucun secret exposé, état réel affiché tel quel
for e in "GET status" "POST sync" "POST disconnect" "GET connect"; do set -- $e
  c=$(code -X "$1" "$L/api/reviews/google/$2"); [ "$c" = 403 ] && ok "avis Google /$2 anonyme refusé (403)" || ko "avis Google /$2 anonyme : $c"
done
c=$(code "$L/api/globals/google-business"); [ "$c" = 403 ] && ok "état de connexion Google non public (403)" || ko "global google-business anonyme : $c"
curl -s "$L/api/reviews?limit=50&depth=0" | grep -qE 'refreshToken|googleReviewName' && ko "champ interne d'avis exposé par l'API publique" || ok "API publique des avis sans champ interne"
info "connexion Google : $(psql_ "select coalesce(status::text,'—')||' · dernière synchro '||coalesce(to_char(last_sync_at,'DD/MM HH24:MI'),'jamais')||' · '||coalesce(last_sync_status::text,'') from google_business limit 1") · activation : $(grep -E '^GBP_SYNC_ENABLED=' "$APP/.env.production" | cut -d= -f2 || echo absente) (reste à false tant que Google n'a pas approuvé l'accès)"
[ "$(psql_ "select count(*) from reviews where source='google-api' and synced_at < now() - interval '30 days'")" = 0 ] && ok "aucun avis Google conservé au-delà de 30 jours" || ko "avis Google périmés présents (purge non exécutée)"
for u in /api/ai-traffic/dashboard /api/leads /api/users; do c=$(code "$L$u"); [[ "$c" =~ ^40[13]$ ]] && ok "$u protégé ($c)" || ko "$u : $c"; done
H=$(curl -sI "$URL/fr")
if [ "$ENV" = production ]; then
  for h in strict-transport-security content-security-policy x-content-type-options referrer-policy; do grep -qi "^$h:" <<<"$H" && ok "en-tête $h" || ko "en-tête $h absent"; done
  grep -qi '^x-robots-tag' <<<"$H" && ko "X-Robots-Tag présent en production" || ok "pas de X-Robots-Tag en production"
  grep -qi '^x-powered-by' <<<"$H" && ko "X-Powered-By exposé" || ok "X-Powered-By masqué"
else
  c=$(code "$URL/fr"); [ "$c" = 401 ] && ok "staging protégé par mot de passe (401)" || ko "staging accessible sans mot de passe ($c)"
fi

echo
[ $FAIL = 0 ] && echo "✔ $ENV : tous les contrôles passent" || { echo "✘ $ENV : au moins un contrôle échoue"; exit 1; }
