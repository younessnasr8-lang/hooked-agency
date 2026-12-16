import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_coverage_decisions_ownership" AS ENUM('automatic', 'manual');
  ALTER TABLE "coverage_decisions" ADD COLUMN "ownership" "enum_coverage_decisions_ownership" DEFAULT 'automatic' NOT NULL;
  ALTER TABLE "coverage_decisions" ADD COLUMN "locked" boolean DEFAULT false;
  ALTER TABLE "coverage_decisions" ADD COLUMN "decided_by_id" integer;
  ALTER TABLE "coverage_decisions" ADD COLUMN "decided_at" timestamp(3) with time zone;
  ALTER TABLE "coverage_decisions" ADD CONSTRAINT "coverage_decisions_decided_by_id_users_id_fk" FOREIGN KEY ("decided_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "coverage_decisions_decided_by_idx" ON "coverage_decisions" USING btree ("decided_by_id");`)
  // Décisions existantes dont le motif n'est pas écrit par un script : décisions humaines, manuelles et verrouillées.
  await db.execute(sql`
  UPDATE "coverage_decisions" SET "ownership" = 'manual', "locked" = true
  WHERE "reason" !~ '^(Demande locale mesurée|Aucune demande locale mesurée|Réexamen multicritère)';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "coverage_decisions" DROP CONSTRAINT "coverage_decisions_decided_by_id_users_id_fk";
  
  DROP INDEX "coverage_decisions_decided_by_idx";
  ALTER TABLE "coverage_decisions" DROP COLUMN "ownership";
  ALTER TABLE "coverage_decisions" DROP COLUMN "locked";
  ALTER TABLE "coverage_decisions" DROP COLUMN "decided_by_id";
  ALTER TABLE "coverage_decisions" DROP COLUMN "decided_at";
  DROP TYPE "public"."enum_coverage_decisions_ownership";`)
}
