import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_search_performance_grain" AS ENUM('query', 'page');
  CREATE TYPE "public"."enum_search_performance_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_search_performance_page_kind" AS ENUM('home', 'service', 'local', 'city', 'sector', 'page', 'post', 'case', 'other');
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'searchConsoleDaily' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'searchConsoleDaily' BEFORE 'schedulePublish';
  ALTER TABLE "search_performance" ADD COLUMN "date" timestamp(3) with time zone;
  ALTER TABLE "search_performance" ADD COLUMN "grain" "enum_search_performance_grain";
  ALTER TABLE "search_performance" ADD COLUMN "locale" "enum_search_performance_locale";
  ALTER TABLE "search_performance" ADD COLUMN "page_kind" "enum_search_performance_page_kind";
  ALTER TABLE "search_performance" ADD COLUMN "path" varchar;
  ALTER TABLE "search_performance" ADD COLUMN "service_id" integer;
  ALTER TABLE "search_performance" ADD COLUMN "city_id" integer;
  ALTER TABLE "search_performance" ADD COLUMN "doc_collection" varchar;
  ALTER TABLE "search_performance" ADD COLUMN "doc_id" numeric;
  ALTER TABLE "ui_texts_pages_locales" ADD COLUMN "city_all_services_title" varchar;
  ALTER TABLE "_ui_texts_pages_v_locales" ADD COLUMN "version_city_all_services_title" varchar;
  ALTER TABLE "search_performance" ADD CONSTRAINT "search_performance_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search_performance" ADD CONSTRAINT "search_performance_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "search_performance_date_idx" ON "search_performance" USING btree ("date");
  CREATE INDEX "search_performance_locale_idx" ON "search_performance" USING btree ("locale");
  CREATE INDEX "search_performance_path_idx" ON "search_performance" USING btree ("path");
  CREATE INDEX "search_performance_service_idx" ON "search_performance" USING btree ("service_id");
  CREATE INDEX "search_performance_city_idx" ON "search_performance" USING btree ("city_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "search_performance" DROP CONSTRAINT "search_performance_service_id_services_id_fk";
  
  ALTER TABLE "search_performance" DROP CONSTRAINT "search_performance_city_id_cities_id_fk";
  
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'crmReminders', 'indexationDaily', 'googleReviewsDaily', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'crmReminders', 'indexationDaily', 'googleReviewsDaily', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "search_performance_date_idx";
  DROP INDEX "search_performance_locale_idx";
  DROP INDEX "search_performance_path_idx";
  DROP INDEX "search_performance_service_idx";
  DROP INDEX "search_performance_city_idx";
  ALTER TABLE "search_performance" DROP COLUMN "date";
  ALTER TABLE "search_performance" DROP COLUMN "grain";
  ALTER TABLE "search_performance" DROP COLUMN "locale";
  ALTER TABLE "search_performance" DROP COLUMN "page_kind";
  ALTER TABLE "search_performance" DROP COLUMN "path";
  ALTER TABLE "search_performance" DROP COLUMN "service_id";
  ALTER TABLE "search_performance" DROP COLUMN "city_id";
  ALTER TABLE "search_performance" DROP COLUMN "doc_collection";
  ALTER TABLE "search_performance" DROP COLUMN "doc_id";
  ALTER TABLE "ui_texts_pages_locales" DROP COLUMN "city_all_services_title";
  ALTER TABLE "_ui_texts_pages_v_locales" DROP COLUMN "version_city_all_services_title";
  DROP TYPE "public"."enum_search_performance_grain";
  DROP TYPE "public"."enum_search_performance_locale";
  DROP TYPE "public"."enum_search_performance_page_kind";`)
}
