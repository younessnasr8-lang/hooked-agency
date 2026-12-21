import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_search_console_connection_status" AS ENUM('disconnected', 'connected', 'reauth-required', 'error');
  CREATE TABLE "search_console_connection" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_search_console_connection_status" DEFAULT 'disconnected',
  	"site" varchar,
  	"permission_level" varchar,
  	"granted_scopes" varchar,
  	"connected_at" timestamp(3) with time zone,
  	"connected_by_id" integer,
  	"refresh_token_enc" varchar,
  	"token_updated_at" timestamp(3) with time zone,
  	"last_error" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "search_console_connection" ADD CONSTRAINT "search_console_connection_connected_by_id_users_id_fk" FOREIGN KEY ("connected_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "search_console_connection_connected_by_idx" ON "search_console_connection" USING btree ("connected_by_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "search_console_connection" CASCADE;
  DROP TYPE "public"."enum_search_console_connection_status";`)
}
