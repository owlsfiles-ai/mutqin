from base import *
from shapely.geometry import Polygon, Point, LineString
from shapely.ops import unary_union
FIGS=[]   # (id, fig, meta)
NE='حدود البلدان: Natural Earth (ملك عام)'
GB='حدود الجهات: geoBoundaries عبر OpenStreetMap، ODbL 1.0، © OpenStreetMap contributors'
APPROX='المجالات التاريخية تقريبية مرسومة لأغراض تعليمية، وليست حدودًا رسمية.'
MOR_NOTE='المغرب مرسوم موحدًا مع أقاليمه الجنوبية وفق المنهاج المغربي.'
MA_EXT=(-17.6,20.4,-0.6,36.2)

def land_union():
    return unary_union([g for k,(r,g) in countries().items()])

def C(k):
    return countries()[k][1]

def P(coords): return Polygon(coords)

def sea_labels(f,b,items):
    for lon,lat,t in items:
        b.label(lon,lat,t,24,'#2b6a8a',600)

def country_labels(f,b,items):
    for lon,lat,t in items:
        b.label(lon,lat,t,22,'#5a5142',500)
