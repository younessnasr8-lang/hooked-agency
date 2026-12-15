import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { SeoBulkPanel } from './SeoBulkPanel'

/** Hooked OS → SEO en masse. */
export async function SeoBulkView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: "24px 0 4px" }}>SEO en masse</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>Sélectionnez plusieurs contenus, lancez une simulation, vérifiez l’aperçu avant / après, puis appliquez. Les modifications sont enregistrées en brouillon ; la publication reste manuelle.</p>
        <SeoBulkPanel />
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
