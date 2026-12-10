import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_media_category" ADD VALUE 'service-illustration' BEFORE 'other';
  ALTER TYPE "public"."enum_media_category" ADD VALUE 'subservice-illustration' BEFORE 'other';
  ALTER TYPE "public"."enum_media_category" ADD VALUE 'city-illustration' BEFORE 'other';
  ALTER TYPE "public"."enum_media_category" ADD VALUE 'sector-illustration' BEFORE 'other';
  ALTER TABLE "services_sub_services" ADD COLUMN "image_id" integer;
  ALTER TABLE "services" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "_services_v_version_sub_services" ADD COLUMN "image_id" integer;
  ALTER TABLE "_services_v" ADD COLUMN "version_hero_image_id" integer;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_avif_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_avif_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_avif_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_avif_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_avif_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_avif_filename" varchar;
  ALTER TABLE "services_sub_services" ADD CONSTRAINT "services_sub_services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_version_sub_services" ADD CONSTRAINT "_services_v_version_sub_services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_sub_services_image_idx" ON "services_sub_services" USING btree ("image_id");
  CREATE INDEX "services_hero_image_idx" ON "services" USING btree ("hero_image_id");
  CREATE INDEX "_services_v_version_sub_services_image_idx" ON "_services_v_version_sub_services" USING btree ("image_id");
  CREATE INDEX "_services_v_version_version_hero_image_idx" ON "_services_v" USING btree ("version_hero_image_id");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_avif_sizes_card_avif_filename_idx" ON "media" USING btree ("sizes_card_avif_filename");
  CREATE INDEX "media_sizes_hero_avif_sizes_hero_avif_filename_idx" ON "media" USING btree ("sizes_hero_avif_filename");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_sub_services" DROP CONSTRAINT "services_sub_services_image_id_media_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_hero_image_id_media_id_fk";
  
  ALTER TABLE "_services_v_version_sub_services" DROP CONSTRAINT "_services_v_version_sub_services_image_id_media_id_fk";
  
  ALTER TABLE "_services_v" DROP CONSTRAINT "_services_v_version_hero_image_id_media_id_fk";
  
  ALTER TABLE "media" ALTER COLUMN "category" SET DATA TYPE text;
  DROP TYPE "public"."enum_media_category";
  CREATE TYPE "public"."enum_media_category" AS ENUM('office', 'team', 'work', 'shooting', 'clients', 'sectors', 'city', 'logos', 'video', 'other');
  ALTER TABLE "media" ALTER COLUMN "category" SET DATA TYPE "public"."enum_media_category" USING "category"::"public"."enum_media_category";
  DROP INDEX "services_sub_services_image_idx";
  DROP INDEX "services_hero_image_idx";
  DROP INDEX "_services_v_version_sub_services_image_idx";
  DROP INDEX "_services_v_version_version_hero_image_idx";
  DROP INDEX "media_sizes_thumb_sizes_thumb_filename_idx";
  DROP INDEX "media_sizes_card_avif_sizes_card_avif_filename_idx";
  DROP INDEX "media_sizes_hero_avif_sizes_hero_avif_filename_idx";
  ALTER TABLE "services_sub_services" DROP COLUMN "image_id";
  ALTER TABLE "services" DROP COLUMN "hero_image_id";
  ALTER TABLE "_services_v_version_sub_services" DROP COLUMN "image_id";
  ALTER TABLE "_services_v" DROP COLUMN "version_hero_image_id";
  ALTER TABLE "media" DROP COLUMN "sizes_thumb_url";
  ALTER TABLE "media" DROP COLUMN "sizes_thumb_width";
  ALTER TABLE "media" DROP COLUMN "sizes_thumb_height";
  ALTER TABLE "media" DROP COLUMN "sizes_thumb_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_thumb_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_thumb_filename";
  ALTER TABLE "media" DROP COLUMN "sizes_card_avif_url";
  ALTER TABLE "media" DROP COLUMN "sizes_card_avif_width";
  ALTER TABLE "media" DROP COLUMN "sizes_card_avif_height";
  ALTER TABLE "media" DROP COLUMN "sizes_card_avif_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_card_avif_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_card_avif_filename";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_avif_url";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_avif_width";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_avif_height";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_avif_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_avif_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_avif_filename";`)
}
