'use client'
import Link from 'next/link'

export function IntelligenceNavLink() {
  return (
    <Link
      href="/admin/intelligence"
      style={{ display: 'block', padding: '8px 0', fontWeight: 600 }}
    >
      📊 SEO & GEO Intelligence
    </Link>
  )
}

export function SeoToolsNavLink() {
  return (
    <Link href="/admin/seo-tools" style={{ display: 'block', padding: '8px 0', fontWeight: 600 }}>
      ⚙️ Automatisations SEO / GEO
    </Link>
  )
}

export function TranslationsNavLink() {
  return (
    <Link href="/admin/translations" style={{ display: 'block', padding: '8px 0', fontWeight: 600 }}>
      🌐 Traductions FR / EN / AR
    </Link>
  )
}

export function SeoBulkNavLink() {
  return (
    <Link href="/admin/seo-bulk" style={{ display: 'block', padding: '8px 0', fontWeight: 600 }}>
      🧰 SEO en masse
    </Link>
  )
}

export function ContentToolsNavLink() {
  return (
    <Link href="/admin/content-tools" style={{ display: 'block', padding: '8px 0', fontWeight: 600 }}>
      📥 Import / export
    </Link>
  )
}
