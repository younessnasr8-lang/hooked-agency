import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_ai_traffic_kind" AS ENUM('bot', 'referral');
  ALTER TYPE "public"."enum_ai_prompts_engines" ADD VALUE 'mistral';
  ALTER TYPE "public"."enum_ai_observations_engine" ADD VALUE 'mistral';
  CREATE TABLE "ai_traffic" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"day" varchar NOT NULL,
  	"kind" "enum_ai_traffic_kind" NOT NULL,
  	"agent" varchar NOT NULL,
  	"category" varchar,
  	"path" varchar NOT NULL,
  	"hits" numeric DEFAULT 0 NOT NULL
  );
  
  ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_allowed_ai_bots";
  CREATE TYPE "public"."enum_site_settings_allowed_ai_bots" AS ENUM('OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'MistralAI-Index', 'DuckAssistBot', 'Meta-WebIndexer', 'ChatGPT-User', 'Claude-User', 'Perplexity-User', 'MistralAI-User', 'Meta-ExternalFetcher', 'GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'MistralAI-Training', 'Meta-ExternalAgent', 'CCBot', 'Amazonbot');
  ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE "public"."enum_site_settings_allowed_ai_bots" USING "value"::"public"."enum_site_settings_allowed_ai_bots";
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "ai_traffic_id" integer;
  CREATE INDEX "ai_traffic_day_idx" ON "ai_traffic" USING btree ("day");
  CREATE INDEX "ai_traffic_kind_idx" ON "ai_traffic" USING btree ("kind");
  CREATE INDEX "ai_traffic_agent_idx" ON "ai_traffic" USING btree ("agent");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ai_traffic_fk" FOREIGN KEY ("ai_traffic_id") REFERENCES "public"."ai_traffic"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_ai_traffic_id_idx" ON "payload_locked_documents_rels" USING btree ("ai_traffic_id");`)
  // Stratégie GEO offensive validée par la direction le 13/12/2026 : tous les robots IA officiels autorisés
  // (recherche, à la demande, entraînement) sur les contenus publics. Les zones privées restent interdites dans robots.txt
  // et protégées par authentification. Idempotent : n'ajoute que les robots absents.
  await db.execute(sql`
  INSERT INTO "site_settings_allowed_ai_bots" ("order", "parent_id", "value")
  SELECT COALESCE((SELECT MAX(b."order") FROM "site_settings_allowed_ai_bots" b WHERE b."parent_id" = s."id"), 0) + t.ord, s."id", t.v::"public"."enum_site_settings_allowed_ai_bots"
  FROM "site_settings" s CROSS JOIN (VALUES ('OAI-SearchBot', 1), ('Claude-SearchBot', 2), ('PerplexityBot', 3), ('MistralAI-Index', 4), ('DuckAssistBot', 5), ('Meta-WebIndexer', 6), ('ChatGPT-User', 7), ('Claude-User', 8), ('Perplexity-User', 9), ('MistralAI-User', 10), ('Meta-ExternalFetcher', 11), ('GPTBot', 12), ('ClaudeBot', 13), ('Google-Extended', 14), ('Applebot-Extended', 15), ('MistralAI-Training', 16), ('Meta-ExternalAgent', 17), ('CCBot', 18), ('Amazonbot', 19)) AS t(v, ord)
  WHERE NOT EXISTS (SELECT 1 FROM "site_settings_allowed_ai_bots" b WHERE b."parent_id" = s."id" AND b."value"::text = t.v);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ai_traffic" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "ai_traffic" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_ai_traffic_fk";
  
  ALTER TABLE "ai_prompts_engines" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_ai_prompts_engines";
  CREATE TYPE "public"."enum_ai_prompts_engines" AS ENUM('chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai');
  ALTER TABLE "ai_prompts_engines" ALTER COLUMN "value" SET DATA TYPE "public"."enum_ai_prompts_engines" USING "value"::"public"."enum_ai_prompts_engines";
  ALTER TABLE "ai_observations" ALTER COLUMN "engine" SET DATA TYPE text;
  DROP TYPE "public"."enum_ai_observations_engine";
  CREATE TYPE "public"."enum_ai_observations_engine" AS ENUM('chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai', 'google-ai-mode');
  ALTER TABLE "ai_observations" ALTER COLUMN "engine" SET DATA TYPE "public"."enum_ai_observations_engine" USING "engine"::"public"."enum_ai_observations_engine";
  ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_allowed_ai_bots";
  CREATE TYPE "public"."enum_site_settings_allowed_ai_bots" AS ENUM('OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User', 'Claude-User', 'Perplexity-User', 'GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent');
  ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE "public"."enum_site_settings_allowed_ai_bots" USING "value"::"public"."enum_site_settings_allowed_ai_bots";
  DROP INDEX "payload_locked_documents_rels_ai_traffic_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "ai_traffic_id";
  DROP TYPE "public"."enum_ai_traffic_kind";`)
}
