import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * « Textes — Blog, outils et ressources » dépassait la limite de PostgreSQL (fonction à plus de 100 arguments) :
 * le groupe « Études de cas » passe dans un nouveau formulaire « ui-texts-cases ». Les colonnes retirées n'ont jamais
 * contenu de données (formulaire illisible donc jamais enregistré) ; par sécurité la migration s'arrête sans rien
 * modifier si une ligne existe.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  const rows = await db.execute(sql`SELECT (SELECT count(*) FROM "ui_texts_resources_locales") + (SELECT count(*) FROM "_ui_texts_resources_v_locales") AS n`)
  const n = Number((rows as unknown as { rows: { n: string | number }[] }).rows[0]?.n ?? 0)
  if (n > 0) throw new Error(`ui_texts_cases : ${n} ligne(s) de textes présentes, migration arrêtée sans modification (reprise manuelle requise)`)
  await db.execute(sql`
   CREATE TYPE "public"."enum_ui_texts_cases_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_cases_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_cases_v_published_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TABLE "ui_texts_cases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_ui_texts_cases_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_texts_cases_locales" (
  	"case_study_page_index_title" varchar,
  	"case_study_page_index_lead" varchar,
  	"case_study_page_empty" varchar,
  	"case_study_page_client" varchar,
  	"case_study_page_context" varchar,
  	"case_study_page_objectives" varchar,
  	"case_study_page_strategy" varchar,
  	"case_study_page_methodology" varchar,
  	"case_study_page_services" varchar,
  	"case_study_page_results" varchar,
  	"case_study_page_indicator" varchar,
  	"case_study_page_before" varchar,
  	"case_study_page_after" varchar,
  	"case_study_page_change" varchar,
  	"case_study_page_period" varchar,
  	"case_study_page_source" varchar,
  	"case_study_page_gallery" varchar,
  	"case_study_page_videos" varchar,
  	"case_study_page_testimonial" varchar,
  	"case_study_page_unverified" varchar,
  	"case_study_page_pending" varchar,
  	"case_study_page_illustration" varchar,
  	"case_study_page_cta_title" varchar,
  	"case_study_page_cta_text" varchar,
  	"case_study_page_sources_gsc" varchar,
  	"case_study_page_sources_ga4" varchar,
  	"case_study_page_sources_gbp" varchar,
  	"case_study_page_sources_google_ads" varchar,
  	"case_study_page_sources_meta_ads" varchar,
  	"case_study_page_sources_crm" varchar,
  	"case_study_page_sources_client" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_ui_texts_cases_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__ui_texts_cases_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__ui_texts_cases_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_ui_texts_cases_v_locales" (
  	"version_case_study_page_index_title" varchar,
  	"version_case_study_page_index_lead" varchar,
  	"version_case_study_page_empty" varchar,
  	"version_case_study_page_client" varchar,
  	"version_case_study_page_context" varchar,
  	"version_case_study_page_objectives" varchar,
  	"version_case_study_page_strategy" varchar,
  	"version_case_study_page_methodology" varchar,
  	"version_case_study_page_services" varchar,
  	"version_case_study_page_results" varchar,
  	"version_case_study_page_indicator" varchar,
  	"version_case_study_page_before" varchar,
  	"version_case_study_page_after" varchar,
  	"version_case_study_page_change" varchar,
  	"version_case_study_page_period" varchar,
  	"version_case_study_page_source" varchar,
  	"version_case_study_page_gallery" varchar,
  	"version_case_study_page_videos" varchar,
  	"version_case_study_page_testimonial" varchar,
  	"version_case_study_page_unverified" varchar,
  	"version_case_study_page_pending" varchar,
  	"version_case_study_page_illustration" varchar,
  	"version_case_study_page_cta_title" varchar,
  	"version_case_study_page_cta_text" varchar,
  	"version_case_study_page_sources_gsc" varchar,
  	"version_case_study_page_sources_ga4" varchar,
  	"version_case_study_page_sources_gbp" varchar,
  	"version_case_study_page_sources_google_ads" varchar,
  	"version_case_study_page_sources_meta_ads" varchar,
  	"version_case_study_page_sources_crm" varchar,
  	"version_case_study_page_sources_client" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "ui_texts_cases_locales" ADD CONSTRAINT "ui_texts_cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_cases_v_locales" ADD CONSTRAINT "_ui_texts_cases_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "ui_texts_cases__status_idx" ON "ui_texts_cases" USING btree ("_status");
  CREATE UNIQUE INDEX "ui_texts_cases_locales_locale_parent_id_unique" ON "ui_texts_cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_texts_cases_locales_parent_id_idx" ON "ui_texts_cases_locales" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_cases_v_version_version__status_idx" ON "_ui_texts_cases_v" USING btree ("version__status");
  CREATE INDEX "_ui_texts_cases_v_created_at_idx" ON "_ui_texts_cases_v" USING btree ("created_at");
  CREATE INDEX "_ui_texts_cases_v_updated_at_idx" ON "_ui_texts_cases_v" USING btree ("updated_at");
  CREATE INDEX "_ui_texts_cases_v_snapshot_idx" ON "_ui_texts_cases_v" USING btree ("snapshot");
  CREATE INDEX "_ui_texts_cases_v_published_locale_idx" ON "_ui_texts_cases_v" USING btree ("published_locale");
  CREATE INDEX "_ui_texts_cases_v_latest_idx" ON "_ui_texts_cases_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_ui_texts_cases_v_locales_locale_parent_id_unique" ON "_ui_texts_cases_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_ui_texts_cases_v_locales_parent_id_idx" ON "_ui_texts_cases_v_locales" USING btree ("_parent_id");
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_index_title";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_index_lead";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_empty";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_client";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_context";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_objectives";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_strategy";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_methodology";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_services";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_results";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_indicator";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_before";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_after";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_change";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_period";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_source";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_gallery";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_videos";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_testimonial";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_unverified";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_pending";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_illustration";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_cta_title";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_cta_text";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_gsc";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_ga4";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_gbp";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_google_ads";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_meta_ads";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_crm";
  ALTER TABLE "ui_texts_resources_locales" DROP COLUMN "case_study_page_sources_client";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_index_title";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_index_lead";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_empty";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_client";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_context";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_objectives";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_strategy";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_methodology";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_services";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_results";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_indicator";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_before";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_after";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_change";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_period";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_source";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_gallery";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_videos";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_testimonial";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_unverified";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_pending";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_illustration";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_cta_title";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_cta_text";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_gsc";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_ga4";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_gbp";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_google_ads";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_meta_ads";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_crm";
  ALTER TABLE "_ui_texts_resources_v_locales" DROP COLUMN "version_case_study_page_sources_client";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "ui_texts_cases" CASCADE;
  DROP TABLE "ui_texts_cases_locales" CASCADE;
  DROP TABLE "_ui_texts_cases_v" CASCADE;
  DROP TABLE "_ui_texts_cases_v_locales" CASCADE;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_index_title" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_index_lead" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_empty" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_client" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_context" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_objectives" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_strategy" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_methodology" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_services" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_results" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_indicator" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_before" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_after" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_change" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_period" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_source" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_gallery" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_videos" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_testimonial" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_unverified" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_pending" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_illustration" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_cta_title" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_cta_text" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_gsc" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_ga4" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_gbp" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_google_ads" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_meta_ads" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_crm" varchar;
  ALTER TABLE "ui_texts_resources_locales" ADD COLUMN "case_study_page_sources_client" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_index_title" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_index_lead" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_empty" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_client" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_context" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_objectives" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_strategy" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_methodology" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_services" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_results" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_indicator" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_before" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_after" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_change" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_period" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_source" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_gallery" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_videos" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_testimonial" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_unverified" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_pending" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_illustration" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_cta_title" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_cta_text" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_gsc" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_ga4" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_gbp" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_google_ads" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_meta_ads" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_crm" varchar;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD COLUMN "version_case_study_page_sources_client" varchar;
  DROP TYPE "public"."enum_ui_texts_cases_status";
  DROP TYPE "public"."enum__ui_texts_cases_v_version_status";
  DROP TYPE "public"."enum__ui_texts_cases_v_published_locale";`)
}
