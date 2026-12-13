/**
 * Consent Mode v2 : état par défaut « refusé » posé avant toute balise, puis balises meta de vérification
 * (Search Console, Bing, Meta, Pinterest…) et balises meta validées du gestionnaire de scripts.
 * Script inline sans donnée utilisateur (contenu statique) ; valeurs des meta vérifiées côté serveur
 * (src/lib/tracking/config.ts → serverMetas) et échappées par React.
 */
export function TrackingHead({ metas }: { metas: { name: string; content: string }[] }) {
  const init = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);`
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: init }} />
      {metas.map((m) => (
        <meta key={`${m.name}:${m.content}`} name={m.name} content={m.content} />
      ))}
    </>
  )
}
