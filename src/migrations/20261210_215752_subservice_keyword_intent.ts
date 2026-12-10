import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_sub_services_intent" AS ENUM('commercial', 'transactional', 'informational');
  CREATE TYPE "public"."enum__services_v_version_sub_services_intent" AS ENUM('commercial', 'transactional', 'informational');
  ALTER TABLE "services_sub_services" ADD COLUMN "keyword" varchar;
  ALTER TABLE "services_sub_services" ADD COLUMN "intent" "enum_services_sub_services_intent";
  ALTER TABLE "_services_v_version_sub_services" ADD COLUMN "keyword" varchar;
  ALTER TABLE "_services_v_version_sub_services" ADD COLUMN "intent" "enum__services_v_version_sub_services_intent";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_sub_services" DROP COLUMN "keyword";
  ALTER TABLE "services_sub_services" DROP COLUMN "intent";
  ALTER TABLE "_services_v_version_sub_services" DROP COLUMN "keyword";
  ALTER TABLE "_services_v_version_sub_services" DROP COLUMN "intent";
  DROP TYPE "public"."enum_services_sub_services_intent";
  DROP TYPE "public"."enum__services_v_version_sub_services_intent";`)
}
