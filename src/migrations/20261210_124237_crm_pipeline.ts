import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_lost_reason" AS ENUM('budget', 'competitor', 'postponed', 'no-answer', 'off-target', 'other');
  CREATE TYPE "public"."enum_lead_tasks_type" AS ENUM('call', 'whatsapp', 'email', 'meeting', 'proposal', 'follow-up');
  CREATE TYPE "public"."enum_ad_spend_channel" AS ENUM('paid-search', 'paid-social');
  ALTER TYPE "public"."enum_leads_status" ADD VALUE 'to-contact' BEFORE 'contacted';
  ALTER TYPE "public"."enum_leads_status" ADD VALUE 'meeting' BEFORE 'proposal';
  ALTER TYPE "public"."enum_leads_status" ADD VALUE 'negotiation' BEFORE 'won';
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'crmReminders' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'crmReminders' BEFORE 'schedulePublish';
  CREATE TABLE "leads_activity" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at" timestamp(3) with time zone,
  	"type" varchar,
  	"text" varchar,
  	"by" varchar
  );
  
  CREATE TABLE "lead_tasks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"lead_id" integer NOT NULL,
  	"owner_id" integer,
  	"due_at" timestamp(3) with time zone NOT NULL,
  	"type" "enum_lead_tasks_type" DEFAULT 'call',
  	"done" boolean DEFAULT false,
  	"reminded" boolean DEFAULT false,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "ad_spend" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"month" varchar NOT NULL,
  	"channel" "enum_ad_spend_channel" NOT NULL,
  	"amount" numeric NOT NULL,
  	"note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "leads" ADD COLUMN "lost_reason" "enum_leads_lost_reason";
  ALTER TABLE "leads" ADD COLUMN "score" numeric;
  ALTER TABLE "leads" ADD COLUMN "grade" varchar;
  ALTER TABLE "leads" ADD COLUMN "channel" varchar;
  ALTER TABLE "leads" ADD COLUMN "score_details" jsonb;
  ALTER TABLE "leads" ADD COLUMN "next_action" varchar;
  ALTER TABLE "leads" ADD COLUMN "next_action_at" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "deal_value" numeric;
  ALTER TABLE "leads" ADD COLUMN "expected_close_date" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "first_response_at" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "qualified_at" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "closed_at" timestamp(3) with time zone;
  ALTER TABLE "payload_jobs" ADD COLUMN "meta" jsonb;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "lead_tasks_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "ad_spend_id" integer;
  ALTER TABLE "leads_activity" ADD CONSTRAINT "leads_activity_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lead_tasks" ADD CONSTRAINT "lead_tasks_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lead_tasks" ADD CONSTRAINT "lead_tasks_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "leads_activity_order_idx" ON "leads_activity" USING btree ("_order");
  CREATE INDEX "leads_activity_parent_id_idx" ON "leads_activity" USING btree ("_parent_id");
  CREATE INDEX "lead_tasks_lead_idx" ON "lead_tasks" USING btree ("lead_id");
  CREATE INDEX "lead_tasks_owner_idx" ON "lead_tasks" USING btree ("owner_id");
  CREATE INDEX "lead_tasks_updated_at_idx" ON "lead_tasks" USING btree ("updated_at");
  CREATE INDEX "lead_tasks_created_at_idx" ON "lead_tasks" USING btree ("created_at");
  CREATE INDEX "ad_spend_updated_at_idx" ON "ad_spend" USING btree ("updated_at");
  CREATE INDEX "ad_spend_created_at_idx" ON "ad_spend" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lead_tasks_fk" FOREIGN KEY ("lead_tasks_id") REFERENCES "public"."lead_tasks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ad_spend_fk" FOREIGN KEY ("ad_spend_id") REFERENCES "public"."ad_spend"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_lead_tasks_id_idx" ON "payload_locked_documents_rels" USING btree ("lead_tasks_id");
  CREATE INDEX "payload_locked_documents_rels_ad_spend_id_idx" ON "payload_locked_documents_rels" USING btree ("ad_spend_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads_activity" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "lead_tasks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ad_spend" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "leads_activity" CASCADE;
  DROP TABLE "lead_tasks" CASCADE;
  DROP TABLE "ad_spend" CASCADE;
  DROP TABLE "payload_jobs_stats" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_lead_tasks_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_ad_spend_fk";
  
  ALTER TABLE "leads" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "leads" ALTER COLUMN "status" SET DEFAULT 'new'::text;
  DROP TYPE "public"."enum_leads_status";
  CREATE TYPE "public"."enum_leads_status" AS ENUM('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam');
  ALTER TABLE "leads" ALTER COLUMN "status" SET DEFAULT 'new'::"public"."enum_leads_status";
  ALTER TABLE "leads" ALTER COLUMN "status" SET DATA TYPE "public"."enum_leads_status" USING "status"::"public"."enum_leads_status";
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "payload_locked_documents_rels_lead_tasks_id_idx";
  DROP INDEX "payload_locked_documents_rels_ad_spend_id_idx";
  ALTER TABLE "leads" DROP COLUMN "lost_reason";
  ALTER TABLE "leads" DROP COLUMN "score";
  ALTER TABLE "leads" DROP COLUMN "grade";
  ALTER TABLE "leads" DROP COLUMN "channel";
  ALTER TABLE "leads" DROP COLUMN "score_details";
  ALTER TABLE "leads" DROP COLUMN "next_action";
  ALTER TABLE "leads" DROP COLUMN "next_action_at";
  ALTER TABLE "leads" DROP COLUMN "deal_value";
  ALTER TABLE "leads" DROP COLUMN "expected_close_date";
  ALTER TABLE "leads" DROP COLUMN "first_response_at";
  ALTER TABLE "leads" DROP COLUMN "qualified_at";
  ALTER TABLE "leads" DROP COLUMN "closed_at";
  ALTER TABLE "payload_jobs" DROP COLUMN "meta";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "lead_tasks_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "ad_spend_id";
  DROP TYPE "public"."enum_leads_lost_reason";
  DROP TYPE "public"."enum_lead_tasks_type";
  DROP TYPE "public"."enum_ad_spend_channel";`)
}
