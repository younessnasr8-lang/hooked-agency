import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_case_studies_kpis_source" AS ENUM('gsc', 'ga4', 'gbp', 'google-ads', 'meta-ads', 'crm', 'client');
  CREATE TYPE "public"."enum_case_studies_gallery_kind" AS ENUM('capture', 'creation', 'photo', 'illustration');
  CREATE TYPE "public"."enum_case_studies_authorization_scope" AS ENUM('name', 'logo', 'results', 'screenshots', 'testimonial');
  CREATE TYPE "public"."enum__case_studies_v_version_kpis_source" AS ENUM('gsc', 'ga4', 'gbp', 'google-ads', 'meta-ads', 'crm', 'client');
  CREATE TYPE "public"."enum__case_studies_v_version_gallery_kind" AS ENUM('capture', 'creation', 'photo', 'illustration');
  CREATE TYPE "public"."enum__case_studies_v_version_authorization_scope" AS ENUM('name', 'logo', 'results', 'screenshots', 'testimonial');
  CREATE TYPE "public"."enum_proof_files_kind" AS ENUM('gsc', 'gbp', 'ga4', 'ads', 'crm', 'authorization', 'other');
  CREATE TABLE "case_studies_kpis" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before" varchar,
  	"after" varchar,
  	"change" varchar,
  	"verified" boolean DEFAULT false,
  	"source" "enum_case_studies_kpis_source",
  	"source_detail" varchar,
  	"proof_id" integer
  );
  
  CREATE TABLE "case_studies_kpis_locales" (
  	"label" varchar,
  	"period" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"kind" "enum_case_studies_gallery_kind" DEFAULT 'capture'
  );
  
  CREATE TABLE "case_studies_gallery_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies_videos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "case_studies_videos_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies_authorization_scope" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_case_studies_authorization_scope",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_case_studies_v_version_kpis" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"before" varchar,
  	"after" varchar,
  	"change" varchar,
  	"verified" boolean DEFAULT false,
  	"source" "enum__case_studies_v_version_kpis_source",
  	"source_detail" varchar,
  	"proof_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_kpis_locales" (
  	"label" varchar,
  	"period" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_case_studies_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"kind" "enum__case_studies_v_version_gallery_kind" DEFAULT 'capture',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_gallery_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_case_studies_v_version_videos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_videos_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_case_studies_v_version_authorization_scope" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__case_studies_v_version_authorization_scope",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "proof_files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"kind" "enum_proof_files_kind",
  	"captured_at" timestamp(3) with time zone,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "case_studies" ADD COLUMN "client_ref_id" integer;
  ALTER TABLE "case_studies" ADD COLUMN "testimonial_id" integer;
  ALTER TABLE "case_studies" ADD COLUMN "authorization_granted" boolean DEFAULT false;
  ALTER TABLE "case_studies" ADD COLUMN "authorization_date" timestamp(3) with time zone;
  ALTER TABLE "case_studies" ADD COLUMN "authorization_document_id" integer;
  ALTER TABLE "case_studies_locales" ADD COLUMN "client_presentation" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "context" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "objectives" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "strategy" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "methodology" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "case_studies_locales" ADD COLUMN "cta_text" varchar;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_client_ref_id" integer;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_testimonial_id" integer;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_authorization_granted" boolean DEFAULT false;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_authorization_date" timestamp(3) with time zone;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_authorization_document_id" integer;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_client_presentation" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_context" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_objectives" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_strategy" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_methodology" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_cta_title" varchar;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_cta_text" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "proof_files_id" integer;
  ALTER TABLE "case_studies_kpis" ADD CONSTRAINT "case_studies_kpis_proof_id_proof_files_id_fk" FOREIGN KEY ("proof_id") REFERENCES "public"."proof_files"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_kpis" ADD CONSTRAINT "case_studies_kpis_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_kpis_locales" ADD CONSTRAINT "case_studies_kpis_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_kpis"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_gallery" ADD CONSTRAINT "case_studies_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_gallery" ADD CONSTRAINT "case_studies_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_gallery_locales" ADD CONSTRAINT "case_studies_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_videos" ADD CONSTRAINT "case_studies_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_videos_locales" ADD CONSTRAINT "case_studies_videos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_authorization_scope" ADD CONSTRAINT "case_studies_authorization_scope_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_kpis" ADD CONSTRAINT "_case_studies_v_version_kpis_proof_id_proof_files_id_fk" FOREIGN KEY ("proof_id") REFERENCES "public"."proof_files"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_kpis" ADD CONSTRAINT "_case_studies_v_version_kpis_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_kpis_locales" ADD CONSTRAINT "_case_studies_v_version_kpis_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_version_kpis"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_gallery" ADD CONSTRAINT "_case_studies_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_gallery" ADD CONSTRAINT "_case_studies_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_gallery_locales" ADD CONSTRAINT "_case_studies_v_version_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_version_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_videos" ADD CONSTRAINT "_case_studies_v_version_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_videos_locales" ADD CONSTRAINT "_case_studies_v_version_videos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_version_videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_authorization_scope" ADD CONSTRAINT "_case_studies_v_version_authorization_scope_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "case_studies_kpis_order_idx" ON "case_studies_kpis" USING btree ("_order");
  CREATE INDEX "case_studies_kpis_parent_id_idx" ON "case_studies_kpis" USING btree ("_parent_id");
  CREATE INDEX "case_studies_kpis_proof_idx" ON "case_studies_kpis" USING btree ("proof_id");
  CREATE UNIQUE INDEX "case_studies_kpis_locales_locale_parent_id_unique" ON "case_studies_kpis_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "case_studies_kpis_locales_parent_id_idx" ON "case_studies_kpis_locales" USING btree ("_parent_id");
  CREATE INDEX "case_studies_gallery_order_idx" ON "case_studies_gallery" USING btree ("_order");
  CREATE INDEX "case_studies_gallery_parent_id_idx" ON "case_studies_gallery" USING btree ("_parent_id");
  CREATE INDEX "case_studies_gallery_image_idx" ON "case_studies_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "case_studies_gallery_locales_locale_parent_id_unique" ON "case_studies_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "case_studies_gallery_locales_parent_id_idx" ON "case_studies_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "case_studies_videos_order_idx" ON "case_studies_videos" USING btree ("_order");
  CREATE INDEX "case_studies_videos_parent_id_idx" ON "case_studies_videos" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "case_studies_videos_locales_locale_parent_id_unique" ON "case_studies_videos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "case_studies_videos_locales_parent_id_idx" ON "case_studies_videos_locales" USING btree ("_parent_id");
  CREATE INDEX "case_studies_authorization_scope_order_idx" ON "case_studies_authorization_scope" USING btree ("order");
  CREATE INDEX "case_studies_authorization_scope_parent_idx" ON "case_studies_authorization_scope" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_kpis_order_idx" ON "_case_studies_v_version_kpis" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_kpis_parent_id_idx" ON "_case_studies_v_version_kpis" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_kpis_proof_idx" ON "_case_studies_v_version_kpis" USING btree ("proof_id");
  CREATE UNIQUE INDEX "_case_studies_v_version_kpis_locales_locale_parent_id_unique" ON "_case_studies_v_version_kpis_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_case_studies_v_version_kpis_locales_parent_id_idx" ON "_case_studies_v_version_kpis_locales" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_gallery_order_idx" ON "_case_studies_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_gallery_parent_id_idx" ON "_case_studies_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_gallery_image_idx" ON "_case_studies_v_version_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "_case_studies_v_version_gallery_locales_locale_parent_id_uni" ON "_case_studies_v_version_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_case_studies_v_version_gallery_locales_parent_id_idx" ON "_case_studies_v_version_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_videos_order_idx" ON "_case_studies_v_version_videos" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_videos_parent_id_idx" ON "_case_studies_v_version_videos" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_case_studies_v_version_videos_locales_locale_parent_id_uniq" ON "_case_studies_v_version_videos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_case_studies_v_version_videos_locales_parent_id_idx" ON "_case_studies_v_version_videos_locales" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_authorization_scope_order_idx" ON "_case_studies_v_version_authorization_scope" USING btree ("order");
  CREATE INDEX "_case_studies_v_version_authorization_scope_parent_idx" ON "_case_studies_v_version_authorization_scope" USING btree ("parent_id");
  CREATE INDEX "proof_files_updated_at_idx" ON "proof_files" USING btree ("updated_at");
  CREATE INDEX "proof_files_created_at_idx" ON "proof_files" USING btree ("created_at");
  CREATE UNIQUE INDEX "proof_files_filename_idx" ON "proof_files" USING btree ("filename");
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_client_ref_id_clients_id_fk" FOREIGN KEY ("client_ref_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_testimonial_id_testimonials_id_fk" FOREIGN KEY ("testimonial_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_authorization_document_id_proof_files_id_fk" FOREIGN KEY ("authorization_document_id") REFERENCES "public"."proof_files"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_client_ref_id_clients_id_fk" FOREIGN KEY ("version_client_ref_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_testimonial_id_testimonials_id_fk" FOREIGN KEY ("version_testimonial_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_authorization_document_id_p_89369a1b_fk" FOREIGN KEY ("version_authorization_document_id") REFERENCES "public"."proof_files"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_proof_files_fk" FOREIGN KEY ("proof_files_id") REFERENCES "public"."proof_files"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "case_studies_client_ref_idx" ON "case_studies" USING btree ("client_ref_id");
  CREATE INDEX "case_studies_testimonial_idx" ON "case_studies" USING btree ("testimonial_id");
  CREATE INDEX "case_studies_authorization_authorization_document_idx" ON "case_studies" USING btree ("authorization_document_id");
  CREATE INDEX "_case_studies_v_version_version_client_ref_idx" ON "_case_studies_v" USING btree ("version_client_ref_id");
  CREATE INDEX "_case_studies_v_version_version_testimonial_idx" ON "_case_studies_v" USING btree ("version_testimonial_id");
  CREATE INDEX "_case_studies_v_version_authorization_version_authorizat_idx" ON "_case_studies_v" USING btree ("version_authorization_document_id");
  CREATE INDEX "payload_locked_documents_rels_proof_files_id_idx" ON "payload_locked_documents_rels" USING btree ("proof_files_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "case_studies_kpis" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_kpis_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_videos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_videos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_authorization_scope" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_kpis" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_kpis_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_videos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_videos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_authorization_scope" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proof_files" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "case_studies_kpis" CASCADE;
  DROP TABLE "case_studies_kpis_locales" CASCADE;
  DROP TABLE "case_studies_gallery" CASCADE;
  DROP TABLE "case_studies_gallery_locales" CASCADE;
  DROP TABLE "case_studies_videos" CASCADE;
  DROP TABLE "case_studies_videos_locales" CASCADE;
  DROP TABLE "case_studies_authorization_scope" CASCADE;
  DROP TABLE "_case_studies_v_version_kpis" CASCADE;
  DROP TABLE "_case_studies_v_version_kpis_locales" CASCADE;
  DROP TABLE "_case_studies_v_version_gallery" CASCADE;
  DROP TABLE "_case_studies_v_version_gallery_locales" CASCADE;
  DROP TABLE "_case_studies_v_version_videos" CASCADE;
  DROP TABLE "_case_studies_v_version_videos_locales" CASCADE;
  DROP TABLE "_case_studies_v_version_authorization_scope" CASCADE;
  DROP TABLE "proof_files" CASCADE;
  ALTER TABLE "case_studies" DROP CONSTRAINT "case_studies_client_ref_id_clients_id_fk";
  
  ALTER TABLE "case_studies" DROP CONSTRAINT "case_studies_testimonial_id_testimonials_id_fk";
  
  ALTER TABLE "case_studies" DROP CONSTRAINT "case_studies_authorization_document_id_proof_files_id_fk";
  
  ALTER TABLE "_case_studies_v" DROP CONSTRAINT "_case_studies_v_version_client_ref_id_clients_id_fk";
  
  ALTER TABLE "_case_studies_v" DROP CONSTRAINT "_case_studies_v_version_testimonial_id_testimonials_id_fk";
  
  ALTER TABLE "_case_studies_v" DROP CONSTRAINT "_case_studies_v_version_authorization_document_id_p_89369a1b_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_proof_files_fk";
  
  DROP INDEX "case_studies_client_ref_idx";
  DROP INDEX "case_studies_testimonial_idx";
  DROP INDEX "case_studies_authorization_authorization_document_idx";
  DROP INDEX "_case_studies_v_version_version_client_ref_idx";
  DROP INDEX "_case_studies_v_version_version_testimonial_idx";
  DROP INDEX "_case_studies_v_version_authorization_version_authorizat_idx";
  DROP INDEX "payload_locked_documents_rels_proof_files_id_idx";
  ALTER TABLE "case_studies" DROP COLUMN "client_ref_id";
  ALTER TABLE "case_studies" DROP COLUMN "testimonial_id";
  ALTER TABLE "case_studies" DROP COLUMN "authorization_granted";
  ALTER TABLE "case_studies" DROP COLUMN "authorization_date";
  ALTER TABLE "case_studies" DROP COLUMN "authorization_document_id";
  ALTER TABLE "case_studies_locales" DROP COLUMN "client_presentation";
  ALTER TABLE "case_studies_locales" DROP COLUMN "context";
  ALTER TABLE "case_studies_locales" DROP COLUMN "objectives";
  ALTER TABLE "case_studies_locales" DROP COLUMN "strategy";
  ALTER TABLE "case_studies_locales" DROP COLUMN "methodology";
  ALTER TABLE "case_studies_locales" DROP COLUMN "cta_title";
  ALTER TABLE "case_studies_locales" DROP COLUMN "cta_text";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_client_ref_id";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_testimonial_id";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_authorization_granted";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_authorization_date";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_authorization_document_id";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_client_presentation";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_context";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_objectives";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_strategy";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_methodology";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_cta_title";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_cta_text";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "proof_files_id";
  DROP TYPE "public"."enum_case_studies_kpis_source";
  DROP TYPE "public"."enum_case_studies_gallery_kind";
  DROP TYPE "public"."enum_case_studies_authorization_scope";
  DROP TYPE "public"."enum__case_studies_v_version_kpis_source";
  DROP TYPE "public"."enum__case_studies_v_version_gallery_kind";
  DROP TYPE "public"."enum__case_studies_v_version_authorization_scope";
  DROP TYPE "public"."enum_proof_files_kind";`)
}
