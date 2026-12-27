import fs from 'fs'
const ps = JSON.parse(fs.readFileSync('posts-new.json', 'utf8'))
const txt = (n) => (n.text ?? '') + (n.children ?? []).map(txt).join(n.type === 'list' ? '\n' : '') + (n.type === 'block' ? JSON.stringify(n.fields.rows.map((r) => [r.agency, r.city, r.specialty, r.source])) + ' ' + n.fields.caption : '')
// Grille validée (MAD HT)
const GRID = [[5000,25000],[3000,15000],[3000,12000],[5000,15000],[4000,15000],[3000,12000],[4500,15000],[6000,25000],[6000,35000],[12000,60000],[15000,60000],[3000,40000],[5000,35000],[10000,50000],[5000,30000]]
const isGrid = (a, b) => GRID.some(([x, y]) => x === a && y === b)
const num = (s) => Number(s.replace(/[\s\u202f\u00a0,.]/g, ''))
const rep = []
for (const p of ps) for (const l of ['fr', 'en', 'ar']) {
  const d = p.locales[l].data
  const all = d.body.root.children.map(txt).join('\n') + '\n' + d.faqs.map((f) => (f.question ?? f.q) + ' ' + (f.answer ?? f.a)).join('\n')
  const low = all.toLowerCase()
  // termes
  const terms = { ROI: (all.match(/\bROI\b|العائد على الاستثمار/g) || []).length, ROAS: (all.match(/\bROAS\b/g) || []).length, CAC: (all.match(/\bCAC\b|coût d.acquisition|acquisition cost|تكلفة اكتساب/gi) || []).length, rentab: (low.match(/rentab|profitab|ربحي/g) || []).length }
  // phrases répétées (≥ 60 car.)
  const sents = all.split(/(?<=[.!?؟])\s+|\n/).map((s) => s.trim()).filter((s) => s.length >= 60)
  const seen = {}; const dup = []
  for (const s of sents) { seen[s] = (seen[s] || 0) + 1; if (seen[s] === 2) dup.push(s.slice(0, 90)) }
  // fourchettes attribuées à Hooked : « Hooked … X à Y DH »
  const hookedRanges = []
  for (const m of all.matchAll(/(\d{1,3}(?:[\s\u202f\u00a0.,]\d{3})+)\s*(?:à|to|إلى|–|-)\s*(\d{1,3}(?:[\s\u202f\u00a0.,]\d{3})+)\s*(?:DH|MAD|درهم)/g)) {
    const ctx = all.slice(Math.max(0, m.index - 260), m.index)
    if (/Hooked|grille de travail|working grid|شبكة عمل/.test(ctx + all.slice(m.index, m.index + 120))) { const a = num(m[1]), b = num(m[2]); if (/Hooked|grille|grid|شبكة/.test(all.slice(Math.max(0, m.index - 160), m.index + 140))) hookedRanges.push([a, b, isGrid(a, b)]) }
  }
  const bad = hookedRanges.filter((r) => !r[2])
  // mentions risquées
  const risky = (all.match(/certifi|partenaire (officiel|google|meta)|google partner|meta partner|\d+\s?% (de|of) (nos|our) clients|clients? satisfaits|leader|n°\s?1|numéro un|best agency/gi) || [])
  // CTA / devis / sources
  rep.push({ k: p.key, l, w: p.locales[l].words, terms, dup: dup.length, dupEx: dup.slice(0, 2), hooked: hookedRanges.length, badRanges: bad.map((r) => r[0] + '-' + r[1]), risky: [...new Set(risky)], sources: d.sources.length, devis: (all.match(/\/devis/g) || []).length + (JSON.stringify(d.body).match(/\/devis/g) || []).length })
}
for (const r of rep) console.log(`${r.k.padEnd(8)} ${r.l} w${r.w} ROI${r.terms.ROI} ROAS${r.terms.ROAS} CAC${r.terms.CAC} rent${r.terms.rentab} | dup ${r.dup}${r.dup ? ' ' + JSON.stringify(r.dupEx) : ''} | fourch.Hooked ${r.hooked}${r.badRanges.length ? ' HORS GRILLE ' + r.badRanges : ''} | src ${r.sources}${r.risky.length ? ' | RISQUE ' + r.risky : ''}`)
