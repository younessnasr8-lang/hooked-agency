'use client'
import { useRowLabel } from '@payloadcms/ui'

const KIND: Record<string, string> = {
  home: 'Accueil',
  services: 'Services (automatique)',
  cities: 'Villes (automatique)',
  sectors: 'Secteurs (automatique)',
  link: 'Lien',
  submenu: 'Sous-menu',
  agency: 'Agence (automatique)',
  contact: 'Coordonnées',
  'agency-contact': 'Agence + coordonnées',
  links: 'Liens manuels',
}

/** Libellé lisible des lignes du menu et du pied de page dans le dashboard. */
export function NavRowLabel() {
  const { data, rowNumber } = useRowLabel<{ kind?: string; label?: string; title?: string; hidden?: boolean }>()
  const name = data?.label || data?.title
  return (
    <span>
      {String((rowNumber ?? 0) + 1).padStart(2, '0')} · {KIND[data?.kind ?? ''] ?? 'Entrée'}
      {name ? ` — ${name}` : ''}
      {data?.hidden ? ' (masquée)' : ''}
    </span>
  )
}
