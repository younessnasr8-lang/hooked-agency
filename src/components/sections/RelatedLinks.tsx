import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

/** Liens du moteur de maillage interne non déjà présents dans la page (vrais liens HTML). */
export function RelatedLinks({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string }[]
}) {
  if (!links.length) return null
  return (
    <section
      className="container-x py-10"
      aria-labelledby="related-links-title"
      data-linking="auto"
    >
      <h2 id="related-links-title" className="text-xl font-bold text-ink">
        {title}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:border-violet hover:text-violet"
            >
              {l.label}
              <ArrowRight className="flip-rtl size-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
