import type { ServiceDef } from './types'
import { SVC_GENERALIST } from './svc-generalist'
import { SVC_ADS } from './svc-ads'
import { SVC_SEO_WEB } from './svc-seo-web'
import { SVC_SOCIAL_CONTENT } from './svc-social-content'
import { SVC_AI } from './svc-ai'

/** Familles 2 à 32 ; la famille 1 (marketing digital) est portée par les pages ville. */
export const SERVICES: ServiceDef[] = [...SVC_GENERALIST, ...SVC_ADS, ...SVC_SEO_WEB, ...SVC_SOCIAL_CONTENT, ...SVC_AI]
