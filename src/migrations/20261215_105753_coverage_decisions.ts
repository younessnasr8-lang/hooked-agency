import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_coverage_decisions_decision" AS ENUM('in-progress', 'consolidated', 'deferred');
  CREATE TABLE "coverage_decisions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"service_id" integer NOT NULL,
  	"city_id" integer,
  	"decision" "enum_coverage_decisions_decision" NOT NULL,
  	"reason" varchar NOT NULL,
  	"review_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "coverage_decisions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"cities_id" integer,
  	"local_services_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "coverage_decisions_id" integer;
  ALTER TABLE "coverage_decisions" ADD CONSTRAINT "coverage_decisions_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "coverage_decisions" ADD CONSTRAINT "coverage_decisions_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "coverage_decisions_rels" ADD CONSTRAINT "coverage_decisions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."coverage_decisions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "coverage_decisions_rels" ADD CONSTRAINT "coverage_decisions_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "coverage_decisions_rels" ADD CONSTRAINT "coverage_decisions_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "coverage_decisions_rels" ADD CONSTRAINT "coverage_decisions_rels_local_services_fk" FOREIGN KEY ("local_services_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "coverage_decisions_service_idx" ON "coverage_decisions" USING btree ("service_id");
  CREATE INDEX "coverage_decisions_city_idx" ON "coverage_decisions" USING btree ("city_id");
  CREATE INDEX "coverage_decisions_updated_at_idx" ON "coverage_decisions" USING btree ("updated_at");
  CREATE INDEX "coverage_decisions_created_at_idx" ON "coverage_decisions" USING btree ("created_at");
  CREATE UNIQUE INDEX "service_city_idx" ON "coverage_decisions" USING btree ("service_id","city_id");
  CREATE INDEX "coverage_decisions_rels_order_idx" ON "coverage_decisions_rels" USING btree ("order");
  CREATE INDEX "coverage_decisions_rels_parent_idx" ON "coverage_decisions_rels" USING btree ("parent_id");
  CREATE INDEX "coverage_decisions_rels_path_idx" ON "coverage_decisions_rels" USING btree ("path");
  CREATE INDEX "coverage_decisions_rels_services_id_idx" ON "coverage_decisions_rels" USING btree ("services_id");
  CREATE INDEX "coverage_decisions_rels_cities_id_idx" ON "coverage_decisions_rels" USING btree ("cities_id");
  CREATE INDEX "coverage_decisions_rels_local_services_id_idx" ON "coverage_decisions_rels" USING btree ("local_services_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_coverage_decisions_fk" FOREIGN KEY ("coverage_decisions_id") REFERENCES "public"."coverage_decisions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_coverage_decisions_id_idx" ON "payload_locked_documents_rels" USING btree ("coverage_decisions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "coverage_decisions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "coverage_decisions_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "coverage_decisions" CASCADE;
  DROP TABLE "coverage_decisions_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_coverage_decisions_fk";
  
  DROP INDEX "payload_locked_documents_rels_coverage_decisions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "coverage_decisions_id";
  DROP TYPE "public"."enum_coverage_decisions_decision";`)
}
