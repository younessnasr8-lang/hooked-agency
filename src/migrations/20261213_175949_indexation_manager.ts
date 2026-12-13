import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_index_urls_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_index_urls_google_status" AS ENUM('pending', 'indexed', 'discovered', 'crawled', 'not-indexed', 'error');
  CREATE TYPE "public"."enum_index_urls_manual_status" AS ENUM('none', 'todo', 'done');
  CREATE TYPE "public"."enum_index_submissions_engine" AS ENUM('indexnow', 'google-sitemap', 'google-inspection', 'google-manual', 'bing', 'run');
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'indexationDaily' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'indexationDaily' BEFORE 'schedulePublish';
  CREATE TABLE "index_urls" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"path" varchar,
  	"locale" "enum_index_urls_locale",
  	"section" varchar,
  	"active" boolean DEFAULT true,
  	"sitemap_lastmod" varchar,
  	"content_hash" varchar,
  	"first_seen_at" timestamp(3) with time zone,
  	"last_changed_at" timestamp(3) with time zone,
  	"removed_at" timestamp(3) with time zone,
  	"http_status" numeric,
  	"checked_at" timestamp(3) with time zone,
  	"title" varchar,
  	"title_length" numeric,
  	"description_length" numeric,
  	"h1_count" numeric,
  	"words" numeric,
  	"canonical" varchar,
  	"internal_links_in" numeric,
  	"in_llms" boolean,
  	"tech_issues" jsonb,
  	"blocking_issues" numeric DEFAULT 0,
  	"google_status" "enum_index_urls_google_status" DEFAULT 'pending',
  	"google_verdict" varchar,
  	"google_coverage" varchar,
  	"google_indexing_state" varchar,
  	"google_page_fetch_state" varchar,
  	"google_robots_txt_state" varchar,
  	"google_canonical" varchar,
  	"google_last_crawl" timestamp(3) with time zone,
  	"inspected_at" timestamp(3) with time zone,
  	"next_inspection_at" timestamp(3) with time zone,
  	"inspection_error" varchar,
  	"indexed_confirmed_at" timestamp(3) with time zone,
  	"diagnosis" varchar,
  	"index_now_at" timestamp(3) with time zone,
  	"index_now_status" varchar,
  	"index_now_hash" varchar,
  	"manual_status" "enum_index_urls_manual_status" DEFAULT 'none',
  	"manual_priority" numeric DEFAULT 0,
  	"manual_done_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "index_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"engine" "enum_index_submissions_engine" NOT NULL,
  	"action" varchar,
  	"url_count" numeric DEFAULT 0,
  	"sample" varchar,
  	"http_status" numeric,
  	"ok" boolean DEFAULT true,
  	"simulated" boolean DEFAULT false,
  	"message" varchar,
  	"summary" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "index_urls_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "index_submissions_id" integer;
  CREATE UNIQUE INDEX "index_urls_url_idx" ON "index_urls" USING btree ("url");
  CREATE INDEX "index_urls_locale_idx" ON "index_urls" USING btree ("locale");
  CREATE INDEX "index_urls_section_idx" ON "index_urls" USING btree ("section");
  CREATE INDEX "index_urls_active_idx" ON "index_urls" USING btree ("active");
  CREATE INDEX "index_urls_blocking_issues_idx" ON "index_urls" USING btree ("blocking_issues");
  CREATE INDEX "index_urls_google_status_idx" ON "index_urls" USING btree ("google_status");
  CREATE INDEX "index_urls_next_inspection_at_idx" ON "index_urls" USING btree ("next_inspection_at");
  CREATE INDEX "index_urls_manual_status_idx" ON "index_urls" USING btree ("manual_status");
  CREATE INDEX "index_urls_manual_priority_idx" ON "index_urls" USING btree ("manual_priority");
  CREATE INDEX "index_urls_updated_at_idx" ON "index_urls" USING btree ("updated_at");
  CREATE INDEX "index_urls_created_at_idx" ON "index_urls" USING btree ("created_at");
  CREATE INDEX "index_submissions_engine_idx" ON "index_submissions" USING btree ("engine");
  CREATE INDEX "index_submissions_simulated_idx" ON "index_submissions" USING btree ("simulated");
  CREATE INDEX "index_submissions_updated_at_idx" ON "index_submissions" USING btree ("updated_at");
  CREATE INDEX "index_submissions_created_at_idx" ON "index_submissions" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_index_urls_fk" FOREIGN KEY ("index_urls_id") REFERENCES "public"."index_urls"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_index_submissions_fk" FOREIGN KEY ("index_submissions_id") REFERENCES "public"."index_submissions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_index_urls_id_idx" ON "payload_locked_documents_rels" USING btree ("index_urls_id");
  CREATE INDEX "payload_locked_documents_rels_index_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("index_submissions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "index_urls" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "index_submissions" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "index_urls" CASCADE;
  DROP TABLE "index_submissions" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_index_urls_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_index_submissions_fk";
  
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'crmReminders', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'crmReminders', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "payload_locked_documents_rels_index_urls_id_idx";
  DROP INDEX "payload_locked_documents_rels_index_submissions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "index_urls_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "index_submissions_id";
  DROP TYPE "public"."enum_index_urls_locale";
  DROP TYPE "public"."enum_index_urls_google_status";
  DROP TYPE "public"."enum_index_urls_manual_status";
  DROP TYPE "public"."enum_index_submissions_engine";`)
}
