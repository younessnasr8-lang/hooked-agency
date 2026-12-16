/**
 * Indicateur de chargement Hooked : le tracé exact du symbole infini de la marque (public/brand/hooked-mark.svg),
 * parcouru par un dégradé violet, avec un halo discret. SVG et CSS seulement, sans dépendance ni requête.
 * - N'apparaît qu'après 250 ms (aucun flash si le contenu arrive vite ; aucun délai ajouté au contenu).
 * - Mouvement réduit : tracé fixe, pulsation d'opacité seulement.
 * - Clair et sombre : la piste suit currentColor, le dégradé reste lisible sur les deux fonds.
 * Les styles sont embarqués dans le SVG : utilisable sur le site public comme dans Hooked OS (feuilles distinctes).
 */
const PATH = 'M32 32c-4.5-6-8-9-12.5-9a9 9 0 0 0 0 18c4.5 0 8-3 12.5-9s8-9 12.5-9a9 9 0 0 1 0 18c-4.5 0-8-3-12.5-9z'

const CSS = `
.hk-ld{display:inline-flex;flex-direction:column;align-items:center;gap:.5rem;opacity:0;animation:hk-in .35s ease-out .25s forwards}
.hk-ld svg{overflow:visible}
.hk-ld .tr{stroke:currentColor;stroke-opacity:.14}
.hk-ld .run{stroke-dasharray:26 74;animation:hk-run 1.6s cubic-bezier(.45,.05,.55,.95) infinite;filter:drop-shadow(0 0 2.5px rgba(123,92,255,.55))}
@keyframes hk-run{to{stroke-dashoffset:-100}}
@keyframes hk-in{to{opacity:1}}
@keyframes hk-pulse{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.hk-ld{animation:none;opacity:1}.hk-ld .run{animation:hk-pulse 2.4s ease-in-out infinite;stroke-dasharray:none}}
.hk-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
`

export function HookedLoader({ label = 'Chargement…', size = 56 }: { label?: string; size?: number }) {
  return (
    <span className="hk-ld" role="status" aria-live="polite">
      <style>{CSS}</style>
      {/* cadrage sur le symbole seul : proportions d'origine conservées (pas de déformation) */}
      <svg width={size} height={(size * 26) / 50} viewBox="7 19 50 26" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="hk-ld-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B9A6FF" />
            <stop offset=".5" stopColor="#7B5CFF" />
            <stop offset="1" stopColor="#6236F5" />
          </linearGradient>
        </defs>
        <path className="tr" d={PATH} fill="none" strokeWidth="6.5" strokeLinecap="round" />
        <path className="run" d={PATH} pathLength={100} fill="none" stroke="url(#hk-ld-g)" strokeWidth="6.5" strokeLinecap="round" />
      </svg>
      <span className="hk-sr">{label}</span>
    </span>
  )
}

/** Bloc centré pour une zone en cours de chargement (route ou panneau). */
export function HookedLoaderBlock({ label }: { label?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '40vh', padding: '2rem' }}>
      <HookedLoader label={label} />
    </div>
  )
}
