import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_competitors_kind" AS ENUM('agency', 'freelance', 'directory', 'media', 'other');
  CREATE TYPE "public"."enum_competitor_observations_channel" AS ENUM('google-organic', 'google-maps', 'google-ads', 'llm', 'web', 'backlinks');
  CREATE TYPE "public"."enum_competitor_observations_method" AS ENUM('manual-ui', 'api', 'web-search', 'client-provided');
  CREATE TYPE "public"."enum_competitor_observations_language" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_ai_prompts_intent_type" AS ENUM('best', 'top', 'recommended', 'pricing', 'comparison', 'business-solution', 'sector');
  ALTER TYPE "public"."enum_seo_opportunities_kind" ADD VALUE 'strategic';
  CREATE TABLE "local_services_local_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "local_services_local_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "local_services_local_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "local_services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "_local_services_v_version_local_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_local_services_v_version_local_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_local_services_v_version_local_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_local_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "competitors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"domain" varchar,
  	"kind" "enum_competitors_kind" DEFAULT 'agency',
  	"domain_rating" numeric,
  	"domain_rating_at" timestamp(3) with time zone,
  	"observation_count" numeric,
  	"last_seen_at" timestamp(3) with time zone,
  	"strengths" varchar,
  	"content_gaps" varchar,
  	"differentiation" varchar,
  	"actions" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "competitors_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cities_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "competitor_observations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"query" varchar NOT NULL,
  	"channel" "enum_competitor_observations_channel" NOT NULL,
  	"method" "enum_competitor_observations_method" NOT NULL,
  	"engine" varchar,
  	"competitor_id" integer,
  	"position" numeric,
  	"hooked_position" numeric,
  	"language" "enum_competitor_observations_language",
  	"observed_at" timestamp(3) with time zone NOT NULL,
  	"city_id" integer,
  	"service_id" integer,
  	"url" varchar,
  	"evidence" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "competitor_observations_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "local_services_locales" ADD COLUMN "about_hooked" varchar;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_about_hooked" varchar;
  ALTER TABLE "seo_opportunities" ADD COLUMN "coverage_score" numeric;
  ALTER TABLE "seo_opportunities" ADD COLUMN "audited_at" timestamp(3) with time zone;
  ALTER TABLE "seo_opportunities" ADD COLUMN "optimization_draft" boolean;
  ALTER TABLE "seo_opportunities" ADD COLUMN "on_page_audit" varchar;
  ALTER TABLE "seo_opportunities" ADD COLUMN "strategic_rationale" varchar;
  ALTER TABLE "ai_prompts" ADD COLUMN "intent_type" "enum_ai_prompts_intent_type";
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "competitors_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "competitor_observations_id" integer;
  ALTER TABLE "local_services_local_sectors" ADD CONSTRAINT "local_services_local_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "local_services_local_problems" ADD CONSTRAINT "local_services_local_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "local_services_local_solutions" ADD CONSTRAINT "local_services_local_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "local_services_rels" ADD CONSTRAINT "local_services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "local_services_rels" ADD CONSTRAINT "local_services_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_local_services_v_version_local_sectors" ADD CONSTRAINT "_local_services_v_version_local_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_local_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_local_services_v_version_local_problems" ADD CONSTRAINT "_local_services_v_version_local_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_local_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_local_services_v_version_local_solutions" ADD CONSTRAINT "_local_services_v_version_local_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_local_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_local_services_v_rels" ADD CONSTRAINT "_local_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_local_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_local_services_v_rels" ADD CONSTRAINT "_local_services_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "competitors_rels" ADD CONSTRAINT "competitors_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."competitors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "competitors_rels" ADD CONSTRAINT "competitors_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "competitors_rels" ADD CONSTRAINT "competitors_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "competitor_observations" ADD CONSTRAINT "competitor_observations_competitor_id_competitors_id_fk" FOREIGN KEY ("competitor_id") REFERENCES "public"."competitors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "competitor_observations" ADD CONSTRAINT "competitor_observations_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "competitor_observations" ADD CONSTRAINT "competitor_observations_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "competitor_observations_texts" ADD CONSTRAINT "competitor_observations_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."competitor_observations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "local_services_local_sectors_order_idx" ON "local_services_local_sectors" USING btree ("_order");
  CREATE INDEX "local_services_local_sectors_parent_id_idx" ON "local_services_local_sectors" USING btree ("_parent_id");
  CREATE INDEX "local_services_local_sectors_locale_idx" ON "local_services_local_sectors" USING btree ("_locale");
  CREATE INDEX "local_services_local_problems_order_idx" ON "local_services_local_problems" USING btree ("_order");
  CREATE INDEX "local_services_local_problems_parent_id_idx" ON "local_services_local_problems" USING btree ("_parent_id");
  CREATE INDEX "local_services_local_problems_locale_idx" ON "local_services_local_problems" USING btree ("_locale");
  CREATE INDEX "local_services_local_solutions_order_idx" ON "local_services_local_solutions" USING btree ("_order");
  CREATE INDEX "local_services_local_solutions_parent_id_idx" ON "local_services_local_solutions" USING btree ("_parent_id");
  CREATE INDEX "local_services_local_solutions_locale_idx" ON "local_services_local_solutions" USING btree ("_locale");
  CREATE INDEX "local_services_rels_order_idx" ON "local_services_rels" USING btree ("order");
  CREATE INDEX "local_services_rels_parent_idx" ON "local_services_rels" USING btree ("parent_id");
  CREATE INDEX "local_services_rels_path_idx" ON "local_services_rels" USING btree ("path");
  CREATE INDEX "local_services_rels_posts_id_idx" ON "local_services_rels" USING btree ("posts_id");
  CREATE INDEX "_local_services_v_version_local_sectors_order_idx" ON "_local_services_v_version_local_sectors" USING btree ("_order");
  CREATE INDEX "_local_services_v_version_local_sectors_parent_id_idx" ON "_local_services_v_version_local_sectors" USING btree ("_parent_id");
  CREATE INDEX "_local_services_v_version_local_sectors_locale_idx" ON "_local_services_v_version_local_sectors" USING btree ("_locale");
  CREATE INDEX "_local_services_v_version_local_problems_order_idx" ON "_local_services_v_version_local_problems" USING btree ("_order");
  CREATE INDEX "_local_services_v_version_local_problems_parent_id_idx" ON "_local_services_v_version_local_problems" USING btree ("_parent_id");
  CREATE INDEX "_local_services_v_version_local_problems_locale_idx" ON "_local_services_v_version_local_problems" USING btree ("_locale");
  CREATE INDEX "_local_services_v_version_local_solutions_order_idx" ON "_local_services_v_version_local_solutions" USING btree ("_order");
  CREATE INDEX "_local_services_v_version_local_solutions_parent_id_idx" ON "_local_services_v_version_local_solutions" USING btree ("_parent_id");
  CREATE INDEX "_local_services_v_version_local_solutions_locale_idx" ON "_local_services_v_version_local_solutions" USING btree ("_locale");
  CREATE INDEX "_local_services_v_rels_order_idx" ON "_local_services_v_rels" USING btree ("order");
  CREATE INDEX "_local_services_v_rels_parent_idx" ON "_local_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_local_services_v_rels_path_idx" ON "_local_services_v_rels" USING btree ("path");
  CREATE INDEX "_local_services_v_rels_posts_id_idx" ON "_local_services_v_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "competitors_domain_idx" ON "competitors" USING btree ("domain");
  CREATE INDEX "competitors_updated_at_idx" ON "competitors" USING btree ("updated_at");
  CREATE INDEX "competitors_created_at_idx" ON "competitors" USING btree ("created_at");
  CREATE INDEX "competitors_rels_order_idx" ON "competitors_rels" USING btree ("order");
  CREATE INDEX "competitors_rels_parent_idx" ON "competitors_rels" USING btree ("parent_id");
  CREATE INDEX "competitors_rels_path_idx" ON "competitors_rels" USING btree ("path");
  CREATE INDEX "competitors_rels_cities_id_idx" ON "competitors_rels" USING btree ("cities_id");
  CREATE INDEX "competitors_rels_services_id_idx" ON "competitors_rels" USING btree ("services_id");
  CREATE INDEX "competitor_observations_competitor_idx" ON "competitor_observations" USING btree ("competitor_id");
  CREATE INDEX "competitor_observations_city_idx" ON "competitor_observations" USING btree ("city_id");
  CREATE INDEX "competitor_observations_service_idx" ON "competitor_observations" USING btree ("service_id");
  CREATE INDEX "competitor_observations_updated_at_idx" ON "competitor_observations" USING btree ("updated_at");
  CREATE INDEX "competitor_observations_created_at_idx" ON "competitor_observations" USING btree ("created_at");
  CREATE INDEX "competitor_observations_texts_order_parent" ON "competitor_observations_texts" USING btree ("order","parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_competitors_fk" FOREIGN KEY ("competitors_id") REFERENCES "public"."competitors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_competitor_observations_fk" FOREIGN KEY ("competitor_observations_id") REFERENCES "public"."competitor_observations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "ai_prompts_intent_type_idx" ON "ai_prompts" USING btree ("intent_type");
  CREATE INDEX "payload_locked_documents_rels_competitors_id_idx" ON "payload_locked_documents_rels" USING btree ("competitors_id");
  CREATE INDEX "payload_locked_documents_rels_competitor_observations_id_idx" ON "payload_locked_documents_rels" USING btree ("competitor_observations_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "local_services_local_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "local_services_local_problems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "local_services_local_solutions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "local_services_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_local_services_v_version_local_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_local_services_v_version_local_problems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_local_services_v_version_local_solutions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_local_services_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "competitors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "competitors_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "competitor_observations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "competitor_observations_texts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "local_services_local_sectors" CASCADE;
  DROP TABLE "local_services_local_problems" CASCADE;
  DROP TABLE "local_services_local_solutions" CASCADE;
  DROP TABLE "local_services_rels" CASCADE;
  DROP TABLE "_local_services_v_version_local_sectors" CASCADE;
  DROP TABLE "_local_services_v_version_local_problems" CASCADE;
  DROP TABLE "_local_services_v_version_local_solutions" CASCADE;
  DROP TABLE "_local_services_v_rels" CASCADE;
  DROP TABLE "competitors" CASCADE;
  DROP TABLE "competitors_rels" CASCADE;
  DROP TABLE "competitor_observations" CASCADE;
  DROP TABLE "competitor_observations_texts" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_competitors_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_competitor_observations_fk";
  
  ALTER TABLE "seo_opportunities" ALTER COLUMN "kind" SET DATA TYPE text;
  DROP TYPE "public"."enum_seo_opportunities_kind";
  CREATE TYPE "public"."enum_seo_opportunities_kind" AS ENUM('optimize-existing', 'new-local-page', 'complete-service-page', 'sector-section', 'content-guide');
  ALTER TABLE "seo_opportunities" ALTER COLUMN "kind" SET DATA TYPE "public"."enum_seo_opportunities_kind" USING "kind"::"public"."enum_seo_opportunities_kind";
  DROP INDEX "ai_prompts_intent_type_idx";
  DROP INDEX "payload_locked_documents_rels_competitors_id_idx";
  DROP INDEX "payload_locked_documents_rels_competitor_observations_id_idx";
  ALTER TABLE "local_services_locales" DROP COLUMN "about_hooked";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_about_hooked";
  ALTER TABLE "seo_opportunities" DROP COLUMN "coverage_score";
  ALTER TABLE "seo_opportunities" DROP COLUMN "audited_at";
  ALTER TABLE "seo_opportunities" DROP COLUMN "optimization_draft";
  ALTER TABLE "seo_opportunities" DROP COLUMN "on_page_audit";
  ALTER TABLE "seo_opportunities" DROP COLUMN "strategic_rationale";
  ALTER TABLE "ai_prompts" DROP COLUMN "intent_type";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "competitors_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "competitor_observations_id";
  DROP TYPE "public"."enum_competitors_kind";
  DROP TYPE "public"."enum_competitor_observations_channel";
  DROP TYPE "public"."enum_competitor_observations_method";
  DROP TYPE "public"."enum_competitor_observations_language";
  DROP TYPE "public"."enum_ai_prompts_intent_type";`)
}
