#!/usr/bin/env python3
"""Submit every sitemap URL to IndexNow (Bing, Yandex, Naver, Seznam...).

IndexNow is the shared protocol: one submission to api.indexnow.org is
shared with all participating engines. Google does not participate; it
discovers via Search Console sitemap submission (see docs/SEO.md).
Only owlsfiles-ai.github.io URLs can be submitted (host must match the
key file); github.com repository URLs are indexed by engines directly.
Run after tools/build_sitemap.py. Safe to re-run on every release.
"""
import json, pathlib, re, sys, urllib.request, urllib.error

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = 'owlsfiles-ai.github.io'
BASE = f'https://{HOST}/mutqin/'
ENDPOINTS = ['https://api.indexnow.org/indexnow',
             'https://www.bing.com/indexnow',
             'https://yandex.com/indexnow']


def find_key():
    for f in ROOT.glob('*.txt'):
        if re.fullmatch(r'[0-9a-f]{32}', f.stem) and \
                f.read_text(encoding='utf8').strip() == f.stem:
            return f.stem
    raise SystemExit('IndexNow key file not found in repository root')


def main():
    key = find_key()
    key_url = BASE + key + '.txt'
    try:
        live = urllib.request.urlopen(key_url, timeout=20).read().decode().strip()
    except Exception as e:
        print(f'key file not live yet ({e}); Pages may still be deploying')
        return 2
    if live != key:
        print('live key file content mismatch; aborting')
        return 2
    urls = re.findall(r'<loc>([^<]+)</loc>',
                      (ROOT / 'sitemap.xml').read_text(encoding='utf8'))
    urls = [u for u in urls if u.startswith(BASE)]
    if not urls:
        print('no urls in sitemap.xml; run tools/build_sitemap.py first')
        return 1
    ok = 0
    for ep in ENDPOINTS:
        payload = json.dumps({'host': HOST, 'key': key,
                              'keyLocation': key_url, 'urlList': urls}).encode()
        req = urllib.request.Request(
            ep, data=payload,
            headers={'Content-Type': 'application/json; charset=utf-8'})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                print(ep, r.status, f'{len(urls)} urls')
                ok += r.status in (200, 202)
        except urllib.error.HTTPError as e:
            print(ep, 'HTTP', e.code)
        except Exception as e:
            print(ep, 'error', e)
    print(f'IndexNow accepted by {ok}/{len(ENDPOINTS)} endpoints, {len(urls)} urls')
    return 0 if ok else 1


if __name__ == '__main__':
    raise SystemExit(main())
