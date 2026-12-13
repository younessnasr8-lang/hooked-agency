import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Correctif de 20261213_204629_marketing_tracking : le champ « locales » des scripts (select multiple) produisait la
 * table « tracking_scripts_locales », nom réservé par Payload aux champs localisés → requêtes en échec.
 * Champ renommé « languages ». Tables encore vides (module jamais utilisé en production) : suppression puis recréation.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE IF EXISTS "tracking_scripts_locales" CASCADE;
  DROP TABLE IF EXISTS "_tracking_scripts_v_version_locales" CASCADE;
  DROP TYPE IF EXISTS "public"."enum_tracking_scripts_locales";
  DROP TYPE IF EXISTS "public"."enum__tracking_scripts_v_version_locales";
  CREATE TYPE "public"."enum_tracking_scripts_languages" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_languages" AS ENUM('fr', 'en', 'ar');
  CREATE TABLE "tracking_scripts_languages" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_tracking_scripts_languages",
  	"id" serial PRIMARY KEY NOT NULL
  );
  CREATE TABLE "_tracking_scripts_v_version_languages" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__tracking_scripts_v_version_languages",
  	"id" serial PRIMARY KEY NOT NULL
  );
  ALTER TABLE "tracking_scripts_languages" ADD CONSTRAINT "tracking_scripts_languages_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v_version_languages" ADD CONSTRAINT "_tracking_scripts_v_version_languages_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tracking_scripts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "tracking_scripts_languages_order_idx" ON "tracking_scripts_languages" USING btree ("order");
  CREATE INDEX "tracking_scripts_languages_parent_idx" ON "tracking_scripts_languages" USING btree ("parent_id");
  CREATE INDEX "_tracking_scripts_v_version_languages_order_idx" ON "_tracking_scripts_v_version_languages" USING btree ("order");
  CREATE INDEX "_tracking_scripts_v_version_languages_parent_idx" ON "_tracking_scripts_v_version_languages" USING btree ("parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE IF EXISTS "tracking_scripts_languages" CASCADE;
  DROP TABLE IF EXISTS "_tracking_scripts_v_version_languages" CASCADE;
  DROP TYPE IF EXISTS "public"."enum_tracking_scripts_languages";
  DROP TYPE IF EXISTS "public"."enum__tracking_scripts_v_version_languages";
  CREATE TYPE "public"."enum_tracking_scripts_locales" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_locales" AS ENUM('fr', 'en', 'ar');
  CREATE TABLE "tracking_scripts_locales" ("order" integer NOT NULL, "parent_id" integer NOT NULL, "value" "enum_tracking_scripts_locales", "id" serial PRIMARY KEY NOT NULL);
  CREATE TABLE "_tracking_scripts_v_version_locales" ("order" integer NOT NULL, "parent_id" integer NOT NULL, "value" "enum__tracking_scripts_v_version_locales", "id" serial PRIMARY KEY NOT NULL);
  ALTER TABLE "tracking_scripts_locales" ADD CONSTRAINT "tracking_scripts_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v_version_locales" ADD CONSTRAINT "_tracking_scripts_v_version_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tracking_scripts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "tracking_scripts_locales_order_idx" ON "tracking_scripts_locales" USING btree ("order");
  CREATE INDEX "tracking_scripts_locales_parent_idx" ON "tracking_scripts_locales" USING btree ("parent_id");
  CREATE INDEX "_tracking_scripts_v_version_locales_order_idx" ON "_tracking_scripts_v_version_locales" USING btree ("order");
  CREATE INDEX "_tracking_scripts_v_version_locales_parent_idx" ON "_tracking_scripts_v_version_locales" USING btree ("parent_id");`)
}
