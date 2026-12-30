import json
from shapely.geometry import shape, Polygon, MultiPolygon, Point
from shapely.ops import unary_union
from geo import *
from svg import *
REPO='/workspace/mutqin-maps/'
SEA='#cfe6f2'; LAND='#ece5d3'; BORDER='#8a7f68'; MOR='#f6e3b8'

_regions=None
def regions():
    global _regions
    if _regions is None:
        d=json.load(open(REPO+'web/maps-v2/data/morocco-regions.geojson'))
        _regions=[(f['properties'], shape(f['geometry']).buffer(0)) for f in d['features']]
    return _regions

def morocco():
    return countries()['MAR'][1]

class BaseMap:
    def __init__(self, fig, extent, rect, sea=SEA):
        self.f=fig; self.extent=extent; self.rect=rect
        self.p=Proj(extent, rect)
        self.clip=bbox_clip(extent, 3)
        x,y,w,h=rect
        fig.rect(x,y,w,h,sea,rx=18)
        fig.clip_start(x,y,w,h)
    def countries(self, fill=LAND, skip=(), stroke=BORDER, sw=1.0, highlight=None):
        for k,(rec,g) in countries().items():
            if k in skip or not g.intersects(self.clip): continue
            fl=highlight.get(k, fill) if highlight else fill
            self.f.path(path_of(g.simplify(0.01), self.p, 1, self.clip), fl, stroke, sw)
    def geom(self, g, fill, stroke='#5a4a2a', sw=1.5, op=1, extra='', simplify=0.0):
        if simplify: g=g.simplify(simplify)
        self.f.path(path_of(g, self.p, 1, self.clip), fill, stroke, sw, op, extra)
    def line_geom(self, g, stroke, sw=2, dash=None, op=1):
        extra=f'stroke-dasharray="{dash}"' if dash else ''
        self.f.path(path_of(g.intersection(self.clip), self.p, 1), 'none', stroke, sw, op, extra)
    def xy(self, lon, lat): return self.p(lon, lat)
    def label(self, lon, lat, t, size=24, fill='#222', weight=600, anchor='middle', halo=True, dx=0, dy=0):
        x,y=self.p(lon,lat); self.f.text(x+dx,y+dy,t,size,fill,weight,anchor,halo)
    def dot(self, lon, lat, r=8, fill='#b3261e', stroke='#fff'):
        x,y=self.p(lon,lat); self.f.circle(x,y,r,fill,stroke,2.5); return x,y
    def end(self):
        self.f.clip_end()
        x,y,w,h=self.rect
        self.f.rect(x,y,w,h,'none','#8a8068',2,rx=18)

def poly(coords):
    return Polygon(coords)
