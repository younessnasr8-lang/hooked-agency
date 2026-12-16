import { HookedLoaderBlock } from '@/components/brand/HookedLoader'

/**
 * Affiché seulement pendant un vrai chargement de route (rendu serveur en cours) : les pages déjà générées ou
 * préchargées s'affichent sans lui. Le contenu n'est jamais retardé ni masqué ; l'en-tête reste visible.
 */
export default function Loading() {
  return <HookedLoaderBlock label="Chargement · Loading · جارٍ التحميل" />
}
