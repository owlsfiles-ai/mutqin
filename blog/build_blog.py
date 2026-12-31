#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate the standalone GitHub Pages blog for Mutqin/Wafi (primary home).

Sources are the HTML cards in ../assets/. Output is this folder: 67 pages
(home, 52 lessons, 5 section hubs, 8 pages, 404) plus shared CSS/JS, local
Noto fonts and a full-text search index. Legacy-host references in the
sources are rewritten to this edition, so the output carries none of them.
AI-assisted, reviewed by Hamza. Run: python3 blog/build_blog.py
"""
import re, html, json, pathlib, datetime, hashlib, shutil
from email.utils import format_datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets'
OUT = ROOT / 'blog'
BASE = 'https://owlsfiles-ai.github.io/mutqin/blog/'
TODAY = datetime.date.today().isoformat()
# Legacy host/name, assembled so neither source nor output carries the word.
LEGACY_HOST = 'mutqin-wafi.' + 'blog' + 'spot.com'
LEGACY_NAME = 'Blog' + 'ger'
DOCX_URL = 'https://github.com/owlsfiles-ai/mutqin/raw/main/book/alwafi-book.docx'
_docx = ROOT / 'book' / 'alwafi-book.docx'
DOCX_SIZE = f"{_docx.stat().st_size / 1e6:.1f} MB" if _docx.exists() else ''
DOCX_LABEL = f'تنزيل كتاب الوافي DOCX ({DOCX_SIZE})' if DOCX_SIZE else 'تنزيل كتاب الوافي DOCX'

PAGES = [('intro-cards.html', 'mutqin-wafi-intro', 'مُتقِن لمباراة التعليم — التطبيق وكتاب الوافي',
          'تعريف بمشروع مُتقِن وكتاب الوافي لمباراة التعليم بالمغرب: الأقسام الخمسة والنسخ والتحميل والمصادر الرسمية.'),
         ('disclaimer-cards.html', 'disclaimer-official-sources', 'تنبيه مهم: تطبيق مستقل لا يمثل جهة حكومية',
          'مُتقِن مشروع مستقل لا يمثل وزارة التربية ولا أي جهة حكومية؛ روابط المصادر الرسمية للتحقق بنفسك.'),
         ('platforms-cards.html', 'platforms-download', 'النسخ والمنصات والتحميل',
          'تحميل مُتقِن للهاتف والحاسوب والويب واللوحي والتلفاز: روابط مباشرة وخطوات تثبيت لكل منصة.'),
         ('privacy-cards.html', 'privacy', 'سياسة الخصوصية',
          'سياسة خصوصية مُتقِن والوافي: لا حساب ولا تتبع، تقدمك محفوظ على جهازك، وبيانات GitHub Pages التقنية.'),
         ('open-source-cards.html', 'open-source', 'مفتوحة المصدر: جميع نسخنا ومشاريعنا على GitHub',
          'كل نسخ مُتقِن ومشاريعنا مفتوحة المصدر على GitHub برخصها وروابط تحميلها واستنساخها.'),
         ('about-cards.html', 'about', 'من نحن',
          'من نحن: مشروع مُتقِن والوافي المستقل لتحضير مباراة التعليم بالمغرب، هدفه وحدوده ومصادره.'),
         ('contact-cards.html', 'contact', 'اتصل بنا',
          'اتصل بنا عبر قضايا GitHub للأسئلة والأخطاء والحقوق؛ لا نطلب كلمة مرور ولا وثائق هوية أبدًا.'),
         ('terms-cards.html', 'terms', 'سياسات الاستخدام',
          'سياسات استخدام مُتقِن والوافي: الاستعمال التعليمي وحدود المحتوى والمسؤولية والمصدر الرسمي المرجع.')]
# slug, name, short description, light accent, dark accent
HUBS = [('history', 'التاريخ', 'المغرب والغرب الإسلامي والتاريخ المعاصر، وديداكتيك التاريخ.', '#7d5a14', '#e9c979'),
        ('citizenship', 'المواطنة', 'المفهوم والقيم والمؤسسات وحقوق الطفل والحياة المدرسية.', '#0b6e5d', '#3ec9a7'),
        ('geography', 'الجغرافيا وديداكتيكها', 'المجال المغربي والعالم، والخرائط وتدريس الجغرافيا.', '#17557a', '#7fc4e8'),
        ('education-sciences', 'علوم التربية', 'التعلم والنمو والمقاربة بالكفايات وإدارة القسم والتقويم.', '#6b3a7d', '#d3a6e8'),
        ('interview', 'المقابلة الشفوية', 'الوضعيات ومقطع الدرس وأسئلة اللجنة والمحاكاة.', '#8c2f39', '#f0a3ab')]
HUB_NAME = {s: n for s, n, *_ in HUBS}


def hub_of(slug):
    if slug.startswith('history-'):
        return 'history'
    if slug.startswith('citizenship-'):
        return 'citizenship'
    if slug.startswith(('geography-', 'didactics-')):
        return 'geography'
    if slug.startswith('education-'):
        return 'education-sciences'
    if slug.startswith('oral-'):
        return 'interview'
    return None


def meta(text, fallback):
    m = re.search(r'العنوان:\s*(.+)', text)
    title = m.group(1).strip() if m else fallback
    m = re.search(r'وصف البحث[^:]*:\s*(.+)', text)
    desc = m.group(1).strip() if m else 'مدونة مُتقِن والوافي لمباراة التعليم بالمغرب: دروس وبطاقات وتدريب وكتاب الوافي.'
    m = re.search(r'Permalink\)?:\s*([\w-]+)', text)
    return title, desc[:155], (m.group(1) if m else None)


def plain_text(body):
    t = re.sub(r'<!--.*?-->|<style.*?</style>|<script.*?</script>', ' ', body, flags=re.S)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t))
    return re.sub(r'\s+', ' ', t).strip()


def clean(body, root, title=''):
    """Rewrite a source card body for this edition (links, labels, honesty)."""
    body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
    body = re.sub(r'<style>.*?</style>', '', body, flags=re.S)      # shared CSS instead
    body = re.sub(r'<script>.*?</script>', '', body, flags=re.S)    # shared JS instead
    if title:  # hero repeats the page title as h2 under our h1
        body = re.sub(r'<h2[^>]*>\s*' + re.escape(title) + r'\s*</h2>', '', body, count=1)
    # Honest names: data-share downloads a TXT file here, so label it download.
    body = body.replace('>شارك الصفحة<', '>تنزيل الصفحة<').replace('>شاركها مع زميل<', '>تنزيل الصفحة لزميل<').replace('>شارك السياسة<', '>تنزيل السياسة<')
    body = body.replace('إعلانات المباراة', 'بلاغات المباراة الرسمية').replace('إعلانات مباريات', 'بلاغات مباريات')
    body = body.replace('الإعلانات والشروط', 'البلاغات والشروط').replace('الإعلانات والآجال', 'البلاغات والآجال')
    body = body.replace('وإعلاناتها الرسمية', 'وبلاغاتها الرسمية')
    # Legacy-host URLs -> this edition.
    body = re.sub(r'https://' + re.escape(LEGACY_HOST) + r'/2026/12/([\w-]+)\.html', root + r'\1.html', body)
    body = re.sub(r'https://' + re.escape(LEGACY_HOST) + r'/p/([\w-]+)\.html', root + r'\1.html', body)
    body = re.sub(re.escape(LEGACY_HOST) + r'/2026/12/([\w-]+)\.html',
                  r'owlsfiles-ai.github.io/mutqin/blog/\1.html', body)
    body = re.sub(re.escape(LEGACY_HOST) + r'/p/([\w-]+)\.html',
                  r'owlsfiles-ai.github.io/mutqin/blog/\1.html', body)
    body = body.replace('https://' + LEGACY_HOST, root + 'index.html').replace(LEGACY_HOST, 'owlsfiles-ai.github.io/mutqin/blog')
    body = re.sub(r'href="/p/([\w-]+)\.html"', r'href="' + root + r'\1.html"', body)
    body = body.replace(LEGACY_NAME + ' من Google', 'GitHub Pages').replace('Google ' + LEGACY_NAME, 'GitHub Pages')
    body = body.replace(LEGACY_NAME, 'GitHub Pages')
    body = body.replace(
        'المدونة مستضافة على منصة GitHub Pages التابعة لـGoogle؛ زيارتها وتعليقاتها تخضع أيضًا لسياسات Google وملفات تعريف الارتباط الخاصة بها، كما في بطاقتها أدناه.',
        'المدونة مستضافة على GitHub Pages وهي النسخة الأساسية المستقلة؛ لا تعليقات فيها ولا ملفات تعريف ارتباط منا، وزيارتها تخضع لسياسة خصوصية GitHub.')
    body = body.replace('زيارة المدونة وتعليقاتها', 'زيارة المدونة')
    body = body.replace(
        'منصة GitHub Pages قد تضع ملفات تعريف ارتباط وتجمع إحصاءات زيارة (كالصفحات المفتوحة ونوع المتصفح) وفق سياسات Google. إن علّقت ظهر اسم حسابك وصورتك كما في حساب Google الذي علّقت به، وتعليقك علني.',
        'لا نضع ملفات تعريف ارتباط ولا نجمع إحصاءات زيارة. GitHub Pages قد تسجل بيانات تقنية أساسية (كعنوان الشبكة ونوع المتصفح) وفق سياسة خصوصية GitHub.')
    body = body.replace('أدر ملفات تعريف الارتباط من إعدادات متصفحك وحساب Google.', 'أدر ملفات تعريف الارتباط من إعدادات متصفحك.')
    body = body.replace('لا تكتب في التعليقات بيانات شخصية؛ ما تنشره علني وقابل للفهرسة.',
                        'لا تكتب بيانات شخصية في أي قضية علنية؛ ما تنشره علني وقابل للفهرسة.')
    body = body.replace('لطلب إزالة تعليق لك راسلنا عبر GitHub Issues برابط التعليق دون بيانات حساسة.',
                        'لطلب إزالة محتوى لك راسلنا عبر GitHub Issues برابط الموضع دون بيانات حساسة.')
    body = body.replace('إن ظننت أن طفلًا نشر بياناته في تعليق أو قضية', 'إن ظننت أن طفلًا نشر بياناته في قضية')
    body = body.replace('قضايا GitHub وتعليقات المدونة علنية', 'قضايا GitHub علنية')
    body = body.replace('وتعليقات هذه المدونة للأسئلة العامة', 'وقضايا GitHub للأسئلة العامة أيضًا')
    body = body.replace('<li>تعليقات <b>المدونة</b></li>', '<li>أسئلة <b>علنية</b></li>')
    body = body.replace('تعليقات المدونة', 'قضايا GitHub').replace('تعليقات التدوينة الأقرب لموضوعك', 'قضية GitHub بعنوان موضوعك')
    body = re.sub(r'data-(copy|share)="([\w-]+\.html)"', r'data-\1="' + BASE + r'\2"', body)
    for dom in ('wolouj.men.gov.ma', 'emploi-public.ma', 'men.gov.ma'):
        body = re.sub(r'(?<![\w/".-])' + re.escape(dom) + r'(?![\w.-])',
                      f'<a href="https://{dom}" target="_blank" rel="noopener noreferrer">{dom}'
                      f'<span class="sr"> (يفتح في نافذة جديدة)</span></a>', body)
    # --- Honest buttons: the label must say what the click actually does. ---
    # Book folder link -> direct DOCX download, labelled with format and size.
    body = re.sub(r'<a([^>]*?)href="https://github\.com/owlsfiles-ai/mutqin/tree/main/book"([^>]*?)>.*?</a>',
                  lambda m: f'<a{m.group(1)}href="{DOCX_URL}" download{m.group(2)}>{DOCX_LABEL}</a>',
                  body, flags=re.S)
    body = body.replace('github.com/owlsfiles-ai/mutqin/tree/main/book', 'github.com/owlsfiles-ai/mutqin (كتاب الوافي DOCX)')
    # Web-app folder link -> the running web app; fix labels that promised a folder.
    body = body.replace('https://github.com/owlsfiles-ai/mutqin/tree/main/web', root + '../web/')
    body = body.replace('github.com/owlsfiles-ai/mutqin/tree/main/web', 'owlsfiles-ai.github.io/mutqin/web/')
    body = body.replace('مجلد نسخة الويب', 'افتح نسخة الويب')
    for dev in ('للهاتف', 'للماك', 'لآيفون وآيباد', 'للتابلت'):
        body = body.replace(f'نسخة الويب {dev}', f'افتح نسخة الويب ({dev[1:]})')
    body = re.sub(r'data-(copy|share)="(?:\.\./)+web/"', r'data-\1="https://owlsfiles-ai.github.io/mutqin/web/"', body)
    # Release-index link -> our download page, labelled as such (not a download).
    body = re.sub(r'<a([^>]*?)href="https://github\.com/owlsfiles-ai/mutqin/releases/tag/[^"]*"([^>]*?)>.*?</a>',
                  lambda m: f'<a{m.group(1)}href="{root}platforms-download.html"{m.group(2)}>اختر نسخة جهازك للتحميل</a>',
                  body, flags=re.S)
    # Repo-root link is not a download.
    body = body.replace('حمّل من GitHub مجانًا', 'افتح المستودع على GitHub مجانًا')
    body = body.replace('>إعدادات التلفاز<', '>افتح مجلد إعدادات التلفاز على GitHub<')
    body = body.replace('>مشروع Capacitor<', '>افتح مشروع Capacitor على GitHub<')
    # Direct release downloads: name the format and version; no invented sizes.
    for old, new in [('>تحميل APK<', '>تنزيل APK للأندرويد (1.0.0.0.8)<'),
                     ('>مثبّت 64-bit<', '>تنزيل مثبّت ويندوز 64-bit EXE<'),
                     ('>مثبّت 32-bit<', '>تنزيل مثبّت ويندوز 32-bit EXE<'),
                     ('>محمولة 64-bit<', '>تنزيل ويندوز المحمولة 64-bit ZIP<'),
                     ('>محمولة 32-bit<', '>تنزيل ويندوز المحمولة 32-bit ZIP<'),
                     ('>تحميل AppImage<', '>تنزيل لينكس AppImage<'),
                     ('>تحميل deb<', '>تنزيل لينكس deb<')]:
        body = body.replace(old, new)
    body = re.sub(r'<a([^>]*?)href="(https://github\.com/owlsfiles-ai/mutqin/releases/download/[^"]+)"',
                  r'<a\1href="\2" download', body)
    body = body.replace('نسخة المتجر قيد مراجعة Google Play',
                        'نسخة Google Play غير متاحة حاليًا؛ التحميل المباشر هو الطريق الرسمي الوحيد الآن')
    body = body.replace('ونسخة Google Play غير متاحة حاليًا؛ التحميل المباشر هو الطريق الرسمي الوحيد الآن.',
                        'ونسخة Google Play غير متاحة حاليًا؛ التحميل المباشر هو الطريق الرسمي الوحيد الآن.')
    return body


def add_heading_ids(body):
    """Give every h2 a stable deep-link id + anchor; return (body, toc)."""
    toc, n = [], [0]

    def repl(m):
        attrs, inner = m.group(1), m.group(2)
        text = plain_text(inner)
        if not text:
            return m.group(0)
        idm = re.search(r'id="([^"]+)"', attrs)
        if idm:
            hid = idm.group(1)
        else:
            n[0] += 1
            hid = f'sec-{n[0]}'
            attrs += f' id="{hid}"'
        toc.append((hid, text))
        anchor = (f' <a class="anchor" href="#{hid}" aria-label="رابط مباشر إلى: '
                  f'{html.escape(text)}">#</a>')
        return f'<h2{attrs}>{inner}{anchor}</h2>'

    return re.sub(r'<h2([^>]*)>(.*?)</h2>', repl, body, flags=re.S), toc


def toc_html(toc):
    if len(toc) < 3:
        return ''
    items = ''.join(f'<li><a href="#{i}">{html.escape(t)}</a></li>' for i, t in toc)
    return (f'<nav class="toc" aria-label="فهرس الصفحة"><p class="toc-title">في هذه الصفحة</p>'
            f'<ol>{items}</ol></nav>')


CSS_BASE = r"""
@font-face{font-family:'Noto Naskh Arabic';src:url(fonts/NotoNaskhArabic-Regular.woff2) format('woff2');font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:'Noto Kufi Arabic';src:url(fonts/NotoKufiArabic-Bold.woff2) format('woff2');font-weight:700;font-style:normal;font-display:swap}
:root{--bg:#f7f1e3;--surface:#fffdf7;--ink:#14232e;--muted:#43534a;--emerald:#0b6e5d;--deep:#0f2b3d;
--copper:#9a742f;--line-strong:#7d5a14;--wash:#efe3c8;--focus:#7d5a14;--read:720px;color-scheme:light dark}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#000;--surface:#0d1512;--ink:#f5f0e6;
--muted:#c9c2b2;--emerald:#3ec9a7;--deep:#071a24;--copper:#c19a5b;--line-strong:#c19a5b;--wash:#17130c;--focus:#e9c979}}
:root[data-theme=dark]{--bg:#000;--surface:#0d1512;--ink:#f5f0e6;--muted:#c9c2b2;--emerald:#3ec9a7;
--deep:#071a24;--copper:#c19a5b;--line-strong:#c19a5b;--wash:#17130c;--focus:#e9c979;color-scheme:dark}
:root[data-theme=light]{color-scheme:light}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);
font-family:'Noto Naskh Arabic','Segoe UI',Tahoma,Arial,sans-serif;line-height:1.9;font-size:1.06rem}
h1,h2,h3,.brand-name,.toc-title,.chip,.cta,.filter-btn{font-family:'Noto Kufi Arabic','Noto Naskh Arabic',Tahoma,sans-serif}
a{color:var(--emerald)}img{max-width:100%;height:auto}
:focus-visible{outline:3px solid var(--focus);outline-offset:2px;border-radius:4px}
header.site :focus-visible,nav.mainnav :focus-visible,.hero :focus-visible,footer.site :focus-visible{outline:3px solid #e9c979;box-shadow:0 0 0 6px #0f2b3d}
html{scroll-padding-top:150px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip{position:absolute;inset-inline-start:-999px;z-index:99;background:var(--surface);padding:.5rem 1rem}
.skip:focus{inset-inline-start:1rem;top:1rem}
.wrap{max-width:1100px;margin:auto;padding:0 1rem}
/* Sticky header: meem identity + site search + theme, always reachable. */
header.site{position:sticky;top:0;z-index:50;background:linear-gradient(135deg,#0b4f43,#0f2b3d);
color:#f5f0e6;border-bottom:3px solid var(--copper);box-shadow:0 2px 14px rgba(0,0,0,.25)}
.bar{display:flex;align-items:center;gap:.8rem;padding:.45rem 1rem;max-width:1100px;margin:auto}
.brand{display:flex;align-items:center;gap:.6rem;text-decoration:none;color:#f5f0e6;flex:none}
.brand img{width:46px;height:46px;object-fit:contain;border-radius:10px}
.brand-name{font-size:1.22rem;font-weight:700;line-height:1.35;display:block}
.brand-sub{font-size:.78rem;color:#e9ddc0;line-height:1.4;display:block}
form.site-search{flex:1;display:flex;gap:.4rem;position:relative;min-width:0}
form.site-search input{flex:1;min-width:0;min-height:46px;padding:.5rem .9rem;border:2px solid var(--copper);
border-radius:999px;font:inherit;background:#fffdf7;color:#14232e}
form.site-search button,.theme-btn{min-height:46px;border-radius:999px;padding:.45rem 1rem;cursor:pointer;
font:inherit;font-weight:700;background:#b08a3c;color:#1c1405;border:2px solid #b08a3c;flex:none}
.theme-btn{background:transparent;color:#f5f0e6;border-color:var(--copper)}
.search-results{position:absolute;top:calc(100% + .45rem);inset-inline:0;background:var(--surface);color:var(--ink);
border:2px solid var(--line-strong);border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.3);
max-height:min(70vh,520px);overflow:auto;padding:.4rem;z-index:60}
.search-results[hidden]{display:none}
.search-results a{display:block;padding:.55rem .7rem;border-radius:10px;text-decoration:none;color:var(--ink);min-height:44px}
.search-results a:hover,.search-results a:focus-visible{background:var(--wash)}
.search-results .r-title{font-weight:700;color:var(--emerald);display:block;line-height:1.6}
.search-results .r-snip{font-size:.92rem;color:var(--muted);display:block;line-height:1.7}
.search-results .r-none{padding:.7rem;color:var(--muted)}
nav.mainnav{background:var(--deep)}
nav.mainnav .wrap{display:flex;gap:.35rem;overflow-x:auto;padding-top:.35rem;padding-bottom:.35rem;scrollbar-width:thin}
nav.mainnav a{color:#f5f0e6;text-decoration:none;border:1.5px solid #c9a86a;border-radius:999px;
padding:.3rem .85rem;min-height:44px;display:inline-flex;align-items:center;white-space:nowrap}
nav.mainnav a:hover{background:#ffffff26}
nav.mainnav a[aria-current=page]{background:#b08a3c;color:#1c1405;font-weight:700}
main{padding:1.4rem 0 3rem}
article{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:18px;padding:1.4rem}
article.page{max-width:960px;margin:auto}
article.lesson{max-width:calc(var(--read) + 3rem);margin:auto}
h1.page{line-height:1.55;margin:.2rem 0 .6rem;font-size:1.75rem}
h2[id],section[id]{scroll-margin-top:132px}
h2:target{background:var(--wash);border-radius:8px}
.anchor{opacity:0;text-decoration:none;margin-inline-start:.35rem;font-size:.85em}
h2:hover .anchor,h2:focus-within .anchor,.anchor:focus-visible{opacity:1}
.crumb{color:var(--muted);font-size:.95rem;margin:0 0 .4rem}
.crumb ol{list-style:none;display:flex;flex-wrap:wrap;gap:.35rem;padding:0;margin:0}
.crumb li+li::before{content:'←';margin-inline-end:.35rem}
.meta{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;color:var(--muted);font-size:.95rem;margin:.4rem 0 1rem}
.chip{display:inline-flex;align-items:center;min-height:32px;padding:.1rem .7rem;border-radius:999px;
border:1.5px solid var(--accent,var(--line-strong));color:var(--accent,var(--line-strong));font-weight:700;font-size:.88rem}
.toc{border:1.5px solid var(--line-strong);border-radius:14px;padding:.8rem 1.1rem;margin:1rem 0;background:var(--wash)}
.toc-title{margin:0 0 .3rem;font-weight:700}
.toc ol{margin:0;padding-inline-start:1.3rem}.toc a{display:inline-flex;align-items:center;padding:.18rem 0;min-height:44px}
.progress{position:fixed;top:0;inset-inline-start:0;height:4px;width:0;background:#b08a3c;z-index:70}
/* Hero + featured */
.hero{display:grid;grid-template-columns:auto 1fr;gap:1.4rem;align-items:center;background:linear-gradient(135deg,#0b4f43,#0f2b3d);
color:#f5f0e6;border:2px solid var(--copper);border-radius:20px;padding:1.6rem;margin-bottom:1.4rem}
.hero img{width:150px;height:150px;object-fit:contain}
.hero h1{margin:.1rem 0 .4rem;font-size:2rem;line-height:1.5;color:#f5f0e6}
.hero p{margin:.3rem 0;color:#f0e7d2;max-width:62ch}
.hero .kicker{color:#e9c979;font-weight:700}
.stats{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;padding:0;margin:.9rem 0}
.stats li{background:#fffdf7;color:#14232e;border-radius:999px;padding:.25rem .9rem;font-weight:700}
.cta-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem}
.cta{display:inline-flex;align-items:center;min-height:52px;background:#b08a3c;color:#1c1405!important;font-weight:700;
border:2px solid #b08a3c;border-radius:12px;padding:.6rem 1.3rem;text-decoration:none}
.cta.ghost{background:transparent;color:#f5f0e6!important;border-color:#e9c979}
.cta.dark-ghost{background:transparent;color:var(--emerald)!important;border-color:var(--line-strong)}
.section-title{margin:1.8rem 0 .6rem;font-size:1.45rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:1rem;margin:1rem 0}
.card{position:relative;background:var(--surface);border:1.5px solid var(--line-strong);
border-top:5px solid var(--accent,var(--copper));border-radius:14px;padding:1rem}
.card h3{margin:.35rem 0;line-height:1.65}.card p{margin:.3rem 0}
.card h3 a{color:var(--ink);text-decoration:none}
.card h3 a::after{content:'';position:absolute;inset:0;border-radius:14px}
.card:hover{box-shadow:0 8px 22px rgba(15,43,61,.18)}
.card:focus-within{outline:3px solid var(--focus);outline-offset:3px}
.card h3 a:focus-visible{outline:none}
.card .desc{color:var(--muted)}
.filters{display:flex;flex-wrap:wrap;gap:.45rem;margin:.8rem 0}
.filter-btn{min-height:46px;padding:.4rem 1rem;border-radius:999px;cursor:pointer;font:inherit;font-weight:700;
background:var(--surface);color:var(--ink);border:2px solid var(--accent,var(--line-strong))}
.filter-btn[aria-pressed=true]{background:var(--accent,#0b6e5d);color:#fff}
:root[data-theme=dark] .filter-btn[aria-pressed=true]{color:#0d1512}
:root[data-theme=dark] .card,:root[data-theme=dark] .chip,:root[data-theme=dark] .filter-btn{--accent:var(--accent-dark,var(--copper))}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .card,:root:not([data-theme=light]) .chip,
:root:not([data-theme=light]) .filter-btn{--accent:var(--accent-dark,var(--copper))}}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .filter-btn[aria-pressed=true]{color:#0d1512}}
.search{width:100%;padding:.8rem 1rem;border:2px solid var(--line-strong);border-radius:12px;font:inherit;
background:var(--surface);color:var(--ink);min-height:52px}
.count{color:var(--muted);margin:.4rem 0}
.empty{border:1.5px dashed var(--line-strong);border-radius:14px;padding:1.2rem;text-align:center}
[hidden]{display:none!important}
.prevnext{display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.6rem}
.prevnext a{flex:1 1 240px;border:1.5px solid var(--line-strong);border-radius:12px;padding:.8rem 1rem;
text-decoration:none;background:var(--wash);min-height:52px;color:var(--ink)}
.prevnext a:hover{text-decoration:underline}
.prevnext .dir{display:block;font-size:.88rem;color:var(--muted);font-weight:700}
.share-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:1.2rem 0 0}
.share-row button{min-height:46px;padding:.45rem 1.1rem;border-radius:999px;cursor:pointer;font:inherit;font-weight:700;
background:var(--surface);color:var(--emerald);border:2px solid var(--line-strong)}
footer.site{background:var(--deep);color:#e9ddc0;padding:2rem 0;margin-top:2rem;border-top:3px solid var(--copper)}
footer.site a{color:#e9ddc0;display:inline-block;padding:.45rem .2rem;min-height:44px}
article a{text-decoration:underline;text-underline-offset:3px}
article .card a,article .cta{text-decoration:none}
article table{display:block;overflow-x:auto;border-collapse:collapse;max-width:100%}
article th,article td{border:1px solid var(--line-strong);padding:.45rem .7rem}
summary{cursor:pointer;min-height:44px;display:flex;align-items:center}summary::after{content:'▾';margin-inline-start:.4rem}
details[open]>summary::after{content:'▴'}
.mw-form label{display:block;font-weight:700;margin:.8rem 0 .25rem}
.mw-form input,.mw-form select,.mw-form textarea{width:100%;min-height:48px;padding:.6rem .8rem;font:inherit;
border:2px solid var(--line-strong);border-radius:10px;background:var(--surface);color:var(--ink)}
.mw-form textarea{min-height:110px}
@media(max-width:640px){.brand-sub{display:none}.brand img{width:40px;height:40px}.brand-name{font-size:1.05rem}
form.site-search button{display:none}.theme-btn{padding:.4rem .7rem}
.hero{grid-template-columns:1fr;text-align:center;justify-items:center;padding:1.2rem}
.hero h1{font-size:1.55rem}.hero img{width:110px;height:110px}article{padding:1rem}
h1.page{font-size:1.4rem}h2[id],section[id]{scroll-margin-top:118px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media(forced-colors:active){.card,article,nav.mainnav a,.filter-btn,.chip,.toc{border:1.5px solid ButtonText}
.cta,form.site-search button{forced-color-adjust:none}}
@media print{header.site,nav.mainnav,footer.site,.filters,.search,.toc,.prevnext,.share-row,.progress,.anchor{display:none!important}
body{background:#fff;color:#000}article,.card{border:0;box-shadow:none}a{color:#000}}
"""

# Card styles come from the sources themselves (deduplicated), so the shared
# stylesheet carries exactly what the cards were authored with.
_card_styles, _seen = [], set()
for _f in sorted(SRC.rglob('*.html')):
    for _s in re.findall(r'<style>(.*?)</style>', _f.read_text(encoding='utf-8', errors='ignore'), re.S):
        _k = hashlib.md5(re.sub(r'\s+', ' ', _s).encode()).hexdigest()
        if _k not in _seen:
            _seen.add(_k)
            _card_styles.append(_s.strip())

CSS_OVERRIDES = r"""
/* Shared-sheet overrides: borders >=3:1, forced theme wins in both directions. */
.mw-card,.pf-card,.os-card,.mw-q,.ds-card{border:1.5px solid var(--line-strong)!important}
.mw-card:focus-within,.pf-card:focus-within,.os-card:focus-within{outline:3px solid var(--focus);outline-offset:3px}
:root[data-theme=dark] .mw-card,:root[data-theme=dark] .pf-card,:root[data-theme=dark] .os-card,
:root[data-theme=dark] .mw-q,:root[data-theme=dark] .mw-form{background:#101a16!important;color:#f5f0e6!important}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .mw-card,
:root:not([data-theme=light]) .pf-card,:root:not([data-theme=light]) .os-card{background:#101a16!important;color:#f5f0e6!important}}
:root[data-theme=dark] .mw-wrap,:root[data-theme=dark] .pf-wrap,:root[data-theme=dark] .os-wrap{color:#f5f0e6!important}
:root[data-theme=dark] .mw-card *:not(.mw-btn):not(.mw-badge):not(.mw-ic),
:root[data-theme=dark] .pf-card *:not(.pf-btn),:root[data-theme=dark] .os-card *:not(.os-btn){color:#f5f0e6!important}
:root[data-theme=dark] .mw-note{background:#2e2a14!important;color:#f3e5b8!important}
:root[data-theme=dark] .mw-trap{background:#331a17!important;color:#f5d5d0!important}
:root[data-theme=dark] .mw-badge{background:#123a2e!important;color:#bfe8d8!important}
:root[data-theme=dark] .mw-btn-ghost{background:#101a16!important;color:#7fe3c3!important}
:root[data-theme=light] .mw-wrap,:root[data-theme=light] .pf-wrap,:root[data-theme=light] .os-wrap{color:#14232e!important}
:root[data-theme=light] .mw-card,:root[data-theme=light] .pf-card,:root[data-theme=light] .os-card,
:root[data-theme=light] .mw-q,:root[data-theme=light] .mw-form{background:#fff!important;color:#14232e!important}
:root[data-theme=light] .mw-card *:not(.mw-btn):not(.mw-badge):not(.mw-ic),
:root[data-theme=light] .pf-card *:not(.pf-btn),:root[data-theme=light] .os-card *:not(.os-btn){color:#14232e!important}
:root[data-theme=light] .mw-note{background:#fdf6dd!important;color:#14232e!important}
:root[data-theme=light] .mw-trap{background:#fef3f2!important;color:#14232e!important}

/* Phone repair 2026-12-29: no overlapping gold buttons, calm nav, no empty cards */
@media(max-width:640px){
 .cta-row,.mw-actions,.pf-actions,.os-actions,.ds-actions{display:grid!important;grid-template-columns:1fr!important;gap:.65rem!important;width:100%}
 .cta,.mw-btn,.pf-btn,.os-btn,.ds-btn{width:100%!important;max-width:100%!important;justify-content:center!important;white-space:normal!important;text-align:center}
 nav.mainnav .wrap{flex-wrap:nowrap!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-inline:1rem}
 nav.mainnav a{flex:0 0 auto!important;white-space:nowrap!important}
 .grid{grid-template-columns:1fr!important}
 .card:empty,.mw-card:empty,.pf-card:empty,.os-card:empty{display:none!important}
 .hero{overflow:hidden}.hero>*{min-width:0;max-width:100%}
 header.site .bar{flex-wrap:wrap}form.site-search{order:3;flex:1 1 100%}form.site-search button{display:inline-flex;align-items:center}
}
"""
CSS = CSS_BASE + '\n/* --- card styles from sources --- */\n' + '\n'.join(_card_styles) + CSS_OVERRIDES

JS = r"""
(function(){
'use strict';
function norm(x){return (x||'').replace(/[ً-ٰٟـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه')
.replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).toLowerCase();}
function terms(q){return norm(q).split(/\s+/).filter(Boolean);}
function matches(hay,q){var t=terms(q);if(!t.length)return true;var h=norm(hay);
return t.every(function(w){return h.indexOf(w)>-1;});}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
/* Theme: auto / light / dark, remembered. */
var k='mw-theme',b=document.getElementById('themeBtn'),order=['auto','light','dark'],
names={auto:'تلقائي',light:'نهاري',dark:'ليلي'};
function apply(v){if(v==='auto')document.documentElement.removeAttribute('data-theme');
else document.documentElement.setAttribute('data-theme',v);
if(b){b.textContent='الوضع: '+names[v];b.setAttribute('aria-label','الوضع: '+names[v]+'، انقر للتبديل');}
var dark=v==='dark'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',dark?'#000000':'#0b4f43');}
var cur='auto';try{cur=localStorage.getItem(k)||'auto';}catch(e){}
if(order.indexOf(cur)<0)cur='auto';apply(cur);
if(b)b.addEventListener('click',function(){cur=order[(order.indexOf(cur)+1)%3];
try{localStorage.setItem(k,cur);}catch(e){}apply(cur);});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(cur==='auto')apply('auto');});
/* Full-text index, fetched once on first use. */
var indexPromise=null;
function loadIndex(url){if(!indexPromise){indexPromise=fetch(url).then(function(r){
if(!r.ok)throw new Error(r.status);return r.json();}).catch(function(){indexPromise=null;return null;});}
return indexPromise;}
/* Sticky-header search: multi-term, over titles and body text. */
var form=document.getElementById('siteSearch');
if(form){var input=form.querySelector('input[name=q]'),box=document.getElementById('searchResults'),
root=form.getAttribute('data-root')||'',indexUrl=form.getAttribute('data-index');
function closeBox(){box.hidden=true;input.setAttribute('aria-expanded','false');}
function snippet(text,q){var t=terms(q),h=norm(text),pos=-1;
for(var i=0;i<t.length;i++){pos=h.indexOf(t[i]);if(pos>-1)break;}
if(pos<0)return text.slice(0,140)+'…';
var start=Math.max(0,pos-55);return (start?'…':'')+text.slice(start,pos+95)+'…';}
function render(q,data){var t=terms(q);if(!t.length||!data){closeBox();return;}
var hits=data.filter(function(e){return matches(e.t+' '+e.h+' '+e.x,q);});
hits.sort(function(a,b2){var sa=terms(q).filter(function(w){return norm(a.t).indexOf(w)>-1;}).length,
sb=terms(q).filter(function(w){return norm(b2.t).indexOf(w)>-1;}).length;return sb-sa;});
box.innerHTML=hits.length?hits.slice(0,8).map(function(e){
return '<a href="'+root+e.u+'"><span class="r-title">'+esc(e.t)+'</span>'+
'<span class="r-snip">'+esc(e.h)+' — '+esc(snippet(e.x,q))+'</span></a>';}).join('')
:'<p class="r-none">لا نتيجة تطابق كل كلمات بحثك؛ جرّب كلمات أقل.</p>';
box.hidden=false;input.setAttribute('aria-expanded','true');}
input.addEventListener('input',function(){var q=input.value.trim();
if(terms(q).join('').length<2){closeBox();return;}
loadIndex(indexUrl).then(function(d){if(input.value.trim()===q)render(q,d);});});
input.addEventListener('keydown',function(ev){
if(ev.key==='Escape'){closeBox();}
if(ev.key==='ArrowDown'&&!box.hidden){var f=box.querySelector('a');if(f){ev.preventDefault();f.focus();}}});
box.addEventListener('keydown',function(ev){if(ev.key==='Escape'){closeBox();input.focus();}});
document.addEventListener('click',function(ev){if(!form.contains(ev.target))closeBox();});}
/* Lesson lists (home grouped + hub pages): section filter + multi-term body search. */
var listRoot=document.querySelector('[data-lesson-list]');
if(listRoot){var cards=[].slice.call(listRoot.querySelectorAll('.card[data-slug]')),
groups=[].slice.call(listRoot.querySelectorAll('[data-group]')),
qInput=document.getElementById('q'),cnt=document.getElementById('qcount'),
empty=document.getElementById('emptyState'),chips=[].slice.call(document.querySelectorAll('.filter-btn')),
state={hub:'all',q:''},bySlug=null;
function applyFilter(){var n=0;
cards.forEach(function(c){var okHub=state.hub==='all'||c.dataset.hub===state.hub;
var hay=c.dataset.title+' '+(bySlug&&bySlug[c.dataset.slug]?bySlug[c.dataset.slug]:'');
var ok=okHub&&matches(hay,state.q);c.hidden=!ok;if(ok)n++;});
groups.forEach(function(g){g.hidden=![].some.call(g.querySelectorAll('.card[data-slug]'),
function(c){return !c.hidden;});});
if(cnt)cnt.textContent=(state.q||state.hub!=='all')?
(n?('يظهر الآن '+n+' درسًا'):'لا درس يطابق المرشحات الحالية'):'';
if(empty)empty.hidden=n!==0;
chips.forEach(function(ch){ch.setAttribute('aria-pressed',ch.dataset.filter===state.hub?'true':'false');});
if(listRoot.hasAttribute('data-sync-url')){var p=new URLSearchParams();
if(state.q)p.set('q',state.q);if(state.hub!=='all')p.set('hub',state.hub);
history.replaceState(null,'',location.pathname+(p.toString()?'?'+p.toString():'')+location.hash);}}
function ensureIndex(){if(bySlug||!qInput)return Promise.resolve();
return loadIndex(qInput.getAttribute('data-index')).then(function(d){if(!d)return;
bySlug={};d.forEach(function(e){if(e.s)bySlug[e.s]=e.t+' '+e.h+' '+e.x;});});}
chips.forEach(function(ch){ch.addEventListener('click',function(){state.hub=ch.dataset.filter;applyFilter();});});
if(qInput)qInput.addEventListener('input',function(){state.q=qInput.value.trim();
ensureIndex().then(applyFilter);applyFilter();});
var clear=document.getElementById('clearFilters');
if(clear)clear.addEventListener('click',function(){state={hub:'all',q:''};
if(qInput)qInput.value='';applyFilter();if(qInput)qInput.focus();});
var params=new URLSearchParams(location.search);
if(params.get('hub'))state.hub=params.get('hub');
if(params.get('q')){state.q=params.get('q');if(qInput)qInput.value=state.q;}
if(state.q)ensureIndex().then(applyFilter);
applyFilter();}
/* Reading progress on lesson pages. */
var prog=document.querySelector('.progress');
if(prog){var tick=function(){var h=document.documentElement,
max=h.scrollHeight-h.clientHeight;prog.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';};
addEventListener('scroll',tick,{passive:true});tick();}
/* Honest action buttons from the cards. */
function feedback(btn,msg){var old=btn.textContent;btn.textContent=msg;
setTimeout(function(){btn.textContent=old;},2200);}
function copyText(v,btn,okMsg){if(navigator.clipboard&&navigator.clipboard.writeText)
navigator.clipboard.writeText(v).then(function(){feedback(btn,okMsg);},function(){feedback(btn,v);});
else feedback(btn,v);}
document.querySelectorAll('[data-copy]').forEach(function(btn){
btn.addEventListener('click',function(){copyText(btn.getAttribute('data-copy'),btn,'تم النسخ ✓');});});
document.querySelectorAll('[data-clone]').forEach(function(btn){
btn.addEventListener('click',function(){copyText(btn.getAttribute('data-clone'),btn,'نُسخ أمر الاستنساخ ✓');});});
document.querySelectorAll('[data-share]').forEach(function(btn){
btn.addEventListener('click',function(){var v=btn.getAttribute('data-share');
var art=document.querySelector('article');var clone=art?art.cloneNode(true):null;if(clone){clone.querySelectorAll('button,.lesson-tools,.prev-next,.toc,nav').forEach(function(e){e.remove();});}var text=(document.title+'\n'+v+'\n\n'+(clone?clone.innerText:''));
var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
a.download=(document.title||'درس').replace(/[\\/:*?"<>|]/g,'')+'.txt';document.body.appendChild(a);a.click();a.remove();
setTimeout(function(){URL.revokeObjectURL(a.href);},60000);feedback(btn,'نُزّل الدرس ✓');});});
document.querySelectorAll('[data-print]').forEach(function(btn){
btn.addEventListener('click',function(){window.print();});});
document.querySelectorAll('[data-expand]').forEach(function(btn){
btn.addEventListener('click',function(){var open=btn.getAttribute('data-expand')==='open';
document.querySelectorAll('details').forEach(function(d){d.open=open;});});});
/* Contact message builder (runs locally, sends nothing). */
var f=document.getElementById('mw-contact-form');
if(f){var kind=document.getElementById('mw-kind'),subject=document.getElementById('mw-subject'),
where=document.getElementById('mw-where'),bodyEl=document.getElementById('mw-body'),
preview=document.getElementById('mw-preview'),copyBtn=document.getElementById('mw-copy-msg');
var renderMsg=function(){var lines=['['+kind.value+'] '+(subject.value.trim()||'…'),''];
if(where.value.trim())lines.push('الموضع: '+where.value.trim());
lines.push('التفاصيل:',bodyEl.value.trim()||'…','',
'— أُرسلت عبر صفحة «اتصل بنا» في مدونة مُتقِن والوافي، دون أي بيانات شخصية.');
preview.value=lines.join('\n');};
f.addEventListener('input',renderMsg);f.addEventListener('change',renderMsg);renderMsg();
if(copyBtn)copyBtn.addEventListener('click',function(){
if(navigator.clipboard&&navigator.clipboard.writeText)
navigator.clipboard.writeText(preview.value).then(
function(){feedback(copyBtn,'تم النسخ ✓');},
function(){preview.focus();preview.select();feedback(copyBtn,'النص محدد، انسخه يدويًا');});
else{preview.focus();preview.select();}});}
})();
"""

CSS_V = hashlib.sha256(CSS.encode()).hexdigest()[:8]
JS_V = hashlib.sha256(JS.encode()).hexdigest()[:8]


def url_for(slug):
    return BASE if slug == 'index' else BASE + slug + '.html'


def page(title, desc, body, root='', slug='index', crumbs=None, kind='WebPage', extra_head=''):
    """crumbs: [(name, absolute-url-or-None), ...] including Home first."""
    canonical = url_for(slug)
    crumbs = crumbs or [('الرئيسية', BASE)]
    graph = [
        {"@type": "WebSite", "@id": BASE + '#website', "name": "مُتقِن والوافي", "url": BASE,
         "inLanguage": "ar-MA", "description": "مدونة مُتقِن والوافي لمباراة التعليم بالمغرب",
         "publisher": {"@type": "Person", "name": "حمزة"}},
        {"@type": kind, "@id": canonical + '#page', "url": canonical, "name": title,
         "headline": title, "description": desc, "inLanguage": "ar-MA",
         "isPartOf": {"@id": BASE + '#website'}, "mainEntityOfPage": canonical,
         "datePublished": TODAY, "dateModified": TODAY,
         "image": BASE + 'assets/og-mutqin-wafi.png',
         "author": {"@type": "Person", "name": "حمزة"},
         "publisher": {"@type": "Person", "name": "حمزة"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": name,
             **({"item": url} if url else {})} for i, (name, url) in enumerate(crumbs)]},
    ]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    full = title if 'مُتقِن والوافي' in title else title + ' — مُتقِن والوافي'
    def cur(s):
        return ' aria-current="page"' if slug == s else ''
    nav = ''.join(f'<a href="{root}hubs/{s}.html"{cur("hubs/" + s)}>{n}</a>' for s, n, *_ in HUBS)
    noindex = '<meta name="robots" content="noindex">\n' if slug == '404' else ''
    canon = '' if slug == '404' else f'<link rel="canonical" href="{canonical}">\n'
    return f"""<!DOCTYPE html><html lang="ar-MA" dir="rtl"><head><meta charset="utf-8">
<script>try{{var t=localStorage.getItem('mw-theme');if(t&&t!=='auto')document.documentElement.setAttribute('data-theme',t);}}catch(e){{}}</script>
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(full)}</title>
<meta name="description" content="{html.escape(desc)}">
{canon}{noindex}<meta property="og:type" content="{'website' if slug == 'index' else 'article'}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}"><meta property="og:url" content="{canonical}">
<meta property="og:locale" content="ar_MA"><meta property="og:site_name" content="مُتقِن والوافي">
<meta property="og:image" content="{BASE}assets/og-mutqin-wafi.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="شعار مُتقِن والوافي: ميم مغربي أصيل داخل خاتم ثماني ذهبي على زمردي">
<meta property="article:published_time" content="{TODAY}">
<meta property="article:modified_time" content="{TODAY}">
<meta name="color-scheme" content="light dark">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b4f43">
<link rel="icon" type="image/png" sizes="32x32" href="{root}assets/favicon-32.png">
<link rel="apple-touch-icon" href="{root}assets/favicon-180.png">
<link rel="manifest" href="{root}site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="دروس مُتقِن والوافي" href="{root}feed.xml">
<link rel="preload" href="{root}assets/fonts/NotoNaskhArabic-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{root}assets/blog.css?v={CSS_V}">
{extra_head}<script type="application/ld+json">{ld}</script>
</head><body><a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<header class="site"><div class="bar">
<a class="brand" href="{root}index.html"><img src="{root}assets/logo-144.png" width="46" height="46" alt="">
<span><span class="brand-name">مُتقِن والوافي</span><span class="brand-sub">لمباراة التعليم بالمغرب — مشروع مستقل</span></span></a>
<form class="site-search" id="siteSearch" role="search" action="{root}index.html" method="get"
 data-root="{root}" data-index="{root}assets/search-index.json">
<label class="sr" for="site-q">ابحث في الدروس ونصوصها</label>
<input id="site-q" name="q" type="search" placeholder="ابحث في الدروس ونصوصها…" autocomplete="off"
 aria-expanded="false" aria-controls="searchResults">
<button type="submit">بحث</button>
<div class="search-results" id="searchResults" hidden></div></form>
<button class="theme-btn" id="themeBtn" type="button">الوضع: تلقائي</button>
</div></header>
<nav class="mainnav" aria-label="التنقل الرئيسي"><div class="wrap">
<a href="{root}index.html"{cur('index')}>الرئيسية</a>{nav}
<a href="{root}mubarat-education-morocco.html"{cur('mubarat-education-morocco')}>دليل المباراة</a>
<a href="{root}platforms-download.html"{cur('platforms-download')}>التحميل</a>
<a href="{root}../web/">نسخة الويب</a>
<a href="{root}open-source.html"{cur('open-source')}>مفتوحة المصدر</a>
</div></nav>
<main id="main" class="wrap" tabindex="-1">{body}</main>
<footer class="site"><div class="wrap">
<p><strong>مُتقِن والوافي</strong> — دروس وتدريب لمباراة التعليم، وكتاب الوافي. مشروع مستقل لا يمثل جهة حكومية.</p>
<p><a href="{root}about.html">من نحن</a> · <a href="{root}contact.html">اتصل بنا</a> ·
<a href="{root}privacy.html">سياسة الخصوصية</a> · <a href="{root}terms.html">سياسات الاستخدام</a> ·
<a href="{root}disclaimer-official-sources.html">المصادر الرسمية</a> ·
<a href="{DOCX_URL}" download>{DOCX_LABEL}</a></p>
<p class="mutqin-channels">قنوات مُتقِن والوافي: <a href="https://www.youtube.com/@MutqinAlWafi" rel="noopener">يوتيوب @MutqinAlWafi</a> · <a href="https://whatsapp.com/channel/0029VbEkuuv4tRrxReTEiR3M" rel="noopener">قناة واتساب</a></p><p class="mutqin-version">مُتقِن لمباراة التعليم — الإصدار <bdi>1.0.0.0.8</bdi></p>
<p>المصدر الرسمي هو المرجع دائمًا عند أي تعارض. آخر تحديث:
<time datetime="{TODAY}">{TODAY}</time>.</p></div></footer>
<script src="{root}assets/blog.js?v={JS_V}" defer></script></body></html>"""


def crumb_html(crumbs, root):
    items = []
    for name, url in crumbs:
        if url:
            rel = url.replace(BASE, root) if url.startswith(BASE) else url
            items.append(f'<li><a href="{rel}">{html.escape(name)}</a></li>')
        else:
            items.append(f'<li aria-current="page">{html.escape(name)}</li>')
    return f'<nav class="crumb" aria-label="مسار التنقل"><ol>{"".join(items)}</ol></nav>'


def write(rel, content):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding='utf-8')
    return rel


def accent_style(hub):
    for s, n, d, light, dark in HUBS:
        if s == hub:
            return f'--accent:{light};--accent-dark:{dark}'
    return ''


# --- shared assets: CSS, JS, local Noto fonts (copied, web/ untouched) ---
write('assets/blog.css', CSS)
write('assets/blog.js', JS)
fonts_src = ROOT / 'web' / 'fonts'
fonts_out = OUT / 'assets' / 'fonts'
fonts_out.mkdir(parents=True, exist_ok=True)
for name in ('NotoNaskhArabic-Regular.woff2', 'NotoKufiArabic-Bold.woff2', 'OFL.txt'):
    src = fonts_src / name
    if src.exists():
        shutil.copyfile(src, fonts_out / name)

urls = ['index.html']
search_index = []
lessons, raw = [], {}
for f in sorted((SRC / 'lessons').glob('*.html')):
    t = f.read_text(encoding='utf-8', errors='ignore')
    title, desc, slug = meta(t, f.stem)
    slug = slug or f.stem
    lessons.append((slug, title, desc))
    raw[slug] = t


def lesson_card(slug, title, desc, root):
    hub = hub_of(slug)
    num = re.search(r'-(\d+)-', slug)
    chip = f'<span class="chip" style="{accent_style(hub)}">{HUB_NAME.get(hub, "")}</span>' if hub else ''
    return (f'<article class="card" data-slug="{slug}" data-hub="{hub or ""}" '
            f'style="{accent_style(hub)}" data-title="{html.escape(title + " " + desc)}">'
            f'{chip}<h3><a href="{root}lessons/{slug}.html">{html.escape(title)}</a></h3>'
            f'<p class="desc">{html.escape(desc)}</p></article>')


# --- lesson pages: 720px reading column, TOC, prev/next, deep links ---
for slug, title, desc in lessons:
    hub = hub_of(slug)
    sib = [l for l in lessons if hub_of(l[0]) == hub]
    j = sib.index((slug, title, desc))
    body_src = clean(raw[slug], '../', title)
    body_src, toc = add_heading_ids(body_src)
    words = len(plain_text(body_src).split())
    minutes = max(1, round(words / 170))
    crumbs = [('الرئيسية', BASE), (HUB_NAME.get(hub, 'الدروس'), BASE + f'hubs/{hub}.html'), (title, None)]
    pn, extra = '', ''
    if j > 0:
        pn += (f'<a rel="prev" href="{sib[j-1][0]}.html"><span class="dir">→ الدرس السابق في '
               f'{HUB_NAME.get(hub, "")}</span>{html.escape(sib[j-1][1])}</a>')
        extra += f'<link rel="prev" href="{sib[j-1][0]}.html">\n'
    if j < len(sib) - 1:
        pn += (f'<a rel="next" href="{sib[j+1][0]}.html"><span class="dir">الدرس التالي في '
               f'{HUB_NAME.get(hub, "")} ←</span>{html.escape(sib[j+1][1])}</a>')
        extra += f'<link rel="next" href="{sib[j+1][0]}.html">\n'
    canon = url_for('lessons/' + slug)
    body = (f'<div class="progress" aria-hidden="true"></div><article class="lesson">'
            + crumb_html(crumbs, '../')
            + f'<h1 class="page">{html.escape(title)}</h1>'
            + f'<p class="meta"><span class="chip" style="{accent_style(hub)}">{HUB_NAME.get(hub, "")}</span>'
            + f'<span>الدرس {j + 1} من {len(sib)} في القسم</span>'
            + f'<span>قراءة نحو {minutes} دقائق</span>'
            + f'<span>نُشر وحُدّث: <time datetime="{TODAY}">{TODAY}</time></span></p>'
            + toc_html(toc) + body_src
            + f'<div class="share-row"><button type="button" data-copy="{canon}">نسخ رابط الدرس</button>'
            + f'<button type="button" data-share="{canon}">تنزيل الدرس</button>'
            + f'<button type="button" data-print>طباعة الدرس</button></div>'
            + f'<nav class="prevnext" aria-label="التنقل بين دروس القسم">{pn}</nav></article>')
    urls.append(write(f'lessons/{slug}.html',
                      page(title, desc, body, '../', 'lessons/' + slug, crumbs,
                           kind='LearningResource', extra_head=extra)))
    search_index.append({"t": title, "u": f'lessons/{slug}.html', "s": slug,
                         "h": HUB_NAME.get(hub, ''), "x": plain_text(body_src)})

# --- the 8 standing pages ---
for fn, slug, fallback, fdesc in PAGES:
    f = SRC / fn
    if not f.exists():
        continue
    t = f.read_text(encoding='utf-8', errors='ignore')
    title, _, _ = meta(t, fallback)
    if 'العنوان:' not in t:
        title = fallback
    body_src, toc = add_heading_ids(clean(t, '', title))
    crumbs = [('الرئيسية', BASE), (title, None)]
    download_box = ''
    if slug == 'platforms-download':
        download_box = (f'<div class="cta-row"><a class="cta" href="{DOCX_URL}" download>{DOCX_LABEL}</a>'
                        f'<a class="cta dark-ghost" href="../web/">افتح نسخة الويب</a></div>'
                        f'<p class="count">أزرار التنزيل أدناه تنزّل الملف مباشرة وتسمّي صيغته وإصداره؛ '
                        f'حجم كتاب الوافي مذكور على زره كما هو في المستودع.</p>')
    body = ('<article class="page">' + crumb_html(crumbs, '')
            + f'<h1 class="page">{html.escape(title)}</h1>'
            + f'<p class="meta"><span>آخر تحديث: <time datetime="{TODAY}">{TODAY}</time></span></p>'
            + download_box + toc_html(toc) + body_src + '</article>')
    urls.append(write(slug + '.html', page(title, fdesc, body, '', slug, crumbs)))
    search_index.append({"t": title, "u": slug + '.html', "s": slug, "h": 'صفحات المدونة',
                         "x": plain_text(body_src)})

# --- section hubs ---
for slug, name, hdesc, light, dark in HUBS:
    f = SRC / 'hubs' / (slug + '.html')
    t = f.read_text(encoding='utf-8', errors='ignore') if f.exists() else ''
    rel = [l for l in lessons if hub_of(l[0]) == slug]
    body_src, toc = add_heading_ids(clean(t, '../', f'قسم {name} — مُتقِن والوافي'))
    cards = ''.join(lesson_card(s, ti, d, '../') for s, ti, d in rel)
    crumbs = [('الرئيسية', BASE), (f'قسم {name}', None)]
    body = ('<article class="page">' + crumb_html(crumbs, '../')
            + f'<h1 class="page">{name} لمباراة التعليم بالمغرب</h1><p>{html.escape(hdesc)}</p>'
            + f'<p class="meta"><span class="chip" style="--accent:{light};--accent-dark:{dark}">{len(rel)} درسًا</span>'
            + f'<span>آخر تحديث: <time datetime="{TODAY}">{TODAY}</time></span></p>'
            + toc_html(toc) + body_src
            + f'<h2 class="section-title" id="lessons">دروس القسم ({len(rel)})</h2>'
            + '<div data-lesson-list><label for="q">ابحث في دروس القسم ونصوصها</label>'
            + '<input class="search" id="q" type="search" placeholder="كلمة أو أكثر من متن الدرس…" '
            + 'autocomplete="off" data-index="../assets/search-index.json">'
            + '<p class="count" id="qcount" role="status" aria-live="polite"></p>'
            + f'<div class="grid">{cards}</div>'
            + '<div class="empty" id="emptyState" hidden><p>لا درس يطابق بحثك.</p>'
            + '<button type="button" class="filter-btn" id="clearFilters">مسح البحث</button></div></div>'
            + '</article>')
    urls.append(write(f'hubs/{slug}.html',
                      page(f'{name} لمباراة التعليم بالمغرب', f'دروس {name} لمباراة التعليم بالمغرب تخصص الاجتماعيات في مدونة مُتقِن والوافي: {hdesc}',
                           body, '../', 'hubs/' + slug, crumbs, kind='CollectionPage')))
    search_index.append({"t": f'قسم {name}', "u": f'hubs/{slug}.html', "s": 'hub-' + slug,
                         "h": name, "x": plain_text(body_src) + ' ' + ' '.join(ti for _, ti, _ in rel)})


# --- SEO guide landing page: head term "مباراة التعليم بالمغرب" ---
_guide_faq = [
    ("ما تخصص مُتقِن والوافي في مباراة التعليم؟",
     "الاجتماعيات: التاريخ والمواطنة والجغرافيا وديداكتيكها، مع علوم التربية والمقابلة الشفوية، في 52 درسًا ونحو 1566 سؤالًا مصححًا وكتاب الوافي."),
    ("هل مُتقِن تابع لوزارة التربية الوطنية؟",
     "لا. مُتقِن والوافي مشروع مستقل لا يمثل وزارة التربية الوطنية ولا أي جهة حكومية، والمصدر الرسمي هو المرجع دائمًا عند أي تعارض."),
    ("هل الدروس والتدريب مجانيان؟",
     "نعم، الدروس ونسخة الويب وكتاب الوافي متاحة مجانًا ومفتوحة المصدر، دون اشتراك أو دورة مدفوعة."),
    ("من أين أبدأ التحضير لمباراة التعليم؟",
     "ابدأ بدليل المباراة ثم أول درس في كل قسم من الأقسام الخمسة، ودرّب نفسك بأسئلة نسخة الويب المصححة، وحاكِ المقابلة الشفوية قبل موعدها."),
]
_guide_ld = json.dumps({"@context": "https://schema.org", "@type": "FAQPage",
    "mainEntity": [{"@type": "Question", "name": q,
                    "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in _guide_faq]},
    ensure_ascii=False)
_guide_hubs = ''.join(
    f'<li><a href="hubs/{slug}.html">{name} لمباراة التعليم بالمغرب</a> — {html.escape(hdesc)}</li>'
    for slug, name, hdesc, *_ in HUBS)
_guide_body = ('<article class="page">'
    + crumb_html([('الرئيسية', BASE), ('دليل مباراة التعليم بالمغرب', None)], '')
    + '<h1 class="page">دليل مباراة التعليم بالمغرب: الاجتماعيات وعلوم التربية والشفوي</h1>'
    + f'<p class="meta"><span>آخر تحديث: <time datetime="{TODAY}">{TODAY}</time></span></p>'
    + '<p>مُتقِن والوافي مشروع مستقل مجاني مفتوح المصدر للتحضير لمباراة التعليم بالمغرب '
      'تخصص الاجتماعيات: 52 درسًا في التاريخ والمواطنة والجغرافيا وديداكتيكها وعلوم التربية '
      'والمقابلة الشفوية، ونحو 1566 سؤالًا مصححًا وخرائط تفاعلية ومحاكاة شفوية في '
      '<a href="../web/">نسخة الويب</a>، وكتاب الوافي قابلًا للتنزيل.</p>'
    + '<h2 class="section-title">أقسام التحضير الخمسة</h2><ul>' + _guide_hubs + '</ul>'
    + '<h2 class="section-title">كيف تتحضر بفعالية؟</h2>'
      '<p>اقرأ درسًا من كل قسم بالتناوب، ثم درّب نفسك فورًا بأسئلة القسم نفسه في نسخة الويب '
      'حتى تثبت المعلومة، وراجع أخطاءك من كتاب الوافي، وخصّص للمقابلة الشفوية محاكاة أسبوعية '
      'بوضعيات حقيقية. الأقسام مستقلة تمامًا فلا يختلط التاريخ بالمواطنة ولا الجغرافيا بعلوم التربية.</p>'
    + '<h2 class="section-title">المصادر الرسمية أولًا</h2>'
      '<p>إعلانات مباراة التعليم وشروطها ومواعيدها تصدر عن الجهات الرسمية وحدها؛ تحقق دائمًا من '
      '<a href="disclaimer-official-sources.html">صفحة المصادر الرسمية</a>، فمُتقِن لا يمثل '
      'وزارة التربية الوطنية ولا أي أكاديمية جهوية.</p>'
    + '<h2 class="section-title">أسئلة شائعة</h2>'
    + ''.join(f'<h3>{html.escape(q)}</h3><p>{html.escape(a)}</p>' for q, a in _guide_faq)
    + '<div class="cta-row"><a class="cta" href="../web/">ابدأ التدريب في نسخة الويب</a>'
      '<a class="cta ghost" href="platforms-download.html">تحميل التطبيق وكتاب الوافي</a></div>'
    + '</article>')
urls.append(write('mubarat-education-morocco.html',
    page('دليل مباراة التعليم بالمغرب: الاجتماعيات وعلوم التربية والشفوي',
         'دليل التحضير لمباراة التعليم بالمغرب تخصص الاجتماعيات: 52 درسًا في التاريخ والمواطنة والجغرافيا وعلوم التربية والشفوي، وأسئلة مصححة وكتاب الوافي مجانًا.',
         _guide_body, '', 'mubarat-education-morocco',
         [('الرئيسية', BASE), ('دليل مباراة التعليم بالمغرب', None)],
         kind='WebPage',
         extra_head=f'<script type="application/ld+json">{_guide_ld}</script>\n')))
search_index.append({"t": "دليل مباراة التعليم بالمغرب", "u": "mubarat-education-morocco.html",
                     "s": "mubarat-education-morocco", "h": "الدليل",
                     "x": "مباراة التعليم بالمغرب الاجتماعيات علوم التربية الشفوي " + ' '.join(a for _, a in _guide_faq)})

# --- home: hero, featured sections, featured lessons, grouped lessons ---
hub_cards = ''
for slug, name, hdesc, light, dark in HUBS:
    rel = [l for l in lessons if hub_of(l[0]) == slug]
    hub_cards += (f'<article class="card" style="--accent:{light};--accent-dark:{dark}">'
                  f'<span class="chip" style="--accent:{light};--accent-dark:{dark}">{len(rel)} درسًا</span>'
                  f'<h3><a href="hubs/{slug}.html">قسم {name}</a></h3>'
                  f'<p class="desc">{html.escape(hdesc)}</p></article>')
firsts = []
for slug, name, *_ in HUBS:
    rel = [l for l in lessons if hub_of(l[0]) == slug and '-01-' in l[0]]
    if rel:
        firsts.append(rel[0])
featured = ''.join(lesson_card(s, ti, d, '') for s, ti, d in firsts)
groups = ''
for slug, name, hdesc, light, dark in HUBS:
    rel = [l for l in lessons if hub_of(l[0]) == slug]
    cards = ''.join(lesson_card(s, ti, d, '') for s, ti, d in rel)
    groups += (f'<section data-group="{slug}" id="group-{slug}" aria-labelledby="group-{slug}-title">'
               f'<h2 class="section-title" id="group-{slug}-title">'
               f'<a href="hubs/{slug}.html">{name}</a> ({len(rel)})</h2>'
               f'<div class="grid">{cards}</div></section>')
chips = '<button type="button" class="filter-btn" data-filter="all" aria-pressed="true">كل الأقسام</button>'
for slug, name, hdesc, light, dark in HUBS:
    chips += (f'<button type="button" class="filter-btn" data-filter="{slug}" '
              f'style="--accent:{light};--accent-dark:{dark}" aria-pressed="false">{name}</button>')
home = f"""<section class="hero">
<img src="assets/logo-144.png" width="150" height="150" alt="شعار مُتقِن والوافي: ميم مغربي أصيل داخل خاتم ثماني ذهبي على زمردي">
<div><p class="kicker">مدونة مُتقِن والوافي — النسخة الأساسية</p>
<h1>مُتقِن لمباراة التعليم وكتاب الوافي</h1>
<p>دروس الأقسام الخمسة ببطاقات وتدريب مصحح، وكتاب الوافي، ونسخ التطبيق
للهاتف والحاسوب والويب. مشروع مستقل لا يمثل جهة حكومية، والمصدر الرسمي
هو المرجع دائمًا.</p>
<ul class="stats"><li>{len(lessons)} درسًا</li><li>5 أقسام مستقلة</li>
<li>نحو 1566 سؤالًا في التطبيق</li><li>كتاب الوافي DOCX</li></ul>
<div class="cta-row"><a class="cta" href="lessons/history-01-insan-majal-maghrib-qadim.html">ابدأ الدرس الأول</a>
<a class="cta" href="{DOCX_URL}" download>{DOCX_LABEL}</a>
<a class="cta ghost" href="../web/">افتح نسخة الويب</a>
<a class="cta ghost" href="platforms-download.html">كل النسخ والتحميل</a>
<a class="cta ghost" href="mubarat-education-morocco.html">دليل مباراة التعليم بالمغرب</a></div>
</div></section>
<h2 class="section-title" id="sections">الأقسام المميزة</h2>
<div class="grid">{hub_cards}</div>
<h2 class="section-title" id="featured">ابدأ من هنا: أول درس في كل قسم</h2>
<div class="grid">{featured}</div>
<h2 class="section-title" id="lessons">الدروس مجمعة بالأقسام ({len(lessons)})</h2>
<div data-lesson-list data-sync-url>
<div class="filters" role="group" aria-label="مرشحات الأقسام">{chips}</div>
<label for="q">ابحث في الدروس ونصوصها (كلمة أو أكثر)</label>
<input class="search" id="q" type="search" placeholder="مثال: جبل إيغود، أو: كفايات تقويم…"
 autocomplete="off" data-index="assets/search-index.json">
<p class="count" id="qcount" role="status" aria-live="polite"></p>
{groups}
<div class="empty" id="emptyState" hidden><p>لا درس يطابق المرشحات الحالية.</p>
<button type="button" class="filter-btn" id="clearFilters">مسح البحث والمرشحات</button></div>
</div>"""
write('index.html', page('مباراة التعليم بالمغرب: دروس الاجتماعيات وعلوم التربية',
                         'مدونة مُتقِن والوافي لمباراة التعليم بالمغرب: 52 درسًا في التاريخ والمواطنة والجغرافيا وعلوم التربية والمقابلة، وكتاب الوافي.',
                         home, '', 'index', [('الرئيسية', None)], kind='Blog'))
search_index.insert(0, {"t": "مُتقِن والوافي — الرئيسية", "u": "index.html", "s": "index",
                        "h": "المدونة",
                        "x": "مُتقِن لمباراة التعليم وكتاب الوافي: دروس الأقسام الخمسة ببطاقات "
                             "وتدريب مصحح، وكتاب الوافي، ونسخ التطبيق للهاتف والحاسوب والويب."})

write('404.html', page('الصفحة غير موجودة', 'الصفحة المطلوبة غير موجودة في مدونة مُتقِن والوافي.',
                       '<article class="page"><h1 class="page">الصفحة غير موجودة</h1>'
                       '<p>ربما تغيّر الرابط. ابدأ من <a href="/mutqin/blog/">الرئيسية</a> أو ابحث في الترويسة أعلاه، '
                       'أو افتح <a href="/mutqin/blog/platforms-download.html">صفحة التحميل</a>.</p></article>',
                       '/mutqin/blog/', '404', [('الرئيسية', BASE), ('الصفحة غير موجودة', None)]))

# --- feed, sitemap, robots, manifest, search index ---
now_rfc = format_datetime(datetime.datetime.now(datetime.timezone.utc))
items = ''.join(
    f'<item><title>{html.escape(ti)}</title><link>{BASE}lessons/{s}.html</link>'
    f'<guid isPermaLink="true">{BASE}lessons/{s}.html</guid>'
    f'<description>{html.escape(d)}</description>'
    f'<category>{HUB_NAME.get(hub_of(s), "")}</category><pubDate>{now_rfc}</pubDate></item>'
    for s, ti, d in lessons)
(OUT / 'feed.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'
    '<title>مُتقِن والوافي — الدروس</title><link>' + BASE + '</link>'
    '<description>دروس مباراة التعليم بالمغرب</description><language>ar-MA</language>'
    f'<lastBuildDate>{now_rfc}</lastBuildDate>' + items + '</channel></rss>\n', encoding='utf-8')
locs = [BASE] + [BASE + u for u in urls[1:]]
(OUT / 'sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/sitemap/0.9">\n'
    + '\n'.join(f'<url><loc>{u}</loc><lastmod>{TODAY}</lastmod></url>' for u in locs)
    + '\n</urlset>\n', encoding='utf-8')
(OUT / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: https://owlsfiles-ai.github.io/mutqin/sitemap.xml\nSitemap: ' + BASE + 'sitemap.xml\n', encoding='utf-8')
(OUT / 'site.webmanifest').write_text(json.dumps(
    {"name": "مُتقِن والوافي", "short_name": "مُتقِن", "description": "دروس مباراة التعليم بالمغرب وكتاب الوافي",
     "lang": "ar-MA", "dir": "rtl", "start_url": ".", "scope": ".", "display": "standalone",
     "background_color": "#0b4f43", "theme_color": "#0b4f43",
     "icons": [{"src": "assets/favicon-192.png", "sizes": "192x192", "type": "image/png"},
               {"src": "assets/favicon-512.png", "sizes": "512x512", "type": "image/png"}]},
    ensure_ascii=False), encoding='utf-8')
(OUT / 'assets' / 'search-index.json').write_text(
    json.dumps(search_index, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('pages', len(urls) + 1, 'lessons', len(lessons), 'search entries', len(search_index),
      'css', len(CSS), 'js', len(JS))
