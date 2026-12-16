import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_media_source_origin" ADD VALUE 'screenshot';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ALTER COLUMN "source_origin" SET DATA TYPE text;
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DEFAULT 'upload'::text;
  DROP TYPE "public"."enum_media_source_origin";
  CREATE TYPE "public"."enum_media_source_origin" AS ENUM('upload', 'drive', 'youtube');
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DEFAULT 'upload'::"public"."enum_media_source_origin";
  ALTER TABLE "media" ALTER COLUMN "source_origin" SET DATA TYPE "public"."enum_media_source_origin" USING "source_origin"::"public"."enum_media_source_origin";`)
}
