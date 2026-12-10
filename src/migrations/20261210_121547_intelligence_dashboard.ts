import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_search_performance_source" AS ENUM('gsc', 'bing');
  CREATE TYPE "public"."enum_search_performance_method" AS ENUM('csv', 'api');
  CREATE TYPE "public"."enum_performance_audits_strategy" AS ENUM('mobile', 'desktop');
  CREATE TYPE "public"."enum_integration_runs_status" AS ENUM('ok', 'error', 'skipped');
  ALTER TYPE "public"."enum_ai_observations_engine" ADD VALUE 'google-ai-mode';
  CREATE TABLE "search_performance" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum_search_performance_source" NOT NULL,
  	"method" "enum_search_performance_method" DEFAULT 'csv' NOT NULL,
  	"period_start" timestamp(3) with time zone,
  	"period_end" timestamp(3) with time zone,
  	"query" varchar,
  	"page" varchar,
  	"clicks" numeric,
  	"impressions" numeric,
  	"ctr" numeric,
  	"position" numeric,
  	"country" varchar,
  	"device" varchar,
  	"batch" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "performance_audits" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"strategy" "enum_performance_audits_strategy",
  	"score" numeric,
  	"lcp_ms" numeric,
  	"cls" numeric,
  	"tbt_ms" numeric,
  	"inp_ms" numeric,
  	"field_lcp_ms" numeric,
  	"passes" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "integration_runs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"integration" varchar NOT NULL,
  	"status" "enum_integration_runs_status" NOT NULL,
  	"imported" numeric DEFAULT 0,
  	"cost_usd" numeric DEFAULT 0,
  	"message" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "ai_observations" ADD COLUMN "model" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "search_performance_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "performance_audits_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "integration_runs_id" integer;
  CREATE INDEX "search_performance_query_idx" ON "search_performance" USING btree ("query");
  CREATE INDEX "search_performance_page_idx" ON "search_performance" USING btree ("page");
  CREATE INDEX "search_performance_batch_idx" ON "search_performance" USING btree ("batch");
  CREATE INDEX "search_performance_updated_at_idx" ON "search_performance" USING btree ("updated_at");
  CREATE INDEX "search_performance_created_at_idx" ON "search_performance" USING btree ("created_at");
  CREATE INDEX "performance_audits_updated_at_idx" ON "performance_audits" USING btree ("updated_at");
  CREATE INDEX "performance_audits_created_at_idx" ON "performance_audits" USING btree ("created_at");
  CREATE INDEX "integration_runs_integration_idx" ON "integration_runs" USING btree ("integration");
  CREATE INDEX "integration_runs_updated_at_idx" ON "integration_runs" USING btree ("updated_at");
  CREATE INDEX "integration_runs_created_at_idx" ON "integration_runs" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_performance_fk" FOREIGN KEY ("search_performance_id") REFERENCES "public"."search_performance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_performance_audits_fk" FOREIGN KEY ("performance_audits_id") REFERENCES "public"."performance_audits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_integration_runs_fk" FOREIGN KEY ("integration_runs_id") REFERENCES "public"."integration_runs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_search_performance_id_idx" ON "payload_locked_documents_rels" USING btree ("search_performance_id");
  CREATE INDEX "payload_locked_documents_rels_performance_audits_id_idx" ON "payload_locked_documents_rels" USING btree ("performance_audits_id");
  CREATE INDEX "payload_locked_documents_rels_integration_runs_id_idx" ON "payload_locked_documents_rels" USING btree ("integration_runs_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "search_performance" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "performance_audits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "integration_runs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "search_performance" CASCADE;
  DROP TABLE "performance_audits" CASCADE;
  DROP TABLE "integration_runs" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_search_performance_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_performance_audits_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_integration_runs_fk";
  
  ALTER TABLE "ai_observations" ALTER COLUMN "engine" SET DATA TYPE text;
  DROP TYPE "public"."enum_ai_observations_engine";
  CREATE TYPE "public"."enum_ai_observations_engine" AS ENUM('chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai');
  ALTER TABLE "ai_observations" ALTER COLUMN "engine" SET DATA TYPE "public"."enum_ai_observations_engine" USING "engine"::"public"."enum_ai_observations_engine";
  DROP INDEX "payload_locked_documents_rels_search_performance_id_idx";
  DROP INDEX "payload_locked_documents_rels_performance_audits_id_idx";
  DROP INDEX "payload_locked_documents_rels_integration_runs_id_idx";
  ALTER TABLE "ai_observations" DROP COLUMN "model";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "search_performance_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "performance_audits_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "integration_runs_id";
  DROP TYPE "public"."enum_search_performance_source";
  DROP TYPE "public"."enum_search_performance_method";
  DROP TYPE "public"."enum_performance_audits_strategy";
  DROP TYPE "public"."enum_integration_runs_status";`)
}
