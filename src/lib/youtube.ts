/**
 * YouTube : seule plateforme d'hébergement des vidéos publiques. Hooked OS ne conserve que l'URL, l'identifiant, les
 * métadonnées et une vignette optimisée ; aucun fichier vidéo n'est stocké sur le VPS, aucun envoi vers YouTube.
 */
export type YouTubeRef = { kind: 'video' | 'short' | 'playlist'; id: string }

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/
const LIST_ID = /^[A-Za-z0-9_-]{12,64}$/

export function parseYouTube(input: string | null | undefined): YouTubeRef | null {
  const raw = String(input ?? '').trim()
  if (VIDEO_ID.test(raw)) return { kind: 'video', id: raw }
  let u: URL
  try {
    u = new URL(raw)
  } catch {
    return null
  }
  const host = u.hostname.replace(/^www\.|^m\.|^music\./, '')
  if (!['youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(host)) return null
  if (host === 'youtu.be') {
    const id = u.pathname.slice(1).split('/')[0]
    return VIDEO_ID.test(id) ? { kind: 'video', id } : null
  }
  const parts = u.pathname.split('/').filter(Boolean)
  if (parts[0] === 'shorts' && VIDEO_ID.test(parts[1] ?? '')) return { kind: 'short', id: parts[1] }
  if ((parts[0] === 'embed' || parts[0] === 'live') && VIDEO_ID.test(parts[1] ?? '')) return { kind: 'video', id: parts[1] }
  const v = u.searchParams.get('v')
  if (parts[0] === 'watch' && v && VIDEO_ID.test(v)) return { kind: 'video', id: v }
  const list = u.searchParams.get('list')
  if (parts[0] === 'playlist' && list && LIST_ID.test(list)) return { kind: 'playlist', id: list }
  return null
}

/** URL d'intégration sans cookie publicitaire, chargée seulement au clic du visiteur. */
export function embedUrl(ref: YouTubeRef): string {
  return ref.kind === 'playlist'
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${ref.id}&autoplay=1&rel=0`
    : `https://www.youtube-nocookie.com/embed/${ref.id}?autoplay=1&rel=0`
}

export function watchUrl(ref: YouTubeRef): string {
  if (ref.kind === 'playlist') return `https://www.youtube.com/playlist?list=${ref.id}`
  if (ref.kind === 'short') return `https://www.youtube.com/shorts/${ref.id}`
  return `https://www.youtube.com/watch?v=${ref.id}`
}

/** Vignette publique de YouTube (lue côté serveur une seule fois, puis optimisée dans la médiathèque). */
export const thumbnailSource = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
