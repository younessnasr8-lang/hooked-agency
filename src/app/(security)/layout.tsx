import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Double authentification — Hooked OS', robots: { index: false, follow: false } }

/** Mise en page minimale des écrans de sécurité (hors site public et hors administration). */
export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: 'Inter, system-ui, sans-serif', background: '#F7F8FC', color: '#0B0B2B' }}>{children}</body>
    </html>
  )
}
