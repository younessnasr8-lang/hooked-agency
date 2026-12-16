import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_keyword_research_status" AS ENUM('candidates-ready', 'measurement-pending', 'measured', 'no-demand-found', 'reviewed');
  CREATE TYPE "public"."enum_keyword_research_priority" AS ENUM('P1', 'P2', 'P3');
  CREATE TYPE "public"."enum_keyword_research_lead_value" AS ENUM('high', 'medium', 'low');
  CREATE TYPE "public"."enum_keyword_research_intent" AS ENUM('local-commercial', 'commercial', 'transactional');
  CREATE TYPE "public"."enum_keyword_research_confidence" AS ENUM('none', 'low', 'high');
  CREATE TABLE "keyword_research_competing_pages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"query" varchar,
  	"position" numeric,
  	"observed_at" timestamp(3) with time zone NOT NULL,
  	"source" varchar NOT NULL
  );
  
  CREATE TABLE "keyword_research" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"service_id" integer NOT NULL,
  	"city_id" integer NOT NULL,
  	"status" "enum_keyword_research_status" DEFAULT 'candidates-ready' NOT NULL,
  	"priority" "enum_keyword_research_priority" NOT NULL,
  	"lead_value" "enum_keyword_research_lead_value",
  	"priority_basis" varchar,
  	"primary_fr" varchar,
  	"primary_en" varchar,
  	"primary_ar" varchar,
  	"intent" "enum_keyword_research_intent",
  	"candidates" numeric,
  	"observed" numeric,
  	"measured" numeric,
  	"best_volume" varchar,
  	"measurement_source" varchar,
  	"measured_at" timestamp(3) with time zone,
  	"confidence" "enum_keyword_research_confidence" DEFAULT 'none',
  	"exported_at" timestamp(3) with time zone,
  	"seo_opportunity" varchar,
  	"geo_opportunity" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "keyword_research_id" integer;
  ALTER TABLE "keyword_research_competing_pages" ADD CONSTRAINT "keyword_research_competing_pages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."keyword_research"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "keyword_research" ADD CONSTRAINT "keyword_research_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "keyword_research" ADD CONSTRAINT "keyword_research_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "keyword_research_competing_pages_order_idx" ON "keyword_research_competing_pages" USING btree ("_order");
  CREATE INDEX "keyword_research_competing_pages_parent_id_idx" ON "keyword_research_competing_pages" USING btree ("_parent_id");
  CREATE INDEX "keyword_research_service_idx" ON "keyword_research" USING btree ("service_id");
  CREATE INDEX "keyword_research_city_idx" ON "keyword_research" USING btree ("city_id");
  CREATE INDEX "keyword_research_updated_at_idx" ON "keyword_research" USING btree ("updated_at");
  CREATE INDEX "keyword_research_created_at_idx" ON "keyword_research" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_keyword_research_fk" FOREIGN KEY ("keyword_research_id") REFERENCES "public"."keyword_research"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_keyword_research_id_idx" ON "payload_locked_documents_rels" USING btree ("keyword_research_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "keyword_research_competing_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "keyword_research" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "keyword_research_competing_pages" CASCADE;
  DROP TABLE "keyword_research" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_keyword_research_fk";
  
  DROP INDEX "payload_locked_documents_rels_keyword_research_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "keyword_research_id";
  DROP TYPE "public"."enum_keyword_research_status";
  DROP TYPE "public"."enum_keyword_research_priority";
  DROP TYPE "public"."enum_keyword_research_lead_value";
  DROP TYPE "public"."enum_keyword_research_intent";
  DROP TYPE "public"."enum_keyword_research_confidence";`)
}
