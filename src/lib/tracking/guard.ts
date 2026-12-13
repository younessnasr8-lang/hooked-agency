import type { PayloadRequest } from 'payload'
import { hasRole, type Role } from '../../access/roles'
import { TFA_COOKIE, tfaEnforced, verifyTfa } from '../security/core'

type U = { id: number | string; roles?: Role[]; twoFactorEnabled?: boolean; _sid?: string; email?: string }
export const userOf = (req: Partial<PayloadRequest> | null | undefined) => (req?.user ?? null) as U | null

/** Lecture du module : administration, analyste, SEO (diagnostic). */
export const canReadTracking = (req: Partial<PayloadRequest>) => hasRole(userOf(req), 'admin', 'analyst', 'seo')
/** Modification des intégrations, événements et modèles de scripts : administrateur. */
export const canEditTracking = (req: Partial<PayloadRequest>) => hasRole(userOf(req), 'admin')

/**
 * Authentification renforcée : super-administrateur (rôle explicite, pas l'héritage « super-admin passe partout »)
 * ayant activé la double authentification ET validé le second facteur dans cette session.
 * Sans application de la 2FA (ADMIN_2FA_REQUIRED=false, développement local) : rôle seul.
 */
export function strongSuperAdmin(req: Partial<PayloadRequest>): boolean {
  const u = userOf(req)
  if (!u?.roles?.includes('super-admin')) return false
  if (!tfaEnforced()) return true
  if (u.twoFactorEnabled !== true) return false
  const c = req.headers?.get('cookie')?.match(new RegExp(`${TFA_COOKIE}=([^;]+)`))?.[1]
  return verifyTfa(c, u.id, u._sid ?? '')
}

/** Administrateur avec second facteur validé dans la session (coupure d'urgence, validation des modèles). */
export function strongAdmin(req: Partial<PayloadRequest>): boolean {
  const u = userOf(req)
  if (!hasRole(u, 'admin')) return false
  if (!tfaEnforced()) return true
  if (u?.twoFactorEnabled !== true) return false
  const c = req.headers?.get('cookie')?.match(new RegExp(`${TFA_COOKIE}=([^;]+)`))?.[1]
  return verifyTfa(c, u.id, u._sid ?? '')
}
