#!/bin/bash
# Référence SEO URL par URL, pour comparer l'ancien et le nouveau serveur avant toute bascule DNS.
# Usage :
#   bash deploy/migration/seo-baseline.sh <sortie.tsv> [IP_cible]
# Sans IP : interroge le serveur que le DNS désigne. Avec IP : force hookeddigitalagency.com vers cette IP
# (curl --resolve), sans toucher au DNS. Comparaison : diff ancien.tsv nouveau.tsv (aucun écart attendu).
# Colonnes : URL, code HTTP final (sans suivre les redirections), redirection éventuelle, empreinte md5 de
# title + meta description + canonical + hreflang + robots + nombre de H1.
set -uo pipefail
OUT=${1:?fichier de sortie}; IP=${2:-}
HOST=hookeddigitalagency.com
RES=(); [ -n "$IP" ] && RES=(--resolve "$HOST:443:$IP" --resolve "www.$HOST:443:$IP")
c() { curl -s --max-time 300 "${RES[@]}" "$@"; }
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
for s in $(c "https://$HOST/sitemap.xml" | grep -oE '<loc>[^<]+</loc>' | sed 's/<[^>]*>//g'); do
  c "$s" | grep -oE '<loc>[^<]+</loc>' | sed 's/<[^>]*>//g'
done | sort -u > "$TMP/urls"
echo "$(wc -l < "$TMP/urls") URL dans les sitemaps" >&2
: > "$OUT"
while read -r u; do
  code=$(c -o "$TMP/p.html" -w '%{http_code} %{redirect_url}' "$u")
  sig=$(grep -oiE '<title>[^<]*</title>|<meta name="description"[^>]*>|<link rel="canonical"[^>]*>|<link rel="alternate" hreflang[^>]*>|<meta name="robots"[^>]*>' "$TMP/p.html" | sort | md5sum | cut -c1-12)
  h1=$(grep -oi '<h1' "$TMP/p.html" | wc -l)
  printf '%s\t%s\t%s\th1=%s\n' "$u" "$code" "$sig" "$h1" >> "$OUT"
done < "$TMP/urls"
echo "codes : $(cut -f2 "$OUT" | cut -d' ' -f1 | sort | uniq -c | tr '\n' ' ')" >&2
echo "pages avec un H1 différent de 1 : $(grep -vc $'\th1=1$' "$OUT")" >&2
