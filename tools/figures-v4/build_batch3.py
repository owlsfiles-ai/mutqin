import os, sys, json, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import batch3_edu as B3
import interactive_batch1 as IB
ROOT='/workspace/mutqin-maps'
OUT=ROOT+'/previews'
figs={fid:f for fid,f,m in B3.FIGS}
out=[]
for spec in B3.IM:
    fid=spec['fid']; f=figs[fid]
    svg=f'/tmp/{fid}.svg'; png=f'{OUT}/{fid}.png'
    open(svg,'w').write(f.svg())
    subprocess.run(['./render.sh', svg, png], check=True)
    shutil.copy(svg, f'{ROOT}/book/figures/{fid}.svg')
    shutil.copy(png, f'{ROOT}/book/figures/{fid}.png')
    bd=IB.backdrop(fid, f)
    m=dict(id=fid, labelSize=spec['labelSize'], title=spec['title'], desc=spec['desc'], viewBox='0 0 1600 1100', backdrop=bd, overlay=True, source=spec['source'], regions=spec['regions'], schematic=True, diagram=True, subject=spec['subject'])
    out.append(m)
    print(fid, len(spec['regions']))
json.dump(out, open('/tmp/interactive_batch3.json','w'), ensure_ascii=False)
