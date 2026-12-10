import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { anchorId } from '@/lib/blog'

type N = { text?: string; children?: N[] }
const textOf = (n: N): string => (n.text ?? '') + (n.children ?? []).map(textOf).join('')

/** Corps d'article : titres H2 / H3 ancrés (sommaire), liens internes en vrais liens HTML. */
export function PostBody({ data }: { data: unknown }) {
  if (!data) return null
  return (
    <RichText
      className="prose-hooked"
      data={data as SerializedEditorState}
      converters={({ defaultConverters }) => ({
        ...defaultConverters,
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
