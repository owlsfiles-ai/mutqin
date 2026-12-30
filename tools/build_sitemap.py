#!/usr/bin/env python3
"""Auto-discover every public Mutqin page and rebuild all sitemaps.

Covers the repository root page, web/ and blog/ (every lesson/hub/page),
so any future page added under web/ or blog/ is archived for search
engines without editing this script. Pages with a noindex robots meta
or named 404.html are excluded; a page's canonical URL wins over its
file path. lastmod comes from the file's last git commit date.
"""
import pathlib, re, subprocess, datetime, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = 'https://owlsfiles-ai.github.io/mutqin/'
today = datetime.date.today().isoformat()


def git_date(path):
    try:
        out = subprocess.run(
            ['git', '-C', str(ROOT), 'log', '-1', '--format=%cs', '--',
             str(path.relative_to(ROOT))],
            capture_output=True, text=True, timeout=10).stdout.strip()
        return out or today
    except Exception:
        return today


def page_url(path):
    rel = path.relative_to(ROOT).as_posix()
    if rel == 'index.html':
        return BASE
    if rel.endswith('/index.html'):
        return BASE + rel[:-len('index.html')]
    return BASE + rel


def collect(d):
    urls = {}
    base = ROOT / d if d else ROOT
    for f in sorted(base.glob('*.html' if d == '' else '**/*.html')):
        if f.name == '404.html':
            continue
        text = f.read_text(encoding='utf8', errors='ignore')[:4000]
        if re.search(r'name=["\']robots["\'][^>]*noindex', text, re.I):
            continue
        m = (re.search(r'rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', text)
             or re.search(r'href=["\']([^"\']+)["\'][^>]*rel=["\']canonical["\']', text))
        url = m.group(1) if m and m.group(1).startswith(BASE) else page_url(f)
        urls.setdefault(url, git_date(f))
    return urls


def write_sitemap(path, urls):
    body = '\n'.join(f'<url><loc>{u}</loc><lastmod>{d}</lastmod></url>'
                     for u, d in sorted(urls.items()))
    path.write_text('<?xml version="1.0" encoding="UTF-8"?>\n'
                    '<urlset xmlns="http://www.sitemaps.org/sitemap/0.9">\n'
                    + body + '\n</urlset>\n', encoding='utf8')
    return len(urls)


def main():
    web_urls, blog_urls = collect('web'), collect('blog')
    all_urls = {**collect(''), **web_urls, **blog_urls}
    n = write_sitemap(ROOT / 'sitemap.xml', all_urls)
    print(f"sitemap urls: root={n} "
          f"web={write_sitemap(ROOT / 'web' / 'sitemap.xml', web_urls)} "
          f"blog={write_sitemap(ROOT / 'blog' / 'sitemap.xml', blog_urls)}")
    if n < 70:
        print('suspiciously few urls; refusing to shrink archive', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
