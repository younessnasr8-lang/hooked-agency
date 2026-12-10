import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_page_templates_blocks_hero_buttons_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum_page_templates_blocks_hero_buttons_style" AS ENUM('primary', 'light', 'text');
  CREATE TYPE "public"."enum_page_templates_blocks_hero_buttons_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum_page_templates_blocks_hero_variant" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_page_templates_blocks_rich_text_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_cards_items_icon" AS ENUM('chart', 'megaphone', 'search', 'layers', 'laptop', 'video', 'bar-chart', 'cpu', 'target', 'sparkles', 'palette', 'globe', 'bed', 'utensils', 'building', 'shopping-bag', 'flower', 'briefcase', 'car', 'heart-pulse', 'hard-hat', 'graduation-cap');
  CREATE TYPE "public"."enum_page_templates_blocks_cards_items_link_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum_page_templates_blocks_cards_items_link_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum_page_templates_blocks_cards_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_cards_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_page_templates_blocks_services_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_cities_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_faq_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_faq_source" AS ENUM('library', 'inline');
  CREATE TYPE "public"."enum_page_templates_blocks_cta_buttons_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum_page_templates_blocks_cta_buttons_style" AS ENUM('primary', 'light', 'text');
  CREATE TYPE "public"."enum_page_templates_blocks_cta_buttons_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum_page_templates_blocks_cta_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_form_form_type" AS ENUM('quote', 'contact');
  CREATE TYPE "public"."enum_page_templates_blocks_form_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_team_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_references_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_case_studies_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_reviews_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_pricing_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_table_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_media_size" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_page_templates_blocks_contact_info_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_links_items_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum_page_templates_blocks_links_items_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum_page_templates_blocks_links_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_page_templates_blocks_links_mode" AS ENUM('manual', 'auto');
  CREATE TYPE "public"."enum_page_templates_page_type" AS ENUM('institutional', 'legal', 'contact', 'landing', 'sector', 'service-sector', 'pricing', 'comparison', 'references', 'tool');
  CREATE TYPE "public"."enum_page_templates_schema_type" AS ENUM('WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'FAQPage', 'ItemPage');
  CREATE TYPE "public"."enum__page_templates_v_blocks_hero_buttons_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum__page_templates_v_blocks_hero_buttons_style" AS ENUM('primary', 'light', 'text');
  CREATE TYPE "public"."enum__page_templates_v_blocks_hero_buttons_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum__page_templates_v_blocks_hero_variant" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum__page_templates_v_blocks_rich_text_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cards_items_icon" AS ENUM('chart', 'megaphone', 'search', 'layers', 'laptop', 'video', 'bar-chart', 'cpu', 'target', 'sparkles', 'palette', 'globe', 'bed', 'utensils', 'building', 'shopping-bag', 'flower', 'briefcase', 'car', 'heart-pulse', 'hard-hat', 'graduation-cap');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cards_items_link_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cards_items_link_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cards_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cards_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__page_templates_v_blocks_services_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cities_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_faq_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_faq_source" AS ENUM('library', 'inline');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cta_buttons_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cta_buttons_style" AS ENUM('primary', 'light', 'text');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cta_buttons_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum__page_templates_v_blocks_cta_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_form_form_type" AS ENUM('quote', 'contact');
  CREATE TYPE "public"."enum__page_templates_v_blocks_form_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_team_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_references_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_case_studies_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_reviews_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_pricing_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_table_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_media_size" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__page_templates_v_blocks_contact_info_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_links_items_type" AS ENUM('internal', 'external', 'anchor');
  CREATE TYPE "public"."enum__page_templates_v_blocks_links_items_anchor" AS ENUM('devis', 'contact', 'faq');
  CREATE TYPE "public"."enum__page_templates_v_blocks_links_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__page_templates_v_blocks_links_mode" AS ENUM('manual', 'auto');
  CREATE TYPE "public"."enum__page_templates_v_version_page_type" AS ENUM('institutional', 'legal', 'contact', 'landing', 'sector', 'service-sector', 'pricing', 'comparison', 'references', 'tool');
  CREATE TYPE "public"."enum__page_templates_v_version_schema_type" AS ENUM('WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'FAQPage', 'ItemPage');
  CREATE TABLE "page_templates_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_page_templates_blocks_hero_buttons_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"style" "enum_page_templates_blocks_hero_buttons_style" DEFAULT 'primary',
  	"url" varchar,
  	"anchor" "enum_page_templates_blocks_hero_buttons_anchor" DEFAULT 'devis',
  	"label" varchar
  );
  
  CREATE TABLE "page_templates_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"image_id" integer,
  	"variant" "enum_page_templates_blocks_hero_variant" DEFAULT 'dark',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_rich_text_heading_level" DEFAULT 'h2',
  	"content" jsonb NOT NULL,
  	"narrow" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_page_templates_blocks_cards_items_icon",
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"link_type" "enum_page_templates_blocks_cards_items_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_anchor" "enum_page_templates_blocks_cards_items_link_anchor" DEFAULT 'devis',
  	"link_label" varchar
  );
  
  CREATE TABLE "page_templates_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_cards_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"columns" "enum_page_templates_blocks_cards_columns" DEFAULT '3',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_services_heading_level" DEFAULT 'h2',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_cities_heading_level" DEFAULT 'h2',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "page_templates_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_faq_heading_level" DEFAULT 'h2',
  	"source" "enum_page_templates_blocks_faq_source" DEFAULT 'library',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_page_templates_blocks_cta_buttons_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"style" "enum_page_templates_blocks_cta_buttons_style" DEFAULT 'primary',
  	"url" varchar,
  	"anchor" "enum_page_templates_blocks_cta_buttons_anchor" DEFAULT 'devis',
  	"label" varchar
  );
  
  CREATE TABLE "page_templates_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"heading_level" "enum_page_templates_blocks_cta_heading_level" DEFAULT 'h2',
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_type" "enum_page_templates_blocks_form_form_type" DEFAULT 'quote',
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_form_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_team_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"show_bio" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_references_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"empty_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_case_studies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_case_studies_heading_level" DEFAULT 'h2',
  	"empty_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_reviews_heading_level" DEFAULT 'h2',
  	"empty_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_pricing_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "page_templates_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_table_heading_level" DEFAULT 'h2',
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer NOT NULL,
  	"caption" varchar,
  	"size" "enum_page_templates_blocks_media_size" DEFAULT 'wide',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_contact_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_contact_info_heading_level" DEFAULT 'h2',
  	"show_legal" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates_blocks_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_page_templates_blocks_links_items_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar,
  	"anchor" "enum_page_templates_blocks_links_items_anchor" DEFAULT 'devis',
  	"label" varchar
  );
  
  CREATE TABLE "page_templates_blocks_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum_page_templates_blocks_links_heading_level" DEFAULT 'h2',
  	"mode" "enum_page_templates_blocks_links_mode" DEFAULT 'manual',
  	"block_name" varchar
  );
  
  CREATE TABLE "page_templates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"page_type" "enum_page_templates_page_type" DEFAULT 'landing' NOT NULL,
  	"schema_type" "enum_page_templates_schema_type" DEFAULT 'WebPage',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "page_templates_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar,
  	"locale" "_locales"
  );
  
  CREATE TABLE "page_templates_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"cities_id" integer,
  	"local_services_id" integer,
  	"faqs_id" integer,
  	"pricing_offers_id" integer
  );
  
  CREATE TABLE "_page_templates_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__page_templates_v_blocks_hero_buttons_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"style" "enum__page_templates_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"url" varchar,
  	"anchor" "enum__page_templates_v_blocks_hero_buttons_anchor" DEFAULT 'devis',
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"image_id" integer,
  	"variant" "enum__page_templates_v_blocks_hero_variant" DEFAULT 'dark',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_rich_text_heading_level" DEFAULT 'h2',
  	"content" jsonb NOT NULL,
  	"narrow" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__page_templates_v_blocks_cards_items_icon",
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"link_type" "enum__page_templates_v_blocks_cards_items_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_anchor" "enum__page_templates_v_blocks_cards_items_link_anchor" DEFAULT 'devis',
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_cards_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"columns" "enum__page_templates_v_blocks_cards_columns" DEFAULT '3',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_services_heading_level" DEFAULT 'h2',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_cities_heading_level" DEFAULT 'h2',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_faq_heading_level" DEFAULT 'h2',
  	"source" "enum__page_templates_v_blocks_faq_source" DEFAULT 'library',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__page_templates_v_blocks_cta_buttons_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"style" "enum__page_templates_v_blocks_cta_buttons_style" DEFAULT 'primary',
  	"url" varchar,
  	"anchor" "enum__page_templates_v_blocks_cta_buttons_anchor" DEFAULT 'devis',
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"heading_level" "enum__page_templates_v_blocks_cta_heading_level" DEFAULT 'h2',
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_type" "enum__page_templates_v_blocks_form_form_type" DEFAULT 'quote',
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_form_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_team_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"show_bio" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_references_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"empty_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_case_studies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_case_studies_heading_level" DEFAULT 'h2',
  	"empty_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_reviews_heading_level" DEFAULT 'h2',
  	"empty_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_pricing_heading_level" DEFAULT 'h2',
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_table_heading_level" DEFAULT 'h2',
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer NOT NULL,
  	"caption" varchar,
  	"size" "enum__page_templates_v_blocks_media_size" DEFAULT 'wide',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_contact_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_contact_info_heading_level" DEFAULT 'h2',
  	"show_legal" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__page_templates_v_blocks_links_items_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar,
  	"anchor" "enum__page_templates_v_blocks_links_items_anchor" DEFAULT 'devis',
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_templates_v_blocks_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_level" "enum__page_templates_v_blocks_links_heading_level" DEFAULT 'h2',
  	"mode" "enum__page_templates_v_blocks_links_mode" DEFAULT 'manual',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_page_templates_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_description" varchar,
  	"version_page_type" "enum__page_templates_v_version_page_type" DEFAULT 'landing' NOT NULL,
  	"version_schema_type" "enum__page_templates_v_version_schema_type" DEFAULT 'WebPage',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_page_templates_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar,
  	"locale" "_locales"
  );
  
  CREATE TABLE "_page_templates_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"cities_id" integer,
  	"local_services_id" integer,
  	"faqs_id" integer,
  	"pricing_offers_id" integer
  );
  
  CREATE TABLE "cities_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "cities_playbooks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "_cities_v_version_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cities_v_version_playbooks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "cities_locales" ADD COLUMN "how_we_work" varchar;
  ALTER TABLE "_cities_v_locales" ADD COLUMN "version_how_we_work" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "page_templates_id" integer;
  ALTER TABLE "page_templates_blocks_hero_buttons" ADD CONSTRAINT "page_templates_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_hero" ADD CONSTRAINT "page_templates_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_hero" ADD CONSTRAINT "page_templates_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_rich_text" ADD CONSTRAINT "page_templates_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_cards_items" ADD CONSTRAINT "page_templates_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_cards" ADD CONSTRAINT "page_templates_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_services" ADD CONSTRAINT "page_templates_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_cities" ADD CONSTRAINT "page_templates_blocks_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_faq_items" ADD CONSTRAINT "page_templates_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_faq" ADD CONSTRAINT "page_templates_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_cta_buttons" ADD CONSTRAINT "page_templates_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_cta" ADD CONSTRAINT "page_templates_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_form" ADD CONSTRAINT "page_templates_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_team" ADD CONSTRAINT "page_templates_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_references" ADD CONSTRAINT "page_templates_blocks_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_case_studies" ADD CONSTRAINT "page_templates_blocks_case_studies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_reviews" ADD CONSTRAINT "page_templates_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_pricing" ADD CONSTRAINT "page_templates_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_table_rows" ADD CONSTRAINT "page_templates_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_table" ADD CONSTRAINT "page_templates_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_media" ADD CONSTRAINT "page_templates_blocks_media_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_media" ADD CONSTRAINT "page_templates_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_contact_info" ADD CONSTRAINT "page_templates_blocks_contact_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_links_items" ADD CONSTRAINT "page_templates_blocks_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates_blocks_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_blocks_links" ADD CONSTRAINT "page_templates_blocks_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_texts" ADD CONSTRAINT "page_templates_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_local_services_fk" FOREIGN KEY ("local_services_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_templates_rels" ADD CONSTRAINT "page_templates_rels_pricing_offers_fk" FOREIGN KEY ("pricing_offers_id") REFERENCES "public"."pricing_offers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_hero_buttons" ADD CONSTRAINT "_page_templates_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_hero" ADD CONSTRAINT "_page_templates_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_hero" ADD CONSTRAINT "_page_templates_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_rich_text" ADD CONSTRAINT "_page_templates_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_cards_items" ADD CONSTRAINT "_page_templates_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_cards" ADD CONSTRAINT "_page_templates_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_services" ADD CONSTRAINT "_page_templates_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_cities" ADD CONSTRAINT "_page_templates_v_blocks_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_faq_items" ADD CONSTRAINT "_page_templates_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_faq" ADD CONSTRAINT "_page_templates_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_cta_buttons" ADD CONSTRAINT "_page_templates_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_cta" ADD CONSTRAINT "_page_templates_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_form" ADD CONSTRAINT "_page_templates_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_team" ADD CONSTRAINT "_page_templates_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_references" ADD CONSTRAINT "_page_templates_v_blocks_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_case_studies" ADD CONSTRAINT "_page_templates_v_blocks_case_studies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_reviews" ADD CONSTRAINT "_page_templates_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_pricing" ADD CONSTRAINT "_page_templates_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_table_rows" ADD CONSTRAINT "_page_templates_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_table" ADD CONSTRAINT "_page_templates_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_media" ADD CONSTRAINT "_page_templates_v_blocks_media_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_media" ADD CONSTRAINT "_page_templates_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_contact_info" ADD CONSTRAINT "_page_templates_v_blocks_contact_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_links_items" ADD CONSTRAINT "_page_templates_v_blocks_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v_blocks_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_blocks_links" ADD CONSTRAINT "_page_templates_v_blocks_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v" ADD CONSTRAINT "_page_templates_v_parent_id_page_templates_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."page_templates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_page_templates_v_texts" ADD CONSTRAINT "_page_templates_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_page_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_local_services_fk" FOREIGN KEY ("local_services_id") REFERENCES "public"."local_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_templates_v_rels" ADD CONSTRAINT "_page_templates_v_rels_pricing_offers_fk" FOREIGN KEY ("pricing_offers_id") REFERENCES "public"."pricing_offers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_challenges" ADD CONSTRAINT "cities_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_playbooks" ADD CONSTRAINT "cities_playbooks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cities_v_version_challenges" ADD CONSTRAINT "_cities_v_version_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cities_v_version_playbooks" ADD CONSTRAINT "_cities_v_version_playbooks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cities_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "page_templates_blocks_hero_buttons_order_idx" ON "page_templates_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_hero_buttons_parent_id_idx" ON "page_templates_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_hero_buttons_locale_idx" ON "page_templates_blocks_hero_buttons" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_hero_order_idx" ON "page_templates_blocks_hero" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_hero_parent_id_idx" ON "page_templates_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_hero_path_idx" ON "page_templates_blocks_hero" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_hero_locale_idx" ON "page_templates_blocks_hero" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_hero_image_idx" ON "page_templates_blocks_hero" USING btree ("image_id");
  CREATE INDEX "page_templates_blocks_rich_text_order_idx" ON "page_templates_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_rich_text_parent_id_idx" ON "page_templates_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_rich_text_path_idx" ON "page_templates_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_rich_text_locale_idx" ON "page_templates_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_cards_items_order_idx" ON "page_templates_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_cards_items_parent_id_idx" ON "page_templates_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_cards_items_locale_idx" ON "page_templates_blocks_cards_items" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_cards_order_idx" ON "page_templates_blocks_cards" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_cards_parent_id_idx" ON "page_templates_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_cards_path_idx" ON "page_templates_blocks_cards" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_cards_locale_idx" ON "page_templates_blocks_cards" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_services_order_idx" ON "page_templates_blocks_services" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_services_parent_id_idx" ON "page_templates_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_services_path_idx" ON "page_templates_blocks_services" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_services_locale_idx" ON "page_templates_blocks_services" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_cities_order_idx" ON "page_templates_blocks_cities" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_cities_parent_id_idx" ON "page_templates_blocks_cities" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_cities_path_idx" ON "page_templates_blocks_cities" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_cities_locale_idx" ON "page_templates_blocks_cities" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_faq_items_order_idx" ON "page_templates_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_faq_items_parent_id_idx" ON "page_templates_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_faq_items_locale_idx" ON "page_templates_blocks_faq_items" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_faq_order_idx" ON "page_templates_blocks_faq" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_faq_parent_id_idx" ON "page_templates_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_faq_path_idx" ON "page_templates_blocks_faq" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_faq_locale_idx" ON "page_templates_blocks_faq" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_cta_buttons_order_idx" ON "page_templates_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_cta_buttons_parent_id_idx" ON "page_templates_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_cta_buttons_locale_idx" ON "page_templates_blocks_cta_buttons" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_cta_order_idx" ON "page_templates_blocks_cta" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_cta_parent_id_idx" ON "page_templates_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_cta_path_idx" ON "page_templates_blocks_cta" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_cta_locale_idx" ON "page_templates_blocks_cta" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_form_order_idx" ON "page_templates_blocks_form" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_form_parent_id_idx" ON "page_templates_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_form_path_idx" ON "page_templates_blocks_form" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_form_locale_idx" ON "page_templates_blocks_form" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_team_order_idx" ON "page_templates_blocks_team" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_team_parent_id_idx" ON "page_templates_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_team_path_idx" ON "page_templates_blocks_team" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_team_locale_idx" ON "page_templates_blocks_team" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_references_order_idx" ON "page_templates_blocks_references" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_references_parent_id_idx" ON "page_templates_blocks_references" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_references_path_idx" ON "page_templates_blocks_references" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_references_locale_idx" ON "page_templates_blocks_references" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_case_studies_order_idx" ON "page_templates_blocks_case_studies" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_case_studies_parent_id_idx" ON "page_templates_blocks_case_studies" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_case_studies_path_idx" ON "page_templates_blocks_case_studies" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_case_studies_locale_idx" ON "page_templates_blocks_case_studies" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_reviews_order_idx" ON "page_templates_blocks_reviews" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_reviews_parent_id_idx" ON "page_templates_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_reviews_path_idx" ON "page_templates_blocks_reviews" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_reviews_locale_idx" ON "page_templates_blocks_reviews" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_pricing_order_idx" ON "page_templates_blocks_pricing" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_pricing_parent_id_idx" ON "page_templates_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_pricing_path_idx" ON "page_templates_blocks_pricing" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_pricing_locale_idx" ON "page_templates_blocks_pricing" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_table_rows_order_idx" ON "page_templates_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_table_rows_parent_id_idx" ON "page_templates_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_table_rows_locale_idx" ON "page_templates_blocks_table_rows" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_table_order_idx" ON "page_templates_blocks_table" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_table_parent_id_idx" ON "page_templates_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_table_path_idx" ON "page_templates_blocks_table" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_table_locale_idx" ON "page_templates_blocks_table" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_media_order_idx" ON "page_templates_blocks_media" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_media_parent_id_idx" ON "page_templates_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_media_path_idx" ON "page_templates_blocks_media" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_media_locale_idx" ON "page_templates_blocks_media" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_media_media_idx" ON "page_templates_blocks_media" USING btree ("media_id");
  CREATE INDEX "page_templates_blocks_contact_info_order_idx" ON "page_templates_blocks_contact_info" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_contact_info_parent_id_idx" ON "page_templates_blocks_contact_info" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_contact_info_path_idx" ON "page_templates_blocks_contact_info" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_contact_info_locale_idx" ON "page_templates_blocks_contact_info" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_links_items_order_idx" ON "page_templates_blocks_links_items" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_links_items_parent_id_idx" ON "page_templates_blocks_links_items" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_links_items_locale_idx" ON "page_templates_blocks_links_items" USING btree ("_locale");
  CREATE INDEX "page_templates_blocks_links_order_idx" ON "page_templates_blocks_links" USING btree ("_order");
  CREATE INDEX "page_templates_blocks_links_parent_id_idx" ON "page_templates_blocks_links" USING btree ("_parent_id");
  CREATE INDEX "page_templates_blocks_links_path_idx" ON "page_templates_blocks_links" USING btree ("_path");
  CREATE INDEX "page_templates_blocks_links_locale_idx" ON "page_templates_blocks_links" USING btree ("_locale");
  CREATE INDEX "page_templates_updated_at_idx" ON "page_templates" USING btree ("updated_at");
  CREATE INDEX "page_templates_created_at_idx" ON "page_templates" USING btree ("created_at");
  CREATE INDEX "page_templates_texts_order_parent" ON "page_templates_texts" USING btree ("order","parent_id");
  CREATE INDEX "page_templates_texts_locale_parent" ON "page_templates_texts" USING btree ("locale","parent_id");
  CREATE INDEX "page_templates_rels_order_idx" ON "page_templates_rels" USING btree ("order");
  CREATE INDEX "page_templates_rels_parent_idx" ON "page_templates_rels" USING btree ("parent_id");
  CREATE INDEX "page_templates_rels_path_idx" ON "page_templates_rels" USING btree ("path");
  CREATE INDEX "page_templates_rels_locale_idx" ON "page_templates_rels" USING btree ("locale");
  CREATE INDEX "page_templates_rels_pages_id_idx" ON "page_templates_rels" USING btree ("pages_id","locale");
  CREATE INDEX "page_templates_rels_services_id_idx" ON "page_templates_rels" USING btree ("services_id","locale");
  CREATE INDEX "page_templates_rels_cities_id_idx" ON "page_templates_rels" USING btree ("cities_id","locale");
  CREATE INDEX "page_templates_rels_local_services_id_idx" ON "page_templates_rels" USING btree ("local_services_id","locale");
  CREATE INDEX "page_templates_rels_faqs_id_idx" ON "page_templates_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "page_templates_rels_pricing_offers_id_idx" ON "page_templates_rels" USING btree ("pricing_offers_id","locale");
  CREATE INDEX "_page_templates_v_blocks_hero_buttons_order_idx" ON "_page_templates_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_hero_buttons_parent_id_idx" ON "_page_templates_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_hero_buttons_locale_idx" ON "_page_templates_v_blocks_hero_buttons" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_hero_order_idx" ON "_page_templates_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_hero_parent_id_idx" ON "_page_templates_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_hero_path_idx" ON "_page_templates_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_hero_locale_idx" ON "_page_templates_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_hero_image_idx" ON "_page_templates_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_page_templates_v_blocks_rich_text_order_idx" ON "_page_templates_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_rich_text_parent_id_idx" ON "_page_templates_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_rich_text_path_idx" ON "_page_templates_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_rich_text_locale_idx" ON "_page_templates_v_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_cards_items_order_idx" ON "_page_templates_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_cards_items_parent_id_idx" ON "_page_templates_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_cards_items_locale_idx" ON "_page_templates_v_blocks_cards_items" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_cards_order_idx" ON "_page_templates_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_cards_parent_id_idx" ON "_page_templates_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_cards_path_idx" ON "_page_templates_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_cards_locale_idx" ON "_page_templates_v_blocks_cards" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_services_order_idx" ON "_page_templates_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_services_parent_id_idx" ON "_page_templates_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_services_path_idx" ON "_page_templates_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_services_locale_idx" ON "_page_templates_v_blocks_services" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_cities_order_idx" ON "_page_templates_v_blocks_cities" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_cities_parent_id_idx" ON "_page_templates_v_blocks_cities" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_cities_path_idx" ON "_page_templates_v_blocks_cities" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_cities_locale_idx" ON "_page_templates_v_blocks_cities" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_faq_items_order_idx" ON "_page_templates_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_faq_items_parent_id_idx" ON "_page_templates_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_faq_items_locale_idx" ON "_page_templates_v_blocks_faq_items" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_faq_order_idx" ON "_page_templates_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_faq_parent_id_idx" ON "_page_templates_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_faq_path_idx" ON "_page_templates_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_faq_locale_idx" ON "_page_templates_v_blocks_faq" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_cta_buttons_order_idx" ON "_page_templates_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_cta_buttons_parent_id_idx" ON "_page_templates_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_cta_buttons_locale_idx" ON "_page_templates_v_blocks_cta_buttons" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_cta_order_idx" ON "_page_templates_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_cta_parent_id_idx" ON "_page_templates_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_cta_path_idx" ON "_page_templates_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_cta_locale_idx" ON "_page_templates_v_blocks_cta" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_form_order_idx" ON "_page_templates_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_form_parent_id_idx" ON "_page_templates_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_form_path_idx" ON "_page_templates_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_form_locale_idx" ON "_page_templates_v_blocks_form" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_team_order_idx" ON "_page_templates_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_team_parent_id_idx" ON "_page_templates_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_team_path_idx" ON "_page_templates_v_blocks_team" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_team_locale_idx" ON "_page_templates_v_blocks_team" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_references_order_idx" ON "_page_templates_v_blocks_references" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_references_parent_id_idx" ON "_page_templates_v_blocks_references" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_references_path_idx" ON "_page_templates_v_blocks_references" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_references_locale_idx" ON "_page_templates_v_blocks_references" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_case_studies_order_idx" ON "_page_templates_v_blocks_case_studies" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_case_studies_parent_id_idx" ON "_page_templates_v_blocks_case_studies" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_case_studies_path_idx" ON "_page_templates_v_blocks_case_studies" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_case_studies_locale_idx" ON "_page_templates_v_blocks_case_studies" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_reviews_order_idx" ON "_page_templates_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_reviews_parent_id_idx" ON "_page_templates_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_reviews_path_idx" ON "_page_templates_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_reviews_locale_idx" ON "_page_templates_v_blocks_reviews" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_pricing_order_idx" ON "_page_templates_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_pricing_parent_id_idx" ON "_page_templates_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_pricing_path_idx" ON "_page_templates_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_pricing_locale_idx" ON "_page_templates_v_blocks_pricing" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_table_rows_order_idx" ON "_page_templates_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_table_rows_parent_id_idx" ON "_page_templates_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_table_rows_locale_idx" ON "_page_templates_v_blocks_table_rows" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_table_order_idx" ON "_page_templates_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_table_parent_id_idx" ON "_page_templates_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_table_path_idx" ON "_page_templates_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_table_locale_idx" ON "_page_templates_v_blocks_table" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_media_order_idx" ON "_page_templates_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_media_parent_id_idx" ON "_page_templates_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_media_path_idx" ON "_page_templates_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_media_locale_idx" ON "_page_templates_v_blocks_media" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_media_media_idx" ON "_page_templates_v_blocks_media" USING btree ("media_id");
  CREATE INDEX "_page_templates_v_blocks_contact_info_order_idx" ON "_page_templates_v_blocks_contact_info" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_contact_info_parent_id_idx" ON "_page_templates_v_blocks_contact_info" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_contact_info_path_idx" ON "_page_templates_v_blocks_contact_info" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_contact_info_locale_idx" ON "_page_templates_v_blocks_contact_info" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_links_items_order_idx" ON "_page_templates_v_blocks_links_items" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_links_items_parent_id_idx" ON "_page_templates_v_blocks_links_items" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_links_items_locale_idx" ON "_page_templates_v_blocks_links_items" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_blocks_links_order_idx" ON "_page_templates_v_blocks_links" USING btree ("_order");
  CREATE INDEX "_page_templates_v_blocks_links_parent_id_idx" ON "_page_templates_v_blocks_links" USING btree ("_parent_id");
  CREATE INDEX "_page_templates_v_blocks_links_path_idx" ON "_page_templates_v_blocks_links" USING btree ("_path");
  CREATE INDEX "_page_templates_v_blocks_links_locale_idx" ON "_page_templates_v_blocks_links" USING btree ("_locale");
  CREATE INDEX "_page_templates_v_parent_idx" ON "_page_templates_v" USING btree ("parent_id");
  CREATE INDEX "_page_templates_v_version_version_updated_at_idx" ON "_page_templates_v" USING btree ("version_updated_at");
  CREATE INDEX "_page_templates_v_version_version_created_at_idx" ON "_page_templates_v" USING btree ("version_created_at");
  CREATE INDEX "_page_templates_v_created_at_idx" ON "_page_templates_v" USING btree ("created_at");
  CREATE INDEX "_page_templates_v_updated_at_idx" ON "_page_templates_v" USING btree ("updated_at");
  CREATE INDEX "_page_templates_v_texts_order_parent" ON "_page_templates_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_page_templates_v_texts_locale_parent" ON "_page_templates_v_texts" USING btree ("locale","parent_id");
  CREATE INDEX "_page_templates_v_rels_order_idx" ON "_page_templates_v_rels" USING btree ("order");
  CREATE INDEX "_page_templates_v_rels_parent_idx" ON "_page_templates_v_rels" USING btree ("parent_id");
  CREATE INDEX "_page_templates_v_rels_path_idx" ON "_page_templates_v_rels" USING btree ("path");
  CREATE INDEX "_page_templates_v_rels_locale_idx" ON "_page_templates_v_rels" USING btree ("locale");
  CREATE INDEX "_page_templates_v_rels_pages_id_idx" ON "_page_templates_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_page_templates_v_rels_services_id_idx" ON "_page_templates_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_page_templates_v_rels_cities_id_idx" ON "_page_templates_v_rels" USING btree ("cities_id","locale");
  CREATE INDEX "_page_templates_v_rels_local_services_id_idx" ON "_page_templates_v_rels" USING btree ("local_services_id","locale");
  CREATE INDEX "_page_templates_v_rels_faqs_id_idx" ON "_page_templates_v_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "_page_templates_v_rels_pricing_offers_id_idx" ON "_page_templates_v_rels" USING btree ("pricing_offers_id","locale");
  CREATE INDEX "cities_challenges_order_idx" ON "cities_challenges" USING btree ("_order");
  CREATE INDEX "cities_challenges_parent_id_idx" ON "cities_challenges" USING btree ("_parent_id");
  CREATE INDEX "cities_challenges_locale_idx" ON "cities_challenges" USING btree ("_locale");
  CREATE INDEX "cities_playbooks_order_idx" ON "cities_playbooks" USING btree ("_order");
  CREATE INDEX "cities_playbooks_parent_id_idx" ON "cities_playbooks" USING btree ("_parent_id");
  CREATE INDEX "cities_playbooks_locale_idx" ON "cities_playbooks" USING btree ("_locale");
  CREATE INDEX "_cities_v_version_challenges_order_idx" ON "_cities_v_version_challenges" USING btree ("_order");
  CREATE INDEX "_cities_v_version_challenges_parent_id_idx" ON "_cities_v_version_challenges" USING btree ("_parent_id");
  CREATE INDEX "_cities_v_version_challenges_locale_idx" ON "_cities_v_version_challenges" USING btree ("_locale");
  CREATE INDEX "_cities_v_version_playbooks_order_idx" ON "_cities_v_version_playbooks" USING btree ("_order");
  CREATE INDEX "_cities_v_version_playbooks_parent_id_idx" ON "_cities_v_version_playbooks" USING btree ("_parent_id");
  CREATE INDEX "_cities_v_version_playbooks_locale_idx" ON "_cities_v_version_playbooks" USING btree ("_locale");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_page_templates_fk" FOREIGN KEY ("page_templates_id") REFERENCES "public"."page_templates"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_page_templates_id_idx" ON "payload_locked_documents_rels" USING btree ("page_templates_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_templates_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_cta_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_references" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_case_studies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_contact_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_links_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_blocks_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_templates_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_cta_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_references" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_case_studies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_contact_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_links_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_blocks_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_templates_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cities_challenges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cities_playbooks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cities_v_version_challenges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cities_v_version_playbooks" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "page_templates_blocks_hero_buttons" CASCADE;
  DROP TABLE "page_templates_blocks_hero" CASCADE;
  DROP TABLE "page_templates_blocks_rich_text" CASCADE;
  DROP TABLE "page_templates_blocks_cards_items" CASCADE;
  DROP TABLE "page_templates_blocks_cards" CASCADE;
  DROP TABLE "page_templates_blocks_services" CASCADE;
  DROP TABLE "page_templates_blocks_cities" CASCADE;
  DROP TABLE "page_templates_blocks_faq_items" CASCADE;
  DROP TABLE "page_templates_blocks_faq" CASCADE;
  DROP TABLE "page_templates_blocks_cta_buttons" CASCADE;
  DROP TABLE "page_templates_blocks_cta" CASCADE;
  DROP TABLE "page_templates_blocks_form" CASCADE;
  DROP TABLE "page_templates_blocks_team" CASCADE;
  DROP TABLE "page_templates_blocks_references" CASCADE;
  DROP TABLE "page_templates_blocks_case_studies" CASCADE;
  DROP TABLE "page_templates_blocks_reviews" CASCADE;
  DROP TABLE "page_templates_blocks_pricing" CASCADE;
  DROP TABLE "page_templates_blocks_table_rows" CASCADE;
  DROP TABLE "page_templates_blocks_table" CASCADE;
  DROP TABLE "page_templates_blocks_media" CASCADE;
  DROP TABLE "page_templates_blocks_contact_info" CASCADE;
  DROP TABLE "page_templates_blocks_links_items" CASCADE;
  DROP TABLE "page_templates_blocks_links" CASCADE;
  DROP TABLE "page_templates" CASCADE;
  DROP TABLE "page_templates_texts" CASCADE;
  DROP TABLE "page_templates_rels" CASCADE;
  DROP TABLE "_page_templates_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_page_templates_v_blocks_hero" CASCADE;
  DROP TABLE "_page_templates_v_blocks_rich_text" CASCADE;
  DROP TABLE "_page_templates_v_blocks_cards_items" CASCADE;
  DROP TABLE "_page_templates_v_blocks_cards" CASCADE;
  DROP TABLE "_page_templates_v_blocks_services" CASCADE;
  DROP TABLE "_page_templates_v_blocks_cities" CASCADE;
  DROP TABLE "_page_templates_v_blocks_faq_items" CASCADE;
  DROP TABLE "_page_templates_v_blocks_faq" CASCADE;
  DROP TABLE "_page_templates_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_page_templates_v_blocks_cta" CASCADE;
  DROP TABLE "_page_templates_v_blocks_form" CASCADE;
  DROP TABLE "_page_templates_v_blocks_team" CASCADE;
  DROP TABLE "_page_templates_v_blocks_references" CASCADE;
  DROP TABLE "_page_templates_v_blocks_case_studies" CASCADE;
  DROP TABLE "_page_templates_v_blocks_reviews" CASCADE;
  DROP TABLE "_page_templates_v_blocks_pricing" CASCADE;
  DROP TABLE "_page_templates_v_blocks_table_rows" CASCADE;
  DROP TABLE "_page_templates_v_blocks_table" CASCADE;
  DROP TABLE "_page_templates_v_blocks_media" CASCADE;
  DROP TABLE "_page_templates_v_blocks_contact_info" CASCADE;
  DROP TABLE "_page_templates_v_blocks_links_items" CASCADE;
  DROP TABLE "_page_templates_v_blocks_links" CASCADE;
  DROP TABLE "_page_templates_v" CASCADE;
  DROP TABLE "_page_templates_v_texts" CASCADE;
  DROP TABLE "_page_templates_v_rels" CASCADE;
  DROP TABLE "cities_challenges" CASCADE;
  DROP TABLE "cities_playbooks" CASCADE;
  DROP TABLE "_cities_v_version_challenges" CASCADE;
  DROP TABLE "_cities_v_version_playbooks" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_page_templates_fk";
  
  DROP INDEX "payload_locked_documents_rels_page_templates_id_idx";
  ALTER TABLE "cities_locales" DROP COLUMN "how_we_work";
  ALTER TABLE "_cities_v_locales" DROP COLUMN "version_how_we_work";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "page_templates_id";
  DROP TYPE "public"."enum_page_templates_blocks_hero_buttons_type";
  DROP TYPE "public"."enum_page_templates_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_page_templates_blocks_hero_buttons_anchor";
  DROP TYPE "public"."enum_page_templates_blocks_hero_variant";
  DROP TYPE "public"."enum_page_templates_blocks_rich_text_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_cards_items_icon";
  DROP TYPE "public"."enum_page_templates_blocks_cards_items_link_type";
  DROP TYPE "public"."enum_page_templates_blocks_cards_items_link_anchor";
  DROP TYPE "public"."enum_page_templates_blocks_cards_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_cards_columns";
  DROP TYPE "public"."enum_page_templates_blocks_services_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_cities_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_faq_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_faq_source";
  DROP TYPE "public"."enum_page_templates_blocks_cta_buttons_type";
  DROP TYPE "public"."enum_page_templates_blocks_cta_buttons_style";
  DROP TYPE "public"."enum_page_templates_blocks_cta_buttons_anchor";
  DROP TYPE "public"."enum_page_templates_blocks_cta_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_form_form_type";
  DROP TYPE "public"."enum_page_templates_blocks_form_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_team_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_references_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_case_studies_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_reviews_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_pricing_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_table_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_media_size";
  DROP TYPE "public"."enum_page_templates_blocks_contact_info_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_links_items_type";
  DROP TYPE "public"."enum_page_templates_blocks_links_items_anchor";
  DROP TYPE "public"."enum_page_templates_blocks_links_heading_level";
  DROP TYPE "public"."enum_page_templates_blocks_links_mode";
  DROP TYPE "public"."enum_page_templates_page_type";
  DROP TYPE "public"."enum_page_templates_schema_type";
  DROP TYPE "public"."enum__page_templates_v_blocks_hero_buttons_type";
  DROP TYPE "public"."enum__page_templates_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__page_templates_v_blocks_hero_buttons_anchor";
  DROP TYPE "public"."enum__page_templates_v_blocks_hero_variant";
  DROP TYPE "public"."enum__page_templates_v_blocks_rich_text_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_cards_items_icon";
  DROP TYPE "public"."enum__page_templates_v_blocks_cards_items_link_type";
  DROP TYPE "public"."enum__page_templates_v_blocks_cards_items_link_anchor";
  DROP TYPE "public"."enum__page_templates_v_blocks_cards_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_cards_columns";
  DROP TYPE "public"."enum__page_templates_v_blocks_services_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_cities_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_faq_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_faq_source";
  DROP TYPE "public"."enum__page_templates_v_blocks_cta_buttons_type";
  DROP TYPE "public"."enum__page_templates_v_blocks_cta_buttons_style";
  DROP TYPE "public"."enum__page_templates_v_blocks_cta_buttons_anchor";
  DROP TYPE "public"."enum__page_templates_v_blocks_cta_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_form_form_type";
  DROP TYPE "public"."enum__page_templates_v_blocks_form_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_team_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_references_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_case_studies_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_reviews_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_pricing_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_table_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_media_size";
  DROP TYPE "public"."enum__page_templates_v_blocks_contact_info_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_links_items_type";
  DROP TYPE "public"."enum__page_templates_v_blocks_links_items_anchor";
  DROP TYPE "public"."enum__page_templates_v_blocks_links_heading_level";
  DROP TYPE "public"."enum__page_templates_v_blocks_links_mode";
  DROP TYPE "public"."enum__page_templates_v_version_page_type";
  DROP TYPE "public"."enum__page_templates_v_version_schema_type";`)
}
