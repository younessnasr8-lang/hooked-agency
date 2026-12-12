import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" ADD COLUMN "pricing_page_noindex" boolean DEFAULT false;
  ALTER TABLE "services" ADD COLUMN "pricing_page_noindex_reason" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_pricing_page_noindex" boolean DEFAULT false;
  ALTER TABLE "_services_v" ADD COLUMN "version_pricing_page_noindex_reason" varchar;
  ALTER TABLE "experts" ADD COLUMN "consent_confirmed" boolean DEFAULT false;
  ALTER TABLE "experts" ADD COLUMN "consent_date" timestamp(3) with time zone;
  ALTER TABLE "experts" ADD COLUMN "consent_proof" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" DROP COLUMN "pricing_page_noindex";
  ALTER TABLE "services" DROP COLUMN "pricing_page_noindex_reason";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_page_noindex";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_page_noindex_reason";
  ALTER TABLE "experts" DROP COLUMN "consent_confirmed";
  ALTER TABLE "experts" DROP COLUMN "consent_date";
  ALTER TABLE "experts" DROP COLUMN "consent_proof";`)
}
