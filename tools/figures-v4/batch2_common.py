from figs_common import *
from shapely.geometry import LineString, box as _box
import json

MAPRECT=(40,212,1110,812)
LEG=(1180,226)
FIGS=[]   # (fid, fig, meta)
IM=[]     # interactive specs
M=C('MAR')

def new_map(fid,title,subject,subtitle,extent=MA_EXT,rect=MAPRECT):
    f=Fig(title,subject,subtitle); f.header()
    b=BaseMap(f, extent, rect)
    return f,b

def dot_label(b, lon, lat, name, dx=0, dy=0, anchor='middle', r=6.5, color='#7a1f1f', size=22):
    b.dot(lon,lat,r,color); b.label(lon,lat,name,size,'#1d1a14',700,anchor,True,dx,dy)

def finish(fid, f, b, legend, source, note, subject, scale=200, lat=28, legend_w=390):
    b.end()
    f.legend(LEG[0],LEG[1],legend,w=legend_w)
    f.north(1230,940); f.scalebar(1330,935,b.p,lat,scale)
    f.footer(source, note)
    FIGS.append((fid,f,dict(subject=subject)))

def pt(p, lon, lat, name, info, lines=None):
    x,y=p(lon,lat)
    return dict(name=name, kind='point', x=round(x,1), y=round(y,1), r=15, labelLines=lines or [name], labelX=round(x,1), labelY=round(y-22,1), info=info, _ll=(lon,lat))

def area(p, g, name, info, lines=None, simplify=0.005, r=18):
    c=g.representative_point(); x,y=p(c.x,c.y)
    return dict(name=name, kind='area', path=path_of(g.simplify(simplify),p,1), x=round(x,1), y=round(y,1), r=r, labelLines=lines or [name], labelX=round(x,1), labelY=round(y,1), info=info)

def arrow_line(f, b, pts, color='#7a1f1f', sw=5, head=20, dash=None):
    xy=[b.xy(*q) for q in pts]
    if dash:
        d='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in xy)
        f.path(d,'none',color,sw,1,f'stroke-dasharray="{dash}"')
    else:
        for i in range(len(xy)-2):
            f.line(xy[i][0],xy[i][1],xy[i+1][0],xy[i+1][1],color,sw)
        f.arrow(xy[-2][0],xy[-2][1],xy[-1][0],xy[-1][1],color,sw,head)

SRC_HIST=NE+'؛ المجالات والمسارات التاريخية: تركيب تعليمي تقريبي من مراجع تاريخ المغرب المعتمدة في المنهاج.'
