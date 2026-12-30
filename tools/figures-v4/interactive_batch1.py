import os, re, json, math, subprocess, shutil
from shapely.geometry import Point, MultiPolygon
import batch1_maps as BM, batch1_geo as BG, batch1_diag as BD, batch1_edu as BE
from figs_common import *
from geo import path_of, Proj
ROOT='/workspace/mutqin-maps'
OUT=ROOT+'/previews'
land=land_union()

def circle_path(x,y,r):
    return f'M{x-r:.1f},{y:.1f}A{r},{r} 0 1 0 {x+r:.1f},{y:.1f}A{r},{r} 0 1 0 {x-r:.1f},{y:.1f}Z'
def rect_path(x,y,w,h):
    return f'M{x:.1f},{y:.1f}L{x+w:.1f},{y:.1f}L{x+w:.1f},{y+h:.1f}L{x:.1f},{y+h:.1f}Z'
def centroid_xy(g,p):
    c=g.representative_point(); return p(c.x,c.y)

MAPS=[]  # dicts

def backdrop(fid, fig, keep_numbers=False):
    svg=fig.svg()
    # drop text so labels can be toggled by the app; keep numeric markers if asked
    def rm(m):
        inner=re.sub(r'<[^>]+>','',m.group(0))
        if keep_numbers and re.fullmatch(r'\s*\d+\s*', inner): return m.group(0)
        return ''
    svg=re.sub(r'<text\b.*?</text>', rm, svg, flags=re.S)
    def rm_out(m):
        x=float(re.search(r'x="([-\d.]+)"',m.group(0)).group(1))
        return '' if x>1150 else m.group(0)
    svg=re.sub(r'<text\b.*?</text>', rm_out, svg, flags=re.S)
    # interactive background: map body only (no header, subtitle pill, legend, north arrow, scale bar, footer)
    def drop_rect(m):
        t=m.group(0)
        gx=re.search(r'x="([-\d.]+)"',t); gy=re.search(r'y="([-\d.]+)"',t); gw=re.search(r'width="([-\d.]+)"',t)
        if not (gx and gy and gw): return t
        x=float(gx.group(1)); y=float(gy.group(1)); w=float(gw.group(1))
        if y<212 and w>1000: return ''
        if x>=1170 and y<1024: return ''
        if 1020<y<950+0: return ''
        if 925<=y<=945 and x>=1300: return ''
        return t
    if not fid.startswith('timeline') and not fid.startswith('edu-'):
        svg=re.sub(r'<rect\b[^>]*>', drop_rect, svg)
        svg=re.sub(r'<g transform="translate\(1[01]\d\d,9\d\d\).*?</g>', '', svg, flags=re.S)
        svg=re.sub(r'<circle cx="15\d\d\.[\d]+"[^>]*/>', '', svg)
        svg=re.sub(r'<polygon points="15\d\d,[^"]*"[^>]*/>', '', svg)
        svg=re.sub(r'<circle cx="1[2-5]\d\d[^"]*"[^>]*/>', '', svg)
        svg=re.sub(r'<(?:path|line|polygon)\b[^>]*/>', lambda m: '' if all(float(v)>1160 for v in re.findall(r'[ML]\s*([\d.]+)', m.group(0)) or [0]) and re.search(r'[ML]\s*[\d.]+', m.group(0)) else m.group(0), svg)
        svg=re.sub(r'<circle cx="15\d\d,[^"]*"[^>]*/>', '', svg)
        svg=re.sub(r'<line x1="40\.0" y1="1024\.0"[^>]*/>', '', svg)
    else:
        svg=re.sub(r'<rect\b[^>]*>', drop_rect, svg)
        svg=re.sub(r'<line x1="40\.0" y1="1024\.0"[^>]*/>', '', svg)
    sp=f'/tmp/bd-{fid}.svg'; pp=f'/tmp/bd-{fid}.png'
    open(sp,'w').write(svg)
    subprocess.run(['./render.sh', sp, pp], check=True)
    from PIL import Image
    im=Image.open(pp).convert('RGB')
    for d in ['web','android/app','desktop/content']:
        os.makedirs(f'{ROOT}/{d}/maps-v2/figures', exist_ok=True)
        im.save(f'{ROOT}/{d}/maps-v2/figures/{fid}.webp', quality=84, method=6)
    im.save(f'{OUT}/{fid}-interactive-backdrop.png')
    return f'maps-v2/figures/{fid}.webp'

def label_at(p, lon, lat, dx, dy, anchor, name, size=23):
    x,y=p(lon,lat)
    w=len(name)*size*0.55
    if anchor=='start': cx=x+dx+w/2
    elif anchor=='end': cx=x+dx-w/2
    else: cx=x+dx
    return round(cx,1), round(y+dy-size*0.35,1)
import ast
def dynasty_calls():
    out={}
    for n in ast.walk(ast.parse(open('batch1_maps.py').read())):
        if isinstance(n, ast.Call) and getattr(n.func,'id',None)=='dynasty':
            fid=ast.literal_eval(n.args[0])
            ext=MA_EXT if ast.unparse(n.args[3])=='MA_EXT' else ast.literal_eval(n.args[3])
            cities=[c for c in eval(ast.unparse(n.args[5]), vars(BM)) if c[2]]
            layers=eval(ast.unparse(n.args[4]), vars(BM))
            out[fid]=dict(title=ast.literal_eval(n.args[1]), subtitle=ast.literal_eval(n.args[2]), extent=ext, cities=cities, layers=layers,
                          source=eval(ast.unparse(n.args[7]), vars(BM)))
    return out
DYN=dynasty_calls()
for k,v in DYN.items(): print(k, v['extent'], len(v['cities']), len(v['layers']))
L_H1='الدرس المرتبط: المغرب الوسيط: من الإمارات المحلية إلى الإمبراطوريات (deep-h1).'
L_H2='الدرس المرتبط: المغرب والأندلس: عدوتان ومصير مشترك (deep-h2).'
CITY_INFO={
'فاس':'أسسها إدريس الثاني، وصارت عاصمة الأدارسة ثم المرينيين، وفيها جامع القرويين.',
'وليلي':'نزل بها إدريس الأول سنة 172هـ الموافقة 789م وبايعته قبائل أوربة، فهي مهد الدولة الإدريسية.',
'طنجة':'ميناء على مضيق جبل طارق، منفذ المغرب نحو الأندلس والبحر المتوسط.',
'سبتة':'ميناء على المضيق كان معبرًا رئيسيًا نحو الأندلس.',
'البصرة':'مدينة أسسها الأدارسة شمال المغرب، وسميت تشبيهًا بالبصرة العراقية.',
'مكناسة':'من حواضر الأدارسة، وموطن قبيلة مكناسة، وستقوم قربها مكناس لاحقًا.',
'تلمسان':'حاضرة المغرب الأوسط، وبلغت إليها حدود النفوذ الإدريسي، وتنافس عليها المرينيون والزيانيون.',
'نكور':'إمارة بني صالح في الريف، ارتبطت بعلاقات مع الأدارسة.',
'سلا':'ميناء على مصب أبي رقراق، وقاعدة للجهاد البحري في العصر المريني.',
'سجلماسة':'بوابة التجارة الصحراوية نحو بلاد السودان عند تافيلالت، ومصدر مهم للذهب.',
'مراكش':'أسسها المرابطون نحو 462هـ الموافقة 1070م، وصارت عاصمة المرابطين والموحدين والسعديين.',
'أودغست':'مركز تجاري في الصحراء جنوبًا، استولى عليه المرابطون سنة 446هـ الموافقة 1054م في طريقهم نحو بلاد السودان.',
'مالقة':'ميناء أندلسي على المتوسط خضع للمرابطين ثم الموحدين.',
'إشبيلية':'حاضرة الأندلس الكبرى، اتخذها الموحدون قاعدة لهم في الأندلس وبنوا فيها صومعة الخيرالدا.',
'قرطبة':'عاصمة الخلافة الأموية سابقًا، وخضعت للمرابطين ثم الموحدين.',
'بلنسية':'مدينة شرق الأندلس، دخلها المرابطون سنة 495هـ الموافقة 1102م.',
'الجزائر':'مدينة على ساحل المغرب الأوسط، وصلت إليها الفتوحات المرابطية والموحدية.',
'تونس':'حاضرة إفريقية، دخلها الموحدون في عهد عبد المؤمن.',
'طرابلس':'أقصى امتداد الموحدين شرقًا في عهد عبد المؤمن.',
'بادس':'ميناء مريني على ساحل الريف المتوسطي.',
'أكادير':'ميناء سوس على الأطلسي.',
'تارودانت':'حاضرة سوس، ومنطلق الدولة السعدية.',
'آسفي':'ميناء على الأطلسي، احتله البرتغاليون ثم استرجعه السعديون.',
'تمبكتو':'حاضرة علمية وتجارية في بلاد السودان، ضمها السعديون بعد حملة 999هـ الموافقة 1591م.',
'غاو':'عاصمة إمبراطورية سنغاي على نهر النيجر، سقطت أمام الحملة السعدية سنة 1591م.',
'وادي المخازن 1578':'موقع معركة وادي المخازن سنة 986هـ الموافقة 1578م، انتصر فيها السعديون على البرتغاليين.',
}
def city_info(name, dyn):
    base=name.replace(' (العاصمة)','')
    return CITY_INFO.get(base, base)+' '+dyn

DYN_INFO={
'hist-idrisid':('مجال الأدارسة التقريبي','دولة الأدارسة: من 172 إلى 375هـ، أي من 789 إلى 974م. أول دولة إسلامية مستقلة بالمغرب، أسسها إدريس الأول، واتخذ ابنه إدريس الثاني فاس عاصمة. امتد نفوذها في شمال المغرب من طنجة إلى تلمسان. المجال تقريبي مرسوم يدويًا استنادًا إلى خرائط الأطالس التاريخية. '+L_H1),
'hist-almoravid':('مجال المرابطين التقريبي في أوجهم','دولة المرابطين: من 448 إلى 541هـ، أي من 1056 إلى 1147م. إمبراطورية مغربية امتدت من غرب إفريقيا وبلاد السودان الغربي إلى الأندلس، وعاصمتها مراكش. المجال تقريبي في أوج الدولة. '+L_H1+' '+L_H2),
'hist-almohad':('مجال الموحدين التقريبي في أوجهم','دولة الموحدين: من 515 إلى 668هـ، أي من 1121 إلى 1269م، بدءًا من قيام حركة ابن تومرت؛ فُتحت مراكش سنة 541هـ الموافقة 1147م. أكبر إمبراطورية مغربية، وحدت المغرب والأندلس والمغرب الأوسط وإفريقية حتى طرابلس. الحد الجنوبي تقريبي عند أطراف الصحراء. '+L_H1+' '+L_H2),
'hist-marinid':('مجال المرينيين التقريبي','دولة المرينيين: من 642 إلى 869هـ، أي من 1244 إلى 1465م. خلفت الموحدين واتخذت فاس عاصمة، وازدهرت في عهدها المدارس. امتد نفوذها في المغرب شمال أطراف الصحراء. '+L_H1),
'hist-saadian':('مجال السعديين في المغرب','دولة السعديين: من 916 إلى 1069هـ، أي من 1510 إلى 1659م. قامت من سوس، وانتصرت في وادي المخازن سنة 986هـ الموافقة 1578م، وبلغت أوجها مع أحمد المنصور. '+L_H1+' الدرس المرتبط أيضًا: من وادي المخازن إلى مؤتمر مدريد (deep-gapcov-h3).'),
}
EXTRA_LAYER={
'hist-marinid':('نفوذ مؤقت نحو تلمسان','امتد نفوذ المرينيين مؤقتًا نحو تلمسان في عهد أبي الحسن وأبي عنان، ثم استقلت عنها الدولة الزيانية. '+L_H1),
'hist-saadian':('بلاد السودان بعد حملة 1591م','أرسل أحمد المنصور حملة عبر الصحراء سنة 999هـ الموافقة 1591م فسيطرت على تمبكتو وغاو في بلاد السودان، وتدفقت مواردها على المغرب. المجال تقريبي حول منحنى النيجر.'),
}
figs={fid:(f,m) for fid,f,m in BM.FIGS+BG.FIGS+BD.FIGS+BE.FIGS}

def add_map(fid, title, desc, regions, source, subject, schematic=False, diagram=False, keep_numbers=False, scale=None, extra=None):
    f,meta=figs[fid]
    m=dict(id=fid, title=title, desc=desc, viewBox='0 0 1600 1100', backdrop=backdrop(fid,f,keep_numbers), overlay=True,
           source=source, regions=regions, subject=subject)
    if schematic: m['schematic']=True
    if diagram: m['diagram']=True
    if scale: m.update(scale)
    if extra: m['extraLabels']=extra
    MAPS.append(m)

for fid,d in DYN.items():
    p=Proj(d['extent'], BM.MAPRECT)
    regs=[]
    layers=d['layers']
    g0=layers[0]['geom'].intersection(land)
    if len(layers)>1 and fid in ('hist-almoravid','hist-almohad'):
        g0=unary_union([g0, layers[1]['geom'].intersection(land)])
    nm,info=DYN_INFO[fid]
    x,y=centroid_xy(g0,p)
    if fid=='hist-idrisid': lx,ly=x,y+70
    else: lx,ly=x,y
    regs.append(dict(name=nm, path=path_of(g0.simplify(0.01),p,1), x=round(x,1), y=round(y,1), r=22, labelLines=[nm.replace(' التقريبي','').replace(' في أوجهم','')], labelX=round(lx,1), labelY=round(ly,1), info=info))
    if len(layers)>1 and fid in EXTRA_LAYER:
        g1=layers[1]['geom'].intersection(land)
        x,y=centroid_xy(g1,p)
        nm,info=EXTRA_LAYER[fid]
        regs.append(dict(name=nm, path=path_of(g1.simplify(0.01),p,1), x=round(x,1), y=round(y,1), r=18, labelLines=[nm], labelX=round(x,1), labelY=round(y+40,1), info=info))
    dynname=d['title'].split(':')[0]
    for lon,lat,name,dx,dy,an in d['cities']:
        x,y=p(lon,lat)
        lx,ly=label_at(p,lon,lat,dx,dy,an,name)
        regs.append(dict(name=name, path=circle_path(x,y,13), x=round(x,1), y=round(y,1), r=16, labelLines=[name], labelX=lx, labelY=ly,
                         info=city_info(name, 'ضمن مجال '+dynname+'.')))
    add_map(fid, d['title'], d['subtitle']+' انقر المجال أو أي مدينة لعرض المعلومات والتواريخ والدرس المرتبط، ثم اختبر موقعك.', regs, d['source'], 'تاريخ')
print(len(MAPS))
# ---------- 1912 ----------
p=Proj(MA_EXT, BG.MAPRECT)
M=BG.M
zones=[
 ('منطقة الحماية الفرنسية', M.difference(BG.span_n).difference(BG.span_s).difference(BG.tangier).difference(BG.ifni),
  'فرضت معاهدة فاس في 30 مارس 1912 الحماية الفرنسية على المغرب، وصارت المنطقة الفرنسية أوسع مناطق النفوذ وعاصمتها الإدارية الرباط. الدرس المرتبط: الحركة الوطنية المغربية (deep-h4).'),
 ('المنطقة الإسبانية الشمالية', M.intersection(BG.span_n),
  'حددت اتفاقية 27 نونبر 1912 منطقة النفوذ الإسباني في شمال المغرب، وتشمل تطوان والعرائش والحسيمة. وكانت الريف مسرح مقاومة محمد بن عبد الكريم الخطابي. الدرس المرتبط: الحركة الوطنية المغربية (deep-h4).'),
 ('منطقة طرفاية الإسبانية', M.intersection(BG.span_s),
  'منطقة نفوذ إسباني في الجنوب بين وادي درعة تقريبًا وبوجدور، ومركزها طرفاية. حدودها تقريبية لأغراض تعليمية.'),
 ('طنجة الدولية', M.intersection(BG.tangier),
  'صارت طنجة منطقة دولية خاضعة لإدارة مشتركة منذ 1923 بموجب النظام الأساسي لسنة 1923، وظلت كذلك حتى الاستقلال.'),
 ('إفني', BG.ifni.intersection(M),
  'جيب ساحلي احتلته إسبانيا، واسترجعه المغرب سنة 1969.'),
]
regs=[]
for nm,g,info in zones:
    x,y=centroid_xy(g,p)
    regs.append(dict(name=nm, path=path_of(g.simplify(0.005),p,1), x=round(x,1), y=round(y,1), r=18, labelLines=[nm], labelX=round(x,1), labelY=round(y+(60 if 'الفرنسية' in nm else 36),1), info=info))
cities1912=[(-5.81,35.78,'طنجة',-40,4,'end'),(-5.37,35.57,'تطوان',20,30,'start'),(-6.15,35.17,'العرائش',-16,26,'end'),(-2.93,35.25,'الحسيمة',0,-14,'middle'),
 (-6.83,34.02,'الرباط',-14,8,'end'),(-5.0,34.03,'فاس',14,8,'start'),(-7.59,33.59,'الدار البيضاء',-14,8,'end'),(-8.01,31.63,'مراكش',14,8,'start'),(-1.91,34.68,'وجدة',14,8,'start'),
 (-9.6,30.42,'أكادير',-14,8,'end'),(-10.18,29.38,'إفني',16,8,'start'),(-12.92,27.94,'طرفاية',16,8,'start'),(-13.2,27.15,'العيون',16,22,'start'),(-15.93,23.68,'الداخلة',16,8,'start')]
CINFO={'الرباط':'مقر الإقامة العامة الفرنسية وإدارة الحماية.','الدار البيضاء':'ميناء رئيسي ومنطلق التوسع الفرنسي بعد 1907.','فاس':'مدينة معاهدة الحماية (30 مارس 1912)، وشهدت انتفاضة أبريل 1912.','وجدة':'احتلتها فرنسا سنة 1907.','تطوان':'مركز المنطقة الإسبانية الشمالية.','الحسيمة':'على ساحل الريف، مجال مقاومة الخطابي.','العيون':'في المجال الصحراوي الجنوبي.','الداخلة':'أقصى الجنوب على الأطلسي.'}
for lon,lat,name,dx,dy,an in cities1912:
    x,y=p(lon,lat); lx,ly=label_at(p,lon,lat,dx,dy,an,name,22)
    regs.append(dict(name=name, path=circle_path(x,y,12), x=round(x,1), y=round(y,1), r=15, labelLines=[name], labelX=lx, labelY=ly, info=CINFO.get(name, name+' سنة 1912.')+' '+('طنجة منطقة دولية منذ 1923.' if name=='طنجة' else '')))
add_map('hist-protectorate-1912','تقسيم المغرب في عهد الحماية سنة 1912م','معاهدة فاس في 30 مارس 1912 فرضت الحماية الفرنسية، واتفاقية 27 نونبر 1912 حددت منطقة النفوذ الإسباني، وطنجة منطقة دولية منذ 1923. انقر أي منطقة أو مدينة لعرض معلوماتها.', regs, figs['hist-protectorate-1912'][0] and 'حدود البلدان: Natural Earth (ملك عام)؛ مناطق النفوذ: تركيب تعليمي تقريبي وفق معاهدة فاس واتفاقية 27 نونبر 1912.', 'تاريخ')

# ---------- regions & density ----------
REG=BG.REG
for fid,densmode in [('geo-morocco-12-regions',False),('geo-morocco-population-density-2024',True)]:
    regs=[]
    for i,(pr,g) in enumerate(REG):
        lon,lat=pr['label_lonlat']; x,y=p(lon,lat)
        nm=pr['name_ar'].replace(' – ','-')
        if densmode:
            area=abs(BG.GEOD.geometry_area_perimeter(g)[0])/1e6
            dens=BG.POP[pr['iso']]/area
            dx,dy={1:(-34,10),4:(24,44)}.get(i+1,(0,0))
            info=f"جهة {nm}. السكان القانونيون حسب إحصاء 2024: {BG.POP[pr['iso']]:,} نسمة. الكثافة التقريبية: {dens:.0f} نسمة/كلم² (محسوبة بمساحات تقريبية من الحدود المبسطة). المصدر: المندوبية السامية للتخطيط (hcp.ma). الدرس المرتبط: السكان والمؤشرات الديمغرافية (deep-gapcov2-g3)."
            lab=[f'{dens:.0f}']
            lx,ly=x+dx,y+dy+4
        else:
            info=f"جهة {nm}. العاصمة: {pr.get('capital_ar','')}. الجهة رقم {i+1} في اللائحة. الدرس المرتبط: الجهوية المتقدمة والحكامة الترابية بالمغرب (deep-c1)."
            lab=[nm]
            lx,ly=x,y+48
        regs.append(dict(name=nm, path=path_of(g.simplify(0.005),p,1), x=round(x,1), y=round(y,1), r=18, labelLines=lab, labelX=round(lx,1), labelY=round(ly,1), info=info))
    if densmode:
        add_map(fid,'الكثافة السكانية بجهات المغرب حسب إحصاء 2024','السكان القانونيون 36,828,330 نسمة. الرقم داخل كل جهة كثافتها التقريبية نسمة/كلم². انقر أي جهة لعرض سكانها وكثافتها.', regs, 'السكان: المندوبية السامية للتخطيط، إحصاء 2024 (hcp.ma)؛ حدود الجهات: geoBoundaries (ODbL 1.0).', 'جغرافيا', keep_numbers=True)
    else:
        add_map(fid,'جهات المغرب الاثنتا عشرة وعواصمها','التقسيم الجهوي لسنة 2015: اثنتا عشرة جهة تشمل جهتي العيون-الساقية الحمراء والداخلة-وادي الذهب. انقر أي جهة لعرض عاصمتها والدرس المرتبط.', regs, 'حدود الجهات: geoBoundaries عبر OpenStreetMap، ODbL 1.0.', 'جغرافيا', keep_numbers=True)

# ---------- relief ----------
UNITS=None
for n in ast.walk(ast.parse(open('batch1_geo.py').read())):
    if isinstance(n, ast.Assign) and getattr(n.targets[0],'id',None)=='units':
        UNITS=eval(ast.unparse(n.value), vars(BG))
SAHARA=None
for n in ast.walk(ast.parse(open('batch1_geo.py').read())):
    if isinstance(n, ast.Assign) and getattr(n.targets[0],'id',None)=='sahara':
        SAHARA=eval(ast.unparse(n.value), vars(BG))
BG.sahara=SAHARA
units=[
 ('جبال الريف', UNITS[0][1], 'سلسلة جبلية شمالية تطل على المتوسط، أعلى قممها تدغين 2456م، وتتميز بأمطار مهمة وتعرية قوية.'),
 ('الأطلس المتوسط', UNITS[1][1], 'جبال متوسطة الارتفاع وغنية بالغابات والينابيع، وتعد خزان المغرب المائي؛ أعلى قممها بناصر 3340م.'),
 ('الأطلس الكبير', UNITS[2][1], 'أعلى السلاسل، فيه توبقال 4167م أعلى قمة في المغرب وشمال إفريقيا، وإغيل مكون 4071م، والعياشي 3747م.'),
 ('الأطلس الصغير', UNITS[3][1], 'سلسلة جنوب الأطلس الكبير تفصله عن المجال الصحراوي، ومن قممها سيروا 3304م.'),
 ('سهل الغرب', UNITS[4][1], 'سهل أطلسي خصب يرويه واد سبو، من أهم مناطق الفلاحة المسقية.'),
 ('الشاوية', UNITS[5][1], 'سهل أطلسي حول الدار البيضاء، يعتمد على الفلاحة البورية وتربية الماشية.'),
 ('دكالة والسهول الأطلسية', UNITS[6][1], 'سهول أطلسية فلاحية تشمل دكالة وعبدة والحوز الغربي.'),
 ('سهل سوس', UNITS[7][1], 'سهل بين الأطلس الكبير والأطلس الصغير، مشهور بالحوامض والخضروات.'),
 ('الهضاب الشرقية', UNITS[8][1], 'هضاب عليا في شرق المغرب، مناخها قاري شبه جاف وتسود فيها تربية الأغنام.'),
]
regs=[]
for nm,g,info in units:
    g=g.intersection(M); x,y=centroid_xy(g,p)
    regs.append(dict(name=nm, path=path_of(g.simplify(0.005),p,1), x=round(x,1), y=round(y,1), r=16, labelLines=[nm], labelX=round(x,1), labelY=round(y+34,1), info=info+' الوحدات تقريبية لأغراض تعليمية.'))
g=BG.sahara.intersection(M); x,y=centroid_xy(g,p)
regs.append(dict(name='المجال الصحراوي', path=path_of(g.simplify(0.005),p,1), x=round(x,1), y=round(y,1), r=18, labelLines=['الصحراء'], labelX=round(x,1), labelY=round(y+40,1), info='مجال صحراوي واسع في الجنوب والجنوب الشرقي، يتميز بالجفاف والواحات والأودية الموسمية.'))
peaks=[(-7.92,31.06,'توبقال','4167م، أعلى قمة في المغرب وشمال إفريقيا، في الأطلس الكبير.'),(-6.45,31.5,'إغيل مكون','4071م، في الأطلس الكبير.'),(-4.95,32.48,'العياشي','3747م، في الأطلس الكبير الشرقي.'),(-4.13,33.6,'بناصر','3340م، أعلى قمم الأطلس المتوسط.'),(-7.6,30.75,'سيروا','3304م، في الأطلس الصغير.'),(-4.6,34.85,'تدغين','2456م، أعلى قمم جبال الريف.')]
for lon,lat,nm,info in peaks:
    x,y=p(lon,lat)
    regs.append(dict(name='قمة '+nm, path=circle_path(x,y,14), x=round(x,1), y=round(y,1), r=15, labelLines=[nm], labelX=round(x+40,1), labelY=round(y-12,1), info=nm+': '+info))
add_map('geo-morocco-relief-units','تضاريس المغرب: الجبال والهضاب والسهول والصحراء','وحدات تضاريسية تقريبية. انقر أي وحدة أو قمة لعرض خصائصها وارتفاعها.', regs, 'Natural Earth (ملك عام)؛ الوحدات التضاريسية رسم تعليمي تقريبي.', 'جغرافيا', keep_numbers=True)
print(len(MAPS))
# ---------- timelines ----------
def timeline_items(fid):
    for n in ast.walk(ast.parse(open('batch1_diag.py').read())):
        if isinstance(n, ast.Call) and getattr(n.func,'id',None)=='timeline' and ast.literal_eval(n.args[0])==fid:
            return ast.literal_eval(n.args[4]), ast.literal_eval(n.args[1]), ast.literal_eval(n.args[3]), ast.literal_eval(n.args[5])
TL_INFO={
'الأدارسة':'أول دولة إسلامية مستقلة بالمغرب، أسسها إدريس الأول، واتخذ إدريس الثاني فاس عاصمة. الدرس المرتبط: المغرب الوسيط (deep-h1).',
'المرابطون':'قامت على يد قبائل صنهاجة الصحراء، وأسس يوسف بن تاشفين مراكش، وعبر المرابطون إلى الأندلس ووحدوها بعد معركة الزلاقة. الدرس المرتبط: المغرب الوسيط (deep-h1).',
'الموحدون':'بدأت الحركة مع ابن تومرت سنة 515هـ الموافقة 1121م، وفتح عبد المؤمن مراكش سنة 541هـ الموافقة 1147م، وسقطت الدولة سنة 668هـ الموافقة 1269م. الدرس المرتبط: المغرب الوسيط (deep-h1).',
'المرينيون':'اتخذوا فاس عاصمة وبنوا المدارس، وبلغوا أوجهم مع أبي الحسن وأبي عنان. الدرس المرتبط: المغرب الوسيط (deep-h1).',
'الوطاسيون':'فترة انتقالية بعد المرينيين، تميزت بالضعف أمام التوسع البرتغالي على السواحل.',
'السعديون':'قاموا من سوس، وانتصروا في معركة وادي المخازن سنة 986هـ الموافقة 1578م، وبلغوا أوجهم مع أحمد المنصور. الدرس المرتبط: من وادي المخازن إلى مؤتمر مدريد (deep-gapcov-h3).',
'العلويون':'الدولة القائمة منذ 1041هـ الموافقة 1631م، ووحد المولى الرشيد البلاد سنة 1076هـ الموافقة 1666م.',
'الميثاق الوطني للتربية والتكوين':'صدر سنة 1999، وحدد التوجهات الكبرى للإصلاح، وأعلنت الفترة 2000–2009 عشرية للتربية والتكوين. الدرس المرتبط: التقويم والدعم والإصلاحات التعليمية (deep-gapcov2-e3).',
'المخطط الاستعجالي':'برنامج 2009–2012 لتسريع تنزيل الميثاق ومعالجة التعثرات. الدرس المرتبط: التقويم والدعم والإصلاحات التعليمية (deep-gapcov2-e3).',
'الرؤية الاستراتيجية':'الرؤية الاستراتيجية 2015–2030 من أجل مدرسة الإنصاف والجودة والارتقاء، الصادرة عن المجلس الأعلى للتربية والتكوين. الدرس المرتبط: التقويم والدعم والإصلاحات التعليمية (deep-gapcov2-e3).',
'القانون الإطار 51.17':'صدر سنة 2019 ليكون قانونًا إطارًا لمنظومة التربية والتكوين والبحث العلمي. الدرس المرتبط: التقويم والدعم والإصلاحات التعليمية (deep-gapcov2-e3).',
'خارطة الطريق':'خارطة الطريق 2022–2026، وتتضمن التزامات لتحسين جودة التعلمات. الدرس المرتبط: التقويم والدعم والإصلاحات التعليمية (deep-gapcov2-e3).',
}
for fid,subj in [('timeline-moroccan-dynasties','تاريخ'),('timeline-education-reforms','علوم التربية')]:
    items,title,sub,src=timeline_items(fid)
    n=len(items); top=262; bot=985; step=(bot-top)/n
    regs=[]
    for k,it in enumerate(items):
        cy=top+step*(k+0.5); x0=70; x1=1360; h=step-16; y0=cy-h/2
        when=it[0]; t=it[1]; detail=it[2]; when2=it[3] if len(it)>3 else None
        dates=f'{when} / {when2}' if when2 else when
        info=f'{t} ({dates}). {detail}. '+TL_INFO.get(t,'')
        regs.append(dict(name=t, path=rect_path(x0,y0,x1-x0+60,h), x=1420, y=round(cy,1), r=30, labelLines=[t, dates], labelX=1180, labelY=round(cy+10,1), info=info))
    add_map(fid, title, sub+' انقر أي حدث لعرض تواريخه وتفاصيله والدرس المرتبط.', regs, src, subj, schematic=True, diagram=True)

# ---------- Bloom ----------
levels=BE.levels
cx=640; base_y=990; top_y=250; n=6; hh=(base_y-top_y)/n; half_base=520
BL_INFO={
'التذكر':'أدنى مستويات المجال المعرفي: استرجاع المعلومات كما هي. أمثلة أفعال: يحدد، يسمي، يذكر، يعرّف. مثال: اذكر تاريخ معركة وادي المخازن.',
'الفهم':'بناء معنى من المعلومات. أمثلة أفعال: يشرح، يلخص، يصنف، يقارن. مثال: اشرح أسباب معركة وادي المخازن.',
'التطبيق':'استعمال إجراء أو قاعدة في وضعية معينة. أمثلة أفعال: يطبق، يحسب، ينجز، يستعمل. مثال: احسب الكثافة السكانية لجهة معينة.',
'التحليل':'تفكيك المادة إلى أجزائها وإبراز العلاقات بينها. أمثلة أفعال: يميز، ينظم، يستنتج، يحلل. مثال: حلل وثيقة تاريخية وميز بين الأسباب والنتائج.',
'التقويم':'إصدار حكم وفق معايير ومقاييس. أمثلة أفعال: ينقد، يحكم، يبرر، يقيّم. مثال: قيّم مدى وجاهة رأي في وثيقة.',
'الإبداع':'أعلى المستويات في التصنيف المنقح: إنتاج بنية جديدة متماسكة. أمثلة أفعال: يصمم، يبتكر، يخطط، ينتج. مثال: صمم خطاطة تلخص مراحل درس.',
}
regs=[]
for i,(name,desc,verbs,col) in enumerate(levels):
    yb=base_y-i*hh; yt=yb-hh
    wb=half_base*(1-i/n); wt=half_base*(1-(i+1)/n)
    path=f'M{cx-wb:.1f},{yb:.1f}L{cx+wb:.1f},{yb:.1f}L{cx+wt:.1f},{yt:.1f}L{cx-wt:.1f},{yt:.1f}Z'
    ym=(yb+yt)/2
    regs.append(dict(name=name, path=path, x=cx, y=round(ym,1), r=24, labelLines=[name, verbs], labelX=cx, labelY=round(ym-4,1), info=f'المستوى {i+1}: {name}. {desc}. '+BL_INFO[name]+' الدرس المرتبط: التخطيط والأهداف والكفايات (deep-gapcov2-e4).'))
add_map('edu-bloom-taxonomy','هرم بلوم للأهداف التربوية: التصنيف المنقح','تصنيف أندرسون وكراثول 2001: ستة مستويات معرفية من التذكر إلى الإبداع. انقر أي مستوى لعرض وصفه وأمثلة أفعاله.', regs, 'تركيب تعليمي أصلي وفق Anderson & Krathwohl (2001).', 'ديداكتيك', schematic=True, diagram=True)

# ---------- didactic triangle ----------
def ell_path(x,y,rx,ry):
    return f'M{x-rx},{y}A{rx},{ry} 0 1 0 {x+rx},{y}A{rx},{ry} 0 1 0 {x-rx},{y}Z'
regs=[
 dict(name='المعرفة', path=ell_path(800,330,190,92), x=800, y=330, r=30, labelLines=['المعرفة','المحتوى والمضامين الدراسية'], labelX=800, labelY=326, info='قطب المعرفة: المحتوى والمضامين الدراسية التي يراد تعلمها، وهي موضوع العلاقة الديداكتيكية. الدرس المرتبط: ديداكتيك التاريخ والجغرافيا (deep-gapcov2-d4).'),
 dict(name='المدرس', path=ell_path(360,880,190,92), x=360, y=880, r=30, labelLines=['المدرس','ينظم الوضعيات ويوجه التعلم'], labelX=360, labelY=876, info='قطب المدرس: ينظم الوضعيات التعليمية ويوجه التعلم ويدبر العقد الديداكتيكي. الدرس المرتبط: ديداكتيك التاريخ والجغرافيا (deep-gapcov2-d4).'),
 dict(name='المتعلم', path=ell_path(1240,880,190,92), x=1240, y=880, r=30, labelLines=['المتعلم','يبني معارفه ويتفاعل مع الوضعية'], labelX=1240, labelY=876, info='قطب المتعلم: يبني معارفه ويتفاعل مع الوضعيات التي ينظمها المدرس. الدرس المرتبط: ديداكتيك التاريخ والجغرافيا (deep-gapcov2-d4).'),
 dict(name='التدريس', path=rect_path(330,540,330,110), x=495, y=595, r=24, labelLines=['التدريس','علاقة المدرس بالمعرفة'], labelX=495, labelY=585, info='التدريس: العلاقة بين المدرس والمعرفة، وتشمل اختيار المضامين وتنظيمها ونقلها ديداكتيكيًا (النقل الديداكتيكي).'),
 dict(name='التعلم', path=rect_path(940,540,330,110), x=1105, y=595, r=24, labelLines=['التعلم','علاقة المتعلم بالمعرفة'], labelX=1105, labelY=585, info='التعلم: العلاقة بين المتعلم والمعرفة، أي بناء المتعلم لمعارفه وتفاعله مع المحتوى.'),
 dict(name='التكوين', path=rect_path(635,905,330,110), x=800, y=960, r=24, labelLines=['التكوين','علاقة المدرس بالمتعلم'], labelX=800, labelY=950, info='التكوين: العلاقة بين المدرس والمتعلم، وتشمل التوجيه والتواصل والتدبير، وينظمها العقد الديداكتيكي.'),
]
add_map('edu-didactic-triangle','المثلث الديداكتيكي','ثلاثة أقطاب: المدرس والمتعلم والمعرفة، والعلاقات بينها: التدريس والتعلم والتكوين. انقر أي قطب أو علاقة لعرض شرحها.', regs, 'تركيب تعليمي أصلي وفق نموذج المثلث الديداكتيكي المتداول في ديداكتيك المواد.', 'ديداكتيك', schematic=True, diagram=True)
json.dump(MAPS, open('/tmp/interactive_maps.json','w'), ensure_ascii=False)
print(len(MAPS), [ (m['id'], len(m['regions'])) for m in MAPS])
