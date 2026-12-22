import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_index_urls_enrich_priority" AS ENUM('p1', 'p2', 'p3', 'protect');
  CREATE TYPE "public"."enum_index_urls_enrich_status" AS ENUM('todo', 'draft', 'done');
  CREATE TABLE "pages_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_pages_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "services_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_services_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "cities_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_cities_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "sectors_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_sectors_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "local_services_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_local_services_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "case_studies_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_case_studies_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "posts_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "_posts_v_version_geo_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "services" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "cities" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "cities_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "cities_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "cities_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "cities_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_cities_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "sectors" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_sectors_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "local_services" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "local_services_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "local_services_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "local_services_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "local_services_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_local_services_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "case_studies" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "posts" ADD COLUMN "geo_notes" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "geo_summary" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "geo_geo_area" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "geo_proofs" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "geo_trust_signals" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_geo_notes" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_geo_summary" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_geo_geo_area" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_geo_proofs" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_geo_trust_signals" varchar;
  ALTER TABLE "index_urls" ADD COLUMN "enrich_priority" "enum_index_urls_enrich_priority";
  ALTER TABLE "index_urls" ADD COLUMN "enrich_score" numeric;
  ALTER TABLE "index_urls" ADD COLUMN "enrich_reasons" varchar;
  ALTER TABLE "index_urls" ADD COLUMN "enrich_facts" jsonb;
  ALTER TABLE "index_urls" ADD COLUMN "enrich_status" "enum_index_urls_enrich_status" DEFAULT 'todo';
  ALTER TABLE "pages_geo_sources" ADD CONSTRAINT "pages_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_geo_sources" ADD CONSTRAINT "_pages_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_geo_sources" ADD CONSTRAINT "services_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_geo_sources" ADD CONSTRAINT "_services_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_geo_sources" ADD CONSTRAINT "cities_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cities_v_version_geo_sources" ADD CONSTRAINT "_cities_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sectors_geo_sources" ADD CONSTRAINT "sectors_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sectors_v_version_geo_sources" ADD CONSTRAINT "_sectors_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sectors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "local_services_geo_sources" ADD CONSTRAINT "local_services_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_local_services_v_version_geo_sources" ADD CONSTRAINT "_local_services_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_local_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_geo_sources" ADD CONSTRAINT "case_studies_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_geo_sources" ADD CONSTRAINT "_case_studies_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_geo_sources" ADD CONSTRAINT "posts_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_geo_sources" ADD CONSTRAINT "_posts_v_version_geo_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_geo_sources_order_idx" ON "pages_geo_sources" USING btree ("_order");
  CREATE INDEX "pages_geo_sources_parent_id_idx" ON "pages_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_geo_sources_order_idx" ON "_pages_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_pages_v_version_geo_sources_parent_id_idx" ON "_pages_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "services_geo_sources_order_idx" ON "services_geo_sources" USING btree ("_order");
  CREATE INDEX "services_geo_sources_parent_id_idx" ON "services_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_geo_sources_order_idx" ON "_services_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_services_v_version_geo_sources_parent_id_idx" ON "_services_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "cities_geo_sources_order_idx" ON "cities_geo_sources" USING btree ("_order");
  CREATE INDEX "cities_geo_sources_parent_id_idx" ON "cities_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_cities_v_version_geo_sources_order_idx" ON "_cities_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_cities_v_version_geo_sources_parent_id_idx" ON "_cities_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "sectors_geo_sources_order_idx" ON "sectors_geo_sources" USING btree ("_order");
  CREATE INDEX "sectors_geo_sources_parent_id_idx" ON "sectors_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_sectors_v_version_geo_sources_order_idx" ON "_sectors_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_sectors_v_version_geo_sources_parent_id_idx" ON "_sectors_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "local_services_geo_sources_order_idx" ON "local_services_geo_sources" USING btree ("_order");
  CREATE INDEX "local_services_geo_sources_parent_id_idx" ON "local_services_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_local_services_v_version_geo_sources_order_idx" ON "_local_services_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_local_services_v_version_geo_sources_parent_id_idx" ON "_local_services_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "case_studies_geo_sources_order_idx" ON "case_studies_geo_sources" USING btree ("_order");
  CREATE INDEX "case_studies_geo_sources_parent_id_idx" ON "case_studies_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_geo_sources_order_idx" ON "_case_studies_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_geo_sources_parent_id_idx" ON "_case_studies_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "posts_geo_sources_order_idx" ON "posts_geo_sources" USING btree ("_order");
  CREATE INDEX "posts_geo_sources_parent_id_idx" ON "posts_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_geo_sources_order_idx" ON "_posts_v_version_geo_sources" USING btree ("_order");
  CREATE INDEX "_posts_v_version_geo_sources_parent_id_idx" ON "_posts_v_version_geo_sources" USING btree ("_parent_id");
  CREATE INDEX "index_urls_enrich_priority_idx" ON "index_urls" USING btree ("enrich_priority");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cities_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cities_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sectors_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sectors_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "local_services_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_local_services_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_geo_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_geo_sources" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_geo_sources" CASCADE;
  DROP TABLE "_pages_v_version_geo_sources" CASCADE;
  DROP TABLE "services_geo_sources" CASCADE;
  DROP TABLE "_services_v_version_geo_sources" CASCADE;
  DROP TABLE "cities_geo_sources" CASCADE;
  DROP TABLE "_cities_v_version_geo_sources" CASCADE;
  DROP TABLE "sectors_geo_sources" CASCADE;
  DROP TABLE "_sectors_v_version_geo_sources" CASCADE;
  DROP TABLE "local_services_geo_sources" CASCADE;
  DROP TABLE "_local_services_v_version_geo_sources" CASCADE;
  DROP TABLE "case_studies_geo_sources" CASCADE;
  DROP TABLE "_case_studies_v_version_geo_sources" CASCADE;
  DROP TABLE "posts_geo_sources" CASCADE;
  DROP TABLE "_posts_v_version_geo_sources" CASCADE;
  DROP INDEX "index_urls_enrich_priority_idx";
  ALTER TABLE "pages" DROP COLUMN "geo_notes";
  ALTER TABLE "pages_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "pages_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "pages_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "pages_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_pages_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "services" DROP COLUMN "geo_notes";
  ALTER TABLE "services_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "services_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "services_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "services_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_services_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "cities" DROP COLUMN "geo_notes";
  ALTER TABLE "cities_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "cities_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "cities_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "cities_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_cities_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "sectors" DROP COLUMN "geo_notes";
  ALTER TABLE "sectors_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "sectors_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "sectors_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "sectors_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_sectors_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "local_services" DROP COLUMN "geo_notes";
  ALTER TABLE "local_services_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "local_services_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "local_services_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "local_services_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_local_services_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "case_studies" DROP COLUMN "geo_notes";
  ALTER TABLE "case_studies_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "case_studies_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "case_studies_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "case_studies_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "posts" DROP COLUMN "geo_notes";
  ALTER TABLE "posts_locales" DROP COLUMN "geo_summary";
  ALTER TABLE "posts_locales" DROP COLUMN "geo_geo_area";
  ALTER TABLE "posts_locales" DROP COLUMN "geo_proofs";
  ALTER TABLE "posts_locales" DROP COLUMN "geo_trust_signals";
  ALTER TABLE "_posts_v" DROP COLUMN "version_geo_notes";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_geo_summary";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_geo_geo_area";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_geo_proofs";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_geo_trust_signals";
  ALTER TABLE "index_urls" DROP COLUMN "enrich_priority";
  ALTER TABLE "index_urls" DROP COLUMN "enrich_score";
  ALTER TABLE "index_urls" DROP COLUMN "enrich_reasons";
  ALTER TABLE "index_urls" DROP COLUMN "enrich_facts";
  ALTER TABLE "index_urls" DROP COLUMN "enrich_status";
  DROP TYPE "public"."enum_index_urls_enrich_priority";
  DROP TYPE "public"."enum_index_urls_enrich_status";`)
}
