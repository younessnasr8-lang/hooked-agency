import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_portfolio_projects_presentation" AS ENUM('auto', 'website', 'visual', 'video');
  CREATE TYPE "public"."enum_media_source_device" AS ENUM('desktop', 'tablet', 'mobile', 'fullpage', 'fullpage-mobile', 'page', 'board');
  CREATE TYPE "public"."enum_home_expertise_blocks_category" AS ENUM('web', 'seo-geo', 'ads', 'social', 'branding', 'audiovisual', 'ai-crm', 'strategy');
  ALTER TYPE "public"."enum_media_source_origin" ADD VALUE 'pdf';
  CREATE TABLE "home_expertise_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_home_expertise_blocks_category" NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"service_id" integer,
  	"case_study_id" integer
  );
  
  CREATE TABLE "home_expertise_blocks_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_expertise" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_expertise_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "home_expertise_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"portfolio_projects_id" integer,
  	"media_id" integer
  );
  
  ALTER TABLE "portfolio_projects" ADD COLUMN "presentation" "enum_portfolio_projects_presentation" DEFAULT 'auto';
  ALTER TABLE "portfolio_projects" ADD COLUMN "capture_requested" boolean DEFAULT false;
  ALTER TABLE "portfolio_projects" ADD COLUMN "capture_status" varchar;
  ALTER TABLE "portfolio_projects" ADD COLUMN "capture_last_run_at" timestamp(3) with time zone;
  ALTER TABLE "portfolio_projects" ADD COLUMN "capture_version" numeric;
  ALTER TABLE "portfolio_projects" ADD COLUMN "capture_detected" jsonb;
  ALTER TABLE "media" ADD COLUMN "source_source_url" varchar;
  ALTER TABLE "media" ADD COLUMN "source_device" "enum_media_source_device";
  ALTER TABLE "media" ADD COLUMN "source_captured_at" timestamp(3) with time zone;
  ALTER TABLE "media" ADD COLUMN "source_version" numeric;
  ALTER TABLE "media" ADD COLUMN "source_pdf_page" numeric;
  ALTER TABLE "media" ADD COLUMN "source_section" numeric;
  ALTER TABLE "home_expertise_blocks" ADD CONSTRAINT "home_expertise_blocks_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_expertise_blocks" ADD CONSTRAINT "home_expertise_blocks_case_study_id_case_studies_id_fk" FOREIGN KEY ("case_study_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_expertise_blocks" ADD CONSTRAINT "home_expertise_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_expertise_blocks_locales" ADD CONSTRAINT "home_expertise_blocks_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_expertise_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_expertise_locales" ADD CONSTRAINT "home_expertise_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_expertise_rels" ADD CONSTRAINT "home_expertise_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_expertise_rels" ADD CONSTRAINT "home_expertise_rels_portfolio_projects_fk" FOREIGN KEY ("portfolio_projects_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_expertise_rels" ADD CONSTRAINT "home_expertise_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_expertise_blocks_order_idx" ON "home_expertise_blocks" USING btree ("_order");
  CREATE INDEX "home_expertise_blocks_parent_id_idx" ON "home_expertise_blocks" USING btree ("_parent_id");
  CREATE INDEX "home_expertise_blocks_service_idx" ON "home_expertise_blocks" USING btree ("service_id");
  CREATE INDEX "home_expertise_blocks_case_study_idx" ON "home_expertise_blocks" USING btree ("case_study_id");
  CREATE UNIQUE INDEX "home_expertise_blocks_locales_locale_parent_id_unique" ON "home_expertise_blocks_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_expertise_blocks_locales_parent_id_idx" ON "home_expertise_blocks_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_expertise_locales_locale_parent_id_unique" ON "home_expertise_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_expertise_locales_parent_id_idx" ON "home_expertise_locales" USING btree ("_parent_id");
  CREATE INDEX "home_expertise_rels_order_idx" ON "home_expertise_rels" USING btree ("order");
  CREATE INDEX "home_expertise_rels_parent_idx" ON "home_expertise_rels" USING btree ("parent_id");
  CREATE INDEX "home_expertise_rels_path_idx" ON "home_expertise_rels" USING btree ("path");
  CREATE INDEX "home_expertise_rels_portfolio_projects_id_idx" ON "home_expertise_rels" USING btree ("portfolio_projects_id");
  CREATE INDEX "home_expertise_rels_media_id_idx" ON "home_expertise_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_expertise_blocks" CASCADE;
  DROP TABLE "home_expertise_blocks_locales" CASCADE;
  DROP TABLE "home_expertise" CASCADE;
  DROP TABLE "home_expertise_locales" CASCADE;
  DROP TABLE "home_expertise_rels" CASCADE;
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DATA TYPE text;
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DEFAULT 'upload'::text;
  DROP TYPE "public"."enum_media_source_origin";
  CREATE TYPE "public"."enum_media_source_origin" AS ENUM('upload', 'drive', 'youtube', 'screenshot');
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DEFAULT 'upload'::"public"."enum_media_source_origin";
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DATA TYPE "public"."enum_media_source_origin" USING "source_origin"::"public"."enum_media_source_origin";
  ALTER TABLE "portfolio_projects" DROP COLUMN "presentation";
  ALTER TABLE "portfolio_projects" DROP COLUMN "capture_requested";
  ALTER TABLE "portfolio_projects" DROP COLUMN "capture_status";
  ALTER TABLE "portfolio_projects" DROP COLUMN "capture_last_run_at";
  ALTER TABLE "portfolio_projects" DROP COLUMN "capture_version";
  ALTER TABLE "portfolio_projects" DROP COLUMN "capture_detected";
  ALTER TABLE "media" DROP COLUMN "source_source_url";
  ALTER TABLE "media" DROP COLUMN "source_device";
  ALTER TABLE "media" DROP COLUMN "source_captured_at";
  ALTER TABLE "media" DROP COLUMN "source_version";
  ALTER TABLE "media" DROP COLUMN "source_pdf_page";
  ALTER TABLE "media" DROP COLUMN "source_section";
  DROP TYPE "public"."enum_portfolio_projects_presentation";
  DROP TYPE "public"."enum_media_source_device";
  DROP TYPE "public"."enum_home_expertise_blocks_category";`)
}
