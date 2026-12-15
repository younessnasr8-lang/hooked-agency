import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { SecurityCenterPanel } from './SecurityCenterPanel'

/** Hooked OS → Security Center (super-administrateur uniquement). Données réelles du journal, aucun score calculé. */
export async function SecurityCenterView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const isSuper = ((req.user as { roles?: string[] }).roles ?? []).includes('super-admin')
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Security Center</h1>
        <p style={{ color: 'var(--theme-elevation-600)', marginTop: 0 }}>
          État de sécurité réel de Hooked OS : configuration, comptes, sessions, journal des événements, dernière analyse. Aucun indicateur estimé.
        </p>
        <p>
          <a href="/securite/2fa?action=codes-secours">Générer de nouveaux codes de secours pour mon compte</a> (code de l&apos;application requis ; les anciens codes sont invalidés).
        </p>
        {isSuper ? <SecurityCenterPanel /> : <p>Réservé au super-administrateur.</p>}
      </Gutter>
    </DefaultTemplate>
  )
}
