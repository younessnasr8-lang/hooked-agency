'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

/**
 * Aperçu en direct du Page Builder : rafraîchit la page à chaque sauvegarde automatique dans le CMS.
 * L'administration et l'aperçu sont servis par le même hôte (os.hookeddigitalagency.com ou domaine public) :
 * l'origine attendue des messages est donc celle de la page.
 */
export function LivePreviewRefresh() {
  const router = useRouter()
  const [origin, setOrigin] = useState('')
  // eslint-disable-next-line react-hooks/set-state-in-effect -- origine connue seulement dans le navigateur
  useEffect(() => setOrigin(window.location.origin), [])
  if (!origin) return null
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={origin} />
}
