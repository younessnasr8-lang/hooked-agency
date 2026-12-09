import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TABLE "services_sub_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"page_id" integer
  );
  
  CREATE TABLE "services_pricing_ranges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"price" varchar
  );
  
  CREATE TABLE "_services_v_version_sub_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"page_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_pricing_ranges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"price" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "experts_certifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "experts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"published" boolean DEFAULT false,
  	"photo_id" integer,
  	"linkedin" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "experts_locales" (
  	"job_title" varchar NOT NULL,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "experts_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar,
  	"locale" "_locales"
  );
  
  CREATE TABLE "experts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to" varchar NOT NULL,
  	"type" "enum_redirects_type" DEFAULT '301',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "services" ADD COLUMN "pricing_ranges_validated" boolean DEFAULT false;
  ALTER TABLE "services_locales" ADD COLUMN "direct_answer" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_pricing_ranges_validated" boolean DEFAULT false;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_direct_answer" varchar;
  ALTER TABLE "local_services_locales" ADD COLUMN "direct_answer" varchar;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_direct_answer" varchar;
  ALTER TABLE "leads" ADD COLUMN "company" varchar;
  ALTER TABLE "leads" ADD COLUMN "city" varchar;
  ALTER TABLE "leads" ADD COLUMN "service_wanted" varchar;
  ALTER TABLE "leads" ADD COLUMN "budget" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "experts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "redirects_id" integer;
  ALTER TABLE "services_sub_services" ADD CONSTRAINT "services_sub_services_page_id_services_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_sub_services" ADD CONSTRAINT "services_sub_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pricing_ranges" ADD CONSTRAINT "services_pricing_ranges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_sub_services" ADD CONSTRAINT "_services_v_version_sub_services_page_id_services_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_version_sub_services" ADD CONSTRAINT "_services_v_version_sub_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_pricing_ranges" ADD CONSTRAINT "_services_v_version_pricing_ranges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experts_certifications" ADD CONSTRAINT "experts_certifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experts" ADD CONSTRAINT "experts_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experts_locales" ADD CONSTRAINT "experts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experts_texts" ADD CONSTRAINT "experts_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experts_rels" ADD CONSTRAINT "experts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experts_rels" ADD CONSTRAINT "experts_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_sub_services_order_idx" ON "services_sub_services" USING btree ("_order");
  CREATE INDEX "services_sub_services_parent_id_idx" ON "services_sub_services" USING btree ("_parent_id");
  CREATE INDEX "services_sub_services_locale_idx" ON "services_sub_services" USING btree ("_locale");
  CREATE INDEX "services_sub_services_page_idx" ON "services_sub_services" USING btree ("page_id");
  CREATE INDEX "services_pricing_ranges_order_idx" ON "services_pricing_ranges" USING btree ("_order");
  CREATE INDEX "services_pricing_ranges_parent_id_idx" ON "services_pricing_ranges" USING btree ("_parent_id");
  CREATE INDEX "services_pricing_ranges_locale_idx" ON "services_pricing_ranges" USING btree ("_locale");
  CREATE INDEX "_services_v_version_sub_services_order_idx" ON "_services_v_version_sub_services" USING btree ("_order");
  CREATE INDEX "_services_v_version_sub_services_parent_id_idx" ON "_services_v_version_sub_services" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_sub_services_locale_idx" ON "_services_v_version_sub_services" USING btree ("_locale");
  CREATE INDEX "_services_v_version_sub_services_page_idx" ON "_services_v_version_sub_services" USING btree ("page_id");
  CREATE INDEX "_services_v_version_pricing_ranges_order_idx" ON "_services_v_version_pricing_ranges" USING btree ("_order");
  CREATE INDEX "_services_v_version_pricing_ranges_parent_id_idx" ON "_services_v_version_pricing_ranges" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_pricing_ranges_locale_idx" ON "_services_v_version_pricing_ranges" USING btree ("_locale");
  CREATE INDEX "experts_certifications_order_idx" ON "experts_certifications" USING btree ("_order");
  CREATE INDEX "experts_certifications_parent_id_idx" ON "experts_certifications" USING btree ("_parent_id");
  CREATE INDEX "experts_photo_idx" ON "experts" USING btree ("photo_id");
  CREATE INDEX "experts_updated_at_idx" ON "experts" USING btree ("updated_at");
  CREATE INDEX "experts_created_at_idx" ON "experts" USING btree ("created_at");
  CREATE UNIQUE INDEX "experts_locales_locale_parent_id_unique" ON "experts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "experts_locales_parent_id_idx" ON "experts_locales" USING btree ("_parent_id");
  CREATE INDEX "experts_texts_order_parent" ON "experts_texts" USING btree ("order","parent_id");
  CREATE INDEX "experts_texts_locale_parent" ON "experts_texts" USING btree ("locale","parent_id");
  CREATE INDEX "experts_rels_order_idx" ON "experts_rels" USING btree ("order");
  CREATE INDEX "experts_rels_parent_idx" ON "experts_rels" USING btree ("parent_id");
  CREATE INDEX "experts_rels_path_idx" ON "experts_rels" USING btree ("path");
  CREATE INDEX "experts_rels_services_id_idx" ON "experts_rels" USING btree ("services_id");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experts_fk" FOREIGN KEY ("experts_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_experts_id_idx" ON "payload_locked_documents_rels" USING btree ("experts_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_sub_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_pricing_ranges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_sub_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_pricing_ranges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "experts_certifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "experts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "experts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "experts_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "experts_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "redirects" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services_sub_services" CASCADE;
  DROP TABLE "services_pricing_ranges" CASCADE;
  DROP TABLE "_services_v_version_sub_services" CASCADE;
  DROP TABLE "_services_v_version_pricing_ranges" CASCADE;
  DROP TABLE "experts_certifications" CASCADE;
  DROP TABLE "experts" CASCADE;
  DROP TABLE "experts_locales" CASCADE;
  DROP TABLE "experts_texts" CASCADE;
  DROP TABLE "experts_rels" CASCADE;
  DROP TABLE "redirects" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_experts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_redirects_fk";
  
  DROP INDEX "payload_locked_documents_rels_experts_id_idx";
  DROP INDEX "payload_locked_documents_rels_redirects_id_idx";
  ALTER TABLE "services" DROP COLUMN "pricing_ranges_validated";
  ALTER TABLE "services_locales" DROP COLUMN "direct_answer";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_ranges_validated";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_direct_answer";
  ALTER TABLE "local_services_locales" DROP COLUMN "direct_answer";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_direct_answer";
  ALTER TABLE "leads" DROP COLUMN "company";
  ALTER TABLE "leads" DROP COLUMN "city";
  ALTER TABLE "leads" DROP COLUMN "service_wanted";
  ALTER TABLE "leads" DROP COLUMN "budget";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "experts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "redirects_id";
  DROP TYPE "public"."enum_redirects_type";`)
}
