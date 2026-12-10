-- Remappage des mots-clés « référencement local » vers le service Référencement local (services/124, brouillon) — 10/12/2026.
-- Données internes (aucune page publique modifiée). mapping = 'missing-page' tant que la page n'est pas publiée.
-- Restent sur leurs pages actuelles : requêtes avec une ville (pages locales « agence SEO + ville »),
-- requêtes hors cible (relevance = off-target), requêtes « formation / emploi ».
begin;
update keywords set notes = coalesce(notes || ' | ', '') || 'ancienne cible : ' || coalesce(target_url, '—'),
  target_url = case language when 'fr' then '/fr/agence-referencement-local' when 'en' then '/en/local-seo-agency' else '/ar/وكالة-السيو-المحلي' end,
  service_id = 124, mapping = 'missing-page'
where (keyword ~* '(seo local|local seo|référencement local|referencement local|local search|google my business|business profile|fiche google|\mgmb\M|\mgbp\M|google maps|maps seo|local citation|citations locales|سيو محلي|السيو المحلي|خرائط جوجل)')
  and coalesce(relevance::text, '') <> 'off-target'
  and keyword !~* '(casablanca|casa\M|rabat|marrakech|tanger|tangier|agadir|f[eè]s|dakhla|الدار البيضاء|الرباط|مراكش|طنجة|أكادير)'
  and keyword !~* '(formation|cours|course|certificat|salaire|salary|job|emploi|stage|intern|pdf|free|gratuit)';
commit;
