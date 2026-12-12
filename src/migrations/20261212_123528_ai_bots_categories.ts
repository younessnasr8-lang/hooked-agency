import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_allowed_ai_bots";
  CREATE TYPE "public"."enum_site_settings_allowed_ai_bots" AS ENUM('OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User', 'Claude-User', 'Perplexity-User', 'GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent');
  ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE "public"."enum_site_settings_allowed_ai_bots" USING "value"::"public"."enum_site_settings_allowed_ai_bots";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_allowed_ai_bots";
  CREATE TYPE "public"."enum_site_settings_allowed_ai_bots" AS ENUM('OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Google-Extended', 'ClaudeBot', 'Claude-SearchBot', 'Applebot-Extended', 'CCBot');
  ALTER TABLE "site_settings_allowed_ai_bots" ALTER COLUMN "value" SET DATA TYPE "public"."enum_site_settings_allowed_ai_bots" USING "value"::"public"."enum_site_settings_allowed_ai_bots";`)
}
