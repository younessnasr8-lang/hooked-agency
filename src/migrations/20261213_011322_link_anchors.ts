import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_locales" ADD COLUMN "link_anchors" varchar;
  ALTER TABLE "_services_v_locales" ADD COLUMN "version_link_anchors" varchar;
  ALTER TABLE "sectors_locales" ADD COLUMN "link_anchors" varchar;
  ALTER TABLE "_sectors_v_locales" ADD COLUMN "version_link_anchors" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_locales" DROP COLUMN "link_anchors";
  ALTER TABLE "_services_v_locales" DROP COLUMN "version_link_anchors";
  ALTER TABLE "sectors_locales" DROP COLUMN "link_anchors";
  ALTER TABLE "_sectors_v_locales" DROP COLUMN "version_link_anchors";`)
}
