'use client'

import { useMemo, useState } from 'react'
import type { Locale } from '@/i18n/config'
import type { ToolKey } from '@/lib/tools/registry'
import { trackEvent } from '@/lib/tracking/client'
import * as C from '@/lib/tools/calc'

/* ---------- libellés communs ---------- */
const W: Record<Locale, Record<string, string>> = {
  fr: {
    copy: 'Copier',
    copied: 'Copié ✔',
    result: 'Résultat',
    cpc: 'Coût par clic (MAD)',
    cr: 'Taux de conversion du site (%)',
    leads: 'Demandes visées par mois',
    clicks: 'Clics nécessaires',
    budget: 'Budget média mensuel',
    perDay: 'soit par jour',
    spend: 'Dépense publicitaire (MAD)',
    revenue: 'Chiffre d’affaires attribué (MAD)',
    margin: 'Taux de marge (%)',
    roas: 'ROAS',
    roi: 'ROI',
    breakEven: 'ROAS de rentabilité',
    value: 'Valeur moyenne d’un client (MAD)',
    close: 'Leads qui signent (%)',
    maxCpl: 'Coût par lead maximal',
    maxCac: 'Coût d’acquisition client maximal',
    url: 'URL de destination',
    source: 'Source (ex. facebook)',
    medium: 'Support (ex. paid_social)',
    campaign: 'Campagne',
    term: 'Terme (facultatif)',
    content: 'Contenu (facultatif)',
    title: 'Title',
    desc: 'Meta description',
    chars: 'caractères',
    tooLong: 'trop long',
    tooShort: 'trop court',
    ok: 'bonne longueur',
    phone: 'Numéro (format international)',
    message: 'Message pré-rempli',
    test: 'Tester',
    visits: 'Visites',
    conv: 'Conversions',
    target: 'Taux cible (%)',
    rate: 'Taux actuel',
    gain: 'Conversions supplémentaires à trafic égal',
    text: 'Votre texte',
    keyword: 'Mot-clé principal (facultatif)',
    words: 'mots',
    reading: 'min de lecture',
    occurrences: 'occurrences du mot-clé',
    top: 'Termes les plus fréquents',
    allowAi: 'Autoriser la recherche IA (citations : OAI-SearchBot, Claude-SearchBot, PerplexityBot et lectures à la demande)',
    allowTrain: 'Autoriser l’entraînement des modèles (GPTBot, ClaudeBot, Google-Extended, CCBot…) — sans effet sur les citations',
    disallow: 'Répertoires à exclure (un par ligne)',
    sitemap: 'URL du sitemap',
    name: 'Nom de l’entreprise',
    about: 'Description',
    services: 'Services (un par ligne)',
    pages: 'Pages clés (titre | URL, une par ligne)',
    contact: 'Contact',
    likes: 'J’aime',
    comments: 'Commentaires',
    shares: 'Partages',
    saves: 'Enregistrements',
    reach: 'Portée',
    followers: 'Abonnés',
    byReach: 'Engagement / portée',
    byFollowers: 'Engagement / abonnés',
    aov: 'Panier moyen (MAD)',
    freq: 'Achats par an',
    years: 'Durée de la relation (années)',
    clv: 'Valeur vie client (marge)',
    question: 'Question',
    answer: 'Réponse',
    add: 'Ajouter une question',
    street: 'Adresse',
    city: 'Ville',
    zip: 'Code postal',
    tel: 'Téléphone',
    site: 'Site web',
    hours: 'Horaires (ex. Mo-Fr 09:00-18:00)',
    type: 'Type (ex. ProfessionalService)',
    score: 'Score de préparation',
    priorities: 'Priorités',
    notMeasure:
      'Ce score évalue les fondations, pas votre visibilité réelle dans les assistants IA.',
  },
  en: {
    copy: 'Copy',
    copied: 'Copied ✔',
    result: 'Result',
    cpc: 'Cost per click (MAD)',
    cr: 'Website conversion rate (%)',
    leads: 'Monthly lead target',
    clicks: 'Clicks needed',
    budget: 'Monthly media budget',
    perDay: 'i.e. per day',
    spend: 'Ad spend (MAD)',
    revenue: 'Attributed revenue (MAD)',
    margin: 'Margin rate (%)',
    roas: 'ROAS',
    roi: 'ROI',
    breakEven: 'Break-even ROAS',
    value: 'Average customer value (MAD)',
    close: 'Leads that sign (%)',
    maxCpl: 'Maximum cost per lead',
    maxCac: 'Maximum customer acquisition cost',
    url: 'Destination URL',
    source: 'Source (e.g. facebook)',
    medium: 'Medium (e.g. paid_social)',
    campaign: 'Campaign',
    term: 'Term (optional)',
    content: 'Content (optional)',
    title: 'Title',
    desc: 'Meta description',
    chars: 'characters',
    tooLong: 'too long',
    tooShort: 'too short',
    ok: 'good length',
    phone: 'Number (international format)',
    message: 'Pre-filled message',
    test: 'Test',
    visits: 'Visits',
    conv: 'Conversions',
    target: 'Target rate (%)',
    rate: 'Current rate',
    gain: 'Extra conversions at equal traffic',
    text: 'Your text',
    keyword: 'Main keyword (optional)',
    words: 'words',
    reading: 'min read',
    occurrences: 'keyword occurrences',
    top: 'Most frequent terms',
    allowAi: 'Allow AI search (citations: OAI-SearchBot, Claude-SearchBot, PerplexityBot and on-demand fetchers)',
    allowTrain: 'Allow model training (GPTBot, ClaudeBot, Google-Extended, CCBot…) — no effect on citations',
    disallow: 'Directories to exclude (one per line)',
    sitemap: 'Sitemap URL',
    name: 'Company name',
    about: 'Description',
    services: 'Services (one per line)',
    pages: 'Key pages (title | URL, one per line)',
    contact: 'Contact',
    likes: 'Likes',
    comments: 'Comments',
    shares: 'Shares',
    saves: 'Saves',
    reach: 'Reach',
    followers: 'Followers',
    byReach: 'Engagement / reach',
    byFollowers: 'Engagement / followers',
    aov: 'Average order value (MAD)',
    freq: 'Purchases per year',
    years: 'Relationship length (years)',
    clv: 'Customer lifetime value (margin)',
    question: 'Question',
    answer: 'Answer',
    add: 'Add a question',
    street: 'Street address',
    city: 'City',
    zip: 'Postal code',
    tel: 'Phone',
    site: 'Website',
    hours: 'Opening hours (e.g. Mo-Fr 09:00-18:00)',
    type: 'Type (e.g. ProfessionalService)',
    score: 'Readiness score',
    priorities: 'Priorities',
    notMeasure: 'This score assesses foundations, not your actual visibility in AI assistants.',
  },
  ar: {
    copy: 'نسخ',
    copied: 'تم النسخ ✔',
    result: 'النتيجة',
    cpc: 'تكلفة النقرة (درهم)',
    cr: 'معدل تحويل الموقع (%)',
    leads: 'عدد الطلبات المستهدف شهريا',
    clicks: 'النقرات اللازمة',
    budget: 'الميزانية الإعلانية الشهرية',
    perDay: 'أي يوميا',
    spend: 'الإنفاق الإعلاني (درهم)',
    revenue: 'رقم المعاملات المنسوب (درهم)',
    margin: 'نسبة الهامش (%)',
    roas: 'ROAS',
    roi: 'ROI',
    breakEven: 'ROAS نقطة التعادل',
    value: 'متوسط قيمة العميل (درهم)',
    close: 'نسبة العملاء الذين يوقعون (%)',
    maxCpl: 'الحد الأقصى لتكلفة العميل المحتمل',
    maxCac: 'الحد الأقصى لتكلفة اكتساب عميل',
    url: 'رابط الوجهة',
    source: 'المصدر (مثلا facebook)',
    medium: 'الوسيط (مثلا paid_social)',
    campaign: 'الحملة',
    term: 'العبارة (اختياري)',
    content: 'المحتوى (اختياري)',
    title: 'العنوان',
    desc: 'الوصف',
    chars: 'حرفا',
    tooLong: 'طويل جدا',
    tooShort: 'قصير جدا',
    ok: 'طول مناسب',
    phone: 'الرقم (صيغة دولية)',
    message: 'الرسالة الجاهزة',
    test: 'تجربة',
    visits: 'الزيارات',
    conv: 'التحويلات',
    target: 'المعدل المستهدف (%)',
    rate: 'المعدل الحالي',
    gain: 'تحويلات إضافية بنفس الزيارات',
    text: 'نصك',
    keyword: 'الكلمة المفتاحية (اختياري)',
    words: 'كلمة',
    reading: 'دقائق قراءة',
    occurrences: 'مرات تكرار الكلمة',
    top: 'العبارات الأكثر تكرارا',
    allowAi: 'السماح بالبحث بالذكاء الاصطناعي (الاستشهادات: OAI-SearchBot وClaude-SearchBot وPerplexityBot والقراءة عند الطلب)',
    allowTrain: 'السماح بتدريب النماذج (GPTBot وClaudeBot وGoogle-Extended وCCBot…) — دون أثر على الاستشهادات',
    disallow: 'المجلدات المستثناة (سطر لكل مجلد)',
    sitemap: 'رابط خريطة الموقع',
    name: 'اسم الشركة',
    about: 'الوصف',
    services: 'الخدمات (سطر لكل خدمة)',
    pages: 'الصفحات الأساسية (العنوان | الرابط)',
    contact: 'الاتصال',
    likes: 'الإعجابات',
    comments: 'التعليقات',
    shares: 'المشاركات',
    saves: 'الحفظ',
    reach: 'الوصول',
    followers: 'المتابعون',
    byReach: 'التفاعل / الوصول',
    byFollowers: 'التفاعل / المتابعون',
    aov: 'متوسط السلة (درهم)',
    freq: 'عدد المشتريات سنويا',
    years: 'مدة العلاقة (سنوات)',
    clv: 'القيمة الدائمة للعميل (هامش)',
    question: 'السؤال',
    answer: 'الجواب',
    add: 'إضافة سؤال',
    street: 'العنوان',
    city: 'المدينة',
    zip: 'الرمز البريدي',
    tel: 'الهاتف',
    site: 'الموقع',
    hours: 'المواعيد (مثلا Mo-Fr 09:00-18:00)',
    type: 'النوع (مثلا ProfessionalService)',
    score: 'نتيجة الجاهزية',
    priorities: 'الأولويات',
    notMeasure: 'تقيّم هذه النتيجة الأسس فقط وليس ظهورك الفعلي في مساعدي الذكاء الاصطناعي.',
  },
}

const field =
  'mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-ink focus:border-violet focus:outline-none'
const fmt = (locale: Locale, n: number | null, d = 0) =>
  n !== null && Number.isFinite(n)
    ? n.toLocaleString(locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en-US' : 'fr-FR', {
        maximumFractionDigits: d,
      })
    : '—'

function Num({ label, value, set }: { label: string; value: number; set: (n: number) => void }) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        value={Number.isFinite(value) ? value : ''}
        onChange={(e) => set(parseFloat(e.target.value))}
        className={field}
      />
    </label>
  )
}
function Txt({
  label,
  value,
  set,
  area = false,
  dir,
}: {
  label: string
  value: string
  set: (s: string) => void
  area?: boolean
  dir?: 'ltr'
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      {area ? (
        <textarea
          rows={5}
          value={value}
          dir={dir}
          onChange={(e) => set(e.target.value)}
          className={field}
        />
      ) : (
        <input value={value} dir={dir} onChange={(e) => set(e.target.value)} className={field} />
      )}
    </label>
  )
}
function Out({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid gap-3 rounded-2xl bg-lavande p-5 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs text-muted">{k}</dt>
          <dd className="text-xl font-bold text-hooked">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
function Code({ code, w, tool }: { code: string; w: Record<string, string>; tool: string }) {
  const [ok, setOk] = useState(false)
  return (
    <div className="relative">
      <pre
        dir="ltr"
        className="max-h-80 overflow-auto rounded-2xl bg-midnight p-4 text-start text-xs text-white"
      >
        {code}
      </pre>
      <button
        type="button"
        className="absolute end-3 top-3 rounded-full bg-violet px-3 py-1 text-xs font-semibold text-white"
        onClick={() => {
          navigator.clipboard?.writeText(code)
          setOk(true)
          trackEvent('tool_use', { tool, action: 'copy' })
          setTimeout(() => setOk(false), 1500)
        }}
      >
        {ok ? w.copied : w.copy}
      </button>
    </div>
  )
}
const Grid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid gap-4 sm:grid-cols-2">{children}</div>
)

/* ---------- outils ---------- */
function AdsBudget({ locale, w }: P) {
  const [cpc, setCpc] = useState(4),
    [cr, setCr] = useState(3),
    [leads, setLeads] = useState(30)
  const { clicks, monthly: budget, daily } = C.adsBudget(cpc, cr, leads)
  return (
    <>
      <Grid>
        <Num label={w.cpc} value={cpc} set={setCpc} />
        <Num label={w.cr} value={cr} set={setCr} />
        <Num label={w.leads} value={leads} set={setLeads} />
      </Grid>
      <Out
        rows={[
          [w.clicks, fmt(locale, clicks)],
          [w.budget, `${fmt(locale, budget)} MAD`],
          [w.perDay, `${fmt(locale, daily)} MAD`],
        ]}
      />
    </>
  )
}
function Roas({ locale, w }: P) {
  const [spend, setSpend] = useState(10000),
    [rev, setRev] = useState(40000),
    [m, setM] = useState(35)
  const r = C.roas(spend, rev, m)
  return (
    <>
      <Grid>
        <Num label={w.spend} value={spend} set={setSpend} />
        <Num label={w.revenue} value={rev} set={setRev} />
        <Num label={w.margin} value={m} set={setM} />
      </Grid>
      <Out
        rows={[
          [w.roas, `${fmt(locale, r.roas, 2)}×`],
          [w.roi, `${fmt(locale, r.roiPct, 1)} %`],
          [w.breakEven, `${fmt(locale, r.breakEven, 2)}×`],
        ]}
      />
    </>
  )
}
function CpaTarget({ locale, w }: P) {
  const [v, setV] = useState(20000),
    [m, setM] = useState(40),
    [c, setC] = useState(15)
  const { maxCac, maxCpl } = C.cpaTarget(v, m, c)
  return (
    <>
      <Grid>
        <Num label={w.value} value={v} set={setV} />
        <Num label={w.margin} value={m} set={setM} />
        <Num label={w.close} value={c} set={setC} />
      </Grid>
      <Out
        rows={[
          [w.maxCac, `${fmt(locale, maxCac)} MAD`],
          [w.maxCpl, `${fmt(locale, maxCpl)} MAD`],
        ]}
      />
    </>
  )
}
function Utm({ w }: P) {
  const [u, setU] = useState('https://'),
    [s, setS] = useState(''),
    [md, setMd] = useState(''),
    [c, setC] = useState(''),
    [t, setT] = useState(''),
    [ct, setCt] = useState('')
  const out = useMemo(
    () => C.buildUtm(u, { source: s, medium: md, campaign: c, term: t, content: ct }),
    [u, s, md, c, t, ct],
  )
  return (
    <>
      <Txt label={w.url} value={u} set={setU} dir="ltr" />
      <Grid>
        <Txt label={w.source} value={s} set={setS} dir="ltr" />
        <Txt label={w.medium} value={md} set={setMd} dir="ltr" />
        <Txt label={w.campaign} value={c} set={setC} dir="ltr" />
        <Txt label={w.term} value={t} set={setT} dir="ltr" />
        <Txt label={w.content} value={ct} set={setCt} dir="ltr" />
      </Grid>
      {out && <Code code={out} w={w} tool="utm" />}
    </>
  )
}
function Serp({ w }: P) {
  const [t, setT] = useState('Agence SEO à Casablanca | Hooked Agency'),
    [d, setD] = useState(
      'Audit, contenus et SEO local pour être trouvé sur Google et dans les moteurs IA. Demandez votre diagnostic.',
    ),
    [u, setU] = useState('https://hookeddigitalagency.com/fr/agence-seo-casablanca')
  const st = (n: number, lim: readonly [number, number]) =>
    ({ long: w.tooLong, short: w.tooShort, ok: w.ok })[C.lengthStatus(n, lim)]
  return (
    <>
      <Txt label={w.title} value={t} set={setT} />
      <Txt label={w.desc} value={d} set={setD} area />
      <Txt label={w.url} value={u} set={setU} dir="ltr" />
      <div dir="ltr" className="rounded-2xl border border-line bg-white p-5 text-start">
        <p className="truncate text-xs text-[#202124]">{u.replace(/^https?:\/\//, '')}</p>
        <p className="mt-1 truncate text-xl text-[#1a0dab]">
          {t.length > 62 ? `${t.slice(0, 60)}…` : t}
        </p>
        <p className="mt-1 line-clamp-2 text-sm text-[#4d5156]">
          {d.length > 160 ? `${d.slice(0, 157)}…` : d}
        </p>
      </div>
      <p className="text-sm text-muted">
        {w.title} : {t.length} {w.chars} ({st(t.length, C.SERP_LIMITS.title)}) · {w.desc} :{' '}
        {d.length} {w.chars} ({st(d.length, C.SERP_LIMITS.description)})
      </p>
    </>
  )
}
function Hreflang({ w }: P) {
  const [fr, setFr] = useState('https://example.ma/fr/page'),
    [en, setEn] = useState('https://example.ma/en/page'),
    [ar, setAr] = useState('https://example.ma/ar/page')
  const rows = [
    ['fr-MA', fr],
    ['en', en],
    ['ar-MA', ar],
  ].filter(([, v]) => v.trim())
  const code = [
    ...rows.map(([l, v]) => `<link rel="alternate" hreflang="${l}" href="${v}" />`),
    `<link rel="alternate" hreflang="x-default" href="${fr || rows[0]?.[1] || ''}" />`,
  ].join('\n')
  return (
    <>
      <Grid>
        <Txt label="FR" value={fr} set={setFr} dir="ltr" />
        <Txt label="EN" value={en} set={setEn} dir="ltr" />
        <Txt label="AR" value={ar} set={setAr} dir="ltr" />
      </Grid>
      <Code code={code} w={w} tool="hreflang" />
    </>
  )
}
function FaqSchema({ w }: P) {
  const [items, setItems] = useState([{ q: '', a: '' }])
  const code = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items
        .filter((i) => i.q && i.a)
        .map((i) => ({
          '@type': 'Question',
          name: i.q,
          acceptedAnswer: { '@type': 'Answer', text: i.a },
        })),
    },
    null,
    2,
  )
  return (
    <>
      {items.map((it, i) => (
        <div key={i} className="grid gap-3 rounded-2xl border border-line p-4">
          <Txt
            label={`${w.question} ${i + 1}`}
            value={it.q}
            set={(v) => setItems(items.map((x, j) => (j === i ? { ...x, q: v } : x)))}
          />
          <Txt
            label={w.answer}
            value={it.a}
            area
            set={(v) => setItems(items.map((x, j) => (j === i ? { ...x, a: v } : x)))}
          />
        </div>
      ))}
      <button
        type="button"
        className="rounded-full border border-violet px-4 py-2 text-sm font-semibold text-violet"
        onClick={() => setItems([...items, { q: '', a: '' }])}
      >
        {w.add}
      </button>
      <Code
        code={`<script type="application/ld+json">\n${code}\n</script>`}
        w={w}
        tool="faq-schema"
      />
    </>
  )
}
function LocalSchema({ w }: P) {
  const [v, setV] = useState({
    type: 'ProfessionalService',
    name: '',
    street: '',
    city: 'Casablanca',
    zip: '',
    tel: '',
    site: 'https://',
    hours: 'Mo-Fr 09:00-18:00',
  })
  const s = (k: keyof typeof v) => (x: string) => setV({ ...v, [k]: x })
  const code = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': v.type,
      name: v.name,
      url: v.site,
      telephone: v.tel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: v.street,
        addressLocality: v.city,
        postalCode: v.zip,
        addressCountry: 'MA',
      },
      openingHours: v.hours,
    },
    null,
    2,
  )
  return (
    <>
      <Grid>
        <Txt label={w.type} value={v.type} set={s('type')} dir="ltr" />
        <Txt label={w.name} value={v.name} set={s('name')} />
        <Txt label={w.street} value={v.street} set={s('street')} />
        <Txt label={w.city} value={v.city} set={s('city')} />
        <Txt label={w.zip} value={v.zip} set={s('zip')} />
        <Txt label={w.tel} value={v.tel} set={s('tel')} dir="ltr" />
        <Txt label={w.site} value={v.site} set={s('site')} dir="ltr" />
        <Txt label={w.hours} value={v.hours} set={s('hours')} dir="ltr" />
      </Grid>
      <Code
        code={`<script type="application/ld+json">\n${code}\n</script>`}
        w={w}
        tool="local-schema"
      />
    </>
  )
}
function Whatsapp({ w }: P) {
  const [p, setP] = useState('212'),
    [m, setM] = useState('')
  const link = C.whatsappLink(p, m)
  return (
    <>
      <Grid>
        <Txt label={w.phone} value={p} set={setP} dir="ltr" />
        <Txt label={w.message} value={m} set={setM} />
      </Grid>
      {link && <Code code={link} w={w} tool="whatsapp-link" />}
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener"
          className="inline-block rounded-full bg-[#25D366] px-5 py-2 text-sm font-semibold text-white"
        >
          {w.test}
        </a>
      )}
    </>
  )
}
function Conversion({ locale, w }: P) {
  const [v, setV] = useState(5000),
    [c, setC] = useState(60),
    [t, setT] = useState(2)
  const conv = C.conversion(v, c, t)
  return (
    <>
      <Grid>
        <Num label={w.visits} value={v} set={setV} />
        <Num label={w.conv} value={c} set={setC} />
        <Num label={w.target} value={t} set={setT} />
      </Grid>
      <Out
        rows={[
          [w.rate, `${fmt(locale, conv.ratePct, 2)} %`],
          [w.gain, fmt(locale, conv.gain)],
        ]}
      />
    </>
  )
}
function Density({ locale, w }: P) {
  const [t, setT] = useState(''),
    [k, setK] = useState('')
  const d = C.density(t, k)
  const freq = d.top
  return (
    <>
      <Txt label={w.text} value={t} set={setT} area />
      <Txt label={w.keyword} value={k} set={setK} />
      <Out
        rows={[
          [w.words, fmt(locale, d.words)],
          [w.reading, fmt(locale, d.readingMin)],
          ...(k
            ? [
                [w.occurrences, `${d.occurrences} (${fmt(locale, d.densityPct, 1)} %)`] as [
                  string,
                  string,
                ],
              ]
            : []),
        ]}
      />
      {freq.length > 0 && (
        <p className="text-sm text-muted">
          {w.top} : {freq.map(([x, n]) => `${x} (${n})`).join(' · ')}
        </p>
      )}
    </>
  )
}
// Robots IA par usage : recherche et lecture à la demande (citations) / entraînement (aucune citation)
const AI_SEARCH_BOTS = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User', 'Claude-User', 'Perplexity-User']
const AI_TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent']
function Robots({ w }: P) {
  const [ai, setAi] = useState(true),
    [train, setTrain] = useState(false),
    [dis, setDis] = useState('/admin\n/api'),
    [sm, setSm] = useState('https://example.ma/sitemap.xml')
  const block = dis
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)
  const code = [
    'User-agent: *',
    ...block.map((x) => `Disallow: ${x}`),
    'Allow: /',
    '',
    ...AI_SEARCH_BOTS.flatMap((b) => [`User-agent: ${b}`, ai ? 'Allow: /' : 'Disallow: /', '']),
    ...AI_TRAINING_BOTS.flatMap((b) => [`User-agent: ${b}`, train ? 'Allow: /' : 'Disallow: /', '']),
    sm ? `Sitemap: ${sm}` : '',
  ].join('\n')
  return (
    <>
      <label className="flex items-center gap-2 text-sm font-medium text-ink">
        <input
          type="checkbox"
          checked={ai}
          onChange={(e) => setAi(e.target.checked)}
          className="accent-violet"
        />
        {w.allowAi}
      </label>
      <label className="flex items-center gap-2 text-sm font-medium text-ink">
        <input type="checkbox" checked={train} onChange={(e) => setTrain(e.target.checked)} className="accent-violet" />
        {w.allowTrain}
      </label>
      <Grid>
        <Txt label={w.disallow} value={dis} set={setDis} area dir="ltr" />
        <Txt label={w.sitemap} value={sm} set={setSm} dir="ltr" />
      </Grid>
      <Code code={code} w={w} tool="robots-txt" />
    </>
  )
}
function Llms({ w }: P) {
  const [n, setN] = useState(''),
    [a, setA] = useState(''),
    [s, setS] = useState(''),
    [p, setP] = useState(''),
    [c, setC] = useState('')
  const code = [
    `# ${n || '…'}`,
    '',
    `> ${a}`,
    '',
    '## Services',
    ...s
      .split('\n')
      .filter(Boolean)
      .map((x) => `- ${x.trim()}`),
    '',
    '## Pages',
    ...p
      .split('\n')
      .filter(Boolean)
      .map((x) => {
        const [t, u] = x.split('|').map((y) => y.trim())
        return u ? `- [${t}](${u})` : `- ${t}`
      }),
    '',
    '## Contact',
    c,
  ].join('\n')
  return (
    <>
      <Grid>
        <Txt label={w.name} value={n} set={setN} />
        <Txt label={w.contact} value={c} set={setC} />
      </Grid>
      <Txt label={w.about} value={a} set={setA} area />
      <Grid>
        <Txt label={w.services} value={s} set={setS} area />
        <Txt label={w.pages} value={p} set={setP} area dir="ltr" />
      </Grid>
      <Code code={code} w={w} tool="llms-txt" />
    </>
  )
}
function Engagement({ locale, w }: P) {
  const [l, setL] = useState(120),
    [c, setC] = useState(15),
    [s, setS] = useState(8),
    [v, setV] = useState(10),
    [r, setR] = useState(4000),
    [f, setF] = useState(8000)
  const e = C.engagement(l, c, s, v, r, f)
  return (
    <>
      <Grid>
        <Num label={w.likes} value={l} set={setL} />
        <Num label={w.comments} value={c} set={setC} />
        <Num label={w.shares} value={s} set={setS} />
        <Num label={w.saves} value={v} set={setV} />
        <Num label={w.reach} value={r} set={setR} />
        <Num label={w.followers} value={f} set={setF} />
      </Grid>
      <Out
        rows={[
          [w.byReach, `${fmt(locale, e.byReachPct, 2)} %`],
          [w.byFollowers, `${fmt(locale, e.byFollowersPct, 2)} %`],
        ]}
      />
    </>
  )
}
function Clv({ locale, w }: P) {
  const [o, setO] = useState(450),
    [fq, setFq] = useState(3),
    [y, setY] = useState(2),
    [m, setM] = useState(30)
  const clv = C.clv(o, fq, y, m)
  return (
    <>
      <Grid>
        <Num label={w.aov} value={o} set={setO} />
        <Num label={w.freq} value={fq} set={setFq} />
        <Num label={w.years} value={y} set={setY} />
        <Num label={w.margin} value={m} set={setM} />
      </Grid>
      <Out
        rows={[
          [w.clv, `${fmt(locale, clv)} MAD`],
          [w.maxCac, `${fmt(locale, clv)} MAD`],
        ]}
      />
    </>
  )
}
const GEO_ITEMS: Record<Locale, [string, string][]> = {
  fr: [
    [
      'Nom, adresse et téléphone identiques partout (site, Google, annuaires)',
      'Harmoniser les coordonnées',
    ],
    [
      'Page « À propos » claire : activité, zones, équipe, preuves vérifiables',
      'Rédiger une page À propos factuelle',
    ],
    [
      'Une page par service avec une réponse directe en 2–3 phrases',
      'Ajouter des réponses directes',
    ],
    ['FAQ visibles et balisées (FAQPage)', 'Ajouter des FAQ balisées'],
    ['Données structurées Organization / LocalBusiness', 'Ajouter le balisage Organization'],
    ['Fiche Google Business Profile complète avec avis authentiques', 'Compléter la fiche Google'],
    ['Présence sur les annuaires de votre secteur', 'Créer les profils annuaires'],
    ['Contenus dans les langues de vos clients', 'Rédiger dans chaque langue'],
    ['robots.txt n’empêche pas les robots IA (si souhaité)', 'Vérifier robots.txt'],
    [
      'Suivi régulier des réponses des assistants sur vos requêtes clés',
      'Mettre en place un suivi GEO',
    ],
  ],
  en: [
    [
      'Same name, address and phone everywhere (site, Google, directories)',
      'Harmonise contact details',
    ],
    ['Clear About page: activity, areas, team, verifiable proof', 'Write a factual About page'],
    ['One page per service with a 2–3 sentence direct answer', 'Add direct answers'],
    ['Visible, marked-up FAQs (FAQPage)', 'Add marked-up FAQs'],
    ['Organization / LocalBusiness structured data', 'Add Organization markup'],
    ['Complete Google Business Profile with authentic reviews', 'Complete your Google listing'],
    ['Presence in your industry directories', 'Create directory profiles'],
    ['Content in your customers’ languages', 'Write in each language'],
    ['robots.txt does not block AI crawlers (if desired)', 'Check robots.txt'],
    ['Regular tracking of assistant answers on key queries', 'Set up GEO tracking'],
  ],
  ar: [
    ['نفس الاسم والعنوان والهاتف في كل مكان (الموقع وGoogle والأدلة)', 'توحيد معلومات الاتصال'],
    [
      'صفحة «من نحن» واضحة: النشاط والمناطق والفريق وأدلة قابلة للتحقق',
      'كتابة صفحة من نحن موضوعية',
    ],
    ['صفحة لكل خدمة مع إجابة مباشرة في جملتين أو ثلاث', 'إضافة إجابات مباشرة'],
    ['أسئلة شائعة ظاهرة وموسومة (FAQPage)', 'إضافة أسئلة شائعة موسومة'],
    ['بيانات منظمة Organization / LocalBusiness', 'إضافة وسوم Organization'],
    ['ملف Google Business Profile كامل بتقييمات حقيقية', 'إكمال ملف Google'],
    ['حضور في أدلة قطاعك', 'إنشاء ملفات في الأدلة'],
    ['محتوى بلغات عملائك', 'الكتابة بكل لغة'],
    ['robots.txt لا يمنع روبوتات الذكاء الاصطناعي (إن رغبت)', 'التحقق من robots.txt'],
    ['تتبع منتظم لإجابات المساعدات على عباراتك الأساسية', 'وضع تتبع GEO'],
  ],
}
function GeoChecklist({ locale, w }: P) {
  const items = GEO_ITEMS[locale]
  const [on, setOn] = useState<boolean[]>(items.map(() => false))
  const score = C.geoScore(on.filter(Boolean).length, items.length) ?? 0
  return (
    <>
      <ul className="space-y-2">
        {items.map(([q], i) => (
          <li key={q}>
            <label className="flex items-start gap-2 text-sm text-ink">
              <input
                type="checkbox"
                className="mt-1 accent-violet"
                checked={on[i]}
                onChange={(e) => {
                  const n = [...on]
                  n[i] = e.target.checked
                  setOn(n)
                }}
              />
              {q}
            </label>
          </li>
        ))}
      </ul>
      <Out rows={[[w.score, `${score} / 100`]]} />
      {score < 100 && (
        <div className="text-sm text-ink">
          <p className="font-semibold">{w.priorities}</p>
          <ul className="mt-1 list-disc ps-5">
            {items
              .filter((_, i) => !on[i])
              .slice(0, 4)
              .map(([, a]) => (
                <li key={a}>{a}</li>
              ))}
          </ul>
        </div>
      )}
      <p className="text-xs text-muted">{w.notMeasure}</p>
    </>
  )
}

type P = { locale: Locale; w: Record<string, string> }
const MAP: Record<ToolKey, (p: P) => React.ReactElement> = {
  'ads-budget': AdsBudget,
  roas: Roas,
  'cpa-target': CpaTarget,
  utm: Utm,
  'serp-preview': Serp,
  hreflang: Hreflang,
  'faq-schema': FaqSchema,
  'local-schema': LocalSchema,
  'whatsapp-link': Whatsapp,
  'conversion-rate': Conversion,
  'keyword-density': Density,
  'robots-txt': Robots,
  'llms-txt': Llms,
  'engagement-rate': Engagement,
  clv: Clv,
  'geo-checklist': GeoChecklist,
}

/** Rendu d'un outil (exécuté dans le navigateur, aucune donnée envoyée). */
export function Tool({ tool, locale }: { tool: ToolKey; locale: Locale }) {
  const C = MAP[tool]
  return (
    <div
      className="space-y-5"
      onChangeCapture={() => trackEvent('tool_use', { tool, action: 'input' })}
    >
      <C locale={locale} w={W[locale]} />
    </div>
  )
}
