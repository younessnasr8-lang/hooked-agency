import * as migration_20261209_230622_initial from './20261209_230622_initial';
import * as migration_20261209_235215_page_blocks_experts_redirects from './20261209_235215_page_blocks_experts_redirects';
import * as migration_20261210_002857_company_keywords_geo from './20261210_002857_company_keywords_geo';
import * as migration_20261210_010600_keyword_planner_import from './20261210_010600_keyword_planner_import';
import * as migration_20261210_012930_seo_opportunities from './20261210_012930_seo_opportunities';
import * as migration_20261210_071615_local_landing_competitors_geo from './20261210_071615_local_landing_competitors_geo';
import * as migration_20261210_084015_page_builder_tracking_business from './20261210_084015_page_builder_tracking_business';
import * as migration_20261210_094732_page_templates_city_content from './20261210_094732_page_templates_city_content';
import * as migration_20261210_115705_sector_pages from './20261210_115705_sector_pages';
import * as migration_20261210_120826_blog_insights from './20261210_120826_blog_insights';
import * as migration_20261210_121547_intelligence_dashboard from './20261210_121547_intelligence_dashboard';
import * as migration_20261210_124237_crm_pipeline from './20261210_124237_crm_pipeline';
import * as migration_20261210_185134_media_illustrations from './20261210_185134_media_illustrations';
import * as migration_20261210_215752_subservice_keyword_intent from './20261210_215752_subservice_keyword_intent';
import * as migration_20261211_081801_admin_no_code_translation from './20261211_081801_admin_no_code_translation';
import * as migration_20261212_115056_security_2fa_events from './20261212_115056_security_2fa_events';
import * as migration_20261212_121904_experts_consent_pricing_noindex from './20261212_121904_experts_consent_pricing_noindex';
import * as migration_20261212_123528_ai_bots_categories from './20261212_123528_ai_bots_categories';
import * as migration_20261212_123622_content_reviewed_at from './20261212_123622_content_reviewed_at';
import * as migration_20261212_231424_services_intelligence from './20261212_231424_services_intelligence';
import * as migration_20261213_011322_link_anchors from './20261213_011322_link_anchors';
import * as migration_20261213_011452_case_studies_proofs from './20261213_011452_case_studies_proofs';
import * as migration_20261213_021249_google_reviews from './20261213_021249_google_reviews';
import * as migration_20261213_113154_geo_offensive from './20261213_113154_geo_offensive';
import * as migration_20261213_114519_nav_8_categories from './20261213_114519_nav_8_categories';
import * as migration_20261213_114520_nav_8_categories_data from './20261213_114520_nav_8_categories_data';
import * as migration_20261213_115630_ai_traffic_verification from './20261213_115630_ai_traffic_verification';
import * as migration_20261213_175949_indexation_manager from './20261213_175949_indexation_manager';
import * as migration_20261213_204629_marketing_tracking from './20261213_204629_marketing_tracking';
import * as migration_20261213_210900_tracking_script_languages from './20261213_210900_tracking_script_languages';
import * as migration_20261215_091721_ui_texts_cases from './20261215_091721_ui_texts_cases';
import * as migration_20261215_105753_coverage_decisions from './20261215_105753_coverage_decisions';
import * as migration_20261216_003039_coverage_ownership from './20261216_003039_coverage_ownership';
import * as migration_20261216_005947_keyword_research from './20261216_005947_keyword_research';
import * as migration_20261216_152035_media_optimization from './20261216_152035_media_optimization';
import * as migration_20261216_154743_gbp_reviews from './20261216_154743_gbp_reviews';
import * as migration_20261216_161312_gbp_reviews_read_only from './20261216_161312_gbp_reviews_read_only';
import * as migration_20261216_204343_authority_ecosystem from './20261216_204343_authority_ecosystem';
import * as migration_20261216_222112_media_screenshot_origin from './20261216_222112_media_screenshot_origin';
import * as migration_20261216_231656_portfolio_categories from './20261216_231656_portfolio_categories';
import * as migration_20261217_211107_portfolio_lot19 from './20261217_211107_portfolio_lot19';
import * as migration_20261217_214737_results_label_fr from './20261217_214737_results_label_fr';
import * as migration_20261221_123354_gsc_search_performance_v2 from './20261221_123354_gsc_search_performance_v2';
import * as migration_20261221_140422_gsc_oauth_connection from './20261221_140422_gsc_oauth_connection';
import * as migration_20261221_234621_index_urls_gsc_audit from './20261221_234621_index_urls_gsc_audit';
import * as migration_20261222_093353_hooked_os_v2_page_manager from './20261222_093353_hooked_os_v2_page_manager';

export const migrations = [
  {
    up: migration_20261209_230622_initial.up,
    down: migration_20261209_230622_initial.down,
    name: '20261209_230622_initial',
  },
  {
    up: migration_20261209_235215_page_blocks_experts_redirects.up,
    down: migration_20261209_235215_page_blocks_experts_redirects.down,
    name: '20261209_235215_page_blocks_experts_redirects',
  },
  {
    up: migration_20261210_002857_company_keywords_geo.up,
    down: migration_20261210_002857_company_keywords_geo.down,
    name: '20261210_002857_company_keywords_geo',
  },
  {
    up: migration_20261210_010600_keyword_planner_import.up,
    down: migration_20261210_010600_keyword_planner_import.down,
    name: '20261210_010600_keyword_planner_import',
  },
  {
    up: migration_20261210_012930_seo_opportunities.up,
    down: migration_20261210_012930_seo_opportunities.down,
    name: '20261210_012930_seo_opportunities',
  },
  {
    up: migration_20261210_071615_local_landing_competitors_geo.up,
    down: migration_20261210_071615_local_landing_competitors_geo.down,
    name: '20261210_071615_local_landing_competitors_geo',
  },
  {
    up: migration_20261210_084015_page_builder_tracking_business.up,
    down: migration_20261210_084015_page_builder_tracking_business.down,
    name: '20261210_084015_page_builder_tracking_business',
  },
  {
    up: migration_20261210_094732_page_templates_city_content.up,
    down: migration_20261210_094732_page_templates_city_content.down,
    name: '20261210_094732_page_templates_city_content',
  },
  {
    up: migration_20261210_115705_sector_pages.up,
    down: migration_20261210_115705_sector_pages.down,
    name: '20261210_115705_sector_pages',
  },
  {
    up: migration_20261210_120826_blog_insights.up,
    down: migration_20261210_120826_blog_insights.down,
    name: '20261210_120826_blog_insights',
  },
  {
    up: migration_20261210_121547_intelligence_dashboard.up,
    down: migration_20261210_121547_intelligence_dashboard.down,
    name: '20261210_121547_intelligence_dashboard',
  },
  {
    up: migration_20261210_124237_crm_pipeline.up,
    down: migration_20261210_124237_crm_pipeline.down,
    name: '20261210_124237_crm_pipeline',
  },
  {
    up: migration_20261210_185134_media_illustrations.up,
    down: migration_20261210_185134_media_illustrations.down,
    name: '20261210_185134_media_illustrations',
  },
  {
    up: migration_20261210_215752_subservice_keyword_intent.up,
    down: migration_20261210_215752_subservice_keyword_intent.down,
    name: '20261210_215752_subservice_keyword_intent',
  },
  {
    up: migration_20261211_081801_admin_no_code_translation.up,
    down: migration_20261211_081801_admin_no_code_translation.down,
    name: '20261211_081801_admin_no_code_translation',
  },
  {
    up: migration_20261212_115056_security_2fa_events.up,
    down: migration_20261212_115056_security_2fa_events.down,
    name: '20261212_115056_security_2fa_events',
  },
  {
    up: migration_20261212_121904_experts_consent_pricing_noindex.up,
    down: migration_20261212_121904_experts_consent_pricing_noindex.down,
    name: '20261212_121904_experts_consent_pricing_noindex',
  },
  {
    up: migration_20261212_123528_ai_bots_categories.up,
    down: migration_20261212_123528_ai_bots_categories.down,
    name: '20261212_123528_ai_bots_categories',
  },
  {
    up: migration_20261212_123622_content_reviewed_at.up,
    down: migration_20261212_123622_content_reviewed_at.down,
    name: '20261212_123622_content_reviewed_at',
  },
  {
    up: migration_20261212_231424_services_intelligence.up,
    down: migration_20261212_231424_services_intelligence.down,
    name: '20261212_231424_services_intelligence',
  },
  {
    up: migration_20261213_011322_link_anchors.up,
    down: migration_20261213_011322_link_anchors.down,
    name: '20261213_011322_link_anchors',
  },
  {
    up: migration_20261213_011452_case_studies_proofs.up,
    down: migration_20261213_011452_case_studies_proofs.down,
    name: '20261213_011452_case_studies_proofs',
  },
  {
    up: migration_20261213_021249_google_reviews.up,
    down: migration_20261213_021249_google_reviews.down,
    name: '20261213_021249_google_reviews',
  },
  {
    up: migration_20261213_113154_geo_offensive.up,
    down: migration_20261213_113154_geo_offensive.down,
    name: '20261213_113154_geo_offensive',
  },
  {
    up: migration_20261213_114519_nav_8_categories.up,
    down: migration_20261213_114519_nav_8_categories.down,
    name: '20261213_114519_nav_8_categories',
  },
  {
    up: migration_20261213_114520_nav_8_categories_data.up,
    down: migration_20261213_114520_nav_8_categories_data.down,
    name: '20261213_114520_nav_8_categories_data',
  },
  {
    up: migration_20261213_115630_ai_traffic_verification.up,
    down: migration_20261213_115630_ai_traffic_verification.down,
    name: '20261213_115630_ai_traffic_verification',
  },
  {
    up: migration_20261213_175949_indexation_manager.up,
    down: migration_20261213_175949_indexation_manager.down,
    name: '20261213_175949_indexation_manager',
  },
  {
    up: migration_20261213_204629_marketing_tracking.up,
    down: migration_20261213_204629_marketing_tracking.down,
    name: '20261213_204629_marketing_tracking',
  },
  {
    up: migration_20261213_210900_tracking_script_languages.up,
    down: migration_20261213_210900_tracking_script_languages.down,
    name: '20261213_210900_tracking_script_languages',
  },
  {
    up: migration_20261215_091721_ui_texts_cases.up,
    down: migration_20261215_091721_ui_texts_cases.down,
    name: '20261215_091721_ui_texts_cases',
  },
  {
    up: migration_20261215_105753_coverage_decisions.up,
    down: migration_20261215_105753_coverage_decisions.down,
    name: '20261215_105753_coverage_decisions',
  },
  {
    up: migration_20261216_003039_coverage_ownership.up,
    down: migration_20261216_003039_coverage_ownership.down,
    name: '20261216_003039_coverage_ownership',
  },
  {
    up: migration_20261216_005947_keyword_research.up,
    down: migration_20261216_005947_keyword_research.down,
    name: '20261216_005947_keyword_research',
  },
  {
    up: migration_20261216_152035_media_optimization.up,
    down: migration_20261216_152035_media_optimization.down,
    name: '20261216_152035_media_optimization',
  },
  {
    up: migration_20261216_154743_gbp_reviews.up,
    down: migration_20261216_154743_gbp_reviews.down,
    name: '20261216_154743_gbp_reviews',
  },
  {
    up: migration_20261216_161312_gbp_reviews_read_only.up,
    down: migration_20261216_161312_gbp_reviews_read_only.down,
    name: '20261216_161312_gbp_reviews_read_only',
  },
  {
    up: migration_20261216_204343_authority_ecosystem.up,
    down: migration_20261216_204343_authority_ecosystem.down,
    name: '20261216_204343_authority_ecosystem',
  },
  {
    up: migration_20261216_222112_media_screenshot_origin.up,
    down: migration_20261216_222112_media_screenshot_origin.down,
    name: '20261216_222112_media_screenshot_origin',
  },
  {
    up: migration_20261216_231656_portfolio_categories.up,
    down: migration_20261216_231656_portfolio_categories.down,
    name: '20261216_231656_portfolio_categories',
  },
  {
    up: migration_20261217_211107_portfolio_lot19.up,
    down: migration_20261217_211107_portfolio_lot19.down,
    name: '20261217_211107_portfolio_lot19',
  },
  {
    up: migration_20261217_214737_results_label_fr.up,
    down: migration_20261217_214737_results_label_fr.down,
    name: '20261217_214737_results_label_fr',
  },
  {
    up: migration_20261221_123354_gsc_search_performance_v2.up,
    down: migration_20261221_123354_gsc_search_performance_v2.down,
    name: '20261221_123354_gsc_search_performance_v2',
  },
  {
    up: migration_20261221_140422_gsc_oauth_connection.up,
    down: migration_20261221_140422_gsc_oauth_connection.down,
    name: '20261221_140422_gsc_oauth_connection',
  },
  {
    up: migration_20261221_234621_index_urls_gsc_audit.up,
    down: migration_20261221_234621_index_urls_gsc_audit.down,
    name: '20261221_234621_index_urls_gsc_audit',
  },
  {
    up: migration_20261222_093353_hooked_os_v2_page_manager.up,
    down: migration_20261222_093353_hooked_os_v2_page_manager.down,
    name: '20261222_093353_hooked_os_v2_page_manager'
  },
];
