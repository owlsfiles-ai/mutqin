from base import *
from shapely.geometry import Polygon, Point, LineString
from shapely.ops import unary_union
FIGS=[]
NE_SRC='حدود البلدان: Natural Earth (ملك عام)'
APPROX='المجالات التاريخية تقريبية مرسومة لأغراض تعليمية، وليست حدودًا رسمية.'
MOR_NOTE='المغرب مرسوم موحدًا مع أقاليمه الجنوبية وفق المنهاج المغربي.'

def land_union(keys=None):
    cs=countries()
    gs=[g for k,(r,g) in cs.items() if keys is None or k in keys]
    return unary_union(gs)

def C(k):
    return countries()[k][1]

def empire_map(fid, title, subtitle, extent, layers, labels, legend, source, note, cities=(), arrows=(), rect=(40,212,1120,810), legend_xy=None, extra=None, subject='تاريخ', rivers_names=()):
    f=Fig(title, subject, subtitle)
    f.header()
    b=BaseMap(f, extent, rect)
    b.countries()
    land=land_union()
    for L in layers:
        g=L['geom']
        if L.get('clip_land', True): g=g.intersection(land)
        b.geom(g, L['fill'], L.get('stroke','#4a3a1a'), L.get('sw',2), L.get('op',0.78), L.get('extra',''))
    for rn in rivers_names:
        pass
    for (lon,lat,name,dx,dy,anchor) in cities:
        b.dot(lon,lat,7,'#8b1e1e')
        b.label(lon,lat,name,23,'#1d1a14',700,anchor,True,dx,dy)
    for a in arrows:
        x1,y1=b.xy(*a[0]); x2,y2=b.xy(*a[1])
        f.arrow(x1,y1,x2,y2,a[2] if len(a)>2 else '#7a1f1f',5,20)
    for (lon,lat,t,size,color) in labels:
        b.label(lon,lat,t,size,color,700)
    if extra: extra(f,b)
    b.end()
    lx,ly = legend_xy or (1190, 230)
    f.legend(lx, ly, legend, w=380)
    f.north(1230, 930)
    f.footer(source, note)
    FIGS.append((fid,f))
    return f

def P(coords): return Polygon(coords)

# ---------- 1. الأدارسة ----------
idrisi=P([(-6.05,35.95),(-5.2,35.95),(-4.2,35.45),(-3.0,35.35),(-1.9,35.25),(-1.25,34.95),(-1.6,34.55),(-2.6,34.35),(-3.6,33.95),(-4.6,33.55),(-5.6,33.55),(-6.4,33.95),(-6.85,34.35),(-6.35,35.0),(-6.05,35.95)])
empire_map('hist-idrisid','دولة الأدارسة (172–375هـ / 789–974م)','أول دولة إسلامية مستقلة بالمغرب، أسسها إدريس الأول ثم اتخذ ابنه إدريس الثاني فاس عاصمة سنة 192هـ/808م',
  (-11.5,29.5,1.5,37.6),
  [dict(geom=idrisi, fill='#2e8b6a')],
  [(-8.6,32.2,'مجال تقريبي لنفوذ الأدارسة',0,'#000')][:0],
  [('#2e8b6a','مجال الأدارسة التقريبي في أوجهم'),('#ece5d3','أراضٍ مجاورة'),('dot','مدن ومراكز','dot')],
  NE_SRC+'؛ المجال التاريخي: مراجع تاريخ المغرب الوسيط المعتمدة في المنهاج.',
  APPROX+' '+MOR_NOTE,
  cities=[(-5.0,34.03,'فاس (العاصمة)',14,30,'start'),(-5.55,34.05,'وليلي',-14,6,'end'),(-5.8,35.78,'طنجة',-14,6,'end'),(-5.37,35.57,'سبتة',16,-8,'start'),
          (-6.0,35.17,'البصرة',-14,10,'end'),(-5.55,34.26,'مكناسة',-14,22,'end'),(-1.32,34.88,'تلمسان',14,6,'start'),(-2.93,35.25,'نكور',0,-14,'middle')],
  rect=(40,212,1120,810))
