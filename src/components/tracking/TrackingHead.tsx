/**
 * Consent Mode v2 : état par défaut « refusé » posé avant toute balise, + vérifications Search Console / Bing.
 * Script inline sans donnée utilisateur (aucune injection possible : contenu statique).
 */
export function TrackingHead({
  googleSiteVerification,
  bingVerification,
}: {
  googleSiteVerification?: string | null
  bingVerification?: string | null
}) {
  const init = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);`
  const safe = (v?: string | null) => (v && /^[A-Za-z0-9_-]{6,100}$/.test(v) ? v : undefined)
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: init }} />
      {safe(googleSiteVerification) && (
        <meta name="google-site-verification" content={safe(googleSiteVerification)} />
      )}
      {safe(bingVerification) && <meta name="msvalidate.01" content={safe(bingVerification)} />}
    </>
  )
}
