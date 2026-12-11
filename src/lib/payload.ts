import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

// cron: true — la file de tâches (publications programmées, rappels CRM) démarre dès la première initialisation,
// même si le serveur ne reçoit que des visites du site public (sinon : seulement après un appel à l'admin ou à l'API).
// L'exécution reste soumise à jobs.shouldAutoRun (JOBS_AUTORUN=false pour la confier au worker).
export const getPayloadClient = cache(async () => getPayload({ config, cron: true }))

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
)
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === 'true'
export const CONTENT_PREVIEW = process.env.CONTENT_PREVIEW === 'true'
