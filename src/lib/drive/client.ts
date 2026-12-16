import { createSign } from 'node:crypto'
import { readFileSync } from 'node:fs'

/**
 * Google Drive — accès serveur en LECTURE SEULE par compte de service dédié (portée `drive.readonly`).
 * Le compte de service ne voit que les dossiers partagés avec lui (le dossier autorisé, en « Lecteur ») ; toutes les
 * requêtes partent de DRIVE_ROOT_FOLDER_ID. Aucune écriture, aucun partage, aucune suppression n'est possible.
 * Secrets : DRIVE_SERVICE_ACCOUNT_FILE (chemin du JSON sur le serveur, chmod 600) ou DRIVE_SERVICE_ACCOUNT_JSON.
 * Jamais dans Git, jamais renvoyés par l'API. Identifiants distincts de ceux des avis Google.
 */
export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.readonly'
const API = 'https://www.googleapis.com/drive/v3'
export const FOLDER_MIME = 'application/vnd.google-apps.folder'

type ServiceAccount = { client_email: string; private_key: string; token_uri?: string }

export function driveRootId(env: NodeJS.ProcessEnv = process.env): string | null {
  const v = String(env.DRIVE_ROOT_FOLDER_ID ?? '').trim()
  return /^[A-Za-z0-9_-]{10,100}$/.test(v) ? v : null
}

function serviceAccount(env: NodeJS.ProcessEnv = process.env): ServiceAccount | null {
  try {
    const raw = env.DRIVE_SERVICE_ACCOUNT_JSON || (env.DRIVE_SERVICE_ACCOUNT_FILE ? readFileSync(env.DRIVE_SERVICE_ACCOUNT_FILE, 'utf8') : '')
    if (!raw) return null
    const sa = JSON.parse(raw) as ServiceAccount
    return sa.client_email && sa.private_key ? sa : null
  } catch {
    return null
  }
}

/** Adresse du compte de service (publique par nature) : celle que le propriétaire du dossier autorise en « Lecteur ». */
export const serviceAccountEmail = () => serviceAccount()?.client_email ?? null
export const driveConfigured = () => Boolean(serviceAccount() && driveRootId())

const b64url = (b: Buffer | string) => Buffer.from(b).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_')

let cached: { token: string; exp: number } | null = null
async function accessToken(): Promise<string> {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token
  const sa = serviceAccount()
  if (!sa) throw new Error('Compte de service Drive non configuré')
  const now = Math.floor(Date.now() / 1000)
  const tokenUri = sa.token_uri || 'https://oauth2.googleapis.com/token'
  const head = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: DRIVE_SCOPE, aud: tokenUri, iat: now, exp: now + 3600 }))
  const sig = b64url(createSign('RSA-SHA256').update(`${head}.${claim}`).sign(sa.private_key))
  const res = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!res.ok) throw new Error(`Authentification Drive refusée (${res.status})`)
  const j = (await res.json()) as { access_token: string; expires_in: number }
  cached = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 }
  return cached.token
}

async function get(url: string, init: RequestInit = {}, attempt = 0): Promise<Response> {
  const res = await fetch(url, { ...init, headers: { authorization: `Bearer ${await accessToken()}` }, signal: AbortSignal.timeout(60_000) })
  if ((res.status === 429 || res.status >= 500) && attempt < 3) {
    await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt))
    return get(url, init, attempt + 1)
  }
  return res
}

export type DriveFile = {
  id: string
  name: string
  mimeType: string
  size?: string
  md5Checksum?: string
  modifiedTime?: string
  parents?: string[]
  thumbnailLink?: string
}

const FIELDS = 'nextPageToken,files(id,name,mimeType,size,md5Checksum,modifiedTime,parents,thumbnailLink)'

/** Enfants directs d'un dossier, toutes pages comprises. */
export async function listChildren(folderId: string): Promise<DriveFile[]> {
  if (!/^[A-Za-z0-9_-]+$/.test(folderId)) throw new Error('Identifiant de dossier invalide')
  const out: DriveFile[] = []
  let pageToken = ''
  for (let i = 0; i < 200; i++) {
    const q = new URLSearchParams({ q: `'${folderId}' in parents and trashed = false`, fields: FIELDS, pageSize: '1000', supportsAllDrives: 'true', includeItemsFromAllDrives: 'true', ...(pageToken ? { pageToken } : {}) })
    const res = await get(`${API}/files?${q}`)
    if (!res.ok) throw new Error(`Lecture du dossier impossible (${res.status})`)
    const j = (await res.json()) as { files: DriveFile[]; nextPageToken?: string }
    out.push(...j.files)
    if (!j.nextPageToken) break
    pageToken = j.nextPageToken
  }
  return out
}

/** Inventaire récursif à partir du dossier autorisé (profondeur bornée). */
export async function walk(rootId: string, maxDepth = 8): Promise<(DriveFile & { folderPath: string })[]> {
  const out: (DriveFile & { folderPath: string })[] = []
  const queue: { id: string; path: string; depth: number }[] = [{ id: rootId, path: '', depth: 0 }]
  const seen = new Set<string>()
  while (queue.length) {
    const f = queue.shift()!
    if (seen.has(f.id)) continue
    seen.add(f.id)
    for (const c of await listChildren(f.id)) {
      if (c.mimeType === FOLDER_MIME) {
        if (f.depth < maxDepth) queue.push({ id: c.id, path: `${f.path}/${c.name.trim()}`, depth: f.depth + 1 })
      } else out.push({ ...c, folderPath: f.path || '/' })
    }
  }
  return out
}

/** Contenu d'un fichier (plafonné) : jamais exécuté, seulement transmis au traitement d'image. */
export async function download(fileId: string, maxBytes: number): Promise<Buffer> {
  const res = await get(`${API}/files/${encodeURIComponent(fileId)}?alt=media&supportsAllDrives=true`)
  if (!res.ok) throw new Error(`Téléchargement impossible (${res.status})`)
  const len = Number(res.headers.get('content-length') || 0)
  if (len > maxBytes) throw new Error(`Fichier trop lourd (${Math.round(len / 1048576)} Mo)`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length > maxBytes) throw new Error('Fichier trop lourd')
  return buf
}

/** Aperçu calculé par Google (première page d'un PDF, image d'une vidéo) ; l'original reste dans le Drive. */
export async function preview(file: DriveFile, width = 1600): Promise<Buffer | null> {
  if (!file.thumbnailLink) return null
  const url = file.thumbnailLink.replace(/=s\d+$/, `=s${width}`)
  if (!/^https:\/\/[a-z0-9.-]+\.(googleusercontent|google)\.com\//.test(url)) return null
  const res = await get(url)
  if (!res.ok) return null
  const buf = Buffer.from(await res.arrayBuffer())
  return buf.length < 15_000_000 ? buf : null
}

/** Métadonnées d'un fichier (aperçu compris), vérifiées comme appartenant au dossier autorisé par l'inventaire. */
export async function meta(fileId: string): Promise<DriveFile> {
  const res = await get(`${API}/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,thumbnailLink,parents&supportsAllDrives=true`)
  if (!res.ok) throw new Error(`Métadonnées indisponibles (${res.status})`)
  return (await res.json()) as DriveFile
}

export const driveSource = { walk, download, preview, meta }
