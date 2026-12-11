-- Contrôle en lecture seule : séquences PostgreSQL en retard sur les identifiants déjà présents.
-- Une séquence en retard provoque « Value must be unique » à l'enregistrement (constaté le 11/12/2026 sur une base de
-- test après un arrêt brutal du serveur). Aucune ligne = tout va bien.
-- Correction (après sauvegarde) : select setval('<séquence>', (select max(id) from <table>));
with seqs as (
  select c.relname as tbl, s.relname as seq
  from pg_class s
  join pg_depend d on d.objid = s.oid and d.deptype = 'a'
  join pg_class c on c.oid = d.refobjid
  join pg_attribute a on a.attrelid = c.oid and a.attnum = d.refobjsubid and a.attname = 'id'
  where s.relkind = 'S'
), vals as (
  select tbl, seq,
    coalesce((xpath('/row/m/text()', query_to_xml(format('select max(id) as m from %I', tbl), false, true, '')))[1]::text::bigint, 0) as max_id,
    (xpath('/row/l/text()', query_to_xml(format('select last_value as l from %I', seq), false, true, '')))[1]::text::bigint as last_value
  from seqs
)
select tbl || ' : max(id)=' || max_id || ' > ' || seq || '=' || last_value
from vals where max_id > last_value order by tbl;
