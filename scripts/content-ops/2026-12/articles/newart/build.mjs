import fs from 'fs'
import { build, S } from './lib.mjs'
const files = fs.readdirSync('.').filter((f) => /^a\d+-.*\.mjs$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))
const only = process.argv[2]
const out = []; let bad = 0
for (const f of files) {
  if (only && !only.split(',').includes(f.split('-')[0])) continue
  { // tbl(...) fermé par ]], au lieu de ]), : correction mécanique
    const t = fs.readFileSync(f, 'utf8'); const lines = t.split('\n'); let depth = 0
    for (let i = 0; i < lines.length; i++) { if (/^\s*tbl\(/.test(lines[i])) depth = 1; else if (depth && /^\s*\]\],\s*$/.test(lines[i])) { lines[i] = lines[i].replace(']],', ']),'); depth = 0 } else if (depth && /^\s*\]\),\s*$/.test(lines[i])) depth = 0 }
    if (lines.join('\n') !== t) { fs.writeFileSync(f, lines.join('\n')); console.log('fermetures tbl corrigées :', f) }
  }
  const A = (await import('./' + f)).default
  const p = build(A)
  if (p.issues.length) { bad++; console.log('⚠', p.issues.join('\n  ')) }
  console.log(f, ['fr', 'en', 'ar'].map((l) => `${l} ${p.locales[l].words} mots, ${p.locales[l].links.length} liens, ${p.locales[l].data.faqs.length} FAQ, title ${p.locales[l].data.seo.title.length}, meta ${p.locales[l].data.seo.description.length}`).join(' | '))
  out.push(p)
}
fs.writeFileSync('posts-new.json', JSON.stringify(out))
fs.writeFileSync('links-new.txt', [...new Set(out.flatMap((p) => Object.values(p.locales).flatMap((x) => x.links)))].join('\n'))
console.log(bad ? `${bad} article(s) à corriger` : 'OK', out.length, 'articles')
