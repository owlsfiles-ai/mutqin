import os, sys, json, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import batch3_edu as B3
import interactive_batch1 as IB
ROOT='/workspace/mutqin-maps'
OUT=ROOT+'/previews'

# interactive backdrop for education diagrams: strip text and header/footer chrome only.
# (IB.backdrop also drops rects with x>=1170 as a legend panel, which would erase the
# rightmost column of these RTL diagrams, so it is not used here.)
def backdrop3(fid, fig):
    import re
    svg=fig.svg()
    def keep(m):
        t=m.group(0)
        inner=re.sub(r'<[^>]+>','',t).strip()
        if re.fullmatch(r'\d+', inner): return t  # Gagne event numbers
        y=re.search(r' y="([-\d.]+)"',t); x=re.search(r' x="([-\d.]+)"',t)
        if not (x and y): return ''
        x=float(x.group(1)); y=float(y.group(1))
        if fid=='edu-pedagogical-differentiation' and 'fill="#ffffff"' in t and 212<y<320: return t
        if fid=='edu-vygotsky-zpd' and 1240<=x<=1560 and 250<=y<=550: return t
        return ''
    svg=re.sub(r'<text\b.*?</text>', keep, svg, flags=re.S)
    def drop_rect(m):
        t=m.group(0)
        gy=re.search(r'y="([-\d.]+)"',t); gw=re.search(r'width="([-\d.]+)"',t)
        if not (gy and gw): return t
        y=float(gy.group(1)); w=float(gw.group(1))
        if y<212 and w>1000: return ''
        return t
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
figs={fid:f for fid,f,m in B3.FIGS}
out=[]
for spec in B3.IM:
    fid=spec['fid']; f=figs[fid]
    svg=f'/tmp/{fid}.svg'; png=f'{OUT}/{fid}.png'
    open(svg,'w').write(f.svg())
    subprocess.run(['./render.sh', svg, png], check=True)
    shutil.copy(svg, f'{ROOT}/book/figures/{fid}.svg')
    shutil.copy(png, f'{ROOT}/book/figures/{fid}.png')
    bd=backdrop3(fid, f)
    m=dict(id=fid, labelSize=spec['labelSize'], title=spec['title'], desc=spec['desc'], viewBox='0 0 1600 1100', backdrop=bd, overlay=True, source=spec['source'], regions=spec['regions'], schematic=True, diagram=True, subject=spec['subject'])
    out.append(m)
    print(fid, len(spec['regions']))
json.dump(out, open('/tmp/interactive_batch3.json','w'), ensure_ascii=False)
