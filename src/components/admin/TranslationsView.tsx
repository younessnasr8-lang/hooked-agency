import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { TranslationsPanel } from './TranslationsPanel'

/** Hooked OS → Traductions : traduction intelligente FR → EN / AR. */
export async function TranslationsView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Traductions FR / EN / AR</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>
          Détection des traductions manquantes ou devenues obsolètes, simulation, traduction ciblée en brouillon « à relire », comparaison côte à côte, validation manuelle et historique. Le français est la langue source.
        </p>
        <TranslationsPanel />
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
