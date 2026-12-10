/** Injecte un ou plusieurs blocs JSON-LD. Échappe « < » pour empêcher toute injection HTML. */
export function JsonLd({ data }: { data: (object | null | undefined)[] | object }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean)
  return (
    <>
      {items.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  )
}
