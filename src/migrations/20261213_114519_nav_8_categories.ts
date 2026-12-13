import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_navigation_header_items_kind" ADD VALUE 'cases' BEFORE 'link';
  ALTER TYPE "public"."enum_navigation_header_items_kind" ADD VALUE 'resources' BEFORE 'link';
  ALTER TYPE "public"."enum_navigation_header_items_kind" ADD VALUE 'about' BEFORE 'link';
  ALTER TYPE "public"."enum__navigation_v_version_header_items_kind" ADD VALUE 'cases' BEFORE 'link';
  ALTER TYPE "public"."enum__navigation_v_version_header_items_kind" ADD VALUE 'resources' BEFORE 'link';
  ALTER TYPE "public"."enum__navigation_v_version_header_items_kind" ADD VALUE 'about' BEFORE 'link';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "navigation_header_items" ALTER COLUMN "kind" SET DATA TYPE text;
  ALTER TABLE "navigation_header_items" ALTER COLUMN "kind" SET DEFAULT 'link'::text;
  DROP TYPE "public"."enum_navigation_header_items_kind";
  CREATE TYPE "public"."enum_navigation_header_items_kind" AS ENUM('home', 'services', 'cities', 'sectors', 'link', 'submenu');
  ALTER TABLE "navigation_header_items" ALTER COLUMN "kind" SET DEFAULT 'link'::"public"."enum_navigation_header_items_kind";
  ALTER TABLE "navigation_header_items" ALTER COLUMN "kind" SET DATA TYPE "public"."enum_navigation_header_items_kind" USING "kind"::"public"."enum_navigation_header_items_kind";
  ALTER TABLE "_navigation_v_version_header_items" ALTER COLUMN "kind" SET DATA TYPE text;
  ALTER TABLE "_navigation_v_version_header_items" ALTER COLUMN "kind" SET DEFAULT 'link'::text;
  DROP TYPE "public"."enum__navigation_v_version_header_items_kind";
  CREATE TYPE "public"."enum__navigation_v_version_header_items_kind" AS ENUM('home', 'services', 'cities', 'sectors', 'link', 'submenu');
  ALTER TABLE "_navigation_v_version_header_items" ALTER COLUMN "kind" SET DEFAULT 'link'::"public"."enum__navigation_v_version_header_items_kind";
  ALTER TABLE "_navigation_v_version_header_items" ALTER COLUMN "kind" SET DATA TYPE "public"."enum__navigation_v_version_header_items_kind" USING "kind"::"public"."enum__navigation_v_version_header_items_kind";`)
}
