/**
 * Convertit un Markdown minimal en état Lexical (Payload richText).
 * Supporte : ## H2, ### H3, paragraphes, listes « - », **gras**, [lien](url).
 * Les liens relatifs restent de vrais liens HTML (règle : liens internes = <a href>).
 */
type Node = Record<string, unknown>

function inline(text: string): Node[] {
  const out: Node[] = []
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push(t(text.slice(last, m.index)))
    const tok = m[0]
    if (tok.startsWith('**')) out.push(t(tok.slice(2, -2), 1))
    else {
      const [, label, url] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/)!
      out.push({
        type: 'link',
        version: 3,
        direction: null,
        format: '',
        indent: 0,
        fields: { linkType: 'custom', url, newTab: /^https?:/.test(url) },
        children: [t(label)],
      })
    }
    last = m.index! + tok.length
  }
  if (last < text.length) out.push(t(text.slice(last)))
  return out
}

const t = (text: string, format = 0): Node => ({ type: 'text', version: 1, text, format, detail: 0, mode: 'normal', style: '' })
const block = (type: string, children: Node[], extra: Node = {}): Node => ({ type, version: 1, direction: null, format: '', indent: 0, children, ...extra })

export function md(src: string) {
  const children: Node[] = []
  const lines = src.trim().split('\n')
  let list: Node[] | null = null
  let para: string[] = []
  const flushPara = () => {
    if (para.length) children.push(block('paragraph', inline(para.join(' ')), { textFormat: 0, textStyle: '' }))
    para = []
  }
  const flushList = () => {
    if (list) children.push(block('list', list, { listType: 'bullet', start: 1, tag: 'ul' }))
    list = null
  }
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) {
      flushPara()
      flushList()
      continue
    }
    const h = line.match(/^(#{2,3})\s+(.*)$/)
    if (h) {
      flushPara()
      flushList()
      children.push(block('heading', inline(h[2]), { tag: h[1].length === 2 ? 'h2' : 'h3' }))
      continue
    }
    if (line.startsWith('- ')) {
      flushPara()
      list ??= []
      list.push(block('listitem', inline(line.slice(2)), { value: list.length + 1 }))
      continue
    }
    flushList()
    para.push(line)
  }
  flushPara()
  flushList()
  return { root: block('root', children) }
}
