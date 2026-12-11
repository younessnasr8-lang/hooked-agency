import { cache } from 'react'
import type { Locale } from '../i18n/config'
import { getPayloadClient } from './payload'
import { setSeoDefaults } from './seo'
import { loadUiTexts } from './uiTexts'
import { UI_TEXT_BUCKETS } from '../globals/UiTexts'

/**
 * Configuration éditable depuis le dashboard, chargée au début de chaque rendu (pages, métadonnées, routes) :
 * textes du site publiés et paramètres SEO globaux. Une seule lecture par requête (cache React).
 */
export const loadSiteConfig = cache(async (locale: Locale) => {
  try {
    const payload = await getPayloadClient()
    // Textes publiés des 4 formulaires « Textes du site », fusionnés (chaque groupe n'existe que dans un formulaire)
    await loadUiTexts(locale, async () => {
      const parts = await Promise.all(
        UI_TEXT_BUCKETS.map((b) => payload.findGlobal({ slug: b.slug as 'ui-texts', locale, fallbackLocale: false as never, depth: 0, draft: false }).catch(() => ({}))),
      )
      return Object.assign({}, ...parts) as Record<string, unknown>
    })
    const s = (await payload.findGlobal({ slug: 'site-settings', locale, depth: 1 })) as unknown as { seoDefaults?: Record<string, unknown> }
    setSeoDefaults(locale, s.seoDefaults ?? {})
  } catch {
    // base indisponible : textes et réglages par défaut
  }
})
