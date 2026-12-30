from geo import *
from svg import *
C=countries()
ext=(-17.6,20.4,-0.6,36.2)
f=Fig('خريطة تجريبية','جغرافيا','اختبار')
f.header()
rect=(40,210,1520,800)
p=Proj(ext,rect)
clip=bbox_clip(ext)
f.rect(40,210,1520,800,'#cfe6f2',rx=18)
for k,(rec,g) in C.items():
    if not g.intersects(clip): continue
    f.path(path_of(g,p,1,clip),'#e8e0cc','#7a705c',1.2)
f.path(path_of(C['MAR'][1],p,1),'#f3d9a4','#5a4a2a',2)
f.footer('Natural Earth (ملك عام)')
open('/tmp/test1.svg','w').write(f.svg())
