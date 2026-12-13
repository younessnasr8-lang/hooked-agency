import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_tracking_integrations_verifications_name" AS ENUM('google-site-verification', 'msvalidate.01', 'facebook-domain-verification', 'p:domain_verify', 'yandex-verification', 'ahrefs-site-verification', 'tiktok-developers-site-verification');
  CREATE TYPE "public"."enum_tracking_integrations_key" AS ENUM('gtm', 'ga4', 'google-ads', 'search-console', 'meta', 'tiktok', 'linkedin', 'microsoft-uet', 'bing-indexnow', 'clarity', 'custom-scripts', 'domain-verification', 'consent-mode');
  CREATE TYPE "public"."enum_tracking_integrations_load_via" AS ENUM('gtm', 'direct');
  CREATE TYPE "public"."enum_tracking_integrations_status" AS ENUM('unknown', 'ok', 'warning', 'error', 'not-configured');
  CREATE TYPE "public"."enum__tracking_integrations_v_version_verifications_name" AS ENUM('google-site-verification', 'msvalidate.01', 'facebook-domain-verification', 'p:domain_verify', 'yandex-verification', 'ahrefs-site-verification', 'tiktok-developers-site-verification');
  CREATE TYPE "public"."enum__tracking_integrations_v_version_key" AS ENUM('gtm', 'ga4', 'google-ads', 'search-console', 'meta', 'tiktok', 'linkedin', 'microsoft-uet', 'bing-indexnow', 'clarity', 'custom-scripts', 'domain-verification', 'consent-mode');
  CREATE TYPE "public"."enum__tracking_integrations_v_version_load_via" AS ENUM('gtm', 'direct');
  CREATE TYPE "public"."enum__tracking_integrations_v_version_status" AS ENUM('unknown', 'ok', 'warning', 'error', 'not-configured');
  CREATE TYPE "public"."enum_tracking_scripts_environments" AS ENUM('staging', 'production');
  CREATE TYPE "public"."enum_tracking_scripts_locales" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_tracking_scripts_page_types" AS ENUM('home', 'service', 'local-service', 'city', 'sector', 'page', 'post', 'blog', 'case-study', 'quote', 'tools', 'system');
  CREATE TYPE "public"."enum_tracking_scripts_kind" AS ENUM('meta-tag', 'external-script', 'json-ld', 'inline-js', 'html');
  CREATE TYPE "public"."enum_tracking_scripts_position" AS ENUM('head', 'body-start', 'body-end');
  CREATE TYPE "public"."enum_tracking_scripts_consent_category" AS ENUM('necessary', 'functional', 'analytics', 'marketing');
  CREATE TYPE "public"."enum_tracking_scripts_review_status" AS ENUM('pending', 'validated', 'blocked');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_environments" AS ENUM('staging', 'production');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_locales" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_page_types" AS ENUM('home', 'service', 'local-service', 'city', 'sector', 'page', 'post', 'blog', 'case-study', 'quote', 'tools', 'system');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_kind" AS ENUM('meta-tag', 'external-script', 'json-ld', 'inline-js', 'html');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_position" AS ENUM('head', 'body-start', 'body-end');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_consent_category" AS ENUM('necessary', 'functional', 'analytics', 'marketing');
  CREATE TYPE "public"."enum__tracking_scripts_v_version_review_status" AS ENUM('pending', 'validated', 'blocked');
  CREATE TYPE "public"."enum_tracking_events_params_source" AS ENUM('static', 'page', 'element');
  CREATE TYPE "public"."enum_tracking_events_source" AS ENUM('browser', 'server', 'crm');
  CREATE TYPE "public"."enum_tracking_events_trigger" AS ENUM('page_load', 'page_type', 'link_click', 'css_click', 'form_start', 'form_success', 'custom', 'crm_stage');
  CREATE TYPE "public"."enum__tracking_events_v_version_params_source" AS ENUM('static', 'page', 'element');
  CREATE TYPE "public"."enum__tracking_events_v_version_source" AS ENUM('browser', 'server', 'crm');
  CREATE TYPE "public"."enum__tracking_events_v_version_trigger" AS ENUM('page_load', 'page_type', 'link_click', 'css_click', 'form_start', 'form_success', 'custom', 'crm_stage');
  CREATE TYPE "public"."enum_tracking_logs_kind" AS ENUM('test', 'server-event', 'browser-debug', 'config-change', 'validation', 'kill-switch');
  CREATE TABLE "tracking_integrations_verifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" "enum_tracking_integrations_verifications_name",
  	"content" varchar
  );
  
  CREATE TABLE "tracking_integrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum_tracking_integrations_key" NOT NULL,
  	"label" varchar,
  	"enabled" boolean DEFAULT false,
  	"production_id" varchar,
  	"staging_id" varchar,
  	"load_via" "enum_tracking_integrations_load_via" DEFAULT 'gtm',
  	"settings_ads_lead_label" varchar,
  	"settings_gtm_auth" varchar,
  	"settings_gtm_preview" varchar,
  	"settings_clarity_mask" boolean DEFAULT true,
  	"notes" varchar,
  	"status" "enum_tracking_integrations_status" DEFAULT 'unknown',
  	"last_check_at" timestamp(3) with time zone,
  	"last_check_message" varchar,
  	"checks" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_tracking_integrations_v_version_verifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" "enum__tracking_integrations_v_version_verifications_name",
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tracking_integrations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" "enum__tracking_integrations_v_version_key" NOT NULL,
  	"version_label" varchar,
  	"version_enabled" boolean DEFAULT false,
  	"version_production_id" varchar,
  	"version_staging_id" varchar,
  	"version_load_via" "enum__tracking_integrations_v_version_load_via" DEFAULT 'gtm',
  	"version_settings_ads_lead_label" varchar,
  	"version_settings_gtm_auth" varchar,
  	"version_settings_gtm_preview" varchar,
  	"version_settings_clarity_mask" boolean DEFAULT true,
  	"version_notes" varchar,
  	"version_status" "enum__tracking_integrations_v_version_status" DEFAULT 'unknown',
  	"version_last_check_at" timestamp(3) with time zone,
  	"version_last_check_message" varchar,
  	"version_checks" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tracking_scripts_environments" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_tracking_scripts_environments",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "tracking_scripts_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_tracking_scripts_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "tracking_scripts_page_types" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_tracking_scripts_page_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "tracking_scripts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"kind" "enum_tracking_scripts_kind" DEFAULT 'meta-tag' NOT NULL,
  	"meta_name" varchar,
  	"meta_content" varchar,
  	"src" varchar,
  	"code" varchar,
  	"position" "enum_tracking_scripts_position" DEFAULT 'head',
  	"consent_category" "enum_tracking_scripts_consent_category" DEFAULT 'marketing',
  	"priority" numeric DEFAULT 100,
  	"path_include" varchar,
  	"path_exclude" varchar,
  	"active" boolean DEFAULT false,
  	"review_status" "enum_tracking_scripts_review_status" DEFAULT 'pending',
  	"fingerprint" varchar,
  	"validated_fingerprint" varchar,
  	"validated_by_id" integer,
  	"validated_at" timestamp(3) with time zone,
  	"validation_report" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_tracking_scripts_v_version_environments" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__tracking_scripts_v_version_environments",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_tracking_scripts_v_version_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__tracking_scripts_v_version_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_tracking_scripts_v_version_page_types" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__tracking_scripts_v_version_page_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_tracking_scripts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_description" varchar,
  	"version_kind" "enum__tracking_scripts_v_version_kind" DEFAULT 'meta-tag' NOT NULL,
  	"version_meta_name" varchar,
  	"version_meta_content" varchar,
  	"version_src" varchar,
  	"version_code" varchar,
  	"version_position" "enum__tracking_scripts_v_version_position" DEFAULT 'head',
  	"version_consent_category" "enum__tracking_scripts_v_version_consent_category" DEFAULT 'marketing',
  	"version_priority" numeric DEFAULT 100,
  	"version_path_include" varchar,
  	"version_path_exclude" varchar,
  	"version_active" boolean DEFAULT false,
  	"version_review_status" "enum__tracking_scripts_v_version_review_status" DEFAULT 'pending',
  	"version_fingerprint" varchar,
  	"version_validated_fingerprint" varchar,
  	"version_validated_by_id" integer,
  	"version_validated_at" timestamp(3) with time zone,
  	"version_validation_report" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tracking_events_params" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"source" "enum_tracking_events_params_source" DEFAULT 'static',
  	"value" varchar
  );
  
  CREATE TABLE "tracking_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"description" varchar,
  	"enabled" boolean DEFAULT true,
  	"is_conversion" boolean DEFAULT false,
  	"counts_as_lead" boolean DEFAULT false,
  	"builtin" boolean DEFAULT false,
  	"source" "enum_tracking_events_source" DEFAULT 'browser',
  	"trigger" "enum_tracking_events_trigger" DEFAULT 'custom',
  	"trigger_value" varchar,
  	"destinations_ga4" varchar,
  	"destinations_ads_label" varchar,
  	"destinations_meta" varchar,
  	"destinations_tiktok" varchar,
  	"destinations_linkedin" varchar,
  	"destinations_uet" varchar,
  	"destinations_server" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_tracking_events_v_version_params" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"source" "enum__tracking_events_v_version_params_source" DEFAULT 'static',
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tracking_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" varchar NOT NULL,
  	"version_label" varchar NOT NULL,
  	"version_description" varchar,
  	"version_enabled" boolean DEFAULT true,
  	"version_is_conversion" boolean DEFAULT false,
  	"version_counts_as_lead" boolean DEFAULT false,
  	"version_builtin" boolean DEFAULT false,
  	"version_source" "enum__tracking_events_v_version_source" DEFAULT 'browser',
  	"version_trigger" "enum__tracking_events_v_version_trigger" DEFAULT 'custom',
  	"version_trigger_value" varchar,
  	"version_destinations_ga4" varchar,
  	"version_destinations_ads_label" varchar,
  	"version_destinations_meta" varchar,
  	"version_destinations_tiktok" varchar,
  	"version_destinations_linkedin" varchar,
  	"version_destinations_uet" varchar,
  	"version_destinations_server" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tracking_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_tracking_logs_kind" NOT NULL,
  	"provider" varchar,
  	"event_key" varchar,
  	"dedup_key" varchar,
  	"event_id" varchar,
  	"ok" boolean DEFAULT true,
  	"simulated" boolean DEFAULT false,
  	"duplicate" boolean DEFAULT false,
  	"env" varchar,
  	"path" varchar,
  	"lead" numeric,
  	"user_id" integer,
  	"message" varchar,
  	"detail" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tracking_control" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kill_switch" boolean DEFAULT false,
  	"kill_switch_reason" varchar,
  	"kill_switch_at" timestamp(3) with time zone,
  	"gtm_central" boolean DEFAULT true,
  	"attribution_days" numeric DEFAULT 90,
  	"click_id_days" numeric DEFAULT 90,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_tracking_control_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_kill_switch" boolean DEFAULT false,
  	"version_kill_switch_reason" varchar,
  	"version_kill_switch_at" timestamp(3) with time zone,
  	"version_gtm_central" boolean DEFAULT true,
  	"version_attribution_days" numeric DEFAULT 90,
  	"version_click_id_days" numeric DEFAULT 90,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "leads" ADD COLUMN "attribution_gbraid" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_wbraid" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_ttclid" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_msclkid" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_li_fat_id" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_landing_page" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_traffic_source" varchar;
  ALTER TABLE "leads" ADD COLUMN "attribution_first_touch" jsonb;
  ALTER TABLE "leads" ADD COLUMN "attribution_consent_analytics" boolean;
  ALTER TABLE "leads" ADD COLUMN "attribution_consent_marketing" boolean;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tracking_integrations_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tracking_scripts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tracking_events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tracking_logs_id" integer;
  ALTER TABLE "tracking_integrations_verifications" ADD CONSTRAINT "tracking_integrations_verifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tracking_integrations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_integrations_v_version_verifications" ADD CONSTRAINT "_tracking_integrations_v_version_verifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tracking_integrations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_integrations_v" ADD CONSTRAINT "_tracking_integrations_v_parent_id_tracking_integrations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_integrations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tracking_scripts_environments" ADD CONSTRAINT "tracking_scripts_environments_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tracking_scripts_locales" ADD CONSTRAINT "tracking_scripts_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tracking_scripts_page_types" ADD CONSTRAINT "tracking_scripts_page_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tracking_scripts" ADD CONSTRAINT "tracking_scripts_validated_by_id_users_id_fk" FOREIGN KEY ("validated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v_version_environments" ADD CONSTRAINT "_tracking_scripts_v_version_environments_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tracking_scripts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v_version_locales" ADD CONSTRAINT "_tracking_scripts_v_version_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tracking_scripts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v_version_page_types" ADD CONSTRAINT "_tracking_scripts_v_version_page_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tracking_scripts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v" ADD CONSTRAINT "_tracking_scripts_v_parent_id_tracking_scripts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tracking_scripts_v" ADD CONSTRAINT "_tracking_scripts_v_version_validated_by_id_users_id_fk" FOREIGN KEY ("version_validated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tracking_events_params" ADD CONSTRAINT "tracking_events_params_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tracking_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_events_v_version_params" ADD CONSTRAINT "_tracking_events_v_version_params_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tracking_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tracking_events_v" ADD CONSTRAINT "_tracking_events_v_parent_id_tracking_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tracking_events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tracking_logs" ADD CONSTRAINT "tracking_logs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "tracking_integrations_verifications_order_idx" ON "tracking_integrations_verifications" USING btree ("_order");
  CREATE INDEX "tracking_integrations_verifications_parent_id_idx" ON "tracking_integrations_verifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "tracking_integrations_key_idx" ON "tracking_integrations" USING btree ("key");
  CREATE INDEX "tracking_integrations_updated_at_idx" ON "tracking_integrations" USING btree ("updated_at");
  CREATE INDEX "tracking_integrations_created_at_idx" ON "tracking_integrations" USING btree ("created_at");
  CREATE INDEX "_tracking_integrations_v_version_verifications_order_idx" ON "_tracking_integrations_v_version_verifications" USING btree ("_order");
  CREATE INDEX "_tracking_integrations_v_version_verifications_parent_id_idx" ON "_tracking_integrations_v_version_verifications" USING btree ("_parent_id");
  CREATE INDEX "_tracking_integrations_v_parent_idx" ON "_tracking_integrations_v" USING btree ("parent_id");
  CREATE INDEX "_tracking_integrations_v_version_version_key_idx" ON "_tracking_integrations_v" USING btree ("version_key");
  CREATE INDEX "_tracking_integrations_v_version_version_updated_at_idx" ON "_tracking_integrations_v" USING btree ("version_updated_at");
  CREATE INDEX "_tracking_integrations_v_version_version_created_at_idx" ON "_tracking_integrations_v" USING btree ("version_created_at");
  CREATE INDEX "_tracking_integrations_v_created_at_idx" ON "_tracking_integrations_v" USING btree ("created_at");
  CREATE INDEX "_tracking_integrations_v_updated_at_idx" ON "_tracking_integrations_v" USING btree ("updated_at");
  CREATE INDEX "tracking_scripts_environments_order_idx" ON "tracking_scripts_environments" USING btree ("order");
  CREATE INDEX "tracking_scripts_environments_parent_idx" ON "tracking_scripts_environments" USING btree ("parent_id");
  CREATE INDEX "tracking_scripts_locales_order_idx" ON "tracking_scripts_locales" USING btree ("order");
  CREATE INDEX "tracking_scripts_locales_parent_idx" ON "tracking_scripts_locales" USING btree ("parent_id");
  CREATE INDEX "tracking_scripts_page_types_order_idx" ON "tracking_scripts_page_types" USING btree ("order");
  CREATE INDEX "tracking_scripts_page_types_parent_idx" ON "tracking_scripts_page_types" USING btree ("parent_id");
  CREATE INDEX "tracking_scripts_validated_by_idx" ON "tracking_scripts" USING btree ("validated_by_id");
  CREATE INDEX "tracking_scripts_updated_at_idx" ON "tracking_scripts" USING btree ("updated_at");
  CREATE INDEX "tracking_scripts_created_at_idx" ON "tracking_scripts" USING btree ("created_at");
  CREATE INDEX "_tracking_scripts_v_version_environments_order_idx" ON "_tracking_scripts_v_version_environments" USING btree ("order");
  CREATE INDEX "_tracking_scripts_v_version_environments_parent_idx" ON "_tracking_scripts_v_version_environments" USING btree ("parent_id");
  CREATE INDEX "_tracking_scripts_v_version_locales_order_idx" ON "_tracking_scripts_v_version_locales" USING btree ("order");
  CREATE INDEX "_tracking_scripts_v_version_locales_parent_idx" ON "_tracking_scripts_v_version_locales" USING btree ("parent_id");
  CREATE INDEX "_tracking_scripts_v_version_page_types_order_idx" ON "_tracking_scripts_v_version_page_types" USING btree ("order");
  CREATE INDEX "_tracking_scripts_v_version_page_types_parent_idx" ON "_tracking_scripts_v_version_page_types" USING btree ("parent_id");
  CREATE INDEX "_tracking_scripts_v_parent_idx" ON "_tracking_scripts_v" USING btree ("parent_id");
  CREATE INDEX "_tracking_scripts_v_version_version_validated_by_idx" ON "_tracking_scripts_v" USING btree ("version_validated_by_id");
  CREATE INDEX "_tracking_scripts_v_version_version_updated_at_idx" ON "_tracking_scripts_v" USING btree ("version_updated_at");
  CREATE INDEX "_tracking_scripts_v_version_version_created_at_idx" ON "_tracking_scripts_v" USING btree ("version_created_at");
  CREATE INDEX "_tracking_scripts_v_created_at_idx" ON "_tracking_scripts_v" USING btree ("created_at");
  CREATE INDEX "_tracking_scripts_v_updated_at_idx" ON "_tracking_scripts_v" USING btree ("updated_at");
  CREATE INDEX "tracking_events_params_order_idx" ON "tracking_events_params" USING btree ("_order");
  CREATE INDEX "tracking_events_params_parent_id_idx" ON "tracking_events_params" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "tracking_events_key_idx" ON "tracking_events" USING btree ("key");
  CREATE INDEX "tracking_events_updated_at_idx" ON "tracking_events" USING btree ("updated_at");
  CREATE INDEX "tracking_events_created_at_idx" ON "tracking_events" USING btree ("created_at");
  CREATE INDEX "_tracking_events_v_version_params_order_idx" ON "_tracking_events_v_version_params" USING btree ("_order");
  CREATE INDEX "_tracking_events_v_version_params_parent_id_idx" ON "_tracking_events_v_version_params" USING btree ("_parent_id");
  CREATE INDEX "_tracking_events_v_parent_idx" ON "_tracking_events_v" USING btree ("parent_id");
  CREATE INDEX "_tracking_events_v_version_version_key_idx" ON "_tracking_events_v" USING btree ("version_key");
  CREATE INDEX "_tracking_events_v_version_version_updated_at_idx" ON "_tracking_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_tracking_events_v_version_version_created_at_idx" ON "_tracking_events_v" USING btree ("version_created_at");
  CREATE INDEX "_tracking_events_v_created_at_idx" ON "_tracking_events_v" USING btree ("created_at");
  CREATE INDEX "_tracking_events_v_updated_at_idx" ON "_tracking_events_v" USING btree ("updated_at");
  CREATE INDEX "tracking_logs_kind_idx" ON "tracking_logs" USING btree ("kind");
  CREATE INDEX "tracking_logs_provider_idx" ON "tracking_logs" USING btree ("provider");
  CREATE INDEX "tracking_logs_event_key_idx" ON "tracking_logs" USING btree ("event_key");
  CREATE INDEX "tracking_logs_dedup_key_idx" ON "tracking_logs" USING btree ("dedup_key");
  CREATE INDEX "tracking_logs_duplicate_idx" ON "tracking_logs" USING btree ("duplicate");
  CREATE INDEX "tracking_logs_user_idx" ON "tracking_logs" USING btree ("user_id");
  CREATE INDEX "tracking_logs_updated_at_idx" ON "tracking_logs" USING btree ("updated_at");
  CREATE INDEX "tracking_logs_created_at_idx" ON "tracking_logs" USING btree ("created_at");
  CREATE INDEX "_tracking_control_v_created_at_idx" ON "_tracking_control_v" USING btree ("created_at");
  CREATE INDEX "_tracking_control_v_updated_at_idx" ON "_tracking_control_v" USING btree ("updated_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tracking_integrations_fk" FOREIGN KEY ("tracking_integrations_id") REFERENCES "public"."tracking_integrations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tracking_scripts_fk" FOREIGN KEY ("tracking_scripts_id") REFERENCES "public"."tracking_scripts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tracking_events_fk" FOREIGN KEY ("tracking_events_id") REFERENCES "public"."tracking_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tracking_logs_fk" FOREIGN KEY ("tracking_logs_id") REFERENCES "public"."tracking_logs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_tracking_integrations_id_idx" ON "payload_locked_documents_rels" USING btree ("tracking_integrations_id");
  CREATE INDEX "payload_locked_documents_rels_tracking_scripts_id_idx" ON "payload_locked_documents_rels" USING btree ("tracking_scripts_id");
  CREATE INDEX "payload_locked_documents_rels_tracking_events_id_idx" ON "payload_locked_documents_rels" USING btree ("tracking_events_id");
  CREATE INDEX "payload_locked_documents_rels_tracking_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("tracking_logs_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "tracking_integrations_verifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_integrations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_integrations_v_version_verifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_integrations_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_scripts_environments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_scripts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_scripts_page_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_scripts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_scripts_v_version_environments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_scripts_v_version_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_scripts_v_version_page_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_scripts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_events_params" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_events_v_version_params" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_events_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_logs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracking_control" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tracking_control_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "tracking_integrations_verifications" CASCADE;
  DROP TABLE "tracking_integrations" CASCADE;
  DROP TABLE "_tracking_integrations_v_version_verifications" CASCADE;
  DROP TABLE "_tracking_integrations_v" CASCADE;
  DROP TABLE "tracking_scripts_environments" CASCADE;
  DROP TABLE "tracking_scripts_locales" CASCADE;
  DROP TABLE "tracking_scripts_page_types" CASCADE;
  DROP TABLE "tracking_scripts" CASCADE;
  DROP TABLE "_tracking_scripts_v_version_environments" CASCADE;
  DROP TABLE "_tracking_scripts_v_version_locales" CASCADE;
  DROP TABLE "_tracking_scripts_v_version_page_types" CASCADE;
  DROP TABLE "_tracking_scripts_v" CASCADE;
  DROP TABLE "tracking_events_params" CASCADE;
  DROP TABLE "tracking_events" CASCADE;
  DROP TABLE "_tracking_events_v_version_params" CASCADE;
  DROP TABLE "_tracking_events_v" CASCADE;
  DROP TABLE "tracking_logs" CASCADE;
  DROP TABLE "tracking_control" CASCADE;
  DROP TABLE "_tracking_control_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tracking_integrations_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tracking_scripts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tracking_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tracking_logs_fk";
  
  DROP INDEX "payload_locked_documents_rels_tracking_integrations_id_idx";
  DROP INDEX "payload_locked_documents_rels_tracking_scripts_id_idx";
  DROP INDEX "payload_locked_documents_rels_tracking_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_tracking_logs_id_idx";
  ALTER TABLE "leads" DROP COLUMN "attribution_gbraid";
  ALTER TABLE "leads" DROP COLUMN "attribution_wbraid";
  ALTER TABLE "leads" DROP COLUMN "attribution_ttclid";
  ALTER TABLE "leads" DROP COLUMN "attribution_msclkid";
  ALTER TABLE "leads" DROP COLUMN "attribution_li_fat_id";
  ALTER TABLE "leads" DROP COLUMN "attribution_landing_page";
  ALTER TABLE "leads" DROP COLUMN "attribution_traffic_source";
  ALTER TABLE "leads" DROP COLUMN "attribution_first_touch";
  ALTER TABLE "leads" DROP COLUMN "attribution_consent_analytics";
  ALTER TABLE "leads" DROP COLUMN "attribution_consent_marketing";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tracking_integrations_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tracking_scripts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tracking_events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tracking_logs_id";
  DROP TYPE "public"."enum_tracking_integrations_verifications_name";
  DROP TYPE "public"."enum_tracking_integrations_key";
  DROP TYPE "public"."enum_tracking_integrations_load_via";
  DROP TYPE "public"."enum_tracking_integrations_status";
  DROP TYPE "public"."enum__tracking_integrations_v_version_verifications_name";
  DROP TYPE "public"."enum__tracking_integrations_v_version_key";
  DROP TYPE "public"."enum__tracking_integrations_v_version_load_via";
  DROP TYPE "public"."enum__tracking_integrations_v_version_status";
  DROP TYPE "public"."enum_tracking_scripts_environments";
  DROP TYPE "public"."enum_tracking_scripts_locales";
  DROP TYPE "public"."enum_tracking_scripts_page_types";
  DROP TYPE "public"."enum_tracking_scripts_kind";
  DROP TYPE "public"."enum_tracking_scripts_position";
  DROP TYPE "public"."enum_tracking_scripts_consent_category";
  DROP TYPE "public"."enum_tracking_scripts_review_status";
  DROP TYPE "public"."enum__tracking_scripts_v_version_environments";
  DROP TYPE "public"."enum__tracking_scripts_v_version_locales";
  DROP TYPE "public"."enum__tracking_scripts_v_version_page_types";
  DROP TYPE "public"."enum__tracking_scripts_v_version_kind";
  DROP TYPE "public"."enum__tracking_scripts_v_version_position";
  DROP TYPE "public"."enum__tracking_scripts_v_version_consent_category";
  DROP TYPE "public"."enum__tracking_scripts_v_version_review_status";
  DROP TYPE "public"."enum_tracking_events_params_source";
  DROP TYPE "public"."enum_tracking_events_source";
  DROP TYPE "public"."enum_tracking_events_trigger";
  DROP TYPE "public"."enum__tracking_events_v_version_params_source";
  DROP TYPE "public"."enum__tracking_events_v_version_source";
  DROP TYPE "public"."enum__tracking_events_v_version_trigger";
  DROP TYPE "public"."enum_tracking_logs_kind";`)
}
