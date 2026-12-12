import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_security_events_type" AS ENUM('login-success', 'login-failed', 'login-locked', 'login-rate-limited', 'logout', '2fa-enrolled', '2fa-success', '2fa-failed', '2fa-recovery-used', '2fa-reset', 'session-revoked', 'role-changed', 'user-created', 'user-deleted', 'password-changed', 'settings-changed', 'redirect-changed', 'export', 'lead-viewed', 'lead-changed', 'bulk-publish', 'external-links', 'csp-report', 'scan', 'incident', 'alert');
  CREATE TYPE "public"."enum_security_events_severity" AS ENUM('info', 'warning', 'critical');
  CREATE TABLE "security_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_security_events_type" NOT NULL,
  	"severity" "enum_security_events_severity" DEFAULT 'info',
  	"summary" varchar,
  	"user_id" integer,
  	"email" varchar,
  	"ip" varchar,
  	"user_agent" varchar,
  	"details" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users" ADD COLUMN "two_factor_enabled" boolean DEFAULT false;
  ALTER TABLE "users" ADD COLUMN "two_factor_secret" varchar;
  ALTER TABLE "users" ADD COLUMN "two_factor_pending" varchar;
  ALTER TABLE "users" ADD COLUMN "two_factor_recovery" jsonb;
  ALTER TABLE "users" ADD COLUMN "two_factor_last_step" numeric;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "security_events_id" integer;
  ALTER TABLE "security_events" ADD CONSTRAINT "security_events_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "security_events_type_idx" ON "security_events" USING btree ("type");
  CREATE INDEX "security_events_severity_idx" ON "security_events" USING btree ("severity");
  CREATE INDEX "security_events_user_idx" ON "security_events" USING btree ("user_id");
  CREATE INDEX "security_events_email_idx" ON "security_events" USING btree ("email");
  CREATE INDEX "security_events_ip_idx" ON "security_events" USING btree ("ip");
  CREATE INDEX "security_events_updated_at_idx" ON "security_events" USING btree ("updated_at");
  CREATE INDEX "security_events_created_at_idx" ON "security_events" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_security_events_fk" FOREIGN KEY ("security_events_id") REFERENCES "public"."security_events"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_security_events_id_idx" ON "payload_locked_documents_rels" USING btree ("security_events_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "security_events" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "security_events" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_security_events_fk";
  
  DROP INDEX "payload_locked_documents_rels_security_events_id_idx";
  ALTER TABLE "users" DROP COLUMN "two_factor_enabled";
  ALTER TABLE "users" DROP COLUMN "two_factor_secret";
  ALTER TABLE "users" DROP COLUMN "two_factor_pending";
  ALTER TABLE "users" DROP COLUMN "two_factor_recovery";
  ALTER TABLE "users" DROP COLUMN "two_factor_last_step";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "security_events_id";
  DROP TYPE "public"."enum_security_events_type";
  DROP TYPE "public"."enum_security_events_severity";`)
}
