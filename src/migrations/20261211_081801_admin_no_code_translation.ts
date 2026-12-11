import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_service_categories_icon" AS ENUM('chart', 'megaphone', 'search', 'layers', 'laptop', 'video', 'bar-chart', 'cpu', 'target', 'sparkles', 'palette', 'globe', 'bed', 'utensils', 'building', 'shopping-bag', 'flower', 'briefcase', 'car', 'heart-pulse', 'hard-hat', 'graduation-cap');
  CREATE TYPE "public"."enum_glossary_mode" AS ENUM('keep', 'fixed');
  CREATE TYPE "public"."enum_translation_memory_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_translation_memory_origin" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_automation_logs_type" AS ENUM('translation', 'seo-bulk', 'import', 'links', 'schedule');
  CREATE TYPE "public"."enum_automation_logs_mode" AS ENUM('simulation', 'application');
  CREATE TYPE "public"."enum_automation_logs_status" AS ENUM('ok', 'partial', 'error');
  CREATE TYPE "public"."enum_payload_query_presets_access_read_constraint" AS ENUM('everyone', 'onlyMe', 'specificUsers');
  CREATE TYPE "public"."enum_payload_query_presets_access_update_constraint" AS ENUM('everyone', 'onlyMe', 'specificUsers');
  CREATE TYPE "public"."enum_payload_query_presets_access_delete_constraint" AS ENUM('everyone', 'onlyMe', 'specificUsers');
  CREATE TYPE "public"."enum_payload_query_presets_related_collection" AS ENUM('pages', 'faqs', 'services', 'service-categories', 'cities', 'sectors', 'local-services', 'case-studies', 'posts', 'leads', 'keywords', 'seo-opportunities', 'internal-links', 'redirects');
  CREATE TYPE "public"."enum_site_settings_seo_defaults_system_pages_page" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum_navigation_header_items_children_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum_navigation_header_items_children_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum_navigation_header_items_kind" AS ENUM('home', 'services', 'cities', 'sectors', 'link', 'submenu');
  CREATE TYPE "public"."enum_navigation_header_items_link_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum_navigation_header_items_link_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum_navigation_footer_columns_links_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum_navigation_footer_columns_links_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum_navigation_footer_columns_kind" AS ENUM('services', 'cities', 'agency', 'contact', 'agency-contact', 'links');
  CREATE TYPE "public"."enum_navigation_footer_legal_links_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum_navigation_footer_legal_links_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum_navigation_header_cta_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum_navigation_header_cta_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum_navigation_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_version_header_items_children_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_header_items_children_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum__navigation_v_version_header_items_kind" AS ENUM('home', 'services', 'cities', 'sectors', 'link', 'submenu');
  CREATE TYPE "public"."enum__navigation_v_version_header_items_link_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_header_items_link_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum__navigation_v_version_footer_columns_links_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_footer_columns_links_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum__navigation_v_version_footer_columns_kind" AS ENUM('services', 'cities', 'agency', 'contact', 'agency-contact', 'links');
  CREATE TYPE "public"."enum__navigation_v_version_footer_legal_links_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_footer_legal_links_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum__navigation_v_version_header_cta_link_type" AS ENUM('internal', 'system', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_header_cta_system" AS ENUM('home', 'quote', 'services', 'cities', 'tools', 'academy', 'observatory', 'pricing', 'blog');
  CREATE TYPE "public"."enum__navigation_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_published_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_ui_texts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_v_published_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_ui_texts_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_pages_v_published_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_ui_texts_forms_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_forms_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_forms_v_published_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TYPE "public"."enum_ui_texts_resources_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_resources_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ui_texts_resources_v_published_locale" AS ENUM('fr', 'en', 'ar');
  CREATE TABLE "service_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"order" numeric DEFAULT 100,
  	"show_in_menu" boolean DEFAULT true,
  	"icon" "enum_service_categories_icon" DEFAULT 'sparkles',
  	"updated_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "service_categories_locales" (
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "glossary" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"term" varchar NOT NULL,
  	"mode" "enum_glossary_mode" DEFAULT 'keep' NOT NULL,
  	"en" varchar,
  	"ar" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "translation_memory" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"doc_key" varchar NOT NULL,
  	"locale" "enum_translation_memory_locale" NOT NULL,
  	"path" varchar NOT NULL,
  	"source_hash" varchar NOT NULL,
  	"target_hash" varchar,
  	"origin" "enum_translation_memory_origin" NOT NULL,
  	"provider" varchar,
  	"source_text" varchar,
  	"translated_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "automation_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_automation_logs_type" NOT NULL,
  	"action" varchar NOT NULL,
  	"mode" "enum_automation_logs_mode",
  	"status" "enum_automation_logs_status",
  	"user_id" integer,
  	"scope" varchar,
  	"counts" jsonb,
  	"details" jsonb,
  	"errors" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_query_presets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"is_shared" boolean DEFAULT false,
  	"access_read_constraint" "enum_payload_query_presets_access_read_constraint" DEFAULT 'onlyMe',
  	"access_update_constraint" "enum_payload_query_presets_access_update_constraint" DEFAULT 'onlyMe',
  	"access_delete_constraint" "enum_payload_query_presets_access_delete_constraint" DEFAULT 'onlyMe',
  	"where" jsonb,
  	"columns" jsonb,
  	"group_by" varchar,
  	"related_collection" "enum_payload_query_presets_related_collection" NOT NULL,
  	"is_temp" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_query_presets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "site_settings_seo_defaults_system_pages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"page" "enum_site_settings_seo_defaults_system_pages_page" NOT NULL
  );
  
  CREATE TABLE "site_settings_seo_defaults_system_pages_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_header_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_navigation_header_items_children_link_type" DEFAULT 'internal',
  	"system" "enum_navigation_header_items_children_system",
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "navigation_header_items_children_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_header_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_navigation_header_items_kind" DEFAULT 'link',
  	"hidden" boolean,
  	"link_link_type" "enum_navigation_header_items_link_link_type" DEFAULT 'internal',
  	"link_system" "enum_navigation_header_items_link_system",
  	"link_url" varchar,
  	"link_new_tab" boolean,
  	"show_all_link" boolean DEFAULT true
  );
  
  CREATE TABLE "navigation_header_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_navigation_footer_columns_links_link_type" DEFAULT 'internal',
  	"system" "enum_navigation_footer_columns_links_system",
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "navigation_footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_navigation_footer_columns_kind" DEFAULT 'links',
  	"limit" numeric DEFAULT 8
  );
  
  CREATE TABLE "navigation_footer_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_navigation_footer_legal_links_link_type" DEFAULT 'internal',
  	"system" "enum_navigation_footer_legal_links_system",
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "navigation_footer_legal_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_cta_link_type" "enum_navigation_header_cta_link_type" DEFAULT 'internal',
  	"header_cta_system" "enum_navigation_header_cta_system",
  	"header_cta_url" varchar,
  	"header_cta_new_tab" boolean,
  	"_status" "enum_navigation_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navigation_locales" (
  	"header_cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"cities_id" integer,
  	"sectors_id" integer,
  	"local_services_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_navigation_v_version_header_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__navigation_v_version_header_items_children_link_type" DEFAULT 'internal',
  	"system" "enum__navigation_v_version_header_items_children_system",
  	"url" varchar,
  	"new_tab" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_header_items_children_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_header_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__navigation_v_version_header_items_kind" DEFAULT 'link',
  	"hidden" boolean,
  	"link_link_type" "enum__navigation_v_version_header_items_link_link_type" DEFAULT 'internal',
  	"link_system" "enum__navigation_v_version_header_items_link_system",
  	"link_url" varchar,
  	"link_new_tab" boolean,
  	"show_all_link" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_header_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__navigation_v_version_footer_columns_links_link_type" DEFAULT 'internal',
  	"system" "enum__navigation_v_version_footer_columns_links_system",
  	"url" varchar,
  	"new_tab" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__navigation_v_version_footer_columns_kind" DEFAULT 'links',
  	"limit" numeric DEFAULT 8,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_footer_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__navigation_v_version_footer_legal_links_link_type" DEFAULT 'internal',
  	"system" "enum__navigation_v_version_footer_legal_links_system",
  	"url" varchar,
  	"new_tab" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_footer_legal_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_cta_link_type" "enum__navigation_v_version_header_cta_link_type" DEFAULT 'internal',
  	"version_header_cta_system" "enum__navigation_v_version_header_cta_system",
  	"version_header_cta_url" varchar,
  	"version_header_cta_new_tab" boolean,
  	"version__status" "enum__navigation_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__navigation_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_navigation_v_locales" (
  	"version_header_cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"cities_id" integer,
  	"sectors_id" integer,
  	"local_services_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "ui_texts_home_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "ui_texts_home_ai_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "ui_texts_why_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "ui_texts_method_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "ui_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_ui_texts_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_texts_locales" (
  	"home_eyebrow" varchar,
  	"home_title_a" varchar,
  	"home_title_b" varchar,
  	"home_title_c" varchar,
  	"home_lead" varchar,
  	"home_secondary_cta" varchar,
  	"home_expertises_eyebrow" varchar,
  	"home_expertises_title_a" varchar,
  	"home_expertises_title_b" varchar,
  	"home_cities_title_a" varchar,
  	"home_cities_title_b" varchar,
  	"home_cases_eyebrow" varchar,
  	"home_cases_title_a" varchar,
  	"home_cases_title_b" varchar,
  	"home_all_cases" varchar,
  	"home_insights_eyebrow" varchar,
  	"home_insights_title_a" varchar,
  	"home_insights_title_b" varchar,
  	"home_all_posts" varchar,
  	"home_ai_badge" varchar,
  	"home_ai_title" varchar,
  	"home_ai_text" varchar,
  	"home_ai_cta" varchar,
  	"nav_home" varchar,
  	"nav_agency" varchar,
  	"nav_services" varchar,
  	"nav_cities" varchar,
  	"nav_sectors" varchar,
  	"nav_references" varchar,
  	"nav_resources" varchar,
  	"nav_quote" varchar,
  	"nav_all_services" varchar,
  	"nav_all_cities" varchar,
  	"nav_about" varchar,
  	"nav_approach" varchar,
  	"nav_contact" varchar,
  	"nav_blog" varchar,
  	"nav_guides" varchar,
  	"nav_cases" varchar,
  	"nav_menu" varchar,
  	"nav_language" varchar,
  	"nav_skip" varchar,
  	"cta_title" varchar,
  	"cta_text" varchar,
  	"cta_primary" varchar,
  	"cta_secondary" varchar,
  	"common_trusted_by" varchar,
  	"common_also_explore" varchar,
  	"common_learn_more" varchar,
  	"common_see_case" varchar,
  	"common_case_study" varchar,
  	"common_breadcrumb_home" varchar,
  	"common_faq_title" varchar,
  	"common_preview_banner" varchar,
  	"common_example" varchar,
  	"common_all_rights_reserved" varchar,
  	"common_capital" varchar,
  	"common_legal" varchar,
  	"common_privacy" varchar,
  	"common_cookies" varchar,
  	"common_footer_about" varchar,
  	"common_other_cities" varchar,
  	"common_related_services" varchar,
  	"common_cities_served" varchar,
  	"why_eyebrow" varchar,
  	"why_title" varchar,
  	"why_city_title_a" varchar,
  	"why_city_title_b" varchar,
  	"method_eyebrow" varchar,
  	"method_title" varchar,
  	"cookie_banner_title" varchar,
  	"cookie_banner_text" varchar,
  	"cookie_banner_accept_all" varchar,
  	"cookie_banner_reject_all" varchar,
  	"cookie_banner_customize" varchar,
  	"cookie_banner_save" varchar,
  	"cookie_banner_necessary" varchar,
  	"cookie_banner_analytics" varchar,
  	"cookie_banner_marketing" varchar,
  	"cookie_banner_policy" varchar,
  	"cookie_banner_manage" varchar,
  	"cookie_banner_whatsapp" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_ui_texts_v_version_home_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ui_texts_v_version_home_ai_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ui_texts_v_version_why_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ui_texts_v_version_method_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ui_texts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__ui_texts_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__ui_texts_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_ui_texts_v_locales" (
  	"version_home_eyebrow" varchar,
  	"version_home_title_a" varchar,
  	"version_home_title_b" varchar,
  	"version_home_title_c" varchar,
  	"version_home_lead" varchar,
  	"version_home_secondary_cta" varchar,
  	"version_home_expertises_eyebrow" varchar,
  	"version_home_expertises_title_a" varchar,
  	"version_home_expertises_title_b" varchar,
  	"version_home_cities_title_a" varchar,
  	"version_home_cities_title_b" varchar,
  	"version_home_cases_eyebrow" varchar,
  	"version_home_cases_title_a" varchar,
  	"version_home_cases_title_b" varchar,
  	"version_home_all_cases" varchar,
  	"version_home_insights_eyebrow" varchar,
  	"version_home_insights_title_a" varchar,
  	"version_home_insights_title_b" varchar,
  	"version_home_all_posts" varchar,
  	"version_home_ai_badge" varchar,
  	"version_home_ai_title" varchar,
  	"version_home_ai_text" varchar,
  	"version_home_ai_cta" varchar,
  	"version_nav_home" varchar,
  	"version_nav_agency" varchar,
  	"version_nav_services" varchar,
  	"version_nav_cities" varchar,
  	"version_nav_sectors" varchar,
  	"version_nav_references" varchar,
  	"version_nav_resources" varchar,
  	"version_nav_quote" varchar,
  	"version_nav_all_services" varchar,
  	"version_nav_all_cities" varchar,
  	"version_nav_about" varchar,
  	"version_nav_approach" varchar,
  	"version_nav_contact" varchar,
  	"version_nav_blog" varchar,
  	"version_nav_guides" varchar,
  	"version_nav_cases" varchar,
  	"version_nav_menu" varchar,
  	"version_nav_language" varchar,
  	"version_nav_skip" varchar,
  	"version_cta_title" varchar,
  	"version_cta_text" varchar,
  	"version_cta_primary" varchar,
  	"version_cta_secondary" varchar,
  	"version_common_trusted_by" varchar,
  	"version_common_also_explore" varchar,
  	"version_common_learn_more" varchar,
  	"version_common_see_case" varchar,
  	"version_common_case_study" varchar,
  	"version_common_breadcrumb_home" varchar,
  	"version_common_faq_title" varchar,
  	"version_common_preview_banner" varchar,
  	"version_common_example" varchar,
  	"version_common_all_rights_reserved" varchar,
  	"version_common_capital" varchar,
  	"version_common_legal" varchar,
  	"version_common_privacy" varchar,
  	"version_common_cookies" varchar,
  	"version_common_footer_about" varchar,
  	"version_common_other_cities" varchar,
  	"version_common_related_services" varchar,
  	"version_common_cities_served" varchar,
  	"version_why_eyebrow" varchar,
  	"version_why_title" varchar,
  	"version_why_city_title_a" varchar,
  	"version_why_city_title_b" varchar,
  	"version_method_eyebrow" varchar,
  	"version_method_title" varchar,
  	"version_cookie_banner_title" varchar,
  	"version_cookie_banner_text" varchar,
  	"version_cookie_banner_accept_all" varchar,
  	"version_cookie_banner_reject_all" varchar,
  	"version_cookie_banner_customize" varchar,
  	"version_cookie_banner_save" varchar,
  	"version_cookie_banner_necessary" varchar,
  	"version_cookie_banner_analytics" varchar,
  	"version_cookie_banner_marketing" varchar,
  	"version_cookie_banner_policy" varchar,
  	"version_cookie_banner_manage" varchar,
  	"version_cookie_banner_whatsapp" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "ui_texts_pages_city_perks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "ui_texts_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_ui_texts_pages_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_texts_pages_locales" (
  	"service_eyebrow" varchar,
  	"service_problems_title" varchar,
  	"service_deliverables_title" varchar,
  	"service_method_title" varchar,
  	"service_cities_title" varchar,
  	"service_related_title" varchar,
  	"service_form_title" varchar,
  	"city_eyebrow" varchar,
  	"city_title_a" varchar,
  	"city_title_b" varchar,
  	"city_services_eyebrow" varchar,
  	"city_services_title_a" varchar,
  	"city_challenges_title" varchar,
  	"city_playbooks_title" varchar,
  	"city_how_we_work_title" varchar,
  	"city_sectors_eyebrow" varchar,
  	"city_sectors_title" varchar,
  	"city_sectors_text" varchar,
  	"city_explore_title" varchar,
  	"city_explore_text" varchar,
  	"city_other_cities_card" varchar,
  	"city_all_services_card" varchar,
  	"city_guides_card" varchar,
  	"city_guides_card_text" varchar,
  	"city_form_title_a" varchar,
  	"city_form_title_b" varchar,
  	"city_form_text" varchar,
  	"city_based_in" varchar,
  	"city_serves_from" varchar,
  	"sector_crumb" varchar,
  	"sector_eyebrow" varchar,
  	"sector_challenges_title" varchar,
  	"sector_approach_title" varchar,
  	"sector_services_title" varchar,
  	"page_in_brief" varchar,
  	"page_presentation_title" varchar,
  	"page_local_title" varchar,
  	"page_sub_services_title" varchar,
  	"page_secondary_cta" varchar,
  	"page_pricing_title" varchar,
  	"page_pricing_factors" varchar,
  	"page_pricing_included" varchar,
  	"page_pricing_on_quote" varchar,
  	"page_pricing_cta" varchar,
  	"page_pricing_excl" varchar,
  	"page_experts_title" varchar,
  	"page_testimonials_title" varchar,
  	"page_same_city_title" varchar,
  	"page_about_title" varchar,
  	"page_sectors_local_title" varchar,
  	"page_sectors_local_note" varchar,
  	"page_problems_local_title" varchar,
  	"page_solutions_title" varchar,
  	"page_articles_title" varchar,
  	"page_quote_only_title" varchar,
  	"page_quote_only_text" varchar,
  	"page_other_cities_title" varchar,
  	"page_national_link" varchar,
  	"page_city_page" varchar,
  	"services_index_title" varchar,
  	"services_index_lead" varchar,
  	"cities_index_title" varchar,
  	"cities_index_lead" varchar,
  	"extra_sectors_title" varchar,
  	"extra_cases_title" varchar,
  	"not_found_title" varchar,
  	"not_found_text" varchar,
  	"not_found_back" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_ui_texts_pages_v_version_city_perks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ui_texts_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__ui_texts_pages_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__ui_texts_pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_ui_texts_pages_v_locales" (
  	"version_service_eyebrow" varchar,
  	"version_service_problems_title" varchar,
  	"version_service_deliverables_title" varchar,
  	"version_service_method_title" varchar,
  	"version_service_cities_title" varchar,
  	"version_service_related_title" varchar,
  	"version_service_form_title" varchar,
  	"version_city_eyebrow" varchar,
  	"version_city_title_a" varchar,
  	"version_city_title_b" varchar,
  	"version_city_services_eyebrow" varchar,
  	"version_city_services_title_a" varchar,
  	"version_city_challenges_title" varchar,
  	"version_city_playbooks_title" varchar,
  	"version_city_how_we_work_title" varchar,
  	"version_city_sectors_eyebrow" varchar,
  	"version_city_sectors_title" varchar,
  	"version_city_sectors_text" varchar,
  	"version_city_explore_title" varchar,
  	"version_city_explore_text" varchar,
  	"version_city_other_cities_card" varchar,
  	"version_city_all_services_card" varchar,
  	"version_city_guides_card" varchar,
  	"version_city_guides_card_text" varchar,
  	"version_city_form_title_a" varchar,
  	"version_city_form_title_b" varchar,
  	"version_city_form_text" varchar,
  	"version_city_based_in" varchar,
  	"version_city_serves_from" varchar,
  	"version_sector_crumb" varchar,
  	"version_sector_eyebrow" varchar,
  	"version_sector_challenges_title" varchar,
  	"version_sector_approach_title" varchar,
  	"version_sector_services_title" varchar,
  	"version_page_in_brief" varchar,
  	"version_page_presentation_title" varchar,
  	"version_page_local_title" varchar,
  	"version_page_sub_services_title" varchar,
  	"version_page_secondary_cta" varchar,
  	"version_page_pricing_title" varchar,
  	"version_page_pricing_factors" varchar,
  	"version_page_pricing_included" varchar,
  	"version_page_pricing_on_quote" varchar,
  	"version_page_pricing_cta" varchar,
  	"version_page_pricing_excl" varchar,
  	"version_page_experts_title" varchar,
  	"version_page_testimonials_title" varchar,
  	"version_page_same_city_title" varchar,
  	"version_page_about_title" varchar,
  	"version_page_sectors_local_title" varchar,
  	"version_page_sectors_local_note" varchar,
  	"version_page_problems_local_title" varchar,
  	"version_page_solutions_title" varchar,
  	"version_page_articles_title" varchar,
  	"version_page_quote_only_title" varchar,
  	"version_page_quote_only_text" varchar,
  	"version_page_other_cities_title" varchar,
  	"version_page_national_link" varchar,
  	"version_page_city_page" varchar,
  	"version_services_index_title" varchar,
  	"version_services_index_lead" varchar,
  	"version_cities_index_title" varchar,
  	"version_cities_index_lead" varchar,
  	"version_extra_sectors_title" varchar,
  	"version_extra_cases_title" varchar,
  	"version_not_found_title" varchar,
  	"version_not_found_text" varchar,
  	"version_not_found_back" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "ui_texts_forms_form_budgets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "ui_texts_forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_ui_texts_forms_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_texts_forms_locales" (
  	"form_title" varchar,
  	"form_name" varchar,
  	"form_email" varchar,
  	"form_phone" varchar,
  	"form_sector" varchar,
  	"form_sector_placeholder" varchar,
  	"form_message" varchar,
  	"form_consent" varchar,
  	"form_submit" varchar,
  	"form_sending" varchar,
  	"form_success" varchar,
  	"form_error" varchar,
  	"form_rate_limited" varchar,
  	"form_required" varchar,
  	"form_other_sector" varchar,
  	"form_company" varchar,
  	"form_city" varchar,
  	"form_city_placeholder" varchar,
  	"form_service" varchar,
  	"form_service_placeholder" varchar,
  	"form_budget" varchar,
  	"form_budget_placeholder" varchar,
  	"quote_title" varchar,
  	"quote_lead" varchar,
  	"contact_address" varchar,
  	"contact_phone" varchar,
  	"contact_email" varchar,
  	"contact_legal_name" varchar,
  	"contact_legal_form" varchar,
  	"pricing_on_quote" varchar,
  	"pricing_ht" varchar,
  	"pricing_from" varchar,
  	"pricing_monthly" varchar,
  	"pricing_project" varchar,
  	"pricing_cta" varchar,
  	"pricing_empty" varchar,
  	"pricing_page_nav_label" varchar,
  	"pricing_page_hub_title" varchar,
  	"pricing_page_hub_intro" varchar,
  	"pricing_page_title" varchar,
  	"pricing_page_answer" varchar,
  	"pricing_page_meta" varchar,
  	"pricing_page_on_quote" varchar,
  	"pricing_page_on_quote_text" varchar,
  	"pricing_page_included" varchar,
  	"pricing_page_factors" varchar,
  	"pricing_page_formats" varchar,
  	"pricing_page_deliverables" varchar,
  	"pricing_page_excluded" varchar,
  	"pricing_page_service" varchar,
  	"pricing_page_cost" varchar,
  	"pricing_page_cta" varchar,
  	"pricing_page_cta_text" varchar,
  	"pricing_page_others" varchar,
  	"pricing_page_open" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_ui_texts_forms_v_version_form_budgets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ui_texts_forms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__ui_texts_forms_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__ui_texts_forms_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_ui_texts_forms_v_locales" (
  	"version_form_title" varchar,
  	"version_form_name" varchar,
  	"version_form_email" varchar,
  	"version_form_phone" varchar,
  	"version_form_sector" varchar,
  	"version_form_sector_placeholder" varchar,
  	"version_form_message" varchar,
  	"version_form_consent" varchar,
  	"version_form_submit" varchar,
  	"version_form_sending" varchar,
  	"version_form_success" varchar,
  	"version_form_error" varchar,
  	"version_form_rate_limited" varchar,
  	"version_form_required" varchar,
  	"version_form_other_sector" varchar,
  	"version_form_company" varchar,
  	"version_form_city" varchar,
  	"version_form_city_placeholder" varchar,
  	"version_form_service" varchar,
  	"version_form_service_placeholder" varchar,
  	"version_form_budget" varchar,
  	"version_form_budget_placeholder" varchar,
  	"version_quote_title" varchar,
  	"version_quote_lead" varchar,
  	"version_contact_address" varchar,
  	"version_contact_phone" varchar,
  	"version_contact_email" varchar,
  	"version_contact_legal_name" varchar,
  	"version_contact_legal_form" varchar,
  	"version_pricing_on_quote" varchar,
  	"version_pricing_ht" varchar,
  	"version_pricing_from" varchar,
  	"version_pricing_monthly" varchar,
  	"version_pricing_project" varchar,
  	"version_pricing_cta" varchar,
  	"version_pricing_empty" varchar,
  	"version_pricing_page_nav_label" varchar,
  	"version_pricing_page_hub_title" varchar,
  	"version_pricing_page_hub_intro" varchar,
  	"version_pricing_page_title" varchar,
  	"version_pricing_page_answer" varchar,
  	"version_pricing_page_meta" varchar,
  	"version_pricing_page_on_quote" varchar,
  	"version_pricing_page_on_quote_text" varchar,
  	"version_pricing_page_included" varchar,
  	"version_pricing_page_factors" varchar,
  	"version_pricing_page_formats" varchar,
  	"version_pricing_page_deliverables" varchar,
  	"version_pricing_page_excluded" varchar,
  	"version_pricing_page_service" varchar,
  	"version_pricing_page_cost" varchar,
  	"version_pricing_page_cta" varchar,
  	"version_pricing_page_cta_text" varchar,
  	"version_pricing_page_others" varchar,
  	"version_pricing_page_open" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "ui_texts_resources" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_ui_texts_resources_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_texts_resources_locales" (
  	"blog_name" varchar,
  	"blog_title" varchar,
  	"blog_intro" varchar,
  	"blog_all" varchar,
  	"blog_categories" varchar,
  	"blog_empty" varchar,
  	"blog_read_time" varchar,
  	"blog_published" varchar,
  	"blog_updated" varchar,
  	"blog_by" varchar,
  	"blog_team" varchar,
  	"blog_reviewed_by" varchar,
  	"blog_toc" varchar,
  	"blog_sources" varchar,
  	"blog_faq" varchar,
  	"blog_related" varchar,
  	"blog_cta_title" varchar,
  	"blog_cta_text" varchar,
  	"tools_name" varchar,
  	"tools_title" varchar,
  	"tools_intro" varchar,
  	"tools_how_to" varchar,
  	"tools_method" varchar,
  	"tools_tips" varchar,
  	"tools_privacy" varchar,
  	"tools_related" varchar,
  	"tools_others" varchar,
  	"tools_open" varchar,
  	"tools_cta_title" varchar,
  	"tools_cta_text" varchar,
  	"tools_categories_ads" varchar,
  	"tools_categories_seo" varchar,
  	"tools_categories_geo" varchar,
  	"tools_categories_social" varchar,
  	"tools_categories_business" varchar,
  	"academy_name" varchar,
  	"academy_title" varchar,
  	"academy_intro" varchar,
  	"academy_guides" varchar,
  	"academy_tools" varchar,
  	"academy_pending" varchar,
  	"academy_all_guides" varchar,
  	"observatory_name" varchar,
  	"observatory_title" varchar,
  	"observatory_intro" varchar,
  	"observatory_method" varchar,
  	"observatory_method_text" varchar,
  	"observatory_limits" varchar,
  	"observatory_keywords" varchar,
  	"observatory_by_lang" varchar,
  	"observatory_by_range" varchar,
  	"observatory_themes" varchar,
  	"observatory_theme" varchar,
  	"observatory_upper" varchar,
  	"observatory_trend" varchar,
  	"observatory_up" varchar,
  	"observatory_down" varchar,
  	"observatory_new" varchar,
  	"observatory_flat" varchar,
  	"observatory_top" varchar,
  	"observatory_cities" varchar,
  	"observatory_city" varchar,
  	"observatory_langs_fr" varchar,
  	"observatory_langs_en" varchar,
  	"observatory_langs_ar" varchar,
  	"observatory_preview" varchar,
  	"ecosystem_title" varchar,
  	"ecosystem_searches" varchar,
  	"ecosystem_source" varchar,
  	"ecosystem_guides" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_ui_texts_resources_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__ui_texts_resources_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__ui_texts_resources_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_ui_texts_resources_v_locales" (
  	"version_blog_name" varchar,
  	"version_blog_title" varchar,
  	"version_blog_intro" varchar,
  	"version_blog_all" varchar,
  	"version_blog_categories" varchar,
  	"version_blog_empty" varchar,
  	"version_blog_read_time" varchar,
  	"version_blog_published" varchar,
  	"version_blog_updated" varchar,
  	"version_blog_by" varchar,
  	"version_blog_team" varchar,
  	"version_blog_reviewed_by" varchar,
  	"version_blog_toc" varchar,
  	"version_blog_sources" varchar,
  	"version_blog_faq" varchar,
  	"version_blog_related" varchar,
  	"version_blog_cta_title" varchar,
  	"version_blog_cta_text" varchar,
  	"version_tools_name" varchar,
  	"version_tools_title" varchar,
  	"version_tools_intro" varchar,
  	"version_tools_how_to" varchar,
  	"version_tools_method" varchar,
  	"version_tools_tips" varchar,
  	"version_tools_privacy" varchar,
  	"version_tools_related" varchar,
  	"version_tools_others" varchar,
  	"version_tools_open" varchar,
  	"version_tools_cta_title" varchar,
  	"version_tools_cta_text" varchar,
  	"version_tools_categories_ads" varchar,
  	"version_tools_categories_seo" varchar,
  	"version_tools_categories_geo" varchar,
  	"version_tools_categories_social" varchar,
  	"version_tools_categories_business" varchar,
  	"version_academy_name" varchar,
  	"version_academy_title" varchar,
  	"version_academy_intro" varchar,
  	"version_academy_guides" varchar,
  	"version_academy_tools" varchar,
  	"version_academy_pending" varchar,
  	"version_academy_all_guides" varchar,
  	"version_observatory_name" varchar,
  	"version_observatory_title" varchar,
  	"version_observatory_intro" varchar,
  	"version_observatory_method" varchar,
  	"version_observatory_method_text" varchar,
  	"version_observatory_limits" varchar,
  	"version_observatory_keywords" varchar,
  	"version_observatory_by_lang" varchar,
  	"version_observatory_by_range" varchar,
  	"version_observatory_themes" varchar,
  	"version_observatory_theme" varchar,
  	"version_observatory_upper" varchar,
  	"version_observatory_trend" varchar,
  	"version_observatory_up" varchar,
  	"version_observatory_down" varchar,
  	"version_observatory_new" varchar,
  	"version_observatory_flat" varchar,
  	"version_observatory_top" varchar,
  	"version_observatory_cities" varchar,
  	"version_observatory_city" varchar,
  	"version_observatory_langs_fr" varchar,
  	"version_observatory_langs_en" varchar,
  	"version_observatory_langs_ar" varchar,
  	"version_observatory_preview" varchar,
  	"version_ecosystem_title" varchar,
  	"version_ecosystem_searches" varchar,
  	"version_ecosystem_source" varchar,
  	"version_ecosystem_guides" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "faqs" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "services" ADD COLUMN "service_category_id" integer;
  ALTER TABLE "services" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_services_v" ADD COLUMN "version_service_category_id" integer;
  ALTER TABLE "_services_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "cities" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_cities_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "sectors" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_sectors_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "local_services" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_local_services_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "case_studies" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "posts" ADD COLUMN "updated_by_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_updated_by_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "service_categories_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "glossary_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "translation_memory_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "automation_logs_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "seo_defaults_site_name" varchar DEFAULT 'Hooked Agency';
  ALTER TABLE "site_settings" ADD COLUMN "seo_defaults_default_og_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "seo_defaults_twitter_handle" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "seo_defaults_max_title_length" numeric DEFAULT 65;
  ALTER TABLE "site_settings_locales" ADD COLUMN "seo_defaults_title_suffix" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "seo_defaults_default_description" varchar;
  ALTER TABLE "service_categories" ADD CONSTRAINT "service_categories_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_categories_locales" ADD CONSTRAINT "service_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "automation_logs" ADD CONSTRAINT "automation_logs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_query_presets_rels" ADD CONSTRAINT "payload_query_presets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_query_presets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_query_presets_rels" ADD CONSTRAINT "payload_query_presets_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_seo_defaults_system_pages" ADD CONSTRAINT "site_settings_seo_defaults_system_pages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_seo_defaults_system_pages_locales" ADD CONSTRAINT "site_settings_seo_defaults_system_pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_seo_defaults_system_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_items_children" ADD CONSTRAINT "navigation_header_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_items_children_locales" ADD CONSTRAINT "navigation_header_items_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_items" ADD CONSTRAINT "navigation_header_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_items_locales" ADD CONSTRAINT "navigation_header_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links" ADD CONSTRAINT "navigation_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links_locales" ADD CONSTRAINT "navigation_footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns" ADD CONSTRAINT "navigation_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_locales" ADD CONSTRAINT "navigation_footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_legal_links" ADD CONSTRAINT "navigation_footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_legal_links_locales" ADD CONSTRAINT "navigation_footer_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_locales" ADD CONSTRAINT "navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_local_services_fk" FOREIGN KEY ("local_services_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_header_items_children" ADD CONSTRAINT "_navigation_v_version_header_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_header_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_header_items_children_locales" ADD CONSTRAINT "_navigation_v_version_header_items_children_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_header_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_header_items" ADD CONSTRAINT "_navigation_v_version_header_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_header_items_locales" ADD CONSTRAINT "_navigation_v_version_header_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_header_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_columns_links" ADD CONSTRAINT "_navigation_v_version_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_columns_links_locales" ADD CONSTRAINT "_navigation_v_version_footer_columns_links_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_columns" ADD CONSTRAINT "_navigation_v_version_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_columns_locales" ADD CONSTRAINT "_navigation_v_version_footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_legal_links" ADD CONSTRAINT "_navigation_v_version_footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_legal_links_locales" ADD CONSTRAINT "_navigation_v_version_footer_legal_links_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_locales" ADD CONSTRAINT "_navigation_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_local_services_fk" FOREIGN KEY ("local_services_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_home_pillars" ADD CONSTRAINT "ui_texts_home_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_home_ai_points" ADD CONSTRAINT "ui_texts_home_ai_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_why_points" ADD CONSTRAINT "ui_texts_why_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_method_steps" ADD CONSTRAINT "ui_texts_method_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_locales" ADD CONSTRAINT "ui_texts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_v_version_home_pillars" ADD CONSTRAINT "_ui_texts_v_version_home_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_v_version_home_ai_points" ADD CONSTRAINT "_ui_texts_v_version_home_ai_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_v_version_why_points" ADD CONSTRAINT "_ui_texts_v_version_why_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_v_version_method_steps" ADD CONSTRAINT "_ui_texts_v_version_method_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_v_locales" ADD CONSTRAINT "_ui_texts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_pages_city_perks" ADD CONSTRAINT "ui_texts_pages_city_perks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_pages_locales" ADD CONSTRAINT "ui_texts_pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_pages_v_version_city_perks" ADD CONSTRAINT "_ui_texts_pages_v_version_city_perks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_pages_v_locales" ADD CONSTRAINT "_ui_texts_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_forms_form_budgets" ADD CONSTRAINT "ui_texts_forms_form_budgets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts_forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_forms_locales" ADD CONSTRAINT "ui_texts_forms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts_forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_forms_v_version_form_budgets" ADD CONSTRAINT "_ui_texts_forms_v_version_form_budgets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_forms_v_locales" ADD CONSTRAINT "_ui_texts_forms_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_forms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_texts_resources_locales" ADD CONSTRAINT "ui_texts_resources_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_texts_resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ui_texts_resources_v_locales" ADD CONSTRAINT "_ui_texts_resources_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ui_texts_resources_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "service_categories_key_idx" ON "service_categories" USING btree ("key");
  CREATE INDEX "service_categories_updated_by_idx" ON "service_categories" USING btree ("updated_by_id");
  CREATE INDEX "service_categories_updated_at_idx" ON "service_categories" USING btree ("updated_at");
  CREATE INDEX "service_categories_created_at_idx" ON "service_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "service_categories_locales_locale_parent_id_unique" ON "service_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "service_categories_locales_parent_id_idx" ON "service_categories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "glossary_term_idx" ON "glossary" USING btree ("term");
  CREATE INDEX "glossary_updated_at_idx" ON "glossary" USING btree ("updated_at");
  CREATE INDEX "glossary_created_at_idx" ON "glossary" USING btree ("created_at");
  CREATE INDEX "translation_memory_doc_key_idx" ON "translation_memory" USING btree ("doc_key");
  CREATE INDEX "translation_memory_updated_at_idx" ON "translation_memory" USING btree ("updated_at");
  CREATE INDEX "translation_memory_created_at_idx" ON "translation_memory" USING btree ("created_at");
  CREATE UNIQUE INDEX "docKey_locale_path_idx" ON "translation_memory" USING btree ("doc_key","locale","path");
  CREATE INDEX "automation_logs_user_idx" ON "automation_logs" USING btree ("user_id");
  CREATE INDEX "automation_logs_updated_at_idx" ON "automation_logs" USING btree ("updated_at");
  CREATE INDEX "automation_logs_created_at_idx" ON "automation_logs" USING btree ("created_at");
  CREATE INDEX "payload_query_presets_updated_at_idx" ON "payload_query_presets" USING btree ("updated_at");
  CREATE INDEX "payload_query_presets_created_at_idx" ON "payload_query_presets" USING btree ("created_at");
  CREATE INDEX "payload_query_presets_rels_order_idx" ON "payload_query_presets_rels" USING btree ("order");
  CREATE INDEX "payload_query_presets_rels_parent_idx" ON "payload_query_presets_rels" USING btree ("parent_id");
  CREATE INDEX "payload_query_presets_rels_path_idx" ON "payload_query_presets_rels" USING btree ("path");
  CREATE INDEX "payload_query_presets_rels_users_id_idx" ON "payload_query_presets_rels" USING btree ("users_id");
  CREATE INDEX "site_settings_seo_defaults_system_pages_order_idx" ON "site_settings_seo_defaults_system_pages" USING btree ("_order");
  CREATE INDEX "site_settings_seo_defaults_system_pages_parent_id_idx" ON "site_settings_seo_defaults_system_pages" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_seo_defaults_system_pages_locales_locale_paren" ON "site_settings_seo_defaults_system_pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_seo_defaults_system_pages_locales_parent_i_idx" ON "site_settings_seo_defaults_system_pages_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_items_children_order_idx" ON "navigation_header_items_children" USING btree ("_order");
  CREATE INDEX "navigation_header_items_children_parent_id_idx" ON "navigation_header_items_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_header_items_children_locales_locale_parent_id_un" ON "navigation_header_items_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_header_items_children_locales_parent_id_idx" ON "navigation_header_items_children_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_items_order_idx" ON "navigation_header_items" USING btree ("_order");
  CREATE INDEX "navigation_header_items_parent_id_idx" ON "navigation_header_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_header_items_locales_locale_parent_id_unique" ON "navigation_header_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_header_items_locales_parent_id_idx" ON "navigation_header_items_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_links_order_idx" ON "navigation_footer_columns_links" USING btree ("_order");
  CREATE INDEX "navigation_footer_columns_links_parent_id_idx" ON "navigation_footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_footer_columns_links_locales_locale_parent_id_uni" ON "navigation_footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_columns_links_locales_parent_id_idx" ON "navigation_footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_order_idx" ON "navigation_footer_columns" USING btree ("_order");
  CREATE INDEX "navigation_footer_columns_parent_id_idx" ON "navigation_footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_footer_columns_locales_locale_parent_id_unique" ON "navigation_footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_columns_locales_parent_id_idx" ON "navigation_footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_legal_links_order_idx" ON "navigation_footer_legal_links" USING btree ("_order");
  CREATE INDEX "navigation_footer_legal_links_parent_id_idx" ON "navigation_footer_legal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_footer_legal_links_locales_locale_parent_id_uniqu" ON "navigation_footer_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_legal_links_locales_parent_id_idx" ON "navigation_footer_legal_links_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation__status_idx" ON "navigation" USING btree ("_status");
  CREATE UNIQUE INDEX "navigation_locales_locale_parent_id_unique" ON "navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_locales_parent_id_idx" ON "navigation_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_rels_order_idx" ON "navigation_rels" USING btree ("order");
  CREATE INDEX "navigation_rels_parent_idx" ON "navigation_rels" USING btree ("parent_id");
  CREATE INDEX "navigation_rels_path_idx" ON "navigation_rels" USING btree ("path");
  CREATE INDEX "navigation_rels_pages_id_idx" ON "navigation_rels" USING btree ("pages_id");
  CREATE INDEX "navigation_rels_services_id_idx" ON "navigation_rels" USING btree ("services_id");
  CREATE INDEX "navigation_rels_cities_id_idx" ON "navigation_rels" USING btree ("cities_id");
  CREATE INDEX "navigation_rels_sectors_id_idx" ON "navigation_rels" USING btree ("sectors_id");
  CREATE INDEX "navigation_rels_local_services_id_idx" ON "navigation_rels" USING btree ("local_services_id");
  CREATE INDEX "navigation_rels_posts_id_idx" ON "navigation_rels" USING btree ("posts_id");
  CREATE INDEX "_navigation_v_version_header_items_children_order_idx" ON "_navigation_v_version_header_items_children" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_header_items_children_parent_id_idx" ON "_navigation_v_version_header_items_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_header_items_children_locales_locale_p" ON "_navigation_v_version_header_items_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_header_items_children_locales_pare_idx" ON "_navigation_v_version_header_items_children_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_header_items_order_idx" ON "_navigation_v_version_header_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_header_items_parent_id_idx" ON "_navigation_v_version_header_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_header_items_locales_locale_parent_id_" ON "_navigation_v_version_header_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_header_items_locales_parent_id_idx" ON "_navigation_v_version_header_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_footer_columns_links_order_idx" ON "_navigation_v_version_footer_columns_links" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_footer_columns_links_parent_id_idx" ON "_navigation_v_version_footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_footer_columns_links_locales_locale_pa" ON "_navigation_v_version_footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_footer_columns_links_locales_paren_idx" ON "_navigation_v_version_footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_footer_columns_order_idx" ON "_navigation_v_version_footer_columns" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_footer_columns_parent_id_idx" ON "_navigation_v_version_footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_footer_columns_locales_locale_parent_i" ON "_navigation_v_version_footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_footer_columns_locales_parent_id_idx" ON "_navigation_v_version_footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_footer_legal_links_order_idx" ON "_navigation_v_version_footer_legal_links" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_footer_legal_links_parent_id_idx" ON "_navigation_v_version_footer_legal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_footer_legal_links_locales_locale_pare" ON "_navigation_v_version_footer_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_footer_legal_links_locales_parent__idx" ON "_navigation_v_version_footer_legal_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_version__status_idx" ON "_navigation_v" USING btree ("version__status");
  CREATE INDEX "_navigation_v_created_at_idx" ON "_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "_navigation_v" USING btree ("updated_at");
  CREATE INDEX "_navigation_v_snapshot_idx" ON "_navigation_v" USING btree ("snapshot");
  CREATE INDEX "_navigation_v_published_locale_idx" ON "_navigation_v" USING btree ("published_locale");
  CREATE INDEX "_navigation_v_latest_idx" ON "_navigation_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_navigation_v_locales_locale_parent_id_unique" ON "_navigation_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_locales_parent_id_idx" ON "_navigation_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_rels_order_idx" ON "_navigation_v_rels" USING btree ("order");
  CREATE INDEX "_navigation_v_rels_parent_idx" ON "_navigation_v_rels" USING btree ("parent_id");
  CREATE INDEX "_navigation_v_rels_path_idx" ON "_navigation_v_rels" USING btree ("path");
  CREATE INDEX "_navigation_v_rels_pages_id_idx" ON "_navigation_v_rels" USING btree ("pages_id");
  CREATE INDEX "_navigation_v_rels_services_id_idx" ON "_navigation_v_rels" USING btree ("services_id");
  CREATE INDEX "_navigation_v_rels_cities_id_idx" ON "_navigation_v_rels" USING btree ("cities_id");
  CREATE INDEX "_navigation_v_rels_sectors_id_idx" ON "_navigation_v_rels" USING btree ("sectors_id");
  CREATE INDEX "_navigation_v_rels_local_services_id_idx" ON "_navigation_v_rels" USING btree ("local_services_id");
  CREATE INDEX "_navigation_v_rels_posts_id_idx" ON "_navigation_v_rels" USING btree ("posts_id");
  CREATE INDEX "ui_texts_home_pillars_order_idx" ON "ui_texts_home_pillars" USING btree ("_order");
  CREATE INDEX "ui_texts_home_pillars_parent_id_idx" ON "ui_texts_home_pillars" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_home_pillars_locale_idx" ON "ui_texts_home_pillars" USING btree ("_locale");
  CREATE INDEX "ui_texts_home_ai_points_order_idx" ON "ui_texts_home_ai_points" USING btree ("_order");
  CREATE INDEX "ui_texts_home_ai_points_parent_id_idx" ON "ui_texts_home_ai_points" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_home_ai_points_locale_idx" ON "ui_texts_home_ai_points" USING btree ("_locale");
  CREATE INDEX "ui_texts_why_points_order_idx" ON "ui_texts_why_points" USING btree ("_order");
  CREATE INDEX "ui_texts_why_points_parent_id_idx" ON "ui_texts_why_points" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_why_points_locale_idx" ON "ui_texts_why_points" USING btree ("_locale");
  CREATE INDEX "ui_texts_method_steps_order_idx" ON "ui_texts_method_steps" USING btree ("_order");
  CREATE INDEX "ui_texts_method_steps_parent_id_idx" ON "ui_texts_method_steps" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_method_steps_locale_idx" ON "ui_texts_method_steps" USING btree ("_locale");
  CREATE INDEX "ui_texts__status_idx" ON "ui_texts" USING btree ("_status");
  CREATE UNIQUE INDEX "ui_texts_locales_locale_parent_id_unique" ON "ui_texts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_texts_locales_parent_id_idx" ON "ui_texts_locales" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_v_version_home_pillars_order_idx" ON "_ui_texts_v_version_home_pillars" USING btree ("_order");
  CREATE INDEX "_ui_texts_v_version_home_pillars_parent_id_idx" ON "_ui_texts_v_version_home_pillars" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_v_version_home_pillars_locale_idx" ON "_ui_texts_v_version_home_pillars" USING btree ("_locale");
  CREATE INDEX "_ui_texts_v_version_home_ai_points_order_idx" ON "_ui_texts_v_version_home_ai_points" USING btree ("_order");
  CREATE INDEX "_ui_texts_v_version_home_ai_points_parent_id_idx" ON "_ui_texts_v_version_home_ai_points" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_v_version_home_ai_points_locale_idx" ON "_ui_texts_v_version_home_ai_points" USING btree ("_locale");
  CREATE INDEX "_ui_texts_v_version_why_points_order_idx" ON "_ui_texts_v_version_why_points" USING btree ("_order");
  CREATE INDEX "_ui_texts_v_version_why_points_parent_id_idx" ON "_ui_texts_v_version_why_points" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_v_version_why_points_locale_idx" ON "_ui_texts_v_version_why_points" USING btree ("_locale");
  CREATE INDEX "_ui_texts_v_version_method_steps_order_idx" ON "_ui_texts_v_version_method_steps" USING btree ("_order");
  CREATE INDEX "_ui_texts_v_version_method_steps_parent_id_idx" ON "_ui_texts_v_version_method_steps" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_v_version_method_steps_locale_idx" ON "_ui_texts_v_version_method_steps" USING btree ("_locale");
  CREATE INDEX "_ui_texts_v_version_version__status_idx" ON "_ui_texts_v" USING btree ("version__status");
  CREATE INDEX "_ui_texts_v_created_at_idx" ON "_ui_texts_v" USING btree ("created_at");
  CREATE INDEX "_ui_texts_v_updated_at_idx" ON "_ui_texts_v" USING btree ("updated_at");
  CREATE INDEX "_ui_texts_v_snapshot_idx" ON "_ui_texts_v" USING btree ("snapshot");
  CREATE INDEX "_ui_texts_v_published_locale_idx" ON "_ui_texts_v" USING btree ("published_locale");
  CREATE INDEX "_ui_texts_v_latest_idx" ON "_ui_texts_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_ui_texts_v_locales_locale_parent_id_unique" ON "_ui_texts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_ui_texts_v_locales_parent_id_idx" ON "_ui_texts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_pages_city_perks_order_idx" ON "ui_texts_pages_city_perks" USING btree ("_order");
  CREATE INDEX "ui_texts_pages_city_perks_parent_id_idx" ON "ui_texts_pages_city_perks" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_pages_city_perks_locale_idx" ON "ui_texts_pages_city_perks" USING btree ("_locale");
  CREATE INDEX "ui_texts_pages__status_idx" ON "ui_texts_pages" USING btree ("_status");
  CREATE UNIQUE INDEX "ui_texts_pages_locales_locale_parent_id_unique" ON "ui_texts_pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_texts_pages_locales_parent_id_idx" ON "ui_texts_pages_locales" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_pages_v_version_city_perks_order_idx" ON "_ui_texts_pages_v_version_city_perks" USING btree ("_order");
  CREATE INDEX "_ui_texts_pages_v_version_city_perks_parent_id_idx" ON "_ui_texts_pages_v_version_city_perks" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_pages_v_version_city_perks_locale_idx" ON "_ui_texts_pages_v_version_city_perks" USING btree ("_locale");
  CREATE INDEX "_ui_texts_pages_v_version_version__status_idx" ON "_ui_texts_pages_v" USING btree ("version__status");
  CREATE INDEX "_ui_texts_pages_v_created_at_idx" ON "_ui_texts_pages_v" USING btree ("created_at");
  CREATE INDEX "_ui_texts_pages_v_updated_at_idx" ON "_ui_texts_pages_v" USING btree ("updated_at");
  CREATE INDEX "_ui_texts_pages_v_snapshot_idx" ON "_ui_texts_pages_v" USING btree ("snapshot");
  CREATE INDEX "_ui_texts_pages_v_published_locale_idx" ON "_ui_texts_pages_v" USING btree ("published_locale");
  CREATE INDEX "_ui_texts_pages_v_latest_idx" ON "_ui_texts_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_ui_texts_pages_v_locales_locale_parent_id_unique" ON "_ui_texts_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_ui_texts_pages_v_locales_parent_id_idx" ON "_ui_texts_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_forms_form_budgets_order_idx" ON "ui_texts_forms_form_budgets" USING btree ("_order");
  CREATE INDEX "ui_texts_forms_form_budgets_parent_id_idx" ON "ui_texts_forms_form_budgets" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_forms_form_budgets_locale_idx" ON "ui_texts_forms_form_budgets" USING btree ("_locale");
  CREATE INDEX "ui_texts_forms__status_idx" ON "ui_texts_forms" USING btree ("_status");
  CREATE UNIQUE INDEX "ui_texts_forms_locales_locale_parent_id_unique" ON "ui_texts_forms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_texts_forms_locales_parent_id_idx" ON "ui_texts_forms_locales" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_forms_v_version_form_budgets_order_idx" ON "_ui_texts_forms_v_version_form_budgets" USING btree ("_order");
  CREATE INDEX "_ui_texts_forms_v_version_form_budgets_parent_id_idx" ON "_ui_texts_forms_v_version_form_budgets" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_forms_v_version_form_budgets_locale_idx" ON "_ui_texts_forms_v_version_form_budgets" USING btree ("_locale");
  CREATE INDEX "_ui_texts_forms_v_version_version__status_idx" ON "_ui_texts_forms_v" USING btree ("version__status");
  CREATE INDEX "_ui_texts_forms_v_created_at_idx" ON "_ui_texts_forms_v" USING btree ("created_at");
  CREATE INDEX "_ui_texts_forms_v_updated_at_idx" ON "_ui_texts_forms_v" USING btree ("updated_at");
  CREATE INDEX "_ui_texts_forms_v_snapshot_idx" ON "_ui_texts_forms_v" USING btree ("snapshot");
  CREATE INDEX "_ui_texts_forms_v_published_locale_idx" ON "_ui_texts_forms_v" USING btree ("published_locale");
  CREATE INDEX "_ui_texts_forms_v_latest_idx" ON "_ui_texts_forms_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_ui_texts_forms_v_locales_locale_parent_id_unique" ON "_ui_texts_forms_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_ui_texts_forms_v_locales_parent_id_idx" ON "_ui_texts_forms_v_locales" USING btree ("_parent_id");
  CREATE INDEX "ui_texts_resources__status_idx" ON "ui_texts_resources" USING btree ("_status");
  CREATE UNIQUE INDEX "ui_texts_resources_locales_locale_parent_id_unique" ON "ui_texts_resources_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_texts_resources_locales_parent_id_idx" ON "ui_texts_resources_locales" USING btree ("_parent_id");
  CREATE INDEX "_ui_texts_resources_v_version_version__status_idx" ON "_ui_texts_resources_v" USING btree ("version__status");
  CREATE INDEX "_ui_texts_resources_v_created_at_idx" ON "_ui_texts_resources_v" USING btree ("created_at");
  CREATE INDEX "_ui_texts_resources_v_updated_at_idx" ON "_ui_texts_resources_v" USING btree ("updated_at");
  CREATE INDEX "_ui_texts_resources_v_snapshot_idx" ON "_ui_texts_resources_v" USING btree ("snapshot");
  CREATE INDEX "_ui_texts_resources_v_published_locale_idx" ON "_ui_texts_resources_v" USING btree ("published_locale");
  CREATE INDEX "_ui_texts_resources_v_latest_idx" ON "_ui_texts_resources_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_ui_texts_resources_v_locales_locale_parent_id_unique" ON "_ui_texts_resources_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_ui_texts_resources_v_locales_parent_id_idx" ON "_ui_texts_resources_v_locales" USING btree ("_parent_id");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faqs" ADD CONSTRAINT "faqs_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_service_category_id_service_categories_id_fk" FOREIGN KEY ("service_category_id") REFERENCES "public"."service_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_service_category_id_service_cat_bbfd8372_fk" FOREIGN KEY ("version_service_category_id") REFERENCES "public"."service_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cities" ADD CONSTRAINT "cities_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cities_v" ADD CONSTRAINT "_cities_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sectors" ADD CONSTRAINT "sectors_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sectors_v" ADD CONSTRAINT "_sectors_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "local_services" ADD CONSTRAINT "local_services_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_local_services_v" ADD CONSTRAINT "_local_services_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_categories_fk" FOREIGN KEY ("service_categories_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_glossary_fk" FOREIGN KEY ("glossary_id") REFERENCES "public"."glossary"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_translation_memory_fk" FOREIGN KEY ("translation_memory_id") REFERENCES "public"."translation_memory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_automation_logs_fk" FOREIGN KEY ("automation_logs_id") REFERENCES "public"."automation_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seo_defaults_default_og_image_id_media_id_fk" FOREIGN KEY ("seo_defaults_default_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_updated_by_idx" ON "pages" USING btree ("updated_by_id");
  CREATE INDEX "_pages_v_version_version_updated_by_idx" ON "_pages_v" USING btree ("version_updated_by_id");
  CREATE INDEX "faqs_updated_by_idx" ON "faqs" USING btree ("updated_by_id");
  CREATE INDEX "services_service_category_idx" ON "services" USING btree ("service_category_id");
  CREATE INDEX "services_updated_by_idx" ON "services" USING btree ("updated_by_id");
  CREATE INDEX "_services_v_version_version_service_category_idx" ON "_services_v" USING btree ("version_service_category_id");
  CREATE INDEX "_services_v_version_version_updated_by_idx" ON "_services_v" USING btree ("version_updated_by_id");
  CREATE INDEX "cities_updated_by_idx" ON "cities" USING btree ("updated_by_id");
  CREATE INDEX "_cities_v_version_version_updated_by_idx" ON "_cities_v" USING btree ("version_updated_by_id");
  CREATE INDEX "sectors_updated_by_idx" ON "sectors" USING btree ("updated_by_id");
  CREATE INDEX "_sectors_v_version_version_updated_by_idx" ON "_sectors_v" USING btree ("version_updated_by_id");
  CREATE INDEX "local_services_updated_by_idx" ON "local_services" USING btree ("updated_by_id");
  CREATE INDEX "_local_services_v_version_version_updated_by_idx" ON "_local_services_v" USING btree ("version_updated_by_id");
  CREATE INDEX "case_studies_updated_by_idx" ON "case_studies" USING btree ("updated_by_id");
  CREATE INDEX "_case_studies_v_version_version_updated_by_idx" ON "_case_studies_v" USING btree ("version_updated_by_id");
  CREATE INDEX "posts_updated_by_idx" ON "posts" USING btree ("updated_by_id");
  CREATE INDEX "_posts_v_version_version_updated_by_idx" ON "_posts_v" USING btree ("version_updated_by_id");
  CREATE INDEX "payload_locked_documents_rels_service_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("service_categories_id");
  CREATE INDEX "payload_locked_documents_rels_glossary_id_idx" ON "payload_locked_documents_rels" USING btree ("glossary_id");
  CREATE INDEX "payload_locked_documents_rels_translation_memory_id_idx" ON "payload_locked_documents_rels" USING btree ("translation_memory_id");
  CREATE INDEX "payload_locked_documents_rels_automation_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("automation_logs_id");
  CREATE INDEX "site_settings_seo_defaults_seo_defaults_default_og_image_idx" ON "site_settings" USING btree ("seo_defaults_default_og_image_id");
  -- Reprise des données : les 7 catégories actuelles (mêmes libellés FR/EN/AR que le menu) et rattachement des services.
  INSERT INTO "service_categories" ("key", "order", "show_in_menu", "icon") VALUES
    ('strategy', 10, true, 'target'), ('seo', 20, true, 'search'), ('ads', 30, true, 'megaphone'),
    ('social', 40, true, 'sparkles'), ('web', 50, true, 'laptop'), ('brand', 60, true, 'palette'), ('ai', 70, true, 'cpu')
  ON CONFLICT DO NOTHING;
  INSERT INTO "service_categories_locales" ("name", "_locale", "_parent_id")
  SELECT v.name, v.loc::"_locales", c.id FROM (VALUES
    ('strategy','fr','Marketing et stratégie'), ('strategy','en','Marketing & strategy'), ('strategy','ar','التسويق والاستراتيجية'),
    ('seo','fr','Référencement et visibilité'), ('seo','en','Search & visibility'), ('seo','ar','محركات البحث والظهور'),
    ('ads','fr','Publicité digitale'), ('ads','en','Digital advertising'), ('ads','ar','الإعلان الرقمي'),
    ('social','fr','Réseaux sociaux'), ('social','en','Social media'), ('social','ar','وسائل التواصل'),
    ('web','fr','Développement web'), ('web','en','Web development'), ('web','ar','تطوير المواقع'),
    ('brand','fr','Branding et audiovisuel'), ('brand','en','Branding & video'), ('brand','ar','الهوية والإنتاج المرئي'),
    ('ai','fr','IA et technologie'), ('ai','en','AI & technology'), ('ai','ar','الذكاء الاصطناعي والتكنولوجيا')
  ) AS v(key, loc, name) JOIN "service_categories" c ON c."key" = v.key
  WHERE NOT EXISTS (SELECT 1 FROM "service_categories_locales" x WHERE x."_parent_id" = c.id AND x."_locale" = v.loc::"_locales");
  UPDATE "services" s SET "service_category_id" = c.id FROM "service_categories" c WHERE c."key" = s."category"::text AND s."service_category_id" IS NULL;
  UPDATE "_services_v" v SET "version_service_category_id" = c.id FROM "service_categories" c WHERE c."key" = v."version_category"::text AND v."version_service_category_id" IS NULL;

`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "service_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_categories_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "glossary" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "translation_memory" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "automation_logs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_query_presets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_query_presets_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_seo_defaults_system_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_seo_defaults_system_pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_header_items_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_header_items_children_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_header_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_header_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_footer_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_footer_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_footer_legal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_footer_legal_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_header_items_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_header_items_children_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_header_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_header_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_footer_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_footer_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_footer_legal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_footer_legal_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_home_pillars" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_home_ai_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_why_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_method_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_v_version_home_pillars" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_v_version_home_ai_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_v_version_why_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_v_version_method_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_pages_city_perks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_pages_v_version_city_perks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_forms_form_budgets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_forms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_forms_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_forms_v_version_form_budgets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_forms_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_forms_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_resources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ui_texts_resources_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_resources_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ui_texts_resources_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "service_categories" CASCADE;
  DROP TABLE "service_categories_locales" CASCADE;
  DROP TABLE "glossary" CASCADE;
  DROP TABLE "translation_memory" CASCADE;
  DROP TABLE "automation_logs" CASCADE;
  DROP TABLE "payload_query_presets" CASCADE;
  DROP TABLE "payload_query_presets_rels" CASCADE;
  DROP TABLE "site_settings_seo_defaults_system_pages" CASCADE;
  DROP TABLE "site_settings_seo_defaults_system_pages_locales" CASCADE;
  DROP TABLE "navigation_header_items_children" CASCADE;
  DROP TABLE "navigation_header_items_children_locales" CASCADE;
  DROP TABLE "navigation_header_items" CASCADE;
  DROP TABLE "navigation_header_items_locales" CASCADE;
  DROP TABLE "navigation_footer_columns_links" CASCADE;
  DROP TABLE "navigation_footer_columns_links_locales" CASCADE;
  DROP TABLE "navigation_footer_columns" CASCADE;
  DROP TABLE "navigation_footer_columns_locales" CASCADE;
  DROP TABLE "navigation_footer_legal_links" CASCADE;
  DROP TABLE "navigation_footer_legal_links_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "navigation_locales" CASCADE;
  DROP TABLE "navigation_rels" CASCADE;
  DROP TABLE "_navigation_v_version_header_items_children" CASCADE;
  DROP TABLE "_navigation_v_version_header_items_children_locales" CASCADE;
  DROP TABLE "_navigation_v_version_header_items" CASCADE;
  DROP TABLE "_navigation_v_version_header_items_locales" CASCADE;
  DROP TABLE "_navigation_v_version_footer_columns_links" CASCADE;
  DROP TABLE "_navigation_v_version_footer_columns_links_locales" CASCADE;
  DROP TABLE "_navigation_v_version_footer_columns" CASCADE;
  DROP TABLE "_navigation_v_version_footer_columns_locales" CASCADE;
  DROP TABLE "_navigation_v_version_footer_legal_links" CASCADE;
  DROP TABLE "_navigation_v_version_footer_legal_links_locales" CASCADE;
  DROP TABLE "_navigation_v" CASCADE;
  DROP TABLE "_navigation_v_locales" CASCADE;
  DROP TABLE "_navigation_v_rels" CASCADE;
  DROP TABLE "ui_texts_home_pillars" CASCADE;
  DROP TABLE "ui_texts_home_ai_points" CASCADE;
  DROP TABLE "ui_texts_why_points" CASCADE;
  DROP TABLE "ui_texts_method_steps" CASCADE;
  DROP TABLE "ui_texts" CASCADE;
  DROP TABLE "ui_texts_locales" CASCADE;
  DROP TABLE "_ui_texts_v_version_home_pillars" CASCADE;
  DROP TABLE "_ui_texts_v_version_home_ai_points" CASCADE;
  DROP TABLE "_ui_texts_v_version_why_points" CASCADE;
  DROP TABLE "_ui_texts_v_version_method_steps" CASCADE;
  DROP TABLE "_ui_texts_v" CASCADE;
  DROP TABLE "_ui_texts_v_locales" CASCADE;
  DROP TABLE "ui_texts_pages_city_perks" CASCADE;
  DROP TABLE "ui_texts_pages" CASCADE;
  DROP TABLE "ui_texts_pages_locales" CASCADE;
  DROP TABLE "_ui_texts_pages_v_version_city_perks" CASCADE;
  DROP TABLE "_ui_texts_pages_v" CASCADE;
  DROP TABLE "_ui_texts_pages_v_locales" CASCADE;
  DROP TABLE "ui_texts_forms_form_budgets" CASCADE;
  DROP TABLE "ui_texts_forms" CASCADE;
  DROP TABLE "ui_texts_forms_locales" CASCADE;
  DROP TABLE "_ui_texts_forms_v_version_form_budgets" CASCADE;
  DROP TABLE "_ui_texts_forms_v" CASCADE;
  DROP TABLE "_ui_texts_forms_v_locales" CASCADE;
  DROP TABLE "ui_texts_resources" CASCADE;
  DROP TABLE "ui_texts_resources_locales" CASCADE;
  DROP TABLE "_ui_texts_resources_v" CASCADE;
  DROP TABLE "_ui_texts_resources_v_locales" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT "pages_updated_by_id_users_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "faqs" DROP CONSTRAINT "faqs_updated_by_id_users_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_service_category_id_service_categories_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_updated_by_id_users_id_fk";
  
  ALTER TABLE "_services_v" DROP CONSTRAINT "_services_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "_services_v" DROP CONSTRAINT "_services_v_version_service_category_id_service_cat_bbfd8372_fk";
  
  ALTER TABLE "cities" DROP CONSTRAINT "cities_updated_by_id_users_id_fk";
  
  ALTER TABLE "_cities_v" DROP CONSTRAINT "_cities_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "sectors" DROP CONSTRAINT "sectors_updated_by_id_users_id_fk";
  
  ALTER TABLE "_sectors_v" DROP CONSTRAINT "_sectors_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "local_services" DROP CONSTRAINT "local_services_updated_by_id_users_id_fk";
  
  ALTER TABLE "_local_services_v" DROP CONSTRAINT "_local_services_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "case_studies" DROP CONSTRAINT "case_studies_updated_by_id_users_id_fk";
  
  ALTER TABLE "_case_studies_v" DROP CONSTRAINT "_case_studies_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_updated_by_id_users_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_updated_by_id_users_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_service_categories_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_glossary_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_translation_memory_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_automation_logs_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_seo_defaults_default_og_image_id_media_id_fk";
  
  DROP INDEX "pages_updated_by_idx";
  DROP INDEX "_pages_v_version_version_updated_by_idx";
  DROP INDEX "faqs_updated_by_idx";
  DROP INDEX "services_service_category_idx";
  DROP INDEX "services_updated_by_idx";
  DROP INDEX "_services_v_version_version_service_category_idx";
  DROP INDEX "_services_v_version_version_updated_by_idx";
  DROP INDEX "cities_updated_by_idx";
  DROP INDEX "_cities_v_version_version_updated_by_idx";
  DROP INDEX "sectors_updated_by_idx";
  DROP INDEX "_sectors_v_version_version_updated_by_idx";
  DROP INDEX "local_services_updated_by_idx";
  DROP INDEX "_local_services_v_version_version_updated_by_idx";
  DROP INDEX "case_studies_updated_by_idx";
  DROP INDEX "_case_studies_v_version_version_updated_by_idx";
  DROP INDEX "posts_updated_by_idx";
  DROP INDEX "_posts_v_version_version_updated_by_idx";
  DROP INDEX "payload_locked_documents_rels_service_categories_id_idx";
  DROP INDEX "payload_locked_documents_rels_glossary_id_idx";
  DROP INDEX "payload_locked_documents_rels_translation_memory_id_idx";
  DROP INDEX "payload_locked_documents_rels_automation_logs_id_idx";
  DROP INDEX "site_settings_seo_defaults_seo_defaults_default_og_image_idx";
  ALTER TABLE "pages" DROP COLUMN "updated_by_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "faqs" DROP COLUMN "updated_by_id";
  ALTER TABLE "services" DROP COLUMN "service_category_id";
  ALTER TABLE "services" DROP COLUMN "updated_by_id";
  ALTER TABLE "_services_v" DROP COLUMN "version_service_category_id";
  ALTER TABLE "_services_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "cities" DROP COLUMN "updated_by_id";
  ALTER TABLE "_cities_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "sectors" DROP COLUMN "updated_by_id";
  ALTER TABLE "_sectors_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "local_services" DROP COLUMN "updated_by_id";
  ALTER TABLE "_local_services_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "case_studies" DROP COLUMN "updated_by_id";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "posts" DROP COLUMN "updated_by_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_updated_by_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "service_categories_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "glossary_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "translation_memory_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "automation_logs_id";
  ALTER TABLE "site_settings" DROP COLUMN "seo_defaults_site_name";
  ALTER TABLE "site_settings" DROP COLUMN "seo_defaults_default_og_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "seo_defaults_twitter_handle";
  ALTER TABLE "site_settings" DROP COLUMN "seo_defaults_max_title_length";
  ALTER TABLE "site_settings_locales" DROP COLUMN "seo_defaults_title_suffix";
  ALTER TABLE "site_settings_locales" DROP COLUMN "seo_defaults_default_description";
  DROP TYPE "public"."enum_service_categories_icon";
  DROP TYPE "public"."enum_glossary_mode";
  DROP TYPE "public"."enum_translation_memory_locale";
  DROP TYPE "public"."enum_translation_memory_origin";
  DROP TYPE "public"."enum_automation_logs_type";
  DROP TYPE "public"."enum_automation_logs_mode";
  DROP TYPE "public"."enum_automation_logs_status";
  DROP TYPE "public"."enum_payload_query_presets_access_read_constraint";
  DROP TYPE "public"."enum_payload_query_presets_access_update_constraint";
  DROP TYPE "public"."enum_payload_query_presets_access_delete_constraint";
  DROP TYPE "public"."enum_payload_query_presets_related_collection";
  DROP TYPE "public"."enum_site_settings_seo_defaults_system_pages_page";
  DROP TYPE "public"."enum_navigation_header_items_children_link_type";
  DROP TYPE "public"."enum_navigation_header_items_children_system";
  DROP TYPE "public"."enum_navigation_header_items_kind";
  DROP TYPE "public"."enum_navigation_header_items_link_link_type";
  DROP TYPE "public"."enum_navigation_header_items_link_system";
  DROP TYPE "public"."enum_navigation_footer_columns_links_link_type";
  DROP TYPE "public"."enum_navigation_footer_columns_links_system";
  DROP TYPE "public"."enum_navigation_footer_columns_kind";
  DROP TYPE "public"."enum_navigation_footer_legal_links_link_type";
  DROP TYPE "public"."enum_navigation_footer_legal_links_system";
  DROP TYPE "public"."enum_navigation_header_cta_link_type";
  DROP TYPE "public"."enum_navigation_header_cta_system";
  DROP TYPE "public"."enum_navigation_status";
  DROP TYPE "public"."enum__navigation_v_version_header_items_children_link_type";
  DROP TYPE "public"."enum__navigation_v_version_header_items_children_system";
  DROP TYPE "public"."enum__navigation_v_version_header_items_kind";
  DROP TYPE "public"."enum__navigation_v_version_header_items_link_link_type";
  DROP TYPE "public"."enum__navigation_v_version_header_items_link_system";
  DROP TYPE "public"."enum__navigation_v_version_footer_columns_links_link_type";
  DROP TYPE "public"."enum__navigation_v_version_footer_columns_links_system";
  DROP TYPE "public"."enum__navigation_v_version_footer_columns_kind";
  DROP TYPE "public"."enum__navigation_v_version_footer_legal_links_link_type";
  DROP TYPE "public"."enum__navigation_v_version_footer_legal_links_system";
  DROP TYPE "public"."enum__navigation_v_version_header_cta_link_type";
  DROP TYPE "public"."enum__navigation_v_version_header_cta_system";
  DROP TYPE "public"."enum__navigation_v_version_status";
  DROP TYPE "public"."enum__navigation_v_published_locale";
  DROP TYPE "public"."enum_ui_texts_status";
  DROP TYPE "public"."enum__ui_texts_v_version_status";
  DROP TYPE "public"."enum__ui_texts_v_published_locale";
  DROP TYPE "public"."enum_ui_texts_pages_status";
  DROP TYPE "public"."enum__ui_texts_pages_v_version_status";
  DROP TYPE "public"."enum__ui_texts_pages_v_published_locale";
  DROP TYPE "public"."enum_ui_texts_forms_status";
  DROP TYPE "public"."enum__ui_texts_forms_v_version_status";
  DROP TYPE "public"."enum__ui_texts_forms_v_published_locale";
  DROP TYPE "public"."enum_ui_texts_resources_status";
  DROP TYPE "public"."enum__ui_texts_resources_v_version_status";
  DROP TYPE "public"."enum__ui_texts_resources_v_published_locale";`)
}
