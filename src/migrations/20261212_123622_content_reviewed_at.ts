import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "faqs_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "services_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "service_categories_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "cities_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "sectors_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "local_services_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_local_services_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "case_studies_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_case_studies_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "posts_locales" ADD COLUMN "content_reviewed_at" timestamp(3) with time zone;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_content_reviewed_at" timestamp(3) with time zone;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_content_reviewed_at";
  ALTER TABLE "faqs_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "services_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_content_reviewed_at";
  ALTER TABLE "service_categories_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "cities_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_content_reviewed_at";
  ALTER TABLE "sectors_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_content_reviewed_at";
  ALTER TABLE "local_services_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_local_services_v_locales" DROP COLUMN "version_content_reviewed_at";
  ALTER TABLE "case_studies_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_case_studies_v_locales" DROP COLUMN "version_content_reviewed_at";
  ALTER TABLE "posts_locales" DROP COLUMN "content_reviewed_at";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_content_reviewed_at";`)
}
