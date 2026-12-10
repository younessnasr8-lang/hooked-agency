import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_kind" AS ENUM('guide', 'commercial', 'news', 'study');
  CREATE TYPE "public"."enum_posts_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TYPE "public"."enum__posts_v_version_kind" AS ENUM('guide', 'commercial', 'news', 'study');
  CREATE TYPE "public"."enum__posts_v_version_review" AS ENUM('todo', 'draft', 'to-review', 'approved');
  CREATE TABLE "posts_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "posts_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "_posts_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "post_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" numeric DEFAULT 100,
  	"service_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "post_categories_locales" (
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "posts" ADD COLUMN "reviewed_by_id" integer;
  ALTER TABLE "posts" ADD COLUMN "kind" "enum_posts_kind" DEFAULT 'guide';
  ALTER TABLE "posts" ADD COLUMN "opportunity_id" integer;
  ALTER TABLE "posts_locales" ADD COLUMN "review" "enum_posts_review" DEFAULT 'draft';
  ALTER TABLE "posts_locales" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "cta_text" varchar;
  ALTER TABLE "posts_rels" ADD COLUMN "experts_id" integer;
  ALTER TABLE "posts_rels" ADD COLUMN "post_categories_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_reviewed_by_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_kind" "enum__posts_v_version_kind" DEFAULT 'guide';
  ALTER TABLE "_posts_v" ADD COLUMN "version_opportunity_id" integer;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_review" "enum__posts_v_version_review" DEFAULT 'draft';
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_cta_title" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_cta_text" varchar;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "experts_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "post_categories_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "post_categories_id" integer;
  ALTER TABLE "posts_sources" ADD CONSTRAINT "posts_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_faqs" ADD CONSTRAINT "posts_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_sources" ADD CONSTRAINT "_posts_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_faqs" ADD CONSTRAINT "_posts_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "post_categories" ADD CONSTRAINT "post_categories_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "post_categories_locales" ADD CONSTRAINT "post_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."post_categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_sources_order_idx" ON "posts_sources" USING btree ("_order");
  CREATE INDEX "posts_sources_parent_id_idx" ON "posts_sources" USING btree ("_parent_id");
  CREATE INDEX "posts_sources_locale_idx" ON "posts_sources" USING btree ("_locale");
  CREATE INDEX "posts_faqs_order_idx" ON "posts_faqs" USING btree ("_order");
  CREATE INDEX "posts_faqs_parent_id_idx" ON "posts_faqs" USING btree ("_parent_id");
  CREATE INDEX "posts_faqs_locale_idx" ON "posts_faqs" USING btree ("_locale");
  CREATE INDEX "_posts_v_version_sources_order_idx" ON "_posts_v_version_sources" USING btree ("_order");
  CREATE INDEX "_posts_v_version_sources_parent_id_idx" ON "_posts_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_sources_locale_idx" ON "_posts_v_version_sources" USING btree ("_locale");
  CREATE INDEX "_posts_v_version_faqs_order_idx" ON "_posts_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_posts_v_version_faqs_parent_id_idx" ON "_posts_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_faqs_locale_idx" ON "_posts_v_version_faqs" USING btree ("_locale");
  CREATE INDEX "post_categories_service_idx" ON "post_categories" USING btree ("service_id");
  CREATE INDEX "post_categories_updated_at_idx" ON "post_categories" USING btree ("updated_at");
  CREATE INDEX "post_categories_created_at_idx" ON "post_categories" USING btree ("created_at");
  CREATE INDEX "post_categories_slug_idx" ON "post_categories_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "post_categories_locales_locale_parent_id_unique" ON "post_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "post_categories_locales_parent_id_idx" ON "post_categories_locales" USING btree ("_parent_id");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_reviewed_by_id_experts_id_fk" FOREIGN KEY ("reviewed_by_id") REFERENCES "public"."experts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_opportunity_id_seo_opportunities_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."seo_opportunities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_experts_fk" FOREIGN KEY ("experts_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_post_categories_fk" FOREIGN KEY ("post_categories_id") REFERENCES "public"."post_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_reviewed_by_id_experts_id_fk" FOREIGN KEY ("version_reviewed_by_id") REFERENCES "public"."experts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_opportunity_id_seo_opportunities_id_fk" FOREIGN KEY ("version_opportunity_id") REFERENCES "public"."seo_opportunities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_experts_fk" FOREIGN KEY ("experts_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_post_categories_fk" FOREIGN KEY ("post_categories_id") REFERENCES "public"."post_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_post_categories_fk" FOREIGN KEY ("post_categories_id") REFERENCES "public"."post_categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_reviewed_by_idx" ON "posts" USING btree ("reviewed_by_id");
  CREATE INDEX "posts_opportunity_idx" ON "posts" USING btree ("opportunity_id");
  CREATE INDEX "posts_rels_experts_id_idx" ON "posts_rels" USING btree ("experts_id");
  CREATE INDEX "posts_rels_post_categories_id_idx" ON "posts_rels" USING btree ("post_categories_id");
  CREATE INDEX "_posts_v_version_version_reviewed_by_idx" ON "_posts_v" USING btree ("version_reviewed_by_id");
  CREATE INDEX "_posts_v_version_version_opportunity_idx" ON "_posts_v" USING btree ("version_opportunity_id");
  CREATE INDEX "_posts_v_rels_experts_id_idx" ON "_posts_v_rels" USING btree ("experts_id");
  CREATE INDEX "_posts_v_rels_post_categories_id_idx" ON "_posts_v_rels" USING btree ("post_categories_id");
  CREATE INDEX "payload_locked_documents_rels_post_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("post_categories_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "post_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "post_categories_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_sources" CASCADE;
  DROP TABLE "posts_faqs" CASCADE;
  DROP TABLE "_posts_v_version_sources" CASCADE;
  DROP TABLE "_posts_v_version_faqs" CASCADE;
  DROP TABLE "post_categories" CASCADE;
  DROP TABLE "post_categories_locales" CASCADE;
  ALTER TABLE "posts" DROP CONSTRAINT "posts_reviewed_by_id_experts_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_opportunity_id_seo_opportunities_id_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_experts_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_post_categories_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_reviewed_by_id_experts_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_opportunity_id_seo_opportunities_id_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_experts_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_post_categories_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_post_categories_fk";
  
  DROP INDEX "posts_reviewed_by_idx";
  DROP INDEX "posts_opportunity_idx";
  DROP INDEX "posts_rels_experts_id_idx";
  DROP INDEX "posts_rels_post_categories_id_idx";
  DROP INDEX "_posts_v_version_version_reviewed_by_idx";
  DROP INDEX "_posts_v_version_version_opportunity_idx";
  DROP INDEX "_posts_v_rels_experts_id_idx";
  DROP INDEX "_posts_v_rels_post_categories_id_idx";
  DROP INDEX "payload_locked_documents_rels_post_categories_id_idx";
  ALTER TABLE "posts" DROP COLUMN "reviewed_by_id";
  ALTER TABLE "posts" DROP COLUMN "kind";
  ALTER TABLE "posts" DROP COLUMN "opportunity_id";
  ALTER TABLE "posts_locales" DROP COLUMN "review";
  ALTER TABLE "posts_locales" DROP COLUMN "cta_title";
  ALTER TABLE "posts_locales" DROP COLUMN "cta_text";
  ALTER TABLE "posts_rels" DROP COLUMN "experts_id";
  ALTER TABLE "posts_rels" DROP COLUMN "post_categories_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_reviewed_by_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_kind";
  ALTER TABLE "_posts_v" DROP COLUMN "version_opportunity_id";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_review";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_cta_title";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_cta_text";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "experts_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "post_categories_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "post_categories_id";
  DROP TYPE "public"."enum_posts_kind";
  DROP TYPE "public"."enum_posts_review";
  DROP TYPE "public"."enum__posts_v_version_kind";
  DROP TYPE "public"."enum__posts_v_version_review";`)
}
