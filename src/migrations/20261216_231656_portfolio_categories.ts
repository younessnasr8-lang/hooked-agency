import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_portfolio_projects_categories" AS ENUM('web', 'seo-geo', 'ads', 'social', 'branding', 'audiovisual', 'ai-crm', 'strategy');
  CREATE TABLE "portfolio_projects_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_portfolio_projects_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "portfolio_projects_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"source" varchar NOT NULL,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "portfolio_projects_results_locales" (
  	"label" varchar NOT NULL,
  	"period" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "portfolio_projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "portfolio_projects_locales" ADD COLUMN "slug" varchar;
  ALTER TABLE "portfolio_projects_locales" ADD COLUMN "challenge" varchar;
  ALTER TABLE "portfolio_projects_locales" ADD COLUMN "work" varchar;
  ALTER TABLE "portfolio_projects_categories" ADD CONSTRAINT "portfolio_projects_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_results" ADD CONSTRAINT "portfolio_projects_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_results_locales" ADD CONSTRAINT "portfolio_projects_results_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."portfolio_projects_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_projects_texts" ADD CONSTRAINT "portfolio_projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."portfolio_projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "portfolio_projects_categories_order_idx" ON "portfolio_projects_categories" USING btree ("order");
  CREATE INDEX "portfolio_projects_categories_parent_idx" ON "portfolio_projects_categories" USING btree ("parent_id");
  CREATE INDEX "portfolio_projects_results_order_idx" ON "portfolio_projects_results" USING btree ("_order");
  CREATE INDEX "portfolio_projects_results_parent_id_idx" ON "portfolio_projects_results" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "portfolio_projects_results_locales_locale_parent_id_unique" ON "portfolio_projects_results_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "portfolio_projects_results_locales_parent_id_idx" ON "portfolio_projects_results_locales" USING btree ("_parent_id");
  CREATE INDEX "portfolio_projects_texts_order_parent" ON "portfolio_projects_texts" USING btree ("order","parent_id");
  CREATE INDEX "portfolio_projects_slug_idx" ON "portfolio_projects_locales" USING btree ("slug","_locale");
  ALTER TABLE "portfolio_projects" DROP COLUMN "type";
  DROP TYPE "public"."enum_portfolio_projects_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_portfolio_projects_type" AS ENUM('website', 'branding', 'design', 'social', 'ads', 'video', 'photo', 'ecommerce', 'seo-geo', 'crm');
  ALTER TABLE "portfolio_projects_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "portfolio_projects_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "portfolio_projects_results_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "portfolio_projects_texts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "portfolio_projects_categories" CASCADE;
  DROP TABLE "portfolio_projects_results" CASCADE;
  DROP TABLE "portfolio_projects_results_locales" CASCADE;
  DROP TABLE "portfolio_projects_texts" CASCADE;
  DROP INDEX "portfolio_projects_slug_idx";
  ALTER TABLE "portfolio_projects" ADD COLUMN "type" "enum_portfolio_projects_type" NOT NULL;
  ALTER TABLE "portfolio_projects_locales" DROP COLUMN "slug";
  ALTER TABLE "portfolio_projects_locales" DROP COLUMN "challenge";
  ALTER TABLE "portfolio_projects_locales" DROP COLUMN "work";
  DROP TYPE "public"."enum_portfolio_projects_categories";`)
}
