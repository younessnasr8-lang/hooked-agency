#!/usr/bin/env python3
"""Audit d'indexabilité en lecture seule (GET uniquement) : sitemap, codes, robots, canonical, hreflang, H1, maillage.

Usage : python3 crawl-audit.py <base> <sortie.json> [liste-gsc.tsv] [--resolve IP]
  base         ex. https://hookeddigitalagency.com (ou https://staging... avec STAGING_AUTH=user:pass)
  liste-gsc    TSV « motif<TAB>chemin » (URL non indexées relevées dans Search Console)
Aucun envoi à un tiers, aucune écriture sur le site.
"""
import base64, concurrent.futures as cf, html, json, os, re, sys, time, urllib.parse, urllib.request
from collections import defaultdict

BASE = sys.argv[1].rstrip('/')
OUT = sys.argv[2]
GSC = sys.argv[3] if len(sys.argv) > 3 and not sys.argv[3].startswith('--') else None
HOST = urllib.parse.urlparse(BASE).netloc
AUTH = os.environ.get('STAGING_AUTH')
PUBLIC = 'https://hookeddigitalagency.com'
WORKERS = int(os.environ.get('CRAWL_WORKERS', '1'))  # 1 par défaut : ne jamais surcharger le site


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


opener = urllib.request.build_opener(NoRedirect)


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'HookedSEOAudit/1.0 (+lecture seule)'})
    if AUTH:
        req.add_header('Authorization', 'Basic ' + base64.b64encode(AUTH.encode()).decode())
    try:
        r = opener.open(req, timeout=60)
        return r.status, dict(r.headers), r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read().decode('utf-8', 'replace') if e.code < 500 else ''
    except Exception as e:  # réseau
        return 0, {}, str(e)


def norm(u):
    """Chemin normalisé et décodé (sans domaine, sans fragment ni requête, sans slash final)."""
    p = urllib.parse.urlparse(urllib.parse.urljoin(BASE + '/', u))
    if p.netloc and p.netloc not in (HOST, 'hookeddigitalagency.com', 'www.hookeddigitalagency.com', 'staging.hookeddigitalagency.com'):
        return None
    path = urllib.parse.unquote(p.path)
    return path.rstrip('/') or '/'


def to_url(path):
    return BASE + urllib.parse.quote(path)


ATTR = lambda tag, name: (re.search(r'\b' + name + r'\s*=\s*"([^"]*)"', tag, re.I) or re.search(r'\b' + name + r"\s*=\s*'([^']*)'", tag, re.I))


def parse(body):
    head = body.split('</head>')[0]
    robots = [html.unescape(ATTR(m, 'content').group(1)) for m in re.findall(r'<meta[^>]+name="robots"[^>]*>', head, re.I) if ATTR(m, 'content')]
    canon = [ATTR(m, 'href').group(1) for m in re.findall(r'<link[^>]+rel="canonical"[^>]*>', head, re.I) if ATTR(m, 'href')]
    alts = {}
    for m in re.findall(r'<link[^>]+rel="alternate"[^>]*>', head, re.I):
        hl, hr = ATTR(m, 'hreflang'), ATTR(m, 'href')
        if hl and hr:
            alts[hl.group(1)] = norm(html.unescape(hr.group(1)))
    hidden = body.find('<div hidden id="S:')
    main = body if hidden < 0 else body[:hidden]
    links = set()
    for h in re.findall(r'<a\b[^>]*\bhref="([^"#]+)', main, re.I):
        n = norm(html.unescape(h))
        if n and not n.startswith(('/api/', '/admin', '/_next')):
            links.add(n)
    return {
        'robots': ','.join(robots).lower(),
        'canonical': [norm(c) for c in canon],
        'canonicalRaw': canon,
        'hreflang': alts,
        'h1': len(re.findall(r'<h1[\s>]', main, re.I)),
        'title': (re.search(r'<title>([^<]*)</title>', head) or [None, ''])[1],
        'links': sorted(links),
    }


def sitemap_paths():
    st, _, idx = get(BASE + '/sitemap.xml')
    paths, files = {}, []
    for sm in re.findall(r'<loc>([^<]+)</loc>', idx):
        name = sm.rsplit('/', 1)[-1]
        files.append(name)
        _, _, body = get(BASE + urllib.parse.urlparse(sm).path)
        for loc in re.findall(r'<loc>([^<]+)</loc>', body):
            paths[norm(html.unescape(loc))] = name
    return paths, files


DONE = [0]


def audit(path):
    t0 = time.time()
    st, hd, body = get(to_url(path))
    DONE[0] += 1
    if DONE[0] % 50 == 0 or time.time() - t0 > 20:
        print(f"{time.strftime('%H:%M:%S')} {DONE[0]} pages · {st} en {time.time() - t0:.1f} s · {path}", flush=True)
    rec = {'path': path, 'status': st, 'location': hd.get('Location') or hd.get('location'),
           'xrobots': (hd.get('X-Robots-Tag') or hd.get('x-robots-tag') or '').lower()}
    if st == 200 and 'text/html' in (hd.get('Content-Type') or hd.get('content-type') or ''):
        rec.update(parse(body))
    return rec


def main():
    smap, files = sitemap_paths()
    todo = set(smap)
    gsc = []
    if GSC:
        for line in open(GSC, encoding='utf-8'):
            if '\t' in line:
                reason, p = line.rstrip('\n').split('\t', 1)
                gsc.append((reason, norm(p)))
                todo.add(norm(p))
    pages = {}
    with cf.ThreadPoolExecutor(WORKERS) as ex:
        for rec in ex.map(audit, sorted(todo)):
            pages[rec['path']] = rec
    # liens découverts hors sitemap (cibles internes) : vérifier qu'ils répondent
    targets = defaultdict(set)
    for p, r in pages.items():
        for l in r.get('links', []):
            targets[l].add(p)
    extra = [t for t in targets if t not in pages and not re.search(r'\.(xml|txt|pdf|png|jpe?g|webp|avif|svg)$', t)]
    with cf.ThreadPoolExecutor(WORKERS) as ex:
        for rec in ex.map(audit, sorted(extra)):
            rec['offSitemap'] = True
            pages[rec['path']] = rec

    issues = defaultdict(list)
    for p, r in pages.items():
        insm = p in smap
        noidx = 'noindex' in r.get('robots', '') or 'noindex' in r.get('xrobots', '')
        if insm and r['status'] != 200:
            issues['sitemap_non_200'].append(f"{p} → {r['status']} {r.get('location') or ''}")
        if insm and noidx:
            issues['sitemap_noindex'].append(p)
        if r['status'] == 200 and 'canonical' in r:
            c = r['canonical']
            if len(c) != 1:
                issues['canonical_absent_ou_multiple'].append(f"{p} ({len(c)})")
            elif c[0] != p:
                issues['canonical_vers_autre_url' if insm else 'canonical_autre_hors_sitemap'].append(f"{p} → {c[0]}")
            if r['h1'] != 1 and insm:
                issues['h1_different_de_1'].append(f"{p} ({r['h1']})")
            alts = r.get('hreflang', {})
            if insm and not noidx:
                if not alts:
                    issues['hreflang_absent'].append(p)
                elif p not in alts.values():
                    issues['hreflang_sans_auto_reference'].append(p)
                for lang, a in alts.items():
                    ar = pages.get(a)
                    if ar is None:
                        continue
                    if ar['status'] != 200:
                        issues['hreflang_vers_non_200'].append(f"{p} [{lang}] → {a} ({ar['status']})")
                    elif p not in ar.get('hreflang', {}).values():
                        issues['hreflang_non_reciproque'].append(f"{p} [{lang}] → {a}")
                if 'x-default' not in alts and alts:
                    issues['hreflang_sans_x_default'].append(p)
        if insm and r['status'] == 200 and not noidx and not targets.get(p):
            issues['orpheline_sans_lien_interne'].append(p)
    for t, srcs in targets.items():
        r = pages.get(t)
        if r and r['status'] not in (200,):
            issues['lien_interne_vers_non_200'].append(f"{t} ({r['status']} {r.get('location') or ''}) ← {len(srcs)} page(s), ex. {sorted(srcs)[0]}")

    gsc_rows = []
    for reason, p in gsc:
        r = pages.get(p, {})
        gsc_rows.append({
            'motif': reason, 'path': p, 'status': r.get('status'), 'location': r.get('location'),
            'robots': r.get('robots', ''), 'xrobots': r.get('xrobots', ''), 'canonical': r.get('canonical'),
            'hreflang': len(r.get('hreflang', {})), 'h1': r.get('h1'), 'sitemap': smap.get(p),
            'liensEntrants': len(targets.get(p, ())), 'exempleSource': sorted(targets.get(p, ['']))[0],
        })
    per_locale = defaultdict(lambda: defaultdict(int))
    for p, f in smap.items():
        loc = p.split('/')[1] if p.count('/') else '?'
        per_locale[f][loc] += 1
    json.dump({'base': BASE, 'sitemaps': files, 'sitemapUrls': len(smap), 'parSitemap': per_locale,
               'pagesCrawlees': len(pages), 'issues': {k: sorted(v) for k, v in issues.items()}, 'gsc': gsc_rows,
               'pages': pages}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f"{len(smap)} URL de sitemap, {len(pages)} pages analysées")
    for k, v in sorted(issues.items()):
        print(f"  {k}: {len(v)}")


main()
