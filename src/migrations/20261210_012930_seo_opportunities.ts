import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_seo_opportunities_status" AS ENUM('proposed', 'validated', 'draft-created', 'published', 'rejected');
  CREATE TYPE "public"."enum_seo_opportunities_priority" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_seo_opportunities_kind" AS ENUM('optimize-existing', 'new-local-page', 'complete-service-page', 'sector-section', 'content-guide');
  CREATE TYPE "public"."enum_seo_opportunities_language" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_seo_opportunities_intent" AS ENUM('local-commercial', 'commercial', 'transactional', 'informational', 'navigational');
  CREATE TABLE "seo_opportunities_outline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"h2" varchar NOT NULL,
  	"h3" varchar
  );
  
  CREATE TABLE "seo_opportunities_internal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"anchor" varchar,
  	"reason" varchar,
  	"exists" boolean
  );
  
  CREATE TABLE "seo_opportunities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"status" "enum_seo_opportunities_status" DEFAULT 'proposed',
  	"priority" "enum_seo_opportunities_priority",
  	"score" numeric,
  	"local_service_draft_id" integer,
  	"computed_at" timestamp(3) with time zone,
  	"kind" "enum_seo_opportunities_kind",
  	"language" "enum_seo_opportunities_language",
  	"intent" "enum_seo_opportunities_intent",
  	"page_exists" boolean,
  	"service_id" integer,
  	"city_id" integer,
  	"sector_id" integer,
  	"primary_keyword_text" varchar,
  	"primary_volume_range" varchar,
  	"cpc_max" numeric,
  	"primary_keyword_id" integer,
  	"demand_index" numeric,
  	"keyword_count" numeric,
  	"measured_count" numeric,
  	"secondary_text" varchar,
  	"cannibalisation" varchar,
  	"recommended_url" varchar,
  	"seo_title" varchar,
  	"meta_description" varchar,
  	"h1" varchar,
  	"geo_prompts" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_opportunities_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"keywords_id" integer
  );
  
  ALTER TABLE "local_services" ADD COLUMN "editorial_brief" varchar;
  ALTER TABLE "_local_services_v" ADD COLUMN "version_editorial_brief" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "seo_opportunities_id" integer;
  ALTER TABLE "seo_opportunities_outline" ADD CONSTRAINT "seo_opportunities_outline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_opportunities_internal_links" ADD CONSTRAINT "seo_opportunities_internal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_opportunities" ADD CONSTRAINT "seo_opportunities_local_service_draft_id_local_services_id_fk" FOREIGN KEY ("local_service_draft_id") REFERENCES "public"."local_services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_opportunities" ADD CONSTRAINT "seo_opportunities_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_opportunities" ADD CONSTRAINT "seo_opportunities_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_opportunities" ADD CONSTRAINT "seo_opportunities_sector_id_sectors_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."sectors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_opportunities" ADD CONSTRAINT "seo_opportunities_primary_keyword_id_keywords_id_fk" FOREIGN KEY ("primary_keyword_id") REFERENCES "public"."keywords"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_opportunities_rels" ADD CONSTRAINT "seo_opportunities_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."seo_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_opportunities_rels" ADD CONSTRAINT "seo_opportunities_rels_keywords_fk" FOREIGN KEY ("keywords_id") REFERENCES "public"."keywords"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "seo_opportunities_outline_order_idx" ON "seo_opportunities_outline" USING btree ("_order");
  CREATE INDEX "seo_opportunities_outline_parent_id_idx" ON "seo_opportunities_outline" USING btree ("_parent_id");
  CREATE INDEX "seo_opportunities_internal_links_order_idx" ON "seo_opportunities_internal_links" USING btree ("_order");
  CREATE INDEX "seo_opportunities_internal_links_parent_id_idx" ON "seo_opportunities_internal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "seo_opportunities_key_idx" ON "seo_opportunities" USING btree ("key");
  CREATE INDEX "seo_opportunities_status_idx" ON "seo_opportunities" USING btree ("status");
  CREATE INDEX "seo_opportunities_local_service_draft_idx" ON "seo_opportunities" USING btree ("local_service_draft_id");
  CREATE INDEX "seo_opportunities_service_idx" ON "seo_opportunities" USING btree ("service_id");
  CREATE INDEX "seo_opportunities_city_idx" ON "seo_opportunities" USING btree ("city_id");
  CREATE INDEX "seo_opportunities_sector_idx" ON "seo_opportunities" USING btree ("sector_id");
  CREATE INDEX "seo_opportunities_primary_keyword_idx" ON "seo_opportunities" USING btree ("primary_keyword_id");
  CREATE INDEX "seo_opportunities_updated_at_idx" ON "seo_opportunities" USING btree ("updated_at");
  CREATE INDEX "seo_opportunities_created_at_idx" ON "seo_opportunities" USING btree ("created_at");
  CREATE INDEX "seo_opportunities_rels_order_idx" ON "seo_opportunities_rels" USING btree ("order");
  CREATE INDEX "seo_opportunities_rels_parent_idx" ON "seo_opportunities_rels" USING btree ("parent_id");
  CREATE INDEX "seo_opportunities_rels_path_idx" ON "seo_opportunities_rels" USING btree ("path");
  CREATE INDEX "seo_opportunities_rels_keywords_id_idx" ON "seo_opportunities_rels" USING btree ("keywords_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_opportunities_fk" FOREIGN KEY ("seo_opportunities_id") REFERENCES "public"."seo_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_seo_opportunities_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_opportunities_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "seo_opportunities_outline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "seo_opportunities_internal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "seo_opportunities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "seo_opportunities_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "seo_opportunities_outline" CASCADE;
  DROP TABLE "seo_opportunities_internal_links" CASCADE;
  DROP TABLE "seo_opportunities" CASCADE;
  DROP TABLE "seo_opportunities_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_seo_opportunities_fk";
  
  DROP INDEX "payload_locked_documents_rels_seo_opportunities_id_idx";
  ALTER TABLE "local_services" DROP COLUMN "editorial_brief";
  ALTER TABLE "_local_services_v" DROP COLUMN "version_editorial_brief";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "seo_opportunities_id";
  DROP TYPE "public"."enum_seo_opportunities_status";
  DROP TYPE "public"."enum_seo_opportunities_priority";
  DROP TYPE "public"."enum_seo_opportunities_kind";
  DROP TYPE "public"."enum_seo_opportunities_language";
  DROP TYPE "public"."enum_seo_opportunities_intent";`)
}
