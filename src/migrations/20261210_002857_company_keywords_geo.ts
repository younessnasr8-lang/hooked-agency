import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum__services_v_version_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum_cities_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum__cities_v_version_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum_local_services_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum__local_services_v_version_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum_clients_permission" AS ENUM('to-check', 'requested', 'granted', 'refused');
  CREATE TYPE "public"."enum_media_category" AS ENUM('office', 'team', 'work', 'shooting', 'clients', 'sectors', 'city', 'logos', 'video', 'other');
  CREATE TYPE "public"."enum_media_rights" AS ENUM('own', 'client', 'licensed', 'to-check');
  CREATE TYPE "public"."enum_keywords_keyword_type" AS ENUM('primary', 'secondary', 'long-tail', 'question', 'price', 'comparison', 'sector');
  CREATE TYPE "public"."enum_keywords_data_status" AS ENUM('to-analyze', 'measured');
  CREATE TYPE "public"."enum_keywords_language" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_keywords_intent" AS ENUM('local-commercial', 'commercial', 'transactional', 'informational', 'navigational');
  CREATE TYPE "public"."enum_keywords_priority" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_keywords_mapping" AS ENUM('mapped', 'missing-page', 'unmapped');
  CREATE TYPE "public"."enum_keywords_source" AS ENUM('keyword-planner', 'ahrefs', 'semrush', 'keyword-tool', 'search-console', 'google-trends', 'google-autocomplete', 'bing-webmaster', 'generator', 'manual', 'other');
  CREATE TYPE "public"."enum_ai_prompts_engines" AS ENUM('chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai');
  CREATE TYPE "public"."enum_ai_prompts_language" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_ai_prompts_origin" AS ENUM('suggested', 'observed');
  CREATE TYPE "public"."enum_ai_observations_engine" AS ENUM('chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai');
  CREATE TYPE "public"."enum_ai_observations_method" AS ENUM('manual-ui', 'api');
  CREATE TABLE "clients_locales" (
  	"collaboration" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "clients_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "media_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cities_id" integer,
  	"services_id" integer,
  	"sectors_id" integer
  );
  
  CREATE TABLE "keywords" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"keyword" varchar NOT NULL,
  	"keyword_type" "enum_keywords_keyword_type",
  	"data_status" "enum_keywords_data_status" DEFAULT 'to-analyze',
  	"language" "enum_keywords_language" DEFAULT 'fr' NOT NULL,
  	"country" varchar DEFAULT 'MA',
  	"service_id" integer,
  	"sub_service" varchar,
  	"city_id" integer,
  	"data_location" varchar,
  	"sector_id" integer,
  	"cluster" varchar,
  	"intent" "enum_keywords_intent",
  	"volume" numeric,
  	"difficulty" numeric,
  	"cpc" numeric,
  	"ad_competition" varchar,
  	"position" numeric,
  	"priority" "enum_keywords_priority" DEFAULT '2',
  	"target_url" varchar,
  	"mapping" "enum_keywords_mapping" DEFAULT 'unmapped',
  	"source" "enum_keywords_source" DEFAULT 'manual' NOT NULL,
  	"collected_at" timestamp(3) with time zone,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "keywords_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "ai_prompts_engines" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_ai_prompts_engines",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "ai_prompts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prompt" varchar NOT NULL,
  	"language" "enum_ai_prompts_language" DEFAULT 'fr' NOT NULL,
  	"city_id" integer,
  	"service_id" integer,
  	"sector_id" integer,
  	"origin" "enum_ai_prompts_origin" DEFAULT 'suggested' NOT NULL,
  	"evidence" varchar,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "ai_observations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prompt_id" integer NOT NULL,
  	"engine" "enum_ai_observations_engine" NOT NULL,
  	"observed_at" timestamp(3) with time zone NOT NULL,
  	"method" "enum_ai_observations_method" DEFAULT 'manual-ui' NOT NULL,
  	"summary" varchar,
  	"response" varchar,
  	"hooked_mentioned" boolean,
  	"hooked_cited" boolean,
  	"rank" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "ai_observations_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "services_locales" ADD COLUMN "review" "enum_services_review" DEFAULT 'draft';
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_review" "enum__services_v_version_review" DEFAULT 'draft';
  ALTER TABLE "cities_locales" ADD COLUMN "review" "enum_cities_review" DEFAULT 'draft';
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_review" "enum__cities_v_version_review" DEFAULT 'draft';
  ALTER TABLE "local_services_locales" ADD COLUMN "review" "enum_local_services_review" DEFAULT 'draft';
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_review" "enum__local_services_v_version_review" DEFAULT 'draft';
  ALTER TABLE "clients" ADD COLUMN "permission" "enum_clients_permission" DEFAULT 'to-check';
  ALTER TABLE "clients" ADD COLUMN "sector_id" integer;
  ALTER TABLE "experts" ADD COLUMN "order" numeric DEFAULT 100;
  ALTER TABLE "media" ADD COLUMN "category" "enum_media_category";
  ALTER TABLE "media" ADD COLUMN "rights" "enum_media_rights" DEFAULT 'own';
  ALTER TABLE "media" ADD COLUMN "rights_expire_at" timestamp(3) with time zone;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "keywords_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "ai_prompts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "ai_observations_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "share_capital" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "rc" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "ice" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "current_website" varchar DEFAULT 'https://hookeddigital.net';
  ALTER TABLE "clients_locales" ADD CONSTRAINT "clients_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients_rels" ADD CONSTRAINT "clients_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients_rels" ADD CONSTRAINT "clients_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "keywords" ADD CONSTRAINT "keywords_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "keywords" ADD CONSTRAINT "keywords_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "keywords" ADD CONSTRAINT "keywords_sector_id_sectors_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."sectors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "keywords_texts" ADD CONSTRAINT "keywords_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."keywords"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_prompts_engines" ADD CONSTRAINT "ai_prompts_engines_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ai_prompts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_prompts" ADD CONSTRAINT "ai_prompts_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ai_prompts" ADD CONSTRAINT "ai_prompts_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ai_prompts" ADD CONSTRAINT "ai_prompts_sector_id_sectors_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."sectors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ai_observations" ADD CONSTRAINT "ai_observations_prompt_id_ai_prompts_id_fk" FOREIGN KEY ("prompt_id") REFERENCES "public"."ai_prompts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ai_observations_texts" ADD CONSTRAINT "ai_observations_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ai_observations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "clients_locales_locale_parent_id_unique" ON "clients_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "clients_locales_parent_id_idx" ON "clients_locales" USING btree ("_parent_id");
  CREATE INDEX "clients_rels_order_idx" ON "clients_rels" USING btree ("order");
  CREATE INDEX "clients_rels_parent_idx" ON "clients_rels" USING btree ("parent_id");
  CREATE INDEX "clients_rels_path_idx" ON "clients_rels" USING btree ("path");
  CREATE INDEX "clients_rels_services_id_idx" ON "clients_rels" USING btree ("services_id");
  CREATE INDEX "media_rels_order_idx" ON "media_rels" USING btree ("order");
  CREATE INDEX "media_rels_parent_idx" ON "media_rels" USING btree ("parent_id");
  CREATE INDEX "media_rels_path_idx" ON "media_rels" USING btree ("path");
  CREATE INDEX "media_rels_cities_id_idx" ON "media_rels" USING btree ("cities_id");
  CREATE INDEX "media_rels_services_id_idx" ON "media_rels" USING btree ("services_id");
  CREATE INDEX "media_rels_sectors_id_idx" ON "media_rels" USING btree ("sectors_id");
  CREATE INDEX "keywords_keyword_idx" ON "keywords" USING btree ("keyword");
  CREATE INDEX "keywords_service_idx" ON "keywords" USING btree ("service_id");
  CREATE INDEX "keywords_city_idx" ON "keywords" USING btree ("city_id");
  CREATE INDEX "keywords_sector_idx" ON "keywords" USING btree ("sector_id");
  CREATE INDEX "keywords_cluster_idx" ON "keywords" USING btree ("cluster");
  CREATE INDEX "keywords_updated_at_idx" ON "keywords" USING btree ("updated_at");
  CREATE INDEX "keywords_created_at_idx" ON "keywords" USING btree ("created_at");
  CREATE INDEX "keywords_texts_order_parent" ON "keywords_texts" USING btree ("order","parent_id");
  CREATE INDEX "ai_prompts_engines_order_idx" ON "ai_prompts_engines" USING btree ("order");
  CREATE INDEX "ai_prompts_engines_parent_idx" ON "ai_prompts_engines" USING btree ("parent_id");
  CREATE INDEX "ai_prompts_city_idx" ON "ai_prompts" USING btree ("city_id");
  CREATE INDEX "ai_prompts_service_idx" ON "ai_prompts" USING btree ("service_id");
  CREATE INDEX "ai_prompts_sector_idx" ON "ai_prompts" USING btree ("sector_id");
  CREATE INDEX "ai_prompts_updated_at_idx" ON "ai_prompts" USING btree ("updated_at");
  CREATE INDEX "ai_prompts_created_at_idx" ON "ai_prompts" USING btree ("created_at");
  CREATE INDEX "ai_observations_prompt_idx" ON "ai_observations" USING btree ("prompt_id");
  CREATE INDEX "ai_observations_updated_at_idx" ON "ai_observations" USING btree ("updated_at");
  CREATE INDEX "ai_observations_created_at_idx" ON "ai_observations" USING btree ("created_at");
  CREATE INDEX "ai_observations_texts_order_parent" ON "ai_observations_texts" USING btree ("order","parent_id");
  ALTER TABLE "clients" ADD CONSTRAINT "clients_sector_id_sectors_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."sectors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_keywords_fk" FOREIGN KEY ("keywords_id") REFERENCES "public"."keywords"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ai_prompts_fk" FOREIGN KEY ("ai_prompts_id") REFERENCES "public"."ai_prompts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ai_observations_fk" FOREIGN KEY ("ai_observations_id") REFERENCES "public"."ai_observations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "clients_sector_idx" ON "clients" USING btree ("sector_id");
  CREATE INDEX "payload_locked_documents_rels_keywords_id_idx" ON "payload_locked_documents_rels" USING btree ("keywords_id");
  CREATE INDEX "payload_locked_documents_rels_ai_prompts_id_idx" ON "payload_locked_documents_rels" USING btree ("ai_prompts_id");
  CREATE INDEX "payload_locked_documents_rels_ai_observations_id_idx" ON "payload_locked_documents_rels" USING btree ("ai_observations_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clients_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "clients_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "keywords" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "keywords_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ai_prompts_engines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ai_prompts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ai_observations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ai_observations_texts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "clients_locales" CASCADE;
  DROP TABLE "clients_rels" CASCADE;
  DROP TABLE "media_rels" CASCADE;
  DROP TABLE "keywords" CASCADE;
  DROP TABLE "keywords_texts" CASCADE;
  DROP TABLE "ai_prompts_engines" CASCADE;
  DROP TABLE "ai_prompts" CASCADE;
  DROP TABLE "ai_observations" CASCADE;
  DROP TABLE "ai_observations_texts" CASCADE;
  ALTER TABLE "clients" DROP CONSTRAINT "clients_sector_id_sectors_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_keywords_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_ai_prompts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_ai_observations_fk";
  
  DROP INDEX "clients_sector_idx";
  DROP INDEX "payload_locked_documents_rels_keywords_id_idx";
  DROP INDEX "payload_locked_documents_rels_ai_prompts_id_idx";
  DROP INDEX "payload_locked_documents_rels_ai_observations_id_idx";
  ALTER TABLE "services_locales" DROP COLUMN "review";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_review";
  ALTER TABLE "cities_locales" DROP COLUMN "review";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_review";
  ALTER TABLE "local_services_locales" DROP COLUMN "review";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_review";
  ALTER TABLE "clients" DROP COLUMN "permission";
  ALTER TABLE "clients" DROP COLUMN "sector_id";
  ALTER TABLE "experts" DROP COLUMN "order";
  ALTER TABLE "media" DROP COLUMN "category";
  ALTER TABLE "media" DROP COLUMN "rights";
  ALTER TABLE "media" DROP COLUMN "rights_expire_at";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "keywords_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "ai_prompts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "ai_observations_id";
  ALTER TABLE "site_settings" DROP COLUMN "share_capital";
  ALTER TABLE "site_settings" DROP COLUMN "rc";
  ALTER TABLE "site_settings" DROP COLUMN "ice";
  ALTER TABLE "site_settings" DROP COLUMN "current_website";
  DROP TYPE "public"."enum_services_review";
  DROP TYPE "public"."enum__services_v_version_review";
  DROP TYPE "public"."enum_cities_review";
  DROP TYPE "public"."enum__cities_v_version_review";
  DROP TYPE "public"."enum_local_services_review";
  DROP TYPE "public"."enum__local_services_v_version_review";
  DROP TYPE "public"."enum_clients_permission";
  DROP TYPE "public"."enum_media_category";
  DROP TYPE "public"."enum_media_rights";
  DROP TYPE "public"."enum_keywords_keyword_type";
  DROP TYPE "public"."enum_keywords_data_status";
  DROP TYPE "public"."enum_keywords_language";
  DROP TYPE "public"."enum_keywords_intent";
  DROP TYPE "public"."enum_keywords_priority";
  DROP TYPE "public"."enum_keywords_mapping";
  DROP TYPE "public"."enum_keywords_source";
  DROP TYPE "public"."enum_ai_prompts_engines";
  DROP TYPE "public"."enum_ai_prompts_language";
  DROP TYPE "public"."enum_ai_prompts_origin";
  DROP TYPE "public"."enum_ai_observations_engine";
  DROP TYPE "public"."enum_ai_observations_method";`)
}
