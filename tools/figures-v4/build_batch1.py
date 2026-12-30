import os, subprocess, shutil
from PIL import Image
import batch1_maps as B, batch1_geo as G, batch1_diag as D, batch1_edu as E
ROOT='/workspace/mutqin-maps'
OUT=ROOT+'/previews'
os.makedirs(OUT, exist_ok=True)
figs=B.FIGS+G.FIGS+D.FIGS+E.FIGS
for fid,f,m in figs:
    svg=f'/tmp/{fid}.svg'; png=f'{OUT}/{fid}.png'
    open(svg,'w').write(f.svg())
    subprocess.run(['./render.sh', svg, png], check=True)
    im=Image.open(png).convert('RGB')
    assert im.size==(1600,1100), (fid, im.size)
    web=f'{ROOT}/web/plates'
    im.save(f'{web}/{fid}.png', optimize=True)
    im.resize((800,550), Image.LANCZOS).save(f'{web}/{fid}.webp', quality=86, method=6)
    for d in ['android/app/plates','desktop/content/plates']:
        shutil.copy(f'{web}/{fid}.png', f'{ROOT}/{d}/{fid}.png')
        shutil.copy(f'{web}/{fid}.webp', f'{ROOT}/{d}/{fid}.webp')
    im.resize((2400,1650), Image.LANCZOS).save(f'{ROOT}/android/app/plates-hires/{fid}.webp', quality=86, method=6)
    im.resize((3200,2200), Image.LANCZOS).save(f'{ROOT}/android/app/plates-hires/{fid}.jpg', quality=88, optimize=True)
    shutil.copy(f'{ROOT}/android/app/plates-hires/{fid}.webp', f'{ROOT}/desktop/content/plates-hires/{fid}.webp')
    print(fid, m.get('subject'))
