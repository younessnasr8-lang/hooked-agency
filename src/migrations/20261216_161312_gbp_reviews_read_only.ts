import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "reviews" DROP CONSTRAINT "reviews_reply_approved_by_id_users_id_fk";
  
  ALTER TABLE "reviews_rels" DROP CONSTRAINT "reviews_rels_sectors_fk";
  
  ALTER TABLE "reviews_rels" DROP CONSTRAINT "reviews_rels_case_studies_fk";
  
  DROP INDEX "reviews_reply_approved_by_idx";
  DROP INDEX "reviews_rels_sectors_id_idx";
  DROP INDEX "reviews_rels_case_studies_id_idx";
  ALTER TABLE "reviews" ADD COLUMN "display_order" numeric;
  ALTER TABLE "reviews" DROP COLUMN "reply_draft";
  ALTER TABLE "reviews" DROP COLUMN "reply_status";
  ALTER TABLE "reviews" DROP COLUMN "reply_error";
  ALTER TABLE "reviews" DROP COLUMN "reply_approved_by_id";
  ALTER TABLE "reviews" DROP COLUMN "featured";
  ALTER TABLE "reviews_rels" DROP COLUMN "sectors_id";
  ALTER TABLE "reviews_rels" DROP COLUMN "case_studies_id";
  DROP TYPE "public"."enum_reviews_reply_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_reviews_reply_status" AS ENUM('none', 'published', 'failed');
  ALTER TABLE "reviews" ADD COLUMN "reply_draft" varchar;
  ALTER TABLE "reviews" ADD COLUMN "reply_status" "enum_reviews_reply_status" DEFAULT 'none';
  ALTER TABLE "reviews" ADD COLUMN "reply_error" varchar;
  ALTER TABLE "reviews" ADD COLUMN "reply_approved_by_id" integer;
  ALTER TABLE "reviews" ADD COLUMN "featured" boolean DEFAULT false;
  ALTER TABLE "reviews_rels" ADD COLUMN "sectors_id" integer;
  ALTER TABLE "reviews_rels" ADD COLUMN "case_studies_id" integer;
  ALTER TABLE "reviews" ADD CONSTRAINT "reviews_reply_approved_by_id_users_id_fk" FOREIGN KEY ("reply_approved_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "reviews_reply_approved_by_idx" ON "reviews" USING btree ("reply_approved_by_id");
  CREATE INDEX "reviews_rels_sectors_id_idx" ON "reviews_rels" USING btree ("sectors_id");
  CREATE INDEX "reviews_rels_case_studies_id_idx" ON "reviews_rels" USING btree ("case_studies_id");
  ALTER TABLE "reviews" DROP COLUMN "display_order";`)
}
