"""Audit SEO/GEO — signaux mesurés dans le HTML rendu (lecture seule).

Pour chaque page auditée par qa-seo (reports/qa-seo.json) : liens externes, sources citées, auteur, dates,
FAQ, structure (H2, listes, tableaux), réponse directe en tête de page, images sans ALT, liens internes.
Usage : AUDIT_BASE=http://localhost:3000 AUDIT_COOKIE="payload-token=…; __prerender_bypass=…" python3 scripts/audit-html-signals.py
Sortie : reports/audit/html-signals.json
"""
import json, os, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser

BASE = os.environ.get('AUDIT_BASE', 'http://localhost:3000')
COOKIE = os.environ.get('AUDIT_COOKIE', '')
SITE_HOSTS = {'localhost', '127.0.0.1', 'hookeddigitalagency.com', 'www.hookeddigitalagency.com'}
SOCIAL = ('facebook.com', 'instagram.com', 'linkedin.com', 'tiktok.com', 'youtube.com', 'wa.me', 'x.com',
          'twitter.com', 'google.com/maps', 'maps.google', 'goo.gl')


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth_main = 0
        self.in_main = False
        self.stack = []
        self.ext, self.internal, self.imgs_noalt, self.imgs = [], 0, 0, 0
        self.h2 = self.lists = self.tables = 0
        self.first_p = None
        self.cur_p = None
        self.jsonld, self.cur_script = [], None
        self.text_main = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'main':
            self.in_main = True
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.cur_script = []
        if not self.in_main:
            return
        if tag == 'a' and a.get('href'):
            h = a['href']
            if h.startswith('http'):
                host = urllib.parse.urlparse(h).netloc
                if host not in SITE_HOSTS:
                    self.ext.append(h)
            elif h.startswith('/'):
                self.internal += 1
        elif tag == 'img':
            self.imgs += 1
            if not (a.get('alt') or '').strip() and a.get('aria-hidden') != 'true' and a.get('role') != 'presentation':
                self.imgs_noalt += 1
        elif tag == 'h2':
            self.h2 += 1
        elif tag in ('ul', 'ol'):
            self.lists += 1
        elif tag == 'table':
            self.tables += 1
        elif tag == 'p' and self.first_p is None:
            self.cur_p = []

    def handle_endtag(self, tag):
        if tag == 'main':
            self.in_main = False
        if tag == 'script' and self.cur_script is not None:
            self.jsonld.append(''.join(self.cur_script))
            self.cur_script = None
        if tag == 'p' and self.cur_p is not None:
            t = ' '.join(''.join(self.cur_p).split())
            if len(t.split()) >= 12:
                self.first_p = t
            self.cur_p = None

    def handle_data(self, d):
        if self.cur_script is not None:
            self.cur_script.append(d)
        if self.cur_p is not None:
            self.cur_p.append(d)
        if self.in_main:
            self.text_main.append(d)


def walk(o, out):
    if isinstance(o, dict):
        t = o.get('@type')
        if t:
            for x in (t if isinstance(t, list) else [t]):
                out['types'].add(x)
        for k in ('datePublished', 'dateModified'):
            if k in o:
                out[k] = o[k]
        if o.get('@type') in ('Person',) or (isinstance(o.get('author'), dict)):
            out['author'] = True
        if o.get('@type') == 'Question':
            out['faq'] += 1
        for v in o.values():
            walk(v, out)
    elif isinstance(o, list):
        for v in o:
            walk(v, out)


def fetch(path):
    url = BASE + urllib.parse.quote(path, safe='/')
    req = urllib.request.Request(url, headers={'Cookie': COOKIE, 'User-Agent': 'hooked-audit'})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            html = r.read().decode('utf-8', 'replace')
            status = r.status
    except urllib.error.HTTPError as e:
        return {'path': path, 'status': e.code}
    except Exception as e:  # noqa: BLE001
        return {'path': path, 'status': 0, 'error': str(e)}
    p = P()
    p.feed(html)
    ld = {'types': set(), 'faq': 0, 'author': False}
    for s in p.jsonld:
        try:
            walk(json.loads(s), ld)
        except Exception:  # noqa: BLE001
            pass
    ext = [e for e in p.ext if not any(s in e for s in SOCIAL)]
    text = ' '.join(''.join(p.text_main).split())
    return {
        'path': path,
        'status': status,
        'externalSources': len(ext),
        'externalDomains': sorted({urllib.parse.urlparse(e).netloc for e in ext}),
        'hasSourcesSection': bool(re.search(r'(>|\b)(Sources|Références|Sources et méthodologie|المصادر|References)\b', html)),
        'internalLinksInMain': p.internal,
        'h2': p.h2,
        'lists': p.lists,
        'tables': p.tables,
        'images': p.imgs,
        'imagesNoAlt': p.imgs_noalt,
        'firstParagraphWords': len((p.first_p or '').split()),
        'firstParagraph': (p.first_p or '')[:220],
        'jsonldTypes': sorted(ld['types']),
        'faqQuestions': ld['faq'],
        'author': ld['author'],
        'dateModified': ld.get('dateModified'),
        'datePublished': ld.get('datePublished'),
        'numbersInText': len(re.findall(r'\d+(?:[.,]\d+)?\s?%', text)),
        'mentionsCasablanca': 'Casablanca' in text or 'الدار البيضاء' in text,
    }


def main():
    qa = json.load(open('reports/qa-seo.json'))['results']
    paths = [r['path'] for r in qa]
    with ThreadPoolExecutor(4) as ex:
        res = list(ex.map(fetch, paths))
    os.makedirs('reports/audit', exist_ok=True)
    json.dump(res, open('reports/audit/html-signals.json', 'w'), ensure_ascii=False, indent=1)
    bad = [r for r in res if r['status'] != 200]
    print(f'OK {len(res)} pages, {len(bad)} non-200', file=sys.stderr)
    for b in bad[:10]:
        print(b, file=sys.stderr)


if __name__ == '__main__':
    main()
