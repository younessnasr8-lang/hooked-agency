#!/bin/sh
# Copie la base de dev vers hooked_qa pour lancer le build de production en local (QA rapide)
# sans toucher à la base de dev : marque toutes les migrations comme appliquées dans la copie.
set -e
psql -h /tmp -U postgres -qc "drop database if exists hooked_qa" -c "create database hooked_qa template hooked"
psql -h /tmp -U postgres -d hooked_qa -qc "delete from payload_migrations where batch = -1"
for f in src/migrations/2*.ts; do
  n=$(basename "$f" .ts)
  psql -h /tmp -U postgres -d hooked_qa -qc "insert into payload_migrations (name, batch, updated_at, created_at) values ('$n', 1, now(), now())"
done
echo "hooked_qa prête"
