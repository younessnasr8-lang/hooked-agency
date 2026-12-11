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
    name: '20261211_081801_admin_no_code_translation'
  },
];
