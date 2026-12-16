import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_portfolio_projects_type" AS ENUM('website', 'branding', 'design', 'social', 'ads', 'video', 'photo', 'ecommerce', 'seo-geo', 'crm');
  CREATE TYPE "public"."enum_portfolio_projects_publication" AS ENUM('pending', 'authorized', 'restricted', 'refused');
  CREATE TYPE "public"."enum_videos_kind" AS ENUM('video', 'short', 'playlist');
  CREATE TYPE "public"."enum_videos_publication" AS ENUM('pending', 'authorized', 'restricted', 'refused');
  CREATE TYPE "public"."enum_drive_assets_state" AS ENUM('new', 'unchanged', 'changed', 'missing');
  CREATE TYPE "public"."enum_drive_assets_kind" AS ENUM('branding', 'photo', 'video', 'pdf', 'screenshot', 'performance', 'creative', 'document', 'other');
  CREATE TYPE "public"."enum_drive_assets_import_status" AS ENUM('none', 'imported', 'skipped', 'failed');
  CREATE TYPE "public"."enum_drive_assets_publication" AS ENUM('pending', 'authorized', 'restricted', 'refused');
  CREATE TYPE "public"."enum_media_publication" AS ENUM('pending', 'authorized', 'restricted', 'refused');
  CREATE TYPE "public"."enum_media_source_origin" AS ENUM('upload', 'drive', 'youtube');
  CREATE TABLE "portfolio_projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_portfolio_projects_type" NOT NULL,
  	"year" numeric,
  	"cover_id" integer,
  	"website_url" varchar,
  	"case_study_id" integer,
  	"client_id" integer,
  	"drive_folder" varchar,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 100,
  	"placement_exclude" boolean DEFAULT false,
  	"placement_on_home" boolean DEFAULT false,
  	"publication" "enum_portfolio_projects_publication" DEFAULT 'pending',
  	"ownership_confirmed" boolean DEFAULT false,
  	"sensitive" boolean DEFAULT false,
  	"consent_confirmed" boolean DEFAULT false,
  	"rights_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "portfolio_projects_locales" (
  	"title" varchar NOT NULL,
  	"summary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "portfolio_projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"videos_id" integer,
  	"services_id" integer,
  	"sectors_id" integer,
  	"cities_id" integer
  );
  
  CREATE TABLE "videos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_videos_kind",
  	"youtube_id" varchar,
  	"published_at" timestamp(3) with time zone,
  	"thumbnail_id" integer,
  	"project_id" integer,
  	"client_id" integer,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 100,
  	"publication" "enum_videos_publication" DEFAULT 'pending',
  	"ownership_confirmed" boolean DEFAULT false,
  	"sensitive" boolean DEFAULT false,
  	"consent_confirmed" boolean DEFAULT false,
  	"rights_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "videos_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "videos_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"sectors_id" integer,
  	"cities_id" integer
  );
  
  CREATE TABLE "drive_assets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"drive_id" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_path" varchar,
  	"parent_id" varchar,
  	"mime_type" varchar,
  	"size" numeric,
  	"checksum" varchar,
  	"modified_time" timestamp(3) with time zone,
  	"last_seen_at" timestamp(3) with time zone,
  	"state" "enum_drive_assets_state" DEFAULT 'new',
  	"kind" "enum_drive_assets_kind",
  	"classification_note" varchar,
  	"uncertain" boolean DEFAULT true,
  	"suggested_project" varchar,
  	"project_id" integer,
  	"client_id" integer,
  	"import_status" "enum_drive_assets_import_status" DEFAULT 'none',
  	"import_note" varchar,
  	"media_id" integer,
  	"imported_at" timestamp(3) with time zone,
  	"optimized_bytes" numeric,
  	"publication" "enum_drive_assets_publication" DEFAULT 'pending',
  	"ownership_confirmed" boolean DEFAULT false,
  	"sensitive" boolean DEFAULT false,
  	"consent_confirmed" boolean DEFAULT false,
  	"rights_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "drive_assets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"sectors_id" integer,
  	"cities_id" integer
  );
  
  ALTER TABLE "media" ADD COLUMN "publication" "enum_media_publication" DEFAULT 'authorized';
  ALTER TABLE "media" ADD COLUMN "sensitive" boolean DEFAULT false;
  ALTER TABLE "media" ADD COLUMN "consent_confirmed" boolean DEFAULT false;
  ALTER TABLE "media" ADD COLUMN "source_origin" "enum_media_source_origin" DEFAULT 'upload';
  ALTER TABLE "media" ADD COLUMN "source_drive_file_id" varchar;
  ALTER TABLE "media" ADD COLUMN "source_drive_folder" varchar;
  ALTER TABLE "media" ADD COLUMN "source_original_name" varchar;
  ALTER TABLE "media" ADD COLUMN "source_drive_modified_time" timestamp(3) with time zone;
  ALTER TABLE "media" ADD COLUMN "source_drive_checksum" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "portfolio_projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "videos_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "drive_assets_id" integer;
  ALTER TABLE "portfolio_projects" ADD CONSTRAINT "portfolio_projects_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "portfolio_projects" ADD CONSTRAINT "portfolio_projects_case_study_id_case_studies_id_fk" FOREIGN KEY ("case_study_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "portfolio_projects" ADD CONSTRAINT "portfolio_projects_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "portfolio_projects_locales" ADD CONSTRAINT "portfolio_projects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_rels" ADD CONSTRAINT "portfolio_projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_rels" ADD CONSTRAINT "portfolio_projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_rels" ADD CONSTRAINT "portfolio_projects_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_rels" ADD CONSTRAINT "portfolio_projects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_rels" ADD CONSTRAINT "portfolio_projects_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_rels" ADD CONSTRAINT "portfolio_projects_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "videos" ADD CONSTRAINT "videos_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "videos" ADD CONSTRAINT "videos_project_id_portfolio_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "videos" ADD CONSTRAINT "videos_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "videos_locales" ADD CONSTRAINT "videos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "videos_rels" ADD CONSTRAINT "videos_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "videos_rels" ADD CONSTRAINT "videos_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "videos_rels" ADD CONSTRAINT "videos_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "videos_rels" ADD CONSTRAINT "videos_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "drive_assets" ADD CONSTRAINT "drive_assets_project_id_portfolio_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "drive_assets" ADD CONSTRAINT "drive_assets_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "drive_assets" ADD CONSTRAINT "drive_assets_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "drive_assets_rels" ADD CONSTRAINT "drive_assets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."drive_assets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "drive_assets_rels" ADD CONSTRAINT "drive_assets_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "drive_assets_rels" ADD CONSTRAINT "drive_assets_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "drive_assets_rels" ADD CONSTRAINT "drive_assets_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "portfolio_projects_cover_idx" ON "portfolio_projects" USING btree ("cover_id");
  CREATE INDEX "portfolio_projects_case_study_idx" ON "portfolio_projects" USING btree ("case_study_id");
  CREATE INDEX "portfolio_projects_client_idx" ON "portfolio_projects" USING btree ("client_id");
  CREATE INDEX "portfolio_projects_publication_idx" ON "portfolio_projects" USING btree ("publication");
  CREATE INDEX "portfolio_projects_updated_at_idx" ON "portfolio_projects" USING btree ("updated_at");
  CREATE INDEX "portfolio_projects_created_at_idx" ON "portfolio_projects" USING btree ("created_at");
  CREATE UNIQUE INDEX "portfolio_projects_locales_locale_parent_id_unique" ON "portfolio_projects_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "portfolio_projects_locales_parent_id_idx" ON "portfolio_projects_locales" USING btree ("_parent_id");
  CREATE INDEX "portfolio_projects_rels_order_idx" ON "portfolio_projects_rels" USING btree ("order");
  CREATE INDEX "portfolio_projects_rels_parent_idx" ON "portfolio_projects_rels" USING btree ("parent_id");
  CREATE INDEX "portfolio_projects_rels_path_idx" ON "portfolio_projects_rels" USING btree ("path");
  CREATE INDEX "portfolio_projects_rels_media_id_idx" ON "portfolio_projects_rels" USING btree ("media_id");
  CREATE INDEX "portfolio_projects_rels_videos_id_idx" ON "portfolio_projects_rels" USING btree ("videos_id");
  CREATE INDEX "portfolio_projects_rels_services_id_idx" ON "portfolio_projects_rels" USING btree ("services_id");
  CREATE INDEX "portfolio_projects_rels_sectors_id_idx" ON "portfolio_projects_rels" USING btree ("sectors_id");
  CREATE INDEX "portfolio_projects_rels_cities_id_idx" ON "portfolio_projects_rels" USING btree ("cities_id");
  CREATE INDEX "videos_youtube_id_idx" ON "videos" USING btree ("youtube_id");
  CREATE INDEX "videos_thumbnail_idx" ON "videos" USING btree ("thumbnail_id");
  CREATE INDEX "videos_project_idx" ON "videos" USING btree ("project_id");
  CREATE INDEX "videos_client_idx" ON "videos" USING btree ("client_id");
  CREATE INDEX "videos_publication_idx" ON "videos" USING btree ("publication");
  CREATE INDEX "videos_updated_at_idx" ON "videos" USING btree ("updated_at");
  CREATE INDEX "videos_created_at_idx" ON "videos" USING btree ("created_at");
  CREATE UNIQUE INDEX "videos_locales_locale_parent_id_unique" ON "videos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "videos_locales_parent_id_idx" ON "videos_locales" USING btree ("_parent_id");
  CREATE INDEX "videos_rels_order_idx" ON "videos_rels" USING btree ("order");
  CREATE INDEX "videos_rels_parent_idx" ON "videos_rels" USING btree ("parent_id");
  CREATE INDEX "videos_rels_path_idx" ON "videos_rels" USING btree ("path");
  CREATE INDEX "videos_rels_services_id_idx" ON "videos_rels" USING btree ("services_id");
  CREATE INDEX "videos_rels_sectors_id_idx" ON "videos_rels" USING btree ("sectors_id");
  CREATE INDEX "videos_rels_cities_id_idx" ON "videos_rels" USING btree ("cities_id");
  CREATE UNIQUE INDEX "drive_assets_drive_id_idx" ON "drive_assets" USING btree ("drive_id");
  CREATE INDEX "drive_assets_folder_path_idx" ON "drive_assets" USING btree ("folder_path");
  CREATE INDEX "drive_assets_state_idx" ON "drive_assets" USING btree ("state");
  CREATE INDEX "drive_assets_project_idx" ON "drive_assets" USING btree ("project_id");
  CREATE INDEX "drive_assets_client_idx" ON "drive_assets" USING btree ("client_id");
  CREATE INDEX "drive_assets_import_status_idx" ON "drive_assets" USING btree ("import_status");
  CREATE INDEX "drive_assets_media_idx" ON "drive_assets" USING btree ("media_id");
  CREATE INDEX "drive_assets_publication_idx" ON "drive_assets" USING btree ("publication");
  CREATE INDEX "drive_assets_updated_at_idx" ON "drive_assets" USING btree ("updated_at");
  CREATE INDEX "drive_assets_created_at_idx" ON "drive_assets" USING btree ("created_at");
  CREATE INDEX "drive_assets_rels_order_idx" ON "drive_assets_rels" USING btree ("order");
  CREATE INDEX "drive_assets_rels_parent_idx" ON "drive_assets_rels" USING btree ("parent_id");
  CREATE INDEX "drive_assets_rels_path_idx" ON "drive_assets_rels" USING btree ("path");
  CREATE INDEX "drive_assets_rels_services_id_idx" ON "drive_assets_rels" USING btree ("services_id");
  CREATE INDEX "drive_assets_rels_sectors_id_idx" ON "drive_assets_rels" USING btree ("sectors_id");
  CREATE INDEX "drive_assets_rels_cities_id_idx" ON "drive_assets_rels" USING btree ("cities_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_portfolio_projects_fk" FOREIGN KEY ("portfolio_projects_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_drive_assets_fk" FOREIGN KEY ("drive_assets_id") REFERENCES "public"."drive_assets"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_publication_idx" ON "media" USING btree ("publication");
  CREATE INDEX "media_source_source_drive_file_id_idx" ON "media" USING btree ("source_drive_file_id");
  CREATE INDEX "payload_locked_documents_rels_portfolio_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("portfolio_projects_id");
  CREATE INDEX "payload_locked_documents_rels_videos_id_idx" ON "payload_locked_documents_rels" USING btree ("videos_id");
  CREATE INDEX "payload_locked_documents_rels_drive_assets_id_idx" ON "payload_locked_documents_rels" USING btree ("drive_assets_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "portfolio_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "portfolio_projects_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "portfolio_projects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "videos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "videos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "videos_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "drive_assets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "drive_assets_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "portfolio_projects" CASCADE;
  DROP TABLE "portfolio_projects_locales" CASCADE;
  DROP TABLE "portfolio_projects_rels" CASCADE;
  DROP TABLE "videos" CASCADE;
  DROP TABLE "videos_locales" CASCADE;
  DROP TABLE "videos_rels" CASCADE;
  DROP TABLE "drive_assets" CASCADE;
  DROP TABLE "drive_assets_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_portfolio_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_videos_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_drive_assets_fk";
  
  DROP INDEX "media_publication_idx";
  DROP INDEX "media_source_source_drive_file_id_idx";
  DROP INDEX "payload_locked_documents_rels_portfolio_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_videos_id_idx";
  DROP INDEX "payload_locked_documents_rels_drive_assets_id_idx";
  ALTER TABLE "media" DROP COLUMN "publication";
  ALTER TABLE "media" DROP COLUMN "sensitive";
  ALTER TABLE "media" DROP COLUMN "consent_confirmed";
  ALTER TABLE "media" DROP COLUMN "source_origin";
  ALTER TABLE "media" DROP COLUMN "source_drive_file_id";
  ALTER TABLE "media" DROP COLUMN "source_drive_folder";
  ALTER TABLE "media" DROP COLUMN "source_original_name";
  ALTER TABLE "media" DROP COLUMN "source_drive_modified_time";
  ALTER TABLE "media" DROP COLUMN "source_drive_checksum";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "portfolio_projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "videos_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "drive_assets_id";
  DROP TYPE "public"."enum_portfolio_projects_type";
  DROP TYPE "public"."enum_portfolio_projects_publication";
  DROP TYPE "public"."enum_videos_kind";
  DROP TYPE "public"."enum_videos_publication";
  DROP TYPE "public"."enum_drive_assets_state";
  DROP TYPE "public"."enum_drive_assets_kind";
  DROP TYPE "public"."enum_drive_assets_import_status";
  DROP TYPE "public"."enum_drive_assets_publication";
  DROP TYPE "public"."enum_media_publication";
  DROP TYPE "public"."enum_media_source_origin";`)
}
