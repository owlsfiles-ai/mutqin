#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate static GitHub Pages blog from Blogger card sources. AI-assisted, reviewed by Hamza."""
import re, html, json, pathlib, shutil
ROOT=pathlib.Path(__file__).resolve().parent.parent
SRC=ROOT/'assets'; OUT=ROOT/'blog'; BASE='https://owlsfiles-ai.github.io/mutqin/blog/'
PAGES=[('intro-cards.html','mutqin-wafi-intro','مُتقِن لمباراة التعليم — التطبيق وكتاب الوافي'),
('disclaimer-cards.html','disclaimer-official-sources','تنبيه مهم: تطبيق مستقل لا يمثل جهة حكومية'),
('platforms-cards.html','platforms-download','النسخ والمنصات والتحميل'),
('privacy-cards.html','privacy','سياسة الخصوصية'),
('open-source-cards.html','open-source','مفتوحة المصدر: جميع نسخنا ومشاريعنا على GitHub'),
('about-cards.html','about','من نحن'),('contact-cards.html','contact','اتصل بنا'),
('terms-cards.html','terms','سياسات الاستخدام')]
HUBS=[('history','التاريخ'),('citizenship','المواطنة'),('geography','الجغرافيا وديداكتيكها'),
('education-sciences','علوم التربية'),('interview','المقابلة الشفوية')]
def meta(text,fallback):
    m=re.search(r'العنوان:\s*(.+)',text); title=m.group(1).strip() if m else fallback
    m=re.search(r'وصف البحث[^:]*:\s*(.+)',text); desc=m.group(1).strip() if m else 'مدونة مُتقِن والوافي لمباراة التعليم بالمغرب: دروس وبطاقات وتدريب وكتاب الوافي.'
    m=re.search(r'Permalink\)?:\s*([\w-]+)',text); slug=m.group(1) if m else None
    return title,desc[:155],slug
def clean(body,root):
    body=re.sub(r'<!--.*?-->','',body,flags=re.S)
    body=body.replace('إعلانات المباراة','بلاغات المباراة الرسمية').replace('إعلانات مباريات','بلاغات مباريات')
    body=body.replace('الإعلانات والشروط','البلاغات والشروط').replace('الإعلانات والآجال','البلاغات والآجال').replace('وإعلاناتها الرسمية','وبلاغاتها الرسمية')
    body=re.sub(r'https://mutqin-wafi\.blogspot\.com/2026/12/([\w-]+)\.html',root+r'\1.html',body)
    body=re.sub(r'https://mutqin-wafi\.blogspot\.com/p/([\w-]+)\.html',root+r'\1.html',body)
    body=re.sub(r'href="/p/([\w-]+)\.html"',r'href="'+root+r'\1.html"',body)
    body=body.replace('https://mutqin-wafi.blogspot.com',root+'index.html')
    return body
CSS="""
:root{--bg:#f7f1e3;--surface:#fffdf7;--ink:#14232e;--muted:#4c5b52;--emerald:#0b6e5d;--deep:#0f2b3d;--copper:#9a742f;--copper2:#7d5a14;--line:#d8c9a3;--wash:#efe3c8}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#000;--surface:#0d1512;--ink:#f5f0e6;--muted:#c9c2b2;--emerald:#3ec9a7;--deep:#071a24;--copper:#c19a5b;--copper2:#e9ddc0;--line:#3a3325;--wash:#17130c}}
:root[data-theme=dark]{--bg:#000;--surface:#0d1512;--ink:#f5f0e6;--muted:#c9c2b2;--emerald:#3ec9a7;--deep:#071a24;--copper:#c19a5b;--copper2:#e9ddc0;--line:#3a3325;--wash:#17130c}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:system-ui,'Segoe UI',Tahoma,Arial,sans-serif;line-height:1.9}
a{color:var(--emerald)}:focus-visible{outline:3px solid var(--copper);outline-offset:2px}
.skip{position:absolute;right:-999px}.skip:focus{right:1rem;top:1rem;background:var(--surface);padding:.5rem 1rem;z-index:9}
header.site{background:linear-gradient(135deg,#0b4f43,#0f2b3d);color:#f5f0e6;padding:1.4rem 1rem;border-bottom:4px solid var(--copper)}
.wrap{max-width:1100px;margin:auto;padding:0 1rem}.brand{display:flex;gap:1rem;align-items:center}.brand img{width:72px;height:72px;object-fit:contain}
.brand h1,.brand .t{font-size:1.9rem;margin:0;line-height:1.4;color:#f5f0e6}.brand a{color:#f5f0e6;text-decoration:none}.brand p{margin:.2rem 0;color:#e9ddc0}
nav.main{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:1rem}nav.main a{color:#f5f0e6;text-decoration:none;border:1px solid #ffffff55;border-radius:999px;padding:.35rem .9rem;min-height:44px;display:inline-flex;align-items:center}
nav.main a:hover{background:#ffffff22}button.theme{margin-inline-start:auto;background:#00000055;color:#f5f0e6;border:1px solid var(--copper);border-radius:999px;padding:.35rem 1rem;min-height:44px;cursor:pointer;font:inherit}
main{padding:1.6rem 0 3rem}article{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:1.4rem}
h1.page{line-height:1.5;margin-top:0}.crumb{color:var(--muted);font-size:.95rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:1rem;margin:1rem 0}
.card{background:var(--surface);border:1px solid var(--line);border-top:4px solid var(--copper);border-radius:14px;padding:1rem}
.card h3{margin:.2rem 0;line-height:1.6}.card a{text-decoration:none}.card a:hover{text-decoration:underline}
.search{width:100%;padding:.8rem 1rem;border:2px solid var(--copper);border-radius:12px;font:inherit;background:var(--surface);color:var(--ink);min-height:52px}
footer.site{background:var(--deep);color:#e9ddc0;padding:2rem 1rem;margin-top:2rem}footer a{color:#e9ddc0}
.cta{display:inline-block;background:#b08a3c;color:#1c1405!important;font-weight:700;border-radius:12px;padding:.7rem 1.4rem;text-decoration:none;min-height:52px}
@media(max-width:640px){.brand img{width:56px;height:56px}.brand .t{font-size:1.45rem}article{padding:1rem}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media print{header.site,footer.site,nav.main,.search{display:none}body{background:#fff;color:#000}article{border:0}}
/* card sources in dark: keep readable */
:root[data-theme=dark] .mw-card,:root[data-theme=dark] .pf-card,:root[data-theme=dark] .os-card{background:#101a16!important;color:#f5f0e6!important}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .mw-card,:root:not([data-theme=light]) .pf-card,:root:not([data-theme=light]) .os-card{background:#101a16!important;color:#f5f0e6!important}}
"""
JS="""
(function(){var k='mw-theme',b=document.getElementById('themeBtn'),order=['auto','light','dark'],names={auto:'تلقائي',light:'نهاري',dark:'ليلي'};
function apply(v){if(v==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',v);
b.textContent='الوضع: '+names[v];b.setAttribute('aria-label','وضع المظهر الحالي '+names[v]+'، انقر للتبديل');
var dark=v==='dark'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
document.querySelector('meta[name=theme-color]').setAttribute('content',dark?'#000000':'#0b4f43');}
var cur=localStorage.getItem(k)||'auto';apply(cur);
b.addEventListener('click',function(){cur=order[(order.indexOf(cur)+1)%3];localStorage.setItem(k,cur);apply(cur);});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(cur==='auto')apply('auto');});
var s=document.getElementById('q');if(s){s.addEventListener('input',function(){var q=s.value.trim();
document.querySelectorAll('[data-title]').forEach(function(c){c.style.display=!q||c.dataset.title.includes(q)?'':'none';});});}})();
"""
def page(title,desc,body,root='',slug='index',crumb=''):
    nav=''.join(f'<a href="{root}hubs/{s}.html">{n}</a>' for s,n in HUBS)
    ld=json.dumps({"@context":"https://schema.org","@type":"BlogPosting","headline":title,"description":desc,
      "url":BASE+slug+'.html',"inLanguage":"ar-MA","author":{"@type":"Person","name":"حمزة"}},ensure_ascii=False)
    return f"""<!DOCTYPE html><html lang="ar-MA" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)} — مُتقِن والوافي</title>
<meta name="description" content="{html.escape(desc)}"><link rel="canonical" href="{BASE}{slug}.html">
<meta property="og:type" content="article"><meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}"><meta property="og:image" content="{BASE}assets/og-mutqin-wafi.png">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b4f43">
<link rel="icon" href="{root}assets/favicon-512.png"><script type="application/ld+json">{ld}</script>
<style>{CSS}</style></head><body><a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<header class="site"><div class="wrap"><div class="brand"><img src="{root}assets/logo-emblem.png" alt="شعار مُتقِن والوافي">
<div><p class="t"><a href="{root}index.html">مُتقِن والوافي</a></p><p>لمباراة التعليم بالمغرب — مشروع مستقل، ليس جهة حكومية</p></div></div>
<nav class="main" aria-label="التنقل الرئيسي"><a href="{root}index.html">الرئيسية</a>{nav}
<a href="{root}platforms-download.html">التحميل</a><a href="{root}../web/">نسخة الويب</a>
<a href="{root}open-source.html">مفتوحة المصدر</a><button class="theme" id="themeBtn" type="button">الوضع: تلقائي</button></nav></div></header>
<main id="main" class="wrap">{crumb}{body}</main>
<footer class="site"><div class="wrap"><p><strong>مُتقِن والوافي</strong> — دروس وتدريب لمباراة التعليم، وكتاب الوافي.</p>
<p><a href="{root}about.html">من نحن</a> · <a href="{root}contact.html">اتصل بنا</a> · <a href="{root}privacy.html">سياسة الخصوصية</a> · <a href="{root}terms.html">سياسات الاستخدام</a> · <a href="{root}disclaimer-official-sources.html">المصادر الرسمية</a></p>
<p>المصدر الرسمي هو المرجع دائمًا عند أي تعارض.</p></div></footer><script>{JS}</script></body></html>"""
def write(rel,content):
    p=OUT/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(content,encoding='utf-8');return rel
urls=['index.html']
lessons=[]
for f in sorted((SRC/'lessons').glob('*.html')):
    t=f.read_text(encoding='utf-8',errors='ignore');title,desc,slug=meta(t,f.stem);slug=slug or f.stem
    lessons.append((slug,title,desc))
    body=f'<article><p class="crumb"><a href="../index.html">الرئيسية</a> ← الدروس</p><h1 class="page">{html.escape(title)}</h1>'+clean(t,'../')+'</article>'
    urls.append(write(f'lessons/{slug}.html',page(title,desc,body,'../','lessons/'+slug)))
for fn,slug,fallback in PAGES:
    f=SRC/fn
    if not f.exists(): continue
    t=f.read_text(encoding='utf-8',errors='ignore');title,desc,_=meta(t,fallback)
    if 'العنوان:' not in t: title=fallback
    body=f'<article><h1 class="page">{html.escape(title)}</h1>'+clean(t,'')+'</article>'
    urls.append(write(slug+'.html',page(title,desc,body,'',slug)))
for slug,name in HUBS:
    f=SRC/'hubs'/(slug+'.html');t=f.read_text(encoding='utf-8',errors='ignore') if f.exists() else ''
    rel=[l for l in lessons if slug.split('-')[0] in l[0] or (slug=='interview' and 'oral' in l[0]) or (slug=='education-sciences' and 'education' in l[0]) or (slug=='geography' and ('geography' in l[0] or 'didactics' in l[0]))]
    cards=''.join(f'<div class="card" data-title="{html.escape(ti)}"><h3><a href="../lessons/{s}.html">{html.escape(ti)}</a></h3><p>{html.escape(d)}</p></div>' for s,ti,d in rel)
    body=f'<article><h1 class="page">قسم {name}</h1>'+clean(t,'../')+f'<h2>دروس القسم ({len(rel)})</h2><div class="grid">{cards}</div></article>'
    urls.append(write(f'hubs/{slug}.html',page('قسم '+name,f'دروس {name} لمباراة التعليم في مدونة مُتقِن والوافي.',body,'../','hubs/'+slug)))
hubcards=''.join(f'<div class="card"><h3><a href="hubs/{s}.html">{n}</a></h3><p>دروس وبطاقات وتدريب مصحح.</p></div>' for s,n in HUBS)
lcards=''.join(f'<div class="card" data-title="{html.escape(ti)}"><h3><a href="lessons/{s}.html">{html.escape(ti)}</a></h3><p>{html.escape(d)}</p></div>' for s,ti,d in lessons)
home=f"""<article><h1 class="page">مُتقِن لمباراة التعليم وكتاب الوافي</h1>
<p>دروس الأقسام الخمسة ببطاقات وتدريب مصحح، ونسخ التطبيق للهاتف والحاسوب والويب، وكتاب الوافي.</p>
<p><a class="cta" href="../web/">افتح نسخة الويب</a> <a class="cta" href="platforms-download.html">التحميل والمنصات</a></p>
<h2>الأقسام</h2><div class="grid">{hubcards}</div>
<h2>الدروس ({len(lessons)})</h2><label>ابحث في الدروس<input class="search" id="q" type="search" placeholder="ابحث عن درس…"></label>
<div class="grid">{lcards}</div></article>"""
write('index.html',page('مُتقِن والوافي','مدونة مُتقِن والوافي لمباراة التعليم بالمغرب: 52 درسًا في التاريخ والمواطنة والجغرافيا وعلوم التربية والمقابلة، وكتاب الوافي.',home,'','index'))
(OUT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/sitemap/0.9">\n'+'\n'.join(f'<url><loc>{BASE}{u}</loc></url>' for u in urls)+'\n</urlset>\n',encoding='utf-8')
(OUT/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+BASE+'sitemap.xml\n',encoding='utf-8')
print('pages',len(urls),'lessons',len(lessons))
