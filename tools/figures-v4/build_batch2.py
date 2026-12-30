import os, sys, json, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import batch2_hist, batch2_hist2, batch2_hist3, batch2_africa, batch2_geo, batch2_geo2, batch2_geo3
import interactive_batch1 as IB
from batch2_common import FIGS, IM
from PIL import Image
ROOT='/workspace/mutqin-maps'
OUT=ROOT+'/previews'
os.makedirs(OUT+'/interactive', exist_ok=True)
figs={fid:f for fid,f,m in FIGS}
def circle_path(x,y,r):
    return f'M{x-r:.1f},{y:.1f}A{r},{r} 0 1 0 {x+r:.1f},{y:.1f}A{r},{r} 0 1 0 {x-r:.1f},{y:.1f}Z'
out=[]
for spec in IM:
    fid=spec['fid']; f=figs[fid]
    svg=f'/tmp/{fid}.svg'; png=f'{OUT}/{fid}.png'
    open(svg,'w').write(f.svg())
    subprocess.run(['./render.sh', svg, png], check=True)
    shutil.copy(svg, f'{ROOT}/book/figures/{fid}.svg')
    shutil.copy(png, f'{ROOT}/book/figures/{fid}.png')
    bd=IB.backdrop(fid, f, spec.get('keep_numbers', False))
    regs=[]
    for r in spec['regions']:
        rr={k:v for k,v in r.items() if k not in ('kind','_ll')}
        if r['kind']=='point':
            rr['path']=circle_path(r['x'], r['y'], 12)
        regs.append(rr)
    m=dict(id=fid, labelSize=22, title=spec['title'], desc=spec['desc'], viewBox='0 0 1600 1100', backdrop=bd, overlay=True, source=spec['source'], regions=regs)
    out.append(m)
    print(fid, len(regs))
json.dump(out, open('/tmp/interactive_batch2.json','w'), ensure_ascii=False)
