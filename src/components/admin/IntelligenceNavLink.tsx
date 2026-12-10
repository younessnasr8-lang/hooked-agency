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
