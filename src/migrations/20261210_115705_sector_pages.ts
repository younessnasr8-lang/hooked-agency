import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "sectors_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "sectors_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "sectors_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "_sectors_v_version_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sectors_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sectors_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  ALTER TABLE "sectors" ADD COLUMN "page_enabled" boolean DEFAULT false;
  ALTER TABLE "sectors_locales" ADD COLUMN "h1" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "approach" varchar;
  ALTER TABLE "_sectors_v" ADD COLUMN "version_page_enabled" boolean DEFAULT false;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_h1" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_intro" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_approach" varchar;
  ALTER TABLE "sectors_challenges" ADD CONSTRAINT "sectors_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sectors_faqs" ADD CONSTRAINT "sectors_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sectors_rels" ADD CONSTRAINT "sectors_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sectors_rels" ADD CONSTRAINT "sectors_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sectors_v_version_challenges" ADD CONSTRAINT "_sectors_v_version_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sectors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sectors_v_version_faqs" ADD CONSTRAINT "_sectors_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sectors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sectors_v_rels" ADD CONSTRAINT "_sectors_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sectors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sectors_v_rels" ADD CONSTRAINT "_sectors_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sectors_challenges_order_idx" ON "sectors_challenges" USING btree ("_order");
  CREATE INDEX "sectors_challenges_parent_id_idx" ON "sectors_challenges" USING btree ("_parent_id");
  CREATE INDEX "sectors_challenges_locale_idx" ON "sectors_challenges" USING btree ("_locale");
  CREATE INDEX "sectors_faqs_order_idx" ON "sectors_faqs" USING btree ("_order");
  CREATE INDEX "sectors_faqs_parent_id_idx" ON "sectors_faqs" USING btree ("_parent_id");
  CREATE INDEX "sectors_faqs_locale_idx" ON "sectors_faqs" USING btree ("_locale");
  CREATE INDEX "sectors_rels_order_idx" ON "sectors_rels" USING btree ("order");
  CREATE INDEX "sectors_rels_parent_idx" ON "sectors_rels" USING btree ("parent_id");
  CREATE INDEX "sectors_rels_path_idx" ON "sectors_rels" USING btree ("path");
  CREATE INDEX "sectors_rels_services_id_idx" ON "sectors_rels" USING btree ("services_id");
  CREATE INDEX "_sectors_v_version_challenges_order_idx" ON "_sectors_v_version_challenges" USING btree ("_order");
  CREATE INDEX "_sectors_v_version_challenges_parent_id_idx" ON "_sectors_v_version_challenges" USING btree ("_parent_id");
  CREATE INDEX "_sectors_v_version_challenges_locale_idx" ON "_sectors_v_version_challenges" USING btree ("_locale");
  CREATE INDEX "_sectors_v_version_faqs_order_idx" ON "_sectors_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_sectors_v_version_faqs_parent_id_idx" ON "_sectors_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_sectors_v_version_faqs_locale_idx" ON "_sectors_v_version_faqs" USING btree ("_locale");
  CREATE INDEX "_sectors_v_rels_order_idx" ON "_sectors_v_rels" USING btree ("order");
  CREATE INDEX "_sectors_v_rels_parent_idx" ON "_sectors_v_rels" USING btree ("parent_id");
  CREATE INDEX "_sectors_v_rels_path_idx" ON "_sectors_v_rels" USING btree ("path");
  CREATE INDEX "_sectors_v_rels_services_id_idx" ON "_sectors_v_rels" USING btree ("services_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "sectors_challenges" CASCADE;
  DROP TABLE "sectors_faqs" CASCADE;
  DROP TABLE "sectors_rels" CASCADE;
  DROP TABLE "_sectors_v_version_challenges" CASCADE;
  DROP TABLE "_sectors_v_version_faqs" CASCADE;
  DROP TABLE "_sectors_v_rels" CASCADE;
  ALTER TABLE "sectors" DROP COLUMN "page_enabled";
  ALTER TABLE "sectors_locales" DROP COLUMN "h1";
  ALTER TABLE "sectors_locales" DROP COLUMN "intro";
  ALTER TABLE "sectors_locales" DROP COLUMN "approach";
  ALTER TABLE "_sectors_v" DROP COLUMN "version_page_enabled";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_h1";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_intro";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_approach";`)
}
