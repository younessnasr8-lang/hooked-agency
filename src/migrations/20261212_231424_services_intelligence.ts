import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" ADD COLUMN "show_in_menu" boolean DEFAULT true;
  ALTER TABLE "services" ADD COLUMN "classifier_terms" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "search_label" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "search_label_plural" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_show_in_menu" boolean DEFAULT true;
  ALTER TABLE "_services_v" ADD COLUMN "version_classifier_terms" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_search_label" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_search_label_plural" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" DROP COLUMN "show_in_menu";
  ALTER TABLE "services" DROP COLUMN "classifier_terms";
  ALTER TABLE "services_locales" DROP COLUMN "search_label";
  ALTER TABLE "services_locales" DROP COLUMN "search_label_plural";
  ALTER TABLE "_services_v" DROP COLUMN "version_show_in_menu";
  ALTER TABLE "_services_v" DROP COLUMN "version_classifier_terms";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_search_label";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_search_label_plural";`)
}
