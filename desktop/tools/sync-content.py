#!/usr/bin/env python3
"""ينسخ محتوى مُتقِن الأحدث من app/ إلى content/ مع إلغاء الإعلانات نصيًا.
الاستبعاد: book-pages/*.jpg (المستعمل webp)، ملفات بناء أندرويد."""
import pathlib, shutil, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from strip_voice import strip_voice, strip_voice_css
SRC = pathlib.Path.home() / "workspace/mubarat-education-app/app"
DST = pathlib.Path(__file__).resolve().parent.parent / "content"
ROOT = DST.parent
assert SRC.is_dir(), SRC
if DST.exists(): shutil.rmtree(DST)
DST.mkdir(parents=True)
skip_names = {"build.gradle", "proguard-rules.pro", "README.md"}
count = 0
for p in SRC.rglob("*"):
    if p.is_dir(): continue
    rel = p.relative_to(SRC)
    if p.name in skip_names: continue
    if rel.parts[0] == "book-pages" and p.suffix == ".jpg": continue
    # كل بايت يبرر وجوده: لا مكررات ولا غير مستعمل (تدقيق 1.0.0.0.1)
    rp = rel.as_posix()
    if rp.startswith("plates-hires/") and p.suffix == ".jpg": continue
    if rp.startswith("plates/") and p.suffix == ".png": continue
    if rp.startswith("maps-v2/") and p.suffix in (".png", ".svg"): continue
    if rp.startswith("maps-v2/data/"): continue
    if rp.startswith("maps-hires/") and p.name != "SOURCES.md": continue
    if rp.startswith("library/maps-highres/") and p.name != "SOURCES.md": continue
    if rp.startswith("library/") and p.suffix in (".pdf", ".docx"): continue
    if p.name.startswith("book-cover-a4."): continue
    if rp.startswith("visual/") and p.suffix in (".png", ".py"): continue
    out = DST / rel; out.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(p, out); count += 1

# إلغاء الإعلانات في النصوص الظاهرة للمستخدم
app = DST / "app.js"; t = app.read_text(encoding="utf-8")
repls = [
 ("، أو +30 من إعلان مكافأة", ""),
 ("<button class=\"btn ghost\" onclick=\"adPrivacyInfo()\">خصوصية الإعلانات</button>", ""),
 ("<p class=\"meta\"><button type=\"button\" class=\"link-btn\" onclick=\"adPrivacyInfo()\">خصوصية الإعلانات</button></p>", ""),
]
for a, b in repls: t = t.replace(a, b)
# لا إعلانات نهائيًا بأمر حمزة: حذف كتلة دوال الإعلانات كلها واستبدالها بلا شيء
t = re.sub(r"/\* إعلان مكافأة.*?\nfunction supportSheet", "function supportSheet", t, flags=re.S)
t = t.replace('${adCard("support")}', '').replace('h+=adCard("home");', '')
t = t.replace('${adCard("lesson")}', '').replace('+adCard("session")', '')
t = t.replace('h+adCard("session")', 'h')
t = re.sub(r'<button class="btn ghost" onclick="adPrivacyInfo\(\)">خصوصية الإعلانات</button>', '', t)
# حذف نصوص الإعلان القديمة من الخصوصية/حول
t = re.sub(r"يعرض التطبيق إعلانات Google Ad[M]ob:.*?(?=</p>)", "نسخة سطح المكتب دون إعلانات إطلاقًا ودون أي تتبع.", t, flags=re.S)
t = re.sub(r"عند طلب الإعلان قد تجمع Google.*?(?=</p>)", "", t, flags=re.S)
t = re.sub(r"يمكنك حذف معرّف الإعلان.*?(?=</p>)", "", t, flags=re.S)
# حذف حالة مكافأة الإعلان من الحالة الافتراضية والتنقيح والتحويل
t = re.sub(r"\n adReward:\{[^}]*\},", "", t)
t = re.sub(r" if\(v\.adReward!==undefined\)\{.*?\n return clean;\}", " return clean;}", t, flags=re.S)
t = re.sub(r"if\(state\.adReward&&state\.adReward\.credits>0\)\{.*?\}\}\n", "", t, flags=re.S)
t = t.replace("ad:30,adCap:5,adCooldownMs:5*60*1000", "ad:0")
assert not re.search(r"ad[m]ob", t, re.I) and "adCard" not in t and "__adEvent" not in t, "ad remnants"
# لا مربعات فارغة: إزالة الإيموجي والرموز الهشة (غير موجودة في ويندوز 7/لينكس عارٍ)
t = t.replace('const UNIT_ICONS={hist:"📜",geo:"🗺️",cit:"⚖️",did:"🎯",psy:"💡"};',
              'const UNIT_ICONS={hist:"ت",geo:"ج",cit:"م",did:"د",psy:"ع"};')
t = t.replace('m.diagram?25:Math.max(26,parts[2]/30)', 'm.diagram?16:Math.max(15,parts[2]/58)')
t = re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D\u2B00-\u2BFF\u25A0-\u25FF\u2190-\u21FF\u2300-\u23FF]', '', t)
for a,b in [('◆',''),('◎',''),('▤ ',''),('⛶ ',''),('↗ ',''),('⏸ ',''),('⏹ ',''),('▶ ','')]:
    t = t.replace(a,b)
t = re.sub(r'  +', ' ', t)
t = t.replace('درس جديد ${POINTS.lesson} · ورقة كاملة ${POINTS.paper} · المراجعة والأخطاء والكتاب مجانية. اضغط للسجل وطرق الكسب.',
 'كل التعلم مجاني دائمًا ولو نفدت النقاط · اضغط لضربة الحظ التعليمية وسجل الكسب.')
t = strip_voice(t)  # لا صوت في نسخة الحاسوب إطلاقًا (حمزة 2026-12-25)
# سطح المكتب: لا جسر أندرويد، وprompt() في Electron قد يجمّد الواجهة
t = re.sub(r'try\{prompt\("context:[^}]*\}catch\(e\)\{\}', '', t)
assert 'prompt("context' not in t, "android prompt bridge remnants"
app.write_text(t, encoding="utf-8")
for _f in DST.glob('*.js'):
    _t=_f.read_text(encoding='utf-8'); _t=_t.replace('←','إلى'); _f.write_text(_t,encoding='utf-8')
_css=DST/'style.css'; _t=strip_voice_css(_css.read_text(encoding='utf-8')).replace('content:"✓ "','content:"+ "').replace('content:"✕ "','content:"× "'); _css.write_text(_t,encoding='utf-8')
# إصلاح مراجع الكتاب المكسورة + خرائط مرجعية عالية الدقة + حذف visual غير المستعمل
bd = DST / "book-data.js"; bt = bd.read_text(encoding="utf-8")
for k,v in {'regions':'01-morocco-regions','relief':'02-morocco-relief','climate':'03-morocco-climate','rivers-dams':'04-morocco-rivers-dams','europe':'05-europe-mediterranean','africa':'06-africa','world':'07-world'}.items():
    bt = bt.replace(f'visual-v2/{k}.png', f'maps-v2/{v}.webp').replace(f'visual-v2/{v}.png', f'maps-v2/{v}.webp')
bt = re.sub(r'(visual/[a-z0-9-]+)\.png', r'\1.webp', bt)
bd.write_text(bt, encoding="utf-8")
refs = set(re.findall(r'visual/[a-z0-9-]+\.webp', bt))
for f in (DST/'visual').glob('*.webp'):
    if 'visual/'+f.name not in refs: f.unlink()
hires = ROOT / 'assets/maps-hires-webp'
if hires.is_dir():
    for f in hires.glob('*.webp'): shutil.copy2(f, DST/'maps-v2'/f.name)

# حقن طبقة سطح المكتب في index.html
idx = DST / "index.html"; h = idx.read_text(encoding="utf-8")
shutil.copy2(ROOT / "src/desktop.css", DST / "desktop.css")
shutil.copy2(ROOT / "src/desktop.js", DST / "desktop.js")
h = h.replace('<link rel="stylesheet" href="style.css">',
              '<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="desktop.css">')
h = h.replace('<script src="app.js"></script>',
              '<script src="app.js"></script>\n<script src="desktop.js"></script>')
idx.write_text(h, encoding="utf-8")
total = sum(p.stat().st_size for p in DST.rglob("*") if p.is_file())
print(f"synced {count} files, {total/1e6:.1f} MB -> {DST}")
print("book pages webp:", len(list((DST/'book-pages').glob('*.webp'))))
