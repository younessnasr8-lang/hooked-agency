import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getPayloadClient = cache(async () => getPayload({ config }))

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
)
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === 'true'
export const CONTENT_PREVIEW = process.env.CONTENT_PREVIEW === 'true'
