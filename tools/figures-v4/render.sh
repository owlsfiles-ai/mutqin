#!/bin/bash
# usage: render.sh in.svg out.png [width]
in=$(realpath "$1"); out="$2"; w=${3:-1600}
h=$(python3 -c "import re;s=open('$in').read();m=re.search(r'viewBox=\"0 0 ([\d.]+) ([\d.]+)',s);print(int(round($w*float(m.group(2))/float(m.group(1)))))")
timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=$w,$((h+150)) --screenshot="$out" "file://$in" >/dev/null 2>&1
python3 -c "from PIL import Image; im=Image.open('$out'); im.crop((0,0,$w,$h)).save('$out')"
