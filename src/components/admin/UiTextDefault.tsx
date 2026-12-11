'use client'
import { useLocale } from '@payloadcms/ui'

/** Sous chaque texte du site : la valeur par défaut dans la langue affichée (utilisée si le champ reste vide). */
export function UiTextDefault({ defaults, extra }: { defaults: Record<string, string>; extra?: string }) {
  const locale = useLocale()
  const code = (locale?.code ?? 'fr') as string
  const value = defaults?.[code] ?? defaults?.fr
  return (
    <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4, lineHeight: 1.45 }} dir={code === 'ar' ? 'rtl' : 'ltr'}>
      <span style={{ fontWeight: 600 }}>Par défaut :</span> {value || '—'}
      {extra ? <div style={{ marginTop: 2 }}>{extra}</div> : null}
    </div>
  )
}
