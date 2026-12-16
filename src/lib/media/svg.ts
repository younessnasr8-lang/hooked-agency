/**
 * Contrôle et assainissement des SVG téléversés (logos, icônes). Politique stricte : tout SVG contenant du code
 * exécutable ou une ressource externe est refusé plutôt que « réparé » ; seuls commentaires, métadonnées et
 * prologues inoffensifs sont retirés. Le vectoriel est conservé tel quel (aucune rastérisation).
 */
const FORBIDDEN: [RegExp, string][] = [
  [/<script[\s>]/i, 'balise <script>'],
  [/<foreignObject[\s>]/i, 'balise <foreignObject>'],
  [/<(iframe|embed|object|audio|video|canvas)[\s>]/i, 'contenu embarqué'],
  [/\son[a-z]+\s*=/i, 'attribut d’événement (on…)'],
  [/javascript\s*:/i, 'URL javascript:'],
  [/data\s*:\s*(text\/html|image\/svg\+xml|application)/i, 'URL data: exécutable'],
  [/<!ENTITY/i, 'entité XML'],
  [/<!DOCTYPE/i, 'DOCTYPE'],
  [/(?:xlink:)?href\s*=\s*["']\s*(?:https?:)?\/\//i, 'ressource externe'],
  [/@import/i, 'import CSS externe'],
  [/url\(\s*["']?\s*(?:https?:)?\/\//i, 'URL CSS externe'],
]

export type SvgCheck = { ok: true; svg: string } | { ok: false; reason: string }

export function sanitizeSvg(input: string): SvgCheck {
  const text = input.replace(/^﻿/, '')
  if (!/<svg[\s>]/i.test(text)) return { ok: false, reason: 'fichier sans élément <svg>' }
  for (const [re, label] of FORBIDDEN) if (re.test(text)) return { ok: false, reason: `SVG refusé : ${label}` }
  const svg = text
    .replace(/<\?xml[^>]*\?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .trim()
  return { ok: true, svg }
}
