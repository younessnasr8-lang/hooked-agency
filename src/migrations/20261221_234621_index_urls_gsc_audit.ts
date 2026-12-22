import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_index_urls_audit_action" AS ENUM('fixed', 'legitimate', 'enrich', 'links', 'request', 'watch');
  ALTER TABLE "index_urls" ADD COLUMN "gsc_report_reason" varchar;
  ALTER TABLE "index_urls" ADD COLUMN "gsc_report_seen_at" timestamp(3) with time zone;
  ALTER TABLE "index_urls" ADD COLUMN "audit_action" "enum_index_urls_audit_action";
  ALTER TABLE "index_urls" ADD COLUMN "audit_diagnosis" varchar;
  ALTER TABLE "index_urls" ADD COLUMN "audit_at" timestamp(3) with time zone;
  CREATE INDEX "index_urls_gsc_report_reason_idx" ON "index_urls" USING btree ("gsc_report_reason");
  CREATE INDEX "index_urls_audit_action_idx" ON "index_urls" USING btree ("audit_action");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "index_urls_gsc_report_reason_idx";
  DROP INDEX "index_urls_audit_action_idx";
  ALTER TABLE "index_urls" DROP COLUMN "gsc_report_reason";
  ALTER TABLE "index_urls" DROP COLUMN "gsc_report_seen_at";
  ALTER TABLE "index_urls" DROP COLUMN "audit_action";
  ALTER TABLE "index_urls" DROP COLUMN "audit_diagnosis";
  ALTER TABLE "index_urls" DROP COLUMN "audit_at";
  DROP TYPE "public"."enum_index_urls_audit_action";`)
}
