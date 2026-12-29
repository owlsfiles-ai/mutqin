#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate the standalone GitHub Pages blog (primary home; independent of Blogger). AI-assisted, reviewed by Hamza."""
import re, html, json, pathlib, datetime
ROOT=pathlib.Path(__file__).resolve().parent.parent
SRC=ROOT/'assets'; OUT=ROOT/'blog'; BASE='https://owlsfiles-ai.github.io/mutqin/blog/'
TODAY=datetime.date.today().isoformat()
PAGES=[('intro-cards.html','mutqin-wafi-intro','مُتقِن لمباراة التعليم — التطبيق وكتاب الوافي','تعريف بمشروع مُتقِن وكتاب الوافي لمباراة التعليم بالمغرب: الأقسام الخمسة والنسخ والتحميل والمصادر الرسمية.'),
('disclaimer-cards.html','disclaimer-official-sources','تنبيه مهم: تطبيق مستقل لا يمثل جهة حكومية','مُتقِن مشروع مستقل لا يمثل وزارة التربية ولا أي جهة حكومية؛ روابط المصادر الرسمية للتحقق بنفسك.'),
('platforms-cards.html','platforms-download','النسخ والمنصات والتحميل','تحميل مُتقِن للهاتف والحاسوب والويب واللوحي والتلفاز: روابط مباشرة وخطوات تثبيت لكل منصة.'),
('privacy-cards.html','privacy','سياسة الخصوصية','سياسة خصوصية مُتقِن والوافي: لا حساب ولا تتبع، تقدمك محفوظ على جهازك، وبيانات GitHub Pages التقنية.'),
('open-source-cards.html','open-source','مفتوحة المصدر: جميع نسخنا ومشاريعنا على GitHub','كل نسخ مُتقِن ومشاريعنا مفتوحة المصدر على GitHub برخصها وروابط تحميلها واستنساخها.'),
('about-cards.html','about','من نحن','من نحن: مشروع مُتقِن والوافي المستقل لتحضير مباراة التعليم بالمغرب، هدفه وحدوده ومصادره.'),
('contact-cards.html','contact','اتصل بنا','اتصل بنا عبر قضايا GitHub للأسئلة والأخطاء والحقوق؛ لا نطلب كلمة مرور ولا وثائق هوية أبدًا.'),
('terms-cards.html','terms','سياسات الاستخدام','سياسات استخدام مُتقِن والوافي: الاستعمال التعليمي وحدود المحتوى والمسؤولية والمصدر الرسمي المرجع.')]
HUBS=[('history','التاريخ'),('citizenship','المواطنة'),('geography','الجغرافيا وديداكتيكها'),
('education-sciences','علوم التربية'),('interview','المقابلة الشفوية')]
def meta(text,fallback):
    m=re.search(r'العنوان:\s*(.+)',text); title=m.group(1).strip() if m else fallback
    m=re.search(r'وصف البحث[^:]*:\s*(.+)',text); desc=m.group(1).strip() if m else 'مدونة مُتقِن والوافي لمباراة التعليم بالمغرب: دروس وبطاقات وتدريب وكتاب الوافي.'
    m=re.search(r'Permalink\)?:\s*([\w-]+)',text); slug=m.group(1) if m else None
    return title,desc[:155],slug
def clean(body,root,title=''):
    body=re.sub(r'<!--.*?-->','',body,flags=re.S)
    if title:  # hero repeats the page title as h2 under our h1
        body=re.sub(r'<h2[^>]*>\s*'+re.escape(title)+r'\s*</h2>','',body,count=1)
    body=body.replace('إعلانات المباراة','بلاغات المباراة الرسمية').replace('إعلانات مباريات','بلاغات مباريات')
    body=body.replace('الإعلانات والشروط','البلاغات والشروط').replace('الإعلانات والآجال','البلاغات والآجال').replace('وإعلاناتها الرسمية','وبلاغاتها الرسمية')
    body=re.sub(r'https://mutqin-wafi\.blogspot\.com/2026/12/([\w-]+)\.html',root+r'\1.html',body)
    body=re.sub(r'https://mutqin-wafi\.blogspot\.com/p/([\w-]+)\.html',root+r'\1.html',body)
    body=re.sub(r'href="/p/([\w-]+)\.html"',r'href="'+root+r'\1.html"',body)
    body=body.replace('https://mutqin-wafi.blogspot.com',root+'index.html')
    # Standalone GitHub edition: no Blogger hosting, comments or URLs remain.
    body=re.sub(r'mutqin-wafi\.blogspot\.com/2026/12/([\w-]+)\.html',r'owlsfiles-ai.github.io/mutqin/blog/\1.html',body)
    body=body.replace('Blogger من Google','GitHub Pages').replace('Google Blogger','GitHub Pages')
    body=body.replace('المدونة مستضافة على منصة Blogger التابعة لـGoogle؛ زيارتها وتعليقاتها تخضع أيضًا لسياسات Google وملفات تعريف الارتباط الخاصة بها، كما في بطاقتها أدناه.',
      'المدونة مستضافة على GitHub Pages وهي النسخة الأساسية المستقلة؛ لا تعليقات فيها ولا ملفات تعريف ارتباط منا، وزيارتها تخضع لسياسة خصوصية GitHub.')
    body=body.replace('زيارة المدونة وتعليقاتها','زيارة المدونة')
    body=body.replace('منصة Blogger قد تضع ملفات تعريف ارتباط وتجمع إحصاءات زيارة (كالصفحات المفتوحة ونوع المتصفح) وفق سياسات Google. إن علّقت ظهر اسم حسابك وصورتك كما في حساب Google الذي علّقت به، وتعليقك علني.',
      'لا نضع ملفات تعريف ارتباط ولا نجمع إحصاءات زيارة. GitHub Pages قد تسجل بيانات تقنية أساسية (كعنوان الشبكة ونوع المتصفح) وفق سياسة خصوصية GitHub.')
    body=body.replace('أدر ملفات تعريف الارتباط من إعدادات متصفحك وحساب Google.','أدر ملفات تعريف الارتباط من إعدادات متصفحك.')
    body=body.replace('لا تكتب في التعليقات بيانات شخصية؛ ما تنشره علني وقابل للفهرسة.','لا تكتب بيانات شخصية في أي قضية علنية؛ ما تنشره علني وقابل للفهرسة.')
    body=body.replace('لطلب إزالة تعليق لك راسلنا عبر GitHub Issues برابط التعليق دون بيانات حساسة.','لطلب إزالة محتوى لك راسلنا عبر GitHub Issues برابط الموضع دون بيانات حساسة.')
    body=body.replace('إن ظننت أن طفلًا نشر بياناته في تعليق أو قضية','إن ظننت أن طفلًا نشر بياناته في قضية')
    # No comments on the GitHub edition: point every such promise to GitHub Issues.
    body=body.replace('وتعليقات هذه المدونة للأسئلة العامة','وقضايا GitHub للأسئلة العامة أيضًا')
    body=body.replace('<li>تعليقات <b>المدونة</b></li>','<li>أسئلة <b>علنية</b></li>')
    body=body.replace('تعليقات المدونة','قضايا GitHub').replace('تعليقات التدوينة الأقرب لموضوعك','قضية GitHub بعنوان موضوعك')
    body=re.sub(r'data-(copy|share)="([\w-]+\.html)"',r'data-\1="'+BASE+r'\2"',body)
    for dom in ('wolouj.men.gov.ma','emploi-public.ma','men.gov.ma'):
        body=re.sub(r'(?<![\w/".-])'+re.escape(dom)+r'(?![\w.-])',
            f'<a href="https://{dom}" target="_blank" rel="noopener noreferrer">{dom}<span class="sr"> (يفتح في نافذة جديدة)</span></a>',body)
    # Buttons must do what their name says (rebel-user audit 2026-12-29).
    body=body.replace('https://github.com/owlsfiles-ai/mutqin/tree/main/web',root+'../web/')
    body=body.replace('github.com/owlsfiles-ai/mutqin/tree/main/web','owlsfiles-ai.github.io/mutqin/web/')
    body=body.replace('github.com/owlsfiles-ai/mutqin/tree/main/book','owlsfiles-ai.github.io/mutqin/blog/platforms-download.html')
    body=re.sub(r'data-(copy|share)="(?:\.\./)+web/"',r'data-\1="https://owlsfiles-ai.github.io/mutqin/web/"',body)
    body=body.replace('https://github.com/owlsfiles-ai/mutqin/tree/main/book',
        'https://github.com/owlsfiles-ai/mutqin/raw/main/book/alwafi-book.docx')
    body=re.sub(r'href="https://github\.com/owlsfiles-ai/mutqin/releases/tag/[^"]*"',
        f'href="{root}platforms-download.html"',body)
    body=body.replace('نسخة المتجر قيد مراجعة Google Play','نسخة Google Play غير متاحة حاليًا؛ التحميل المباشر هو الطريق الرسمي الوحيد الآن')
    # Drop source button scripts (some are dead, some bind one button); shell JS handles all.
    body=re.sub(r'<script>(?:(?!</script>).)*(?:data-copy|data-share|data-expand|data-print)(?:(?!</script>).)*</script>','',body,flags=re.S)
    return body
CSS="""
:root{--bg:#f7f1e3;--surface:#fffdf7;--ink:#14232e;--muted:#4c5b52;--emerald:#0b6e5d;--deep:#0f2b3d;--copper:#9a742f;--copper2:#7d5a14;--line:#d8c9a3;--wash:#efe3c8}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#000;--surface:#0d1512;--ink:#f5f0e6;--muted:#c9c2b2;--emerald:#3ec9a7;--deep:#071a24;--copper:#c19a5b;--copper2:#e9ddc0;--line:#3a3325;--wash:#17130c}}
:root[data-theme=dark]{--bg:#000;--surface:#0d1512;--ink:#f5f0e6;--muted:#c9c2b2;--emerald:#3ec9a7;--deep:#071a24;--copper:#c19a5b;--copper2:#e9ddc0;--line:#3a3325;--wash:#17130c}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:system-ui,'Segoe UI',Tahoma,Arial,sans-serif;line-height:1.9}
a{color:var(--emerald)}:focus-visible{outline:3px solid var(--copper);outline-offset:2px}
.skip{position:absolute;inset-inline-start:-999px}.skip:focus{inset-inline-start:1rem;top:1rem;background:var(--surface);padding:.5rem 1rem;z-index:9}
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
@media print{header.site,footer.site,nav.main,.search,.prevnext{display:none}body{background:#fff;color:#000}article{border:0}a{color:#000;text-decoration:underline}}
.prevnext{display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.4rem}.prevnext a{flex:1 1 240px;border:1px solid var(--line);border-radius:12px;padding:.8rem 1rem;text-decoration:none;background:var(--wash);min-height:52px}
.count{color:var(--muted);margin:.4rem 0}nav.main a[aria-current=page]{background:#ffffff33;border-color:var(--copper)}
@media(forced-colors:active){.card,article,nav.main a,button.theme{border:1px solid ButtonText}.cta{forced-color-adjust:none}}
/* card sources in dark: keep readable */
:root[data-theme=dark] .mw-card,:root[data-theme=dark] .pf-card,:root[data-theme=dark] .os-card{background:#101a16!important;color:#f5f0e6!important}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .mw-card,:root:not([data-theme=light]) .pf-card,:root:not([data-theme=light]) .os-card{background:#101a16!important;color:#f5f0e6!important}}
/* Forced theme must win over card sources in BOTH directions (WCAG 1.4.3). */
:root[data-theme=dark] .mw-wrap,:root[data-theme=dark] .pf-wrap,:root[data-theme=dark] .os-wrap{color:#f5f0e6!important}
:root[data-theme=dark] .mw-card *:not(.mw-btn):not(.mw-badge):not(.mw-ic),:root[data-theme=dark] .pf-card *:not(.pf-btn),:root[data-theme=dark] .os-card *:not(.os-btn){color:#f5f0e6!important}
:root[data-theme=dark] .mw-q,:root[data-theme=dark] .mw-form{background:#101a16!important;color:#f5f0e6!important}
:root[data-theme=dark] .mw-note{background:#2e2a14!important;color:#f3e5b8!important}
:root[data-theme=dark] .mw-trap{background:#331a17!important;color:#f5d5d0!important}
:root[data-theme=dark] .mw-badge{background:#123a2e!important;color:#bfe8d8!important}
:root[data-theme=dark] .mw-btn-ghost{background:#101a16!important;color:#7fe3c3!important}
:root[data-theme=light] .mw-wrap,:root[data-theme=light] .pf-wrap,:root[data-theme=light] .os-wrap{color:#14232e!important}
:root[data-theme=light] .mw-card,:root[data-theme=light] .pf-card,:root[data-theme=light] .os-card,:root[data-theme=light] .mw-q,:root[data-theme=light] .mw-form{background:#fff!important;color:#14232e!important}
:root[data-theme=light] .mw-card *:not(.mw-btn):not(.mw-badge):not(.mw-ic),:root[data-theme=light] .pf-card *:not(.pf-btn),:root[data-theme=light] .os-card *:not(.os-btn){color:#14232e!important}
:root[data-theme=light] .mw-note{background:#fdf6dd!important;color:#14232e!important}
:root[data-theme=light] .mw-trap{background:#fef3f2!important;color:#14232e!important}
article a,footer.site a{text-decoration:underline;text-underline-offset:3px}
nav.main a,.card a,.prevnext a,.cta{text-decoration:none}
header.site :focus-visible{outline:3px solid #f5f0e6;outline-offset:2px;box-shadow:0 0 0 6px #0b4f43}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
summary{cursor:pointer}summary::after{content:'▾';margin-inline-start:.4rem}
details[open]>summary::after{content:'▴'}
:root{color-scheme:light dark}:root[data-theme=dark]{color-scheme:dark}:root[data-theme=light]{color-scheme:light}
.card{position:relative}.card h3 a::after{content:'';position:absolute;inset:0}
article>p,article>ul,article>ol{max-width:75ch}
footer.site a{display:inline-block;padding:.45rem .2rem;min-height:44px}
@media(max-width:640px){nav.main a{padding:.3rem .65rem;font-size:.95rem}}
"""
JS="""
(function(){var k='mw-theme',b=document.getElementById('themeBtn'),order=['auto','light','dark'],names={auto:'تلقائي',light:'نهاري',dark:'ليلي'};
function apply(v){if(v==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',v);
b.textContent='الوضع: '+names[v];b.setAttribute('aria-label','الوضع: '+names[v]+'، انقر للتبديل');
var dark=v==='dark'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
document.querySelector('meta[name=theme-color]').setAttribute('content',dark?'#000000':'#0b4f43');}
var cur='auto';try{cur=localStorage.getItem(k)||'auto';}catch(e){}apply(cur);
b.addEventListener('click',function(){cur=order[(order.indexOf(cur)+1)%3];try{localStorage.setItem(k,cur);}catch(e){}apply(cur);});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(cur==='auto')apply('auto');});
var s=document.getElementById('q');if(s){var norm=function(x){return x.replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();};
var cards=[].slice.call(document.querySelectorAll('[data-title]')),cnt=document.getElementById('qcount');
s.addEventListener('input',function(){var q=norm(s.value.trim()),n=0;
cards.forEach(function(c){var show=!q||norm(c.dataset.title).includes(q);c.style.display=show?'':'none';if(show)n++;});
if(cnt)cnt.textContent=q?(n?('وُجد '+n+' درسًا'):'لا درس يطابق بحثك؛ جرّب كلمة أخرى'):'';});}
function feedback(b,msg){var old=b.textContent;b.textContent=msg;setTimeout(function(){b.textContent=old;},2200);}
document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
var v=b.getAttribute('data-copy');
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(function(){feedback(b,'تم النسخ ✓');},function(){feedback(b,v);});
else feedback(b,v);});});
document.querySelectorAll('[data-share]').forEach(function(b){b.addEventListener('click',function(){
var v=b.getAttribute('data-share');
if(navigator.share)navigator.share({url:v}).catch(function(){});
else if(navigator.clipboard)navigator.clipboard.writeText(v).then(function(){feedback(b,'نُسخ الرابط ✓');});});});
document.querySelectorAll('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print();});});
document.querySelectorAll('[data-expand]').forEach(function(b){b.addEventListener('click',function(){
var open=b.getAttribute('data-expand')==='open';
document.querySelectorAll('details').forEach(function(d){d.open=open;});});});})();
"""
def page(title,desc,body,root='',slug='index',crumb=''):
    def cur(s): return ' aria-current="page"' if slug==s else ''
    nav=''.join(f'<a href="{root}hubs/{s}.html"{cur("hubs/"+s)}>{n}</a>' for s,n in HUBS)
    kind='WebSite' if slug=='index' else ('LearningResource' if slug.startswith('lessons/') else 'WebPage')
    ld=json.dumps({"@context":"https://schema.org","@type":kind,"headline":title,"name":title,"description":desc,
      "url":BASE+slug+'.html',"mainEntityOfPage":BASE+slug+'.html',"inLanguage":"ar-MA",
      "dateModified":TODAY,"image":BASE+'assets/og-mutqin-wafi.png',
      "author":{"@type":"Person","name":"حمزة"},"publisher":{"@type":"Person","name":"حمزة"}},ensure_ascii=False)
    full=title if 'مُتقِن والوافي' in title else title+' — مُتقِن والوافي'
    return f"""<!DOCTYPE html><html lang="ar-MA" dir="rtl"><head><meta charset="utf-8">
<script>try{{var t=localStorage.getItem('mw-theme');if(t&&t!=='auto')document.documentElement.setAttribute('data-theme',t);}}catch(e){{}}</script>
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(full)}</title>
<meta name="description" content="{html.escape(desc)}"><link rel="canonical" href="{BASE}{slug}.html">
<meta property="og:type" content="{'website' if slug=='index' else 'article'}"><meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}"><meta property="og:url" content="{BASE}{slug}.html">
<meta property="og:locale" content="ar_MA"><meta property="og:site_name" content="مُتقِن والوافي">
<meta property="og:image" content="{BASE}assets/og-mutqin-wafi.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="شعار مُتقِن والوافي: ميم مغربي داخل خاتم ثماني">
<meta name="color-scheme" content="light dark">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b4f43">
<link rel="icon" type="image/png" sizes="32x32" href="{root}assets/favicon-32.png">
<link rel="apple-touch-icon" href="{root}assets/favicon-180.png">
<link rel="manifest" href="{root}site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="دروس مُتقِن والوافي" href="{root}feed.xml">
<script type="application/ld+json">{ld}</script>
<style>{CSS}</style></head><body><a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<header class="site"><div class="wrap"><div class="brand"><img src="{root}assets/logo-144.png" width="72" height="72" alt="شعار مُتقِن والوافي">
<div><p class="t"><a href="{root}index.html">مُتقِن والوافي</a></p><p>لمباراة التعليم بالمغرب — مشروع مستقل، ليس جهة حكومية</p></div></div>
<nav class="main" aria-label="التنقل الرئيسي"><a href="{root}index.html"{cur('index')}>الرئيسية</a>{nav}
<a href="{root}platforms-download.html"{cur('platforms-download')}>التحميل</a><a href="{root}../web/">نسخة الويب</a>
<a href="{root}open-source.html"{cur('open-source')}>مفتوحة المصدر</a><button class="theme" id="themeBtn" type="button">الوضع: تلقائي</button></nav></div></header>
<main id="main" class="wrap" tabindex="-1">{crumb}{body}</main>
<footer class="site"><div class="wrap"><p><strong>مُتقِن والوافي</strong> — دروس وتدريب لمباراة التعليم، وكتاب الوافي.</p>
<p><a href="{root}about.html">من نحن</a> · <a href="{root}contact.html">اتصل بنا</a> · <a href="{root}privacy.html">سياسة الخصوصية</a> · <a href="{root}terms.html">سياسات الاستخدام</a> · <a href="{root}disclaimer-official-sources.html">المصادر الرسمية</a></p>
<p>المصدر الرسمي هو المرجع دائمًا عند أي تعارض. آخر تحديث: <time datetime="{TODAY}">{TODAY}</time>.</p></div></footer><script>{JS}</script></body></html>"""
def write(rel,content):
    p=OUT/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(content,encoding='utf-8');return rel
urls=['index.html']
lessons=[];raw={}
for f in sorted((SRC/'lessons').glob('*.html')):
    t=f.read_text(encoding='utf-8',errors='ignore');title,desc,slug=meta(t,f.stem);slug=slug or f.stem
    lessons.append((slug,title,desc));raw[slug]=t
def hub_of(slug):
    for s,n in HUBS:
        if s.split('-')[0] in slug or (s=='interview' and 'oral' in slug) or (s=='education-sciences' and 'education' in slug) or (s=='geography' and ('geography' in slug or 'didactics' in slug)): return s,n
    return None,None
for i,(slug,title,desc) in enumerate(lessons):
    hs,hn=hub_of(slug)
    sib=[l for l in lessons if hub_of(l[0])[0]==hs];j=sib.index((slug,title,desc))
    pn=''
    if j>0: pn+=f'<a href="{sib[j-1][0]}.html">→ الدرس السابق: {html.escape(sib[j-1][1])}</a>'
    if j<len(sib)-1: pn+=f'<a href="{sib[j+1][0]}.html">الدرس التالي: {html.escape(sib[j+1][1])} ←</a>'
    crumb=f'<p class="crumb"><a href="../index.html">الرئيسية</a> ← <a href="../hubs/{hs}.html">{hn}</a></p>' if hs else ''
    body=f'<article>{crumb}<h1 class="page">{html.escape(title)}</h1>'+clean(raw[slug],'../',title)+f'<nav class="prevnext" aria-label="التنقل بين الدروس">{pn}</nav></article>'
    urls.append(write(f'lessons/{slug}.html',page(title,desc,body,'../','lessons/'+slug)))
for fn,slug,fallback,fdesc in PAGES:
    f=SRC/fn
    if not f.exists(): continue
    t=f.read_text(encoding='utf-8',errors='ignore');title,desc,_=meta(t,fallback)
    if 'العنوان:' not in t: title=fallback
    desc=fdesc
    body=f'<article><h1 class="page">{html.escape(title)}</h1>'+clean(t,'',title)+'</article>'
    urls.append(write(slug+'.html',page(title,desc,body,'',slug)))
for slug,name in HUBS:
    f=SRC/'hubs'/(slug+'.html');t=f.read_text(encoding='utf-8',errors='ignore') if f.exists() else ''
    rel=[l for l in lessons if slug.split('-')[0] in l[0] or (slug=='interview' and 'oral' in l[0]) or (slug=='education-sciences' and 'education' in l[0]) or (slug=='geography' and ('geography' in l[0] or 'didactics' in l[0]))]
    cards=''.join(f'<div class="card" data-title="{html.escape(ti+" "+d)}"><h3><a href="../lessons/{s}.html">{html.escape(ti)}</a></h3><p>{html.escape(d)}</p></div>' for s,ti,d in rel)
    body=f'<article><h1 class="page">قسم {name}</h1>'+clean(t,'../')+f'<h2>دروس القسم ({len(rel)})</h2><label for="q">ابحث في دروس القسم</label><input class="search" id="q" type="search" placeholder="ابحث عن درس…" autocomplete="off"><p class="count" id="qcount" role="status" aria-live="polite"></p><div class="grid">{cards}</div></article>'
    urls.append(write(f'hubs/{slug}.html',page('قسم '+name,f'دروس {name} لمباراة التعليم في مدونة مُتقِن والوافي.',body,'../','hubs/'+slug)))
hubcards=''.join(f'<div class="card"><h3><a href="hubs/{s}.html">{n}</a></h3><p>دروس وبطاقات وتدريب مصحح.</p></div>' for s,n in HUBS)
lcards=''.join(f'<div class="card" data-title="{html.escape(ti+" "+d)}"><h3><a href="lessons/{s}.html">{html.escape(ti)}</a></h3><p>{html.escape(d)}</p></div>' for s,ti,d in lessons)
home=f"""<article><h1 class="page">مُتقِن لمباراة التعليم وكتاب الوافي</h1>
<p>دروس الأقسام الخمسة ببطاقات وتدريب مصحح، ونسخ التطبيق للهاتف والحاسوب والويب، وكتاب الوافي.</p>
<p><a class="cta" href="../web/">افتح نسخة الويب</a> <a class="cta" href="platforms-download.html">التحميل والمنصات</a> <a class="cta" href="mutqin-wafi-intro.html">تعريف بالمشروع</a></p>
<h2>الأقسام</h2><div class="grid">{hubcards}</div>
<h2>الدروس ({len(lessons)})</h2><label for="q">ابحث في الدروس</label><input class="search" id="q" type="search" placeholder="ابحث عن درس…" autocomplete="off">
<p class="count" id="qcount" role="status" aria-live="polite"></p>
<div class="grid">{lcards}</div></article>"""
write('index.html',page('مُتقِن والوافي','مدونة مُتقِن والوافي لمباراة التعليم بالمغرب: 52 درسًا في التاريخ والمواطنة والجغرافيا وعلوم التربية والمقابلة، وكتاب الوافي.',home,'','index'))
write('404.html',page('الصفحة غير موجودة','الصفحة المطلوبة غير موجودة في مدونة مُتقِن والوافي.','<article><h1 class="page">الصفحة غير موجودة</h1><p>ربما تغيّر الرابط. ابدأ من <a href="/mutqin/blog/index.html">الرئيسية</a> أو <a href="/mutqin/blog/platforms-download.html">صفحة التحميل</a>.</p></article>','/mutqin/blog/','404'))
items=''.join(f'<item><title>{html.escape(ti)}</title><link>{BASE}lessons/{s}.html</link><guid>{BASE}lessons/{s}.html</guid><description>{html.escape(d)}</description></item>' for s,ti,d in lessons)
(OUT/'feed.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>مُتقِن والوافي — الدروس</title><link>'+BASE+'</link><description>دروس مباراة التعليم بالمغرب</description><language>ar-MA</language>'+items+'</channel></rss>\n',encoding='utf-8')
(OUT/'site.webmanifest').write_text(json.dumps({"name":"مُتقِن والوافي","short_name":"مُتقِن","lang":"ar-MA","dir":"rtl","start_url":".","display":"standalone","background_color":"#0b4f43","theme_color":"#0b4f43","icons":[{"src":"assets/favicon-192.png","sizes":"192x192","type":"image/png"},{"src":"assets/favicon-512.png","sizes":"512x512","type":"image/png"}]},ensure_ascii=False),encoding='utf-8')
(OUT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/sitemap/0.9">\n'+'\n'.join(f'<url><loc>{BASE}{u}</loc><lastmod>{TODAY}</lastmod></url>' for u in urls)+'\n</urlset>\n',encoding='utf-8')
(OUT/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+BASE+'sitemap.xml\n',encoding='utf-8')
print('pages',len(urls),'lessons',len(lessons))
