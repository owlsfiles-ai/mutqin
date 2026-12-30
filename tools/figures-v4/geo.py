import shapefile, math, json
from shapely.geometry import shape, Polygon, MultiPolygon, LineString, MultiLineString, box
from shapely.ops import unary_union
SRC='/workspace/mutqin-maps-src/'

def _read(path):
    sf=shapefile.Reader(path, encoding='utf-8')
    out=[]
    for sr in sf.iterShapeRecords():
        g=shape(sr.shape.__geo_interface__)
        out.append((sr.record.as_dict(), g))
    return out

_countries=None
def countries():
    global _countries
    if _countries is None:
        raw=_read(SRC+'ne_10m_admin_0_countries/ne_10m_admin_0_countries.shp')
        merged={}
        for rec,g in raw:
            k=rec['ADM0_A3']
            if k in ('SAH',): k='MAR'   # Morocco shown whole incl. southern provinces, as in the curriculum
            if not g.is_valid: g=g.buffer(0)
            if k in merged:
                merged[k]=(merged[k][0], unary_union([merged[k][1], g]))
            else:
                merged[k]=(rec,g)
        _countries=merged
    return _countries

def rivers():
    return _read(SRC+'ne_10m_rivers_lake_centerlines/ne_10m_rivers_lake_centerlines.shp')

class Proj:
    """Equirectangular with standard parallel; extent=(lon0,lat0,lon1,lat1) fitted into rect (x,y,w,h)."""
    def __init__(self, extent, rect, pad=0):
        lon0,lat0,lon1,lat1=extent
        self.k=math.cos(math.radians((lat0+lat1)/2))
        x,y,w,h=rect
        x+=pad;y+=pad;w-=2*pad;h-=2*pad
        gw=(lon1-lon0)*self.k; gh=(lat1-lat0)
        s=min(w/gw, h/gh)
        self.s=s
        self.ox=x+(w-gw*s)/2 - lon0*self.k*s
        self.oy=y+(h-gh*s)/2 + lat1*s
        self.extent=extent
    def __call__(self, lon, lat):
        return (self.ox+lon*self.k*self.s, self.oy-lat*self.s)
    def km_per_px(self, lat):
        return 111.32*math.cos(math.radians(lat))/(self.k*self.s)

def _rings(geom):
    if geom.is_empty: return []
    if isinstance(geom, Polygon): return [geom]
    if hasattr(geom,'geoms'):
        r=[]
        for g in geom.geoms: r+=_rings(g)
        return r
    return []

def path_of(geom, proj, prec=1, clip=None):
    if clip is not None:
        geom=geom.intersection(clip)
    d=[]
    if isinstance(geom,(LineString,MultiLineString)) or geom.geom_type in ('LineString','MultiLineString'):
        lines=[geom] if geom.geom_type=='LineString' else list(geom.geoms)
        for ln in lines:
            pts=[proj(x,y) for x,y in ln.coords]
            if len(pts)<2: continue
            d.append('M'+'L'.join(f'{a:.{prec}f},{b:.{prec}f}' for a,b in pts))
        return ''.join(d)
    for p in _rings(geom):
        for ring in [p.exterior]+list(p.interiors):
            pts=[proj(x,y) for x,y in ring.coords]
            if len(pts)<3: continue
            d.append('M'+'L'.join(f'{a:.{prec}f},{b:.{prec}f}' for a,b in pts)+'Z')
    return ''.join(d)

def bbox_clip(extent, m=2):
    lon0,lat0,lon1,lat1=extent
    return box(lon0-m, lat0-m, lon1+m, lat1+m)
