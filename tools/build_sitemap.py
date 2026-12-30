#!/usr/bin/env python3
"""Root sitemap for owlsfiles-ai.github.io/mutqin/ (root + web + blog)."""
import pathlib, re, datetime
ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = 'https://owlsfiles-ai.github.io/mutqin/'
today = datetime.date.today().isoformat()
web_urls = [BASE + 'web/'] + [BASE + 'web/sections/' + f.name for f in sorted((ROOT/'web'/'sections').glob('*.html'))]
urls = [BASE] + web_urls
blog = (ROOT / 'blog' / 'sitemap.xml').read_text(encoding='utf8')
urls += re.findall(r'<loc>([^<]+)</loc>', blog)
seen, out = set(), []
for u in urls:
    if u not in seen:
        seen.add(u); out.append(u)
(ROOT / 'sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/sitemap/0.9">\n'
    + '\n'.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>' for u in out)
    + '\n</urlset>\n', encoding='utf8')
(ROOT / 'web' / 'sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/sitemap/0.9">\n'
    + '\n'.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>' for u in web_urls)
    + '\n</urlset>\n', encoding='utf-8')
print('root sitemap urls', len(out), 'web', len(web_urls))
