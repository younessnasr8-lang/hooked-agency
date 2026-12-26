import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { Fragment } from 'react'
import { anchorId } from '@/lib/blog'
import type { Linkify } from '@/lib/autolink'
import { CompareTable, type CompareTableFields } from './CompareTable'

type N = { text?: string; children?: N[]; type?: string }
const textOf = (n: N): string => (n.text ?? '') + (n.children ?? []).map(textOf).join('')

/** Mention de transparence en tête des comparatifs (FR / EN / AR). */
const DISCLOSURE = /^\s*(Transparence\s*:|Transparency\s*:|شفافية\s*:)/
/** Titre d'entrée numérotée d'un comparatif : « 1. Hooked Digital Agency ». */
const RANKED = /^\s*(\d{1,2})\.\s+/

/** Retire le préfixe « 1. » du premier nœud texte (le numéro est affiché dans une pastille). */
function withoutRank(children: N[]): N[] {
  let done = false
  const strip = (n: N): N => {
    if (done) return n
    if (n.type === 'text' && typeof n.text === 'string') {
      done = true
      return { ...n, text: n.text.replace(RANKED, '') }
    }
    return n.children ? { ...n, children: n.children.map(strip) } : n
  }
  return children.map(strip)
}

/**
 * Corps d'article : titres H2 / H3 ancrés (sommaire), liens internes en vrais liens HTML.
 * Variante « comparison » (catégorie « Choisir une agence ») : mention de transparence en encadré, entrées
 * numérotées en pastilles, première entrée (l'éditeur) signalée. Le texte publié n'est pas modifié ; l'ancre
 * de chaque titre reste calculée sur le texte complet (liens du sommaire inchangés).
 */
/**
 * Paragraphes des fiches concurrentes d'un comparatif : du titre H3 « 2. » (ou plus) jusqu'au H2 suivant.
 * Ils sont rendus sans maillage automatique, pour ne jamais placer un lien vers un service Hooked dans la
 * présentation d'une autre agence (les liens écrits dans le contenu sont conservés).
 */
function competitorParagraphs(data: unknown): Set<string> {
  const skip = new Set<string>()
  const nodes = ((data as { root?: { children?: (N & { tag?: string })[] } })?.root?.children ?? [])
  let inCompetitor = false
  for (const n of nodes) {
    if (n.type === 'heading' && n.tag === 'h2') inCompetitor = false
    else if (n.type === 'heading' && n.tag === 'h3') {
      const rank = Number(RANKED.exec(textOf(n))?.[1] ?? 0)
      inCompetitor = rank >= 2
    } else if (inCompetitor && n.type === 'paragraph') skip.add(textOf(n))
  }
  return skip
}

export function PostBody({ data, linkify, variant }: { data: unknown; linkify?: Linkify; variant?: 'comparison' }) {
  if (!data) return null
  const comparison = variant === 'comparison'
  const noAutoLink = comparison ? competitorParagraphs(data) : new Set<string>()
  return (
    <RichText
      className={comparison ? 'prose-hooked prose-compare' : 'prose-hooked'}
      data={data as SerializedEditorState}
      converters={({ defaultConverters }) => ({
        ...defaultConverters,
        blocks: {
          compareTable: ({ node }: { node: unknown }) => <CompareTable fields={(node as { fields: CompareTableFields }).fields} />,
        },
        // maillage contextuel : texte simple des paragraphes (jamais dans un lien, un titre ou un texte mis en forme)
        paragraph: ({ node, nodesToJSX }) => {
          const kids = (node as unknown as { children: (N & { format?: number })[] }).children ?? []
          const className = comparison && DISCLOSURE.test(textOf({ children: kids })) ? 'compare-note' : undefined
          if (!linkify || noAutoLink.has(textOf({ children: kids }))) return <p className={className}>{nodesToJSX({ nodes: node.children })}</p>
          return (
            <p className={className}>
              {kids.map((c, i) => (
                <Fragment key={i}>
                  {c.type === 'text' && !c.format && c.text ? linkify(c.text, 1) : nodesToJSX({ nodes: [c as never] })}
                </Fragment>
              ))}
            </p>
          )
        },
        heading: ({ node, nodesToJSX }) => {
          const n = node as unknown as { tag: string; children: N[] }
          const Tag = (['h2', 'h3', 'h4'].includes(n.tag) ? n.tag : 'h2') as 'h2' | 'h3' | 'h4'
          const full = textOf(n)
          const rank = comparison && Tag === 'h3' ? RANKED.exec(full)?.[1] : undefined
          if (rank) {
            return (
              <Tag id={anchorId(full)} className={`scroll-mt-24 compare-entry${rank === '1' ? ' compare-entry--first' : ''}`}>
                <span className="compare-rank" aria-hidden="true">{rank}</span>
                <span className="sr-only">{rank}. </span>
                <span>{nodesToJSX({ nodes: withoutRank(n.children) as never })}</span>
              </Tag>
            )
          }
          return (
            <Tag id={anchorId(full)} className="scroll-mt-24">
              {nodesToJSX({ nodes: node.children })}
            </Tag>
          )
        },
      })}
    />
  )
}
