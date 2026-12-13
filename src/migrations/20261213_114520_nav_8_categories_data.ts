import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Architecture du menu validée le 13/12/2026 (données, transaction séparée de 20261213_114519 qui ajoute les types) :
 * 8 catégories de services FR/EN/AR (création de « CRM & Automatisation »), services réaffectés par slug FR,
 * menu : Services · Secteurs · Villes · Études de cas · Ressources · À propos. Idempotent ; ne supprime rien.
 * Tout reste modifiable ensuite dans Hooked OS (Catégories de services, Menus et pied de page).
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql.raw(`
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'strategy', 10, true, 'target' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='strategy');
UPDATE "service_categories" SET "order"=10 WHERE "key"='strategy';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Stratégie & Conseil', 'fr', id FROM "service_categories" WHERE "key"='strategy'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Strategy & Consulting', 'en', id FROM "service_categories" WHERE "key"='strategy'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'الاستراتيجية والاستشارات', 'ar', id FROM "service_categories" WHERE "key"='strategy'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'ads', 20, true, 'megaphone' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='ads');
UPDATE "service_categories" SET "order"=20 WHERE "key"='ads';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Acquisition & Publicité', 'fr', id FROM "service_categories" WHERE "key"='ads'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Acquisition & Advertising', 'en', id FROM "service_categories" WHERE "key"='ads'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'الاستقطاب والإعلان', 'ar', id FROM "service_categories" WHERE "key"='ads'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'seo', 30, true, 'search' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='seo');
UPDATE "service_categories" SET "order"=30 WHERE "key"='seo';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'SEO & Visibilité IA', 'fr', id FROM "service_categories" WHERE "key"='seo'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'SEO & AI Visibility', 'en', id FROM "service_categories" WHERE "key"='seo'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'السيو والظهور في الذكاء الاصطناعي', 'ar', id FROM "service_categories" WHERE "key"='seo'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'social', 40, true, 'sparkles' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='social');
UPDATE "service_categories" SET "order"=40 WHERE "key"='social';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Social Media & Influence', 'fr', id FROM "service_categories" WHERE "key"='social'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Social Media & Influence', 'en', id FROM "service_categories" WHERE "key"='social'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'وسائل التواصل والمؤثرون', 'ar', id FROM "service_categories" WHERE "key"='social'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'web', 50, true, 'laptop' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='web');
UPDATE "service_categories" SET "order"=50 WHERE "key"='web';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Web & E-commerce', 'fr', id FROM "service_categories" WHERE "key"='web'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Web & E-commerce', 'en', id FROM "service_categories" WHERE "key"='web'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'المواقع والتجارة الإلكترونية', 'ar', id FROM "service_categories" WHERE "key"='web'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'brand', 60, true, 'palette' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='brand');
UPDATE "service_categories" SET "order"=60 WHERE "key"='brand';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Branding & Production', 'fr', id FROM "service_categories" WHERE "key"='brand'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Branding & Production', 'en', id FROM "service_categories" WHERE "key"='brand'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'الهوية البصرية والإنتاج', 'ar', id FROM "service_categories" WHERE "key"='brand'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'crm', 70, true, 'layers' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='crm');
UPDATE "service_categories" SET "order"=70 WHERE "key"='crm';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'CRM & Automatisation', 'fr', id FROM "service_categories" WHERE "key"='crm'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'CRM & Automation', 'en', id FROM "service_categories" WHERE "key"='crm'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'إدارة العملاء والأتمتة', 'ar', id FROM "service_categories" WHERE "key"='crm'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories" ("key","order","show_in_menu","icon") SELECT 'ai', 80, true, 'cpu' WHERE NOT EXISTS (SELECT 1 FROM "service_categories" WHERE "key"='ai');
UPDATE "service_categories" SET "order"=80 WHERE "key"='ai';
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'Intelligence artificielle & Data', 'fr', id FROM "service_categories" WHERE "key"='ai'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'AI & Data', 'en', id FROM "service_categories" WHERE "key"='ai'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
INSERT INTO "service_categories_locales" ("name","_locale","_parent_id") SELECT 'الذكاء الاصطناعي والبيانات', 'ar', id FROM "service_categories" WHERE "key"='ai'
ON CONFLICT ("_locale","_parent_id") DO UPDATE SET "name"=EXCLUDED."name";
UPDATE "services" SET "service_category_id"=(SELECT id FROM "service_categories" WHERE "key"='ads') WHERE id IN (SELECT "_parent_id" FROM "services_locales" WHERE "_locale"='fr' AND "slug" IN ('agence-generation-leads', 'generation-leads-b2b', 'agence-inbound-marketing'));
UPDATE "_services_v" SET "version_service_category_id"=(SELECT id FROM "service_categories" WHERE "key"='ads') WHERE "latest" AND "parent_id" IN (SELECT "_parent_id" FROM "services_locales" WHERE "_locale"='fr' AND "slug" IN ('agence-generation-leads', 'generation-leads-b2b', 'agence-inbound-marketing'));
UPDATE "services" SET "service_category_id"=(SELECT id FROM "service_categories" WHERE "key"='crm') WHERE id IN (SELECT "_parent_id" FROM "services_locales" WHERE "_locale"='fr' AND "slug" IN ('integration-crm', 'automatisation-marketing', 'agence-email-marketing', 'agence-whatsapp-marketing'));
UPDATE "_services_v" SET "version_service_category_id"=(SELECT id FROM "service_categories" WHERE "key"='crm') WHERE "latest" AND "parent_id" IN (SELECT "_parent_id" FROM "services_locales" WHERE "_locale"='fr' AND "slug" IN ('integration-crm', 'automatisation-marketing', 'agence-email-marketing', 'agence-whatsapp-marketing'));
-- Menu : Accueil masqué (le logo y mène), ordre Services · Secteurs · Villes · Études de cas · Ressources · À propos.
UPDATE "navigation_header_items" SET "hidden"=true WHERE "kind"='home';
UPDATE "navigation_header_items" SET "_order"=CASE "kind" WHEN 'home' THEN 0 WHEN 'services' THEN 1 WHEN 'sectors' THEN 2 WHEN 'cities' THEN 3 ELSE "_order"+10 END WHERE "kind" IN ('home','services','sectors','cities','link','submenu');
INSERT INTO "navigation_header_items" ("_order","_parent_id","id","kind","show_all_link")
SELECT t.o, n.id, substr(md5(random()::text || t.k || n.id::text), 1, 24), t.k::"enum_navigation_header_items_kind", true
FROM "navigation" n CROSS JOIN (VALUES ('cases', 4), ('resources', 5), ('about', 6)) AS t(k, o)
WHERE EXISTS (SELECT 1 FROM "navigation_header_items" i WHERE i."_parent_id"=n.id)
AND NOT EXISTS (SELECT 1 FROM "navigation_header_items" i WHERE i."_parent_id"=n.id AND i."kind"::text=t.k);
-- Même chose dans la dernière version (sinon une publication depuis l'administration annulerait le changement).
UPDATE "_navigation_v_version_header_items" SET "hidden"=true WHERE "kind"='home' AND "_parent_id" IN (SELECT id FROM "_navigation_v" WHERE "latest");
UPDATE "_navigation_v_version_header_items" SET "_order"=CASE "kind" WHEN 'home' THEN 0 WHEN 'services' THEN 1 WHEN 'sectors' THEN 2 WHEN 'cities' THEN 3 ELSE "_order"+10 END WHERE "_parent_id" IN (SELECT id FROM "_navigation_v" WHERE "latest") AND "kind" IN ('home','services','sectors','cities','link','submenu');
INSERT INTO "_navigation_v_version_header_items" ("_order","_parent_id","kind","show_all_link","_uuid")
SELECT t.o, v.id, t.k::"enum__navigation_v_version_header_items_kind", true, substr(md5(random()::text || t.k || v.id::text), 1, 24)
FROM "_navigation_v" v CROSS JOIN (VALUES ('cases', 4), ('resources', 5), ('about', 6)) AS t(k, o)
WHERE v."latest" AND EXISTS (SELECT 1 FROM "_navigation_v_version_header_items" i WHERE i."_parent_id"=v.id)
AND NOT EXISTS (SELECT 1 FROM "_navigation_v_version_header_items" i WHERE i."_parent_id"=v.id AND i."kind"::text=t.k);
`))
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Retour arrière des données : les services réaffectés restent dans leur nouvelle catégorie (aucune perte),
  // seuls les éléments de menu ajoutés sont retirés et « Accueil » réaffiché.
  await db.execute(sql.raw(`
DELETE FROM "navigation_header_items" WHERE "kind"::text IN ('cases','resources','about');
UPDATE "navigation_header_items" SET "hidden"=false WHERE "kind"='home';
DELETE FROM "_navigation_v_version_header_items" WHERE "kind"::text IN ('cases','resources','about');
`))
}
