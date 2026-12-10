#!/bin/sh
# Sauvegarde complète des données CRM AVANT tout nettoyage (à lancer sur la base ciblée : dev, staging ou production).
# Produit, hors du dépôt Git : un dump PostgreSQL des tables CRM, un CSV lisible des leads et une empreinte SHA-256.
# Usage : DATABASE_URL=postgres://… sh scripts/crm/backup-leads.sh [dossier]   (défaut : $HOME/backups/crm)
set -eu
: "${DATABASE_URL:?DATABASE_URL requis}"
DIR="${1:-$HOME/backups/crm}"
STAMP=$(date +%Y%m%d-%H%M%S)
mkdir -p "$DIR"
chmod 700 "$DIR"
DUMP="$DIR/crm-$STAMP.dump"
pg_dump "$DATABASE_URL" -Fc \
  -t leads -t leads_notes -t leads_activity -t lead_tasks -t ad_spend \
  -t 'leads_rels' -t 'lead_tasks_rels' > "$DUMP" 2>/dev/null || \
pg_dump "$DATABASE_URL" -Fc -t leads -t leads_notes -t leads_activity -t lead_tasks -t ad_spend > "$DUMP"
psql "$DATABASE_URL" -c "\copy (select id, created_at, status, name, email, phone, company, city, service_wanted, attribution_source_page, attribution_utm_source, attribution_gclid from leads order by id) to '$DIR/crm-$STAMP-leads.csv' with csv header"
( cd "$DIR" && sha256sum "crm-$STAMP.dump" "crm-$STAMP-leads.csv" > "crm-$STAMP.sha256" )
chmod 600 "$DIR"/crm-"$STAMP"*
echo "✔ Sauvegarde : $DUMP"
echo "  Restauration (tables CRM uniquement) : pg_restore --clean --if-exists -d \"\$DATABASE_URL\" $DUMP"
