export type OsEnv = 'production' | 'staging' | 'local'

/** Environnement affiché dans Hooked OS (badge) : déduit des réglages du serveur, jamais d'une saisie. */
export function osEnvironment(): OsEnv {
  if (process.env.NODE_ENV !== 'production') return 'local'
  if (process.env.SITE_INDEXABLE === 'true' && process.env.CONTENT_PREVIEW !== 'true') return 'production'
  return 'staging'
}

export const ENV_LABEL: Record<OsEnv, string> = { production: 'Production', staging: 'Staging', local: 'Local' }

/** Adresse du site public (lien « Voir le site ») : celle de l'environnement courant. */
export const publicSiteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || '/').replace(/\/$/, '') || '/'
