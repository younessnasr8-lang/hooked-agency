import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { Fragment } from 'react'
import { anchorId } from '@/lib/blog'
import type { Linkify } from '@/lib/autolink'

type N = { text?: string; children?: N[] }
const textOf = (n: N): string => (n.text ?? '') + (n.children ?? []).map(textOf).join('')

/** Corps d'article : titres H2 / H3 ancrés (sommaire), liens internes en vrais liens HTML. */
export function PostBody({ data, linkify }: { data: unknown; linkify?: Linkify }) {
  if (!data) return null
  return (
    <RichText
      className="prose-hooked"
      data={data as SerializedEditorState}
      converters={({ defaultConverters }) => ({
        ...defaultConverters,
        // maillage contextuel : texte simple des paragraphes (jamais dans un lien, un titre ou un texte mis en forme)
        paragraph: ({ node, nodesToJSX }) => {
          const kids = (node as unknown as { children: (N & { type?: string; format?: number })[] }).children ?? []
          if (!linkify) return <p>{nodesToJSX({ nodes: node.children })}</p>
          return (
            <p>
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
          return (
            <Tag id={anchorId(textOf(n))} className="scroll-mt-24">
              {nodesToJSX({ nodes: node.children })}
            </Tag>
          )
        },
      })}
    />
  )
}
