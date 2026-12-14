/** Logo officiel sur l'écran de connexion (actifs fournis, non redessinés), avec entrée animée du symbole. */
export function LoginLogo() {
  return (
    <div className="hk-login-logo">
      <svg className="hk-login-logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="hk-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7B5CFF" />
            <stop offset="1" stopColor="#333498" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#0B0B2B" />
        <path d="M32 32c-4.5-6-8-9-12.5-9a9 9 0 0 0 0 18c4.5 0 8-3 12.5-9s8-9 12.5-9a9 9 0 0 1 0 18c-4.5 0-8-3-12.5-9z" fill="none" stroke="url(#hk-g)" strokeWidth="6.5" strokeLinecap="round" />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hk-login-logo__img hk-login-logo__img--light" src="/brand/hooked-logo-dark.png" alt="Hooked Agency" width={120} height={34} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hk-login-logo__img hk-login-logo__img--dark" src="/brand/hooked-logo-light.png" alt="Hooked Agency" width={120} height={34} />
      <span className="hk-login-logo__os">Hooked OS · espace privé</span>
    </div>
  )
}

/** Symbole officiel (icône compacte de l'administration). */
export function BrandIcon() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/hooked-mark.svg" alt="Hooked OS" width={28} height={28} />
}
