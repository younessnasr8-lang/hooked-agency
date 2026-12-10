import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_keywords_relevance" AS ENUM('target', 'secondary', 'off-target');
  ALTER TYPE "public"."enum_keywords_data_status" ADD VALUE 'range';
  ALTER TABLE "keywords" ADD COLUMN "volume_range" varchar;
  ALTER TABLE "keywords" ADD COLUMN "cpc_low" numeric;
  ALTER TABLE "keywords" ADD COLUMN "relevance" "enum_keywords_relevance";
  ALTER TABLE "keywords" ADD COLUMN "relevance_reason" varchar;
  ALTER TABLE "keywords" ADD COLUMN "trend3m" varchar;
  ALTER TABLE "keywords" ADD COLUMN "trend_yo_y" varchar;
  ALTER TABLE "keywords" ADD COLUMN "import_batch" varchar;
  CREATE INDEX "keywords_relevance_idx" ON "keywords" USING btree ("relevance");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "keywords" ALTER COLUMN "data_status" SET DATA TYPE text;
  ALTER TABLE "keywords" ALTER COLUMN "data_status" SET DEFAULT 'to-analyze'::text;
  DROP TYPE "public"."enum_keywords_data_status";
  CREATE TYPE "public"."enum_keywords_data_status" AS ENUM('to-analyze', 'measured');
  ALTER TABLE "keywords" ALTER COLUMN "data_status" SET DEFAULT 'to-analyze'::"public"."enum_keywords_data_status";
  ALTER TABLE "keywords" ALTER COLUMN "data_status" SET DATA TYPE "public"."enum_keywords_data_status" USING "data_status"::"public"."enum_keywords_data_status";
  DROP INDEX "keywords_relevance_idx";
  ALTER TABLE "keywords" DROP COLUMN "volume_range";
  ALTER TABLE "keywords" DROP COLUMN "cpc_low";
  ALTER TABLE "keywords" DROP COLUMN "relevance";
  ALTER TABLE "keywords" DROP COLUMN "relevance_reason";
  ALTER TABLE "keywords" DROP COLUMN "trend3m";
  ALTER TABLE "keywords" DROP COLUMN "trend_yo_y";
  ALTER TABLE "keywords" DROP COLUMN "import_batch";
  DROP TYPE "public"."enum_keywords_relevance";`)
}
