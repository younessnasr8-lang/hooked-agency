#!/bin/bash
# Exécuté UNE fois, à la création du volume PostgreSQL (docker-entrypoint-initdb.d).
# Crée le compte applicatif « hooked_app » : propriétaire de la seule base hooked (migrations possibles),
# sans privilège de super-utilisateur, sans création de base ni de rôle, connexions limitées.
# Le super-utilisateur « hooked » (POSTGRES_USER) reste réservé à la maintenance (sauvegarde, restauration).
set -euo pipefail
: "${APP_DB_PASSWORD:?APP_DB_PASSWORD manquant}"
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" --set=pw="$APP_DB_PASSWORD" <<'SQL'
CREATE ROLE hooked_app LOGIN PASSWORD :'pw' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS CONNECTION LIMIT 50;
ALTER DATABASE hooked OWNER TO hooked_app;
ALTER SCHEMA public OWNER TO hooked_app;
REVOKE ALL ON DATABASE hooked FROM PUBLIC;
GRANT CONNECT ON DATABASE hooked TO hooked_app;
ALTER ROLE hooked_app SET statement_timeout = '60s';
ALTER ROLE hooked_app SET idle_in_transaction_session_timeout = '120s';
SQL
