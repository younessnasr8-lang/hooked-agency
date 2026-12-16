import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_media_optimization_status" AS ENUM('done', 'skipped', 'failed');
  CREATE TYPE "public"."enum_media_alt_origin" AS ENUM('manual', 'auto');
  CREATE TABLE "media_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quality" numeric DEFAULT 82 NOT NULL,
  	"max_width" numeric DEFAULT 2560 NOT NULL,
  	"auto_metadata" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "media_locales" ALTER COLUMN "alt" DROP NOT NULL;
  ALTER TABLE "media" ADD COLUMN "content_hash" varchar;
  ALTER TABLE "media" ADD COLUMN "optimization_status" "enum_media_optimization_status";
  ALTER TABLE "media" ADD COLUMN "optimization_original_bytes" numeric;
  ALTER TABLE "media" ADD COLUMN "optimization_stored_bytes" numeric;
  ALTER TABLE "media" ADD COLUMN "optimization_note" varchar;
  ALTER TABLE "media" ADD COLUMN "optimization_attempts" numeric;
  ALTER TABLE "media" ADD COLUMN "optimization_processed_at" timestamp(3) with time zone;
  ALTER TABLE "media_locales" ADD COLUMN "alt_origin" "enum_media_alt_origin" DEFAULT 'manual';
  CREATE INDEX "media_content_hash_idx" ON "media" USING btree ("content_hash");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media_settings" CASCADE;
  DROP INDEX "media_content_hash_idx";
  ALTER TABLE "media_locales" ALTER COLUMN "alt" SET NOT NULL;
  ALTER TABLE "media" DROP COLUMN "content_hash";
  ALTER TABLE "media" DROP COLUMN "optimization_status";
  ALTER TABLE "media" DROP COLUMN "optimization_original_bytes";
  ALTER TABLE "media" DROP COLUMN "optimization_stored_bytes";
  ALTER TABLE "media" DROP COLUMN "optimization_note";
  ALTER TABLE "media" DROP COLUMN "optimization_attempts";
  ALTER TABLE "media" DROP COLUMN "optimization_processed_at";
  ALTER TABLE "media_locales" DROP COLUMN "alt_origin";
  DROP TYPE "public"."enum_media_optimization_status";
  DROP TYPE "public"."enum_media_alt_origin";`)
}
