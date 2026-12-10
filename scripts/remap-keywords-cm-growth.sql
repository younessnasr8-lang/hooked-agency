-- Remappage des mots-clés après repositionnement Community management et création de Growth marketing (10/12/2026).
-- Données internes (aucune page publique modifiée). L'ancienne cible est conservée dans notes.
begin;
-- 1. « gestion des réseaux sociaux » → pilier Réseaux sociaux & Contenu (publié)
update keywords set notes = coalesce(notes || ' | ', '') || 'ancienne cible : ' || coalesce(target_url, '—'),
  target_url = '/fr/gestion-reseaux-sociaux', mapping = 'mapped'
where language = 'fr' and keyword ~* 'gestion (des )?r[ée]seaux sociaux' and keyword !~* 'community'
  and keyword !~* '(formation|cours|diplome|diplôme|openclassroom|udemy|salaire|emploi|stage|pdf)'
  and coalesce(target_url, '') <> '/fr/gestion-reseaux-sociaux';
update keywords set notes = coalesce(notes || ' | ', '') || 'ancienne cible : ' || coalesce(target_url, '—'),
  target_url = '/en/social-media-management', mapping = 'mapped'
where language = 'en' and keyword ~* 'social media manag' and keyword !~* '(course|certificat|salary|job|intern|free|pdf)'
  and coalesce(target_url, '') = '/en/community-management';
-- 2. Intention emploi / formation → hors cible (non mappé)
update keywords set notes = coalesce(notes || ' | ', '') || 'intention emploi/formation, ancienne cible : ' || coalesce(target_url, '—'),
  target_url = null, mapping = 'unmapped'
where keyword ~* 'community manag' and keyword ~* '(formation|cours|diplome|diplôme|openclassroom|udemy|salaire|emploi|stage|sans experience|fiche de poste|course|certificat|salary|job|intern|pdf)'
  and target_url is not null;
-- 3. Growth marketing (brouillon) : intentions B2B / agence, hors « instagram / tiktok growth » (croissance d'abonnés)
update keywords set notes = coalesce(notes || ' | ', '') || 'ancienne cible : ' || coalesce(target_url, '—'),
  target_url = case language when 'fr' then '/fr/agence-growth-marketing' else '/en/growth-marketing-agency' end, mapping = 'missing-page'
where keyword ~* 'growth' and keyword !~* '(instagram|tiktok|amazon|social media)' and language in ('fr', 'en');
-- 4. Community manager à intention d'achat → page CM mensuelle (brouillon)
update keywords set notes = coalesce(notes || ' | ', '') || 'ancienne cible : ' || coalesce(target_url, '—'),
  target_url = '/ar/إدارة-حسابات-التواصل-الاجتماعي', mapping = 'missing-page'
where language = 'ar' and keyword ~ '(باقات|اسعار|أسعار|شركة|شركات) .*(ادارة|إدارة) (حسابات|صفحات|مواقع)';
commit;
-- 5. Ancien slug AR de la page CM
update keywords set target_url = '/ar/إدارة-حسابات-التواصل-الاجتماعي' where target_url in ('/ar/تنشيط-المجتمع-الرقمي', '/ar/إدارة-المجتمعات-الرقمية');
