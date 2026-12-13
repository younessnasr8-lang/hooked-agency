import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_ai_traffic_verification" AS ENUM('verified', 'spoofed', 'unverifiable');
  ALTER TABLE "ai_traffic" ADD COLUMN "verification" "enum_ai_traffic_verification" DEFAULT 'unverifiable';
  CREATE INDEX "ai_traffic_verification_idx" ON "ai_traffic" USING btree ("verification");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "ai_traffic_verification_idx";
  ALTER TABLE "ai_traffic" DROP COLUMN "verification";
  DROP TYPE "public"."enum_ai_traffic_verification";`)
}
