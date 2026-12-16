import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_reviews_reply_status" AS ENUM('none', 'published', 'failed');
  CREATE TYPE "public"."enum_reviews_source" AS ENUM('manual', 'google-api');
  CREATE TYPE "public"."enum_google_business_status" AS ENUM('disconnected', 'connected', 'reauth-required', 'error');
  CREATE TYPE "public"."enum_google_business_last_sync_status" AS ENUM('ok', 'error', 'skipped');
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'googleReviewsDaily' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'googleReviewsDaily' BEFORE 'schedulePublish';
  CREATE TABLE "google_business" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_google_business_status" DEFAULT 'disconnected',
  	"connected_at" timestamp(3) with time zone,
  	"connected_by_id" integer,
  	"account_id" varchar,
  	"location_id" varchar,
  	"location_title" varchar,
  	"maps_uri" varchar,
  	"granted_scopes" varchar,
  	"refresh_token_enc" varchar,
  	"token_updated_at" timestamp(3) with time zone,
  	"average_rating" numeric,
  	"total_review_count" numeric,
  	"rating_fetched_at" timestamp(3) with time zone,
  	"last_sync_at" timestamp(3) with time zone,
  	"last_success_at" timestamp(3) with time zone,
  	"last_sync_status" "enum_google_business_last_sync_status",
  	"last_sync_message" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "reviews" ADD COLUMN "reply_draft" varchar;
  ALTER TABLE "reviews" ADD COLUMN "reply_status" "enum_reviews_reply_status" DEFAULT 'none';
  ALTER TABLE "reviews" ADD COLUMN "reply_error" varchar;
  ALTER TABLE "reviews" ADD COLUMN "reply_approved_by_id" integer;
  ALTER TABLE "reviews" ADD COLUMN "featured" boolean DEFAULT false;
  ALTER TABLE "reviews" ADD COLUMN "source" "enum_reviews_source" DEFAULT 'manual';
  ALTER TABLE "reviews" ADD COLUMN "google_review_id" varchar;
  ALTER TABLE "reviews" ADD COLUMN "google_review_name" varchar;
  ALTER TABLE "reviews" ADD COLUMN "google_updated_at" timestamp(3) with time zone;
  ALTER TABLE "reviews" ADD COLUMN "synced_at" timestamp(3) with time zone;
  ALTER TABLE "reviews_rels" ADD COLUMN "sectors_id" integer;
  ALTER TABLE "reviews_rels" ADD COLUMN "case_studies_id" integer;
  ALTER TABLE "google_business" ADD CONSTRAINT "google_business_connected_by_id_users_id_fk" FOREIGN KEY ("connected_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "google_business_connected_by_idx" ON "google_business" USING btree ("connected_by_id");
  ALTER TABLE "reviews" ADD CONSTRAINT "reviews_reply_approved_by_id_users_id_fk" FOREIGN KEY ("reply_approved_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "reviews_reply_approved_by_idx" ON "reviews" USING btree ("reply_approved_by_id");
  CREATE INDEX "reviews_source_idx" ON "reviews" USING btree ("source");
  CREATE UNIQUE INDEX "reviews_google_review_id_idx" ON "reviews" USING btree ("google_review_id");
  CREATE INDEX "reviews_synced_at_idx" ON "reviews" USING btree ("synced_at");
  CREATE INDEX "reviews_rels_sectors_id_idx" ON "reviews_rels" USING btree ("sectors_id");
  CREATE INDEX "reviews_rels_case_studies_id_idx" ON "reviews_rels" USING btree ("case_studies_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "google_business" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "google_business" CASCADE;
  ALTER TABLE "reviews" DROP CONSTRAINT "reviews_reply_approved_by_id_users_id_fk";
  
  ALTER TABLE "reviews_rels" DROP CONSTRAINT "reviews_rels_sectors_fk";
  
  ALTER TABLE "reviews_rels" DROP CONSTRAINT "reviews_rels_case_studies_fk";
  
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'crmReminders', 'indexationDaily', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'crmReminders', 'indexationDaily', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "reviews_reply_approved_by_idx";
  DROP INDEX "reviews_source_idx";
  DROP INDEX "reviews_google_review_id_idx";
  DROP INDEX "reviews_synced_at_idx";
  DROP INDEX "reviews_rels_sectors_id_idx";
  DROP INDEX "reviews_rels_case_studies_id_idx";
  ALTER TABLE "reviews" DROP COLUMN "reply_draft";
  ALTER TABLE "reviews" DROP COLUMN "reply_status";
  ALTER TABLE "reviews" DROP COLUMN "reply_error";
  ALTER TABLE "reviews" DROP COLUMN "reply_approved_by_id";
  ALTER TABLE "reviews" DROP COLUMN "featured";
  ALTER TABLE "reviews" DROP COLUMN "source";
  ALTER TABLE "reviews" DROP COLUMN "google_review_id";
  ALTER TABLE "reviews" DROP COLUMN "google_review_name";
  ALTER TABLE "reviews" DROP COLUMN "google_updated_at";
  ALTER TABLE "reviews" DROP COLUMN "synced_at";
  ALTER TABLE "reviews_rels" DROP COLUMN "sectors_id";
  ALTER TABLE "reviews_rels" DROP COLUMN "case_studies_id";
  DROP TYPE "public"."enum_reviews_reply_status";
  DROP TYPE "public"."enum_reviews_source";
  DROP TYPE "public"."enum_google_business_status";
  DROP TYPE "public"."enum_google_business_last_sync_status";`)
}
