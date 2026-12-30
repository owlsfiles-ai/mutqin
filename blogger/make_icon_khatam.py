from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np, math, os
from scipy import ndimage

# أصول الهوية يزوّدها الباني محليًا: ضع صورتي الميم في مجلد ومرّره
# عبر متغير البيئة MUTQIN_IDENTITY_SRC أو عدّل المسار أدناه.
SRC=os.environ.get("MUTQIN_IDENTITY_SRC","identity-src")
A=f"{SRC}/meem-khatam-A-black-on-white-a9ce5019.png"
B=f"{SRC}/meem-khatam-B-gold-on-green-c3843ecd.png"
OUT="/tmp/meem-icon/out"; os.makedirs(OUT,exist_ok=True)

# --- extract meem mask literally from A (largest non-frame component) ---
g=np.array(Image.open(A).convert("L"))
lab,n=ndimage.label(g<160)
objs=ndimage.find_objects(lab)
best=None
for i,s in enumerate(objs,1):
    w=s[1].stop-s[1].start; h=s[0].stop-s[0].start; area=int((lab[s]==i).sum())
    if area>20000 and w<1000 and h<1100: best=(i,s)
i,s=best
alpha=np.where(lab[s]==i,255,0).astype(np.uint8)
meem_mask=Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(1.2))
print("meem bbox",s,meem_mask.size)

def gradient(size, top, bottom):
    t=np.linspace(0,1,size[1])[:,None]
    arr=(np.array(top)[None,None,:]*(1-t[:,:,None])+np.array(bottom)[None,None,:]*t[:,:,None])
    return Image.fromarray(np.repeat(arr,size[0],axis=1).astype(np.uint8)).convert("RGBA")

def emerald_bg(S):
    y,x=np.mgrid[0:S,0:S]
    d=np.sqrt(((x-S/2)/(S*0.72))**2+((y-S/2)/(S*0.72))**2)
    d=np.clip(d,0,1)
    center=np.array([16,68,50]); edge=np.array([5,32,24])
    arr=center[None,None,:]*(1-d[:,:,None])+edge[None,None,:]*d[:,:,None]
    return Image.fromarray(arr.astype(np.uint8)).convert("RGBA")

def star_points(cx,cy,r_out,r_in,rot=-90):
    pts=[]
    for k in range(16):
        r=r_out if k%2==0 else r_in
        a=math.radians(rot+k*22.5)
        pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return pts

def paste_meem(canvas, cx, cy, width):
    w=width; h=int(width*meem_mask.size[1]/meem_mask.size[0])
    m=meem_mask.resize((w,h),Image.LANCZOS)
    gold=gradient((w,h),(240,205,130),(190,132,58))
    gold.putalpha(m)
    canvas.alpha_composite(gold,(int(cx-w/2),int(cy-h/2)))

def icon(S, detailed):
    SS=S*4
    im=emerald_bg(SS); d=ImageDraw.Draw(im)
    cx=cy=SS/2
    gold=(216,178,106,255)
    if detailed:
        d.ellipse([SS*0.045,SS*0.045,SS*0.955,SS*0.955],outline=gold,width=int(SS*0.008))
        d.line(star_points(cx,cy,SS*0.455,SS*0.375)+[star_points(cx,cy,SS*0.455,SS*0.375)[0]],fill=gold,width=int(SS*0.010),joint="curve")
        octp=[(cx+SS*0.345*math.cos(math.radians(-90+k*45+22.5)),cy+SS*0.345*math.sin(math.radians(-90+k*45+22.5))) for k in range(8)]
        d.line(octp+[octp[0]],fill=(216,178,106,200),width=int(SS*0.006),joint="curve")
        paste_meem(im,cx,cy+SS*0.01,int(SS*0.52))
    else:
        pts=star_points(cx,cy,SS*0.47,SS*0.385)
        d.line(pts+[pts[0]],fill=gold,width=int(SS*0.038),joint="curve")
        paste_meem(im,cx,cy+SS*0.01,int(SS*0.60))
    return im.resize((S,S),Image.LANCZOS)

for S,det in [(512,True),(180,True),(32,False),(16,False)]:
    icon(S,det).convert("RGB").save(f"{OUT}/favicon-{S}.png")
icon(512,True).convert("RGB").save(f"{OUT}/mutqin-icon-512.png")
ico=icon(256,False)
ico.save(f"{OUT}/favicon.ico",sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])

# --- emblem crop from B (faithful) ---
b=Image.open(B).convert("RGB")
emblem=b.crop((215,215,2185,2185))  # circle emblem region
emblem.resize((1024,1024),Image.LANCZOS).save(f"{OUT}/logo-emblem.png")

def emblem_disc(size):
    e=emblem.resize((size,size),Image.LANCZOS).convert("RGBA")
    m=Image.new("L",(size*4,size*4),0); ImageDraw.Draw(m).ellipse([0,0,size*4,size*4],fill=255)
    e.putalpha(m.resize((size,size),Image.LANCZOS))
    return e

AMIRI=os.environ.get("AMIRI_BOLD_TTF","Amiri-Bold.ttf")
def text_img(txt,px,color):
    f=ImageFont.truetype(AMIRI,px)
    tmp=Image.new("RGBA",(10,10)); bb=ImageDraw.Draw(tmp).textbbox((0,0),txt,font=f)
    im=Image.new("RGBA",(bb[2]-bb[0]+40,bb[3]-bb[1]+40),(0,0,0,0))
    ImageDraw.Draw(im).text((20-bb[0],20-bb[1]),txt,font=f,fill=color)
    return im

# horizontal logo: emblem right (RTL start), name to its left
W,H=2400,900
logo=Image.new("RGBA",(W,H))
bg=emerald_bg(1600).resize((W,H)); logo.alpha_composite(bg)
e=emblem_disc(760); logo.alpha_composite(e,(W-830,70))
t=text_img("مُتقِن والوافي",300,(245,236,214,255))
logo.alpha_composite(t,((W-860-t.size[0])//2,240))
d=ImageDraw.Draw(logo)
x1=(W-860-t.size[0])//2+30; x2=x1+t.size[0]-60
d.line([x1,640,x2,640],fill=(216,178,106,255),width=6)
cx=(x1+x2)//2
d.polygon(star_points(cx,640,26,17),fill=(216,178,106,255))
sub=text_img("لمباراة التعليم بالمغرب",110,(216,178,106,255))
logo.alpha_composite(sub,((W-860-sub.size[0])//2,665))
logo.convert("RGB").save(f"{OUT}/logo-horizontal.png")

# square logo: emblem + name stacked
S=1400
sq=emerald_bg(S)
e=emblem_disc(880); sq.alpha_composite(e,((S-880)//2,60))
t=text_img("مُتقِن والوافي",190,(245,236,214,255))
sq.alpha_composite(t,((S-t.size[0])//2,975))
d=ImageDraw.Draw(sq); d.line([S//2-260,1245,S//2+260,1245],fill=(216,178,106,255),width=5)
d.polygon(star_points(S//2,1245,24,15),fill=(216,178,106,255))
sq.convert("RGB").save(f"{OUT}/logo-square.png")

# contact sheet for visual check (16/32 enlarged nearest)
sheet=Image.new("RGB",(1600,1100),(240,240,240)); d=ImageDraw.Draw(sheet)
sheet.paste(Image.open(f"{OUT}/favicon-512.png").resize((512,512)),(20,20))
sheet.paste(Image.open(f"{OUT}/favicon-180.png"),(560,20))
sheet.paste(Image.open(f"{OUT}/favicon-32.png").resize((256,256),Image.NEAREST),(780,20))
sheet.paste(Image.open(f"{OUT}/favicon-16.png").resize((256,256),Image.NEAREST),(1060,20))
sheet.paste(Image.open(f"{OUT}/logo-horizontal.png").resize((1067,400)),(20,560))
sheet.paste(Image.open(f"{OUT}/logo-square.png").resize((400,400)),(1130,560))
sheet.save("/tmp/meem-icon/contact.png")
print(os.listdir(OUT))

# ---- v2 fixes ----
def icon2(S, detailed):
    SS=S*4
    im=emerald_bg(SS); d=ImageDraw.Draw(im); cx=cy=SS/2; gold=(222,186,112,255)
    if detailed:
        d.ellipse([SS*0.045,SS*0.045,SS*0.955,SS*0.955],outline=gold,width=int(SS*0.008))
        pts=star_points(cx,cy,SS*0.455,SS*0.325)
        d.line(pts+[pts[0]],fill=gold,width=int(SS*0.010),joint="curve")
        octp=[(cx+SS*0.345*math.cos(math.radians(-90+k*45+22.5)),cy+SS*0.345*math.sin(math.radians(-90+k*45+22.5))) for k in range(8)]
        d.line(octp+[octp[0]],fill=(222,186,112,190),width=int(SS*0.006),joint="curve")
        paste_meem(im,cx,cy+SS*0.01,int(SS*0.54))
    else:
        pts=star_points(cx,cy,SS*0.475,SS*0.345)
        d.polygon(pts,fill=(18,74,56,255))
        d.line(pts+[pts[0]],fill=gold,width=int(SS*0.030),joint="curve")
        paste_meem(im,cx,cy+SS*0.01,int(SS*0.68))
    return im.resize((S,S),Image.LANCZOS)

for S,det in [(512,True),(180,True),(32,False),(16,False)]:
    icon2(S,det).convert("RGB").save(f"{OUT}/favicon-{S}.png")
icon2(512,True).convert("RGB").save(f"{OUT}/mutqin-icon-512.png")
icon2(256,False).save(f"{OUT}/favicon.ico",sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])

NOTO="/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf"
def text2(txt,px,color,font=NOTO):
    f=ImageFont.truetype(font,px)
    tmp=Image.new("RGBA",(10,10)); bb=ImageDraw.Draw(tmp).textbbox((0,0),txt,font=f)
    im=Image.new("RGBA",(bb[2]-bb[0]+40,bb[3]-bb[1]+40),(0,0,0,0))
    ImageDraw.Draw(im).text((20-bb[0],20-bb[1]),txt,font=f,fill=color)
    return im

W,H=2400,900
logo=Image.new("RGBA",(W,H)); logo.alpha_composite(emerald_bg(1600).resize((W,H)))
logo.alpha_composite(emblem_disc(760),(W-830,70))
t=text2("مُتقِن والوافي",280,(245,236,214,255))
tx=(W-860-t.size[0])//2; logo.alpha_composite(t,(tx,150))
d=ImageDraw.Draw(logo); y=150+t.size[1]+55
d.line([tx+30,y,tx+t.size[0]-30,y],fill=(222,186,112,255),width=6)
d.polygon(star_points(W//2-430,y,26,17),fill=(222,186,112,255))
sub=text2("لمباراة التعليم بالمغرب",105,(222,186,112,255))
logo.alpha_composite(sub,((W-860-sub.size[0])//2,y+45))
logo.convert("RGB").save(f"{OUT}/logo-horizontal.png")

S=1400; sq=emerald_bg(S)
sq.alpha_composite(emblem_disc(840),((S-840)//2,50))
t=text2("مُتقِن والوافي",185,(245,236,214,255))
sq.alpha_composite(t,((S-t.size[0])//2,930))
d=ImageDraw.Draw(sq); y=930+t.size[1]+40
d.line([S//2-260,y,S//2+260,y],fill=(222,186,112,255),width=5)
d.polygon(star_points(S//2,y,24,15),fill=(222,186,112,255))
sq.convert("RGB").save(f"{OUT}/logo-square.png")

sheet=Image.new("RGB",(1600,1100),(240,240,240))
sheet.paste(Image.open(f"{OUT}/favicon-512.png").resize((512,512)),(20,20))
sheet.paste(Image.open(f"{OUT}/favicon-180.png"),(560,20))
sheet.paste(Image.open(f"{OUT}/favicon-32.png").resize((256,256),Image.NEAREST),(780,20))
sheet.paste(Image.open(f"{OUT}/favicon-16.png").resize((256,256),Image.NEAREST),(1060,20))
sheet.paste(Image.open(f"{OUT}/favicon-16.png").resize((64,64),Image.NEAREST),(1350,20))
sheet.paste(Image.open(f"{OUT}/logo-horizontal.png").resize((1067,400)),(20,560))
sheet.paste(Image.open(f"{OUT}/logo-square.png").resize((400,400)),(1130,560))
sheet.save("/tmp/meem-icon/contact2.png")
print("v2 done")

# ---- v3 icon: true khatam = two overlapping squares, bolder meem ----
from PIL import ImageFilter as IF
meem_bold=meem_mask.filter(IF.MaxFilter(9))
def paste_meem3(canvas,cx,cy,width,solid=False):
    w=width; h=int(width*meem_bold.size[1]/meem_bold.size[0])
    m=meem_bold.resize((w,h),Image.LANCZOS)
    gold=Image.new("RGBA",(w,h),(242,208,134,255)) if solid else gradient((w,h),(244,214,142),(198,140,64))
    gold.putalpha(m); canvas.alpha_composite(gold,(int(cx-w/2),int(cy-h/2)))

def square_pts(cx,cy,r,rot):
    return [(cx+r*math.cos(math.radians(rot+k*90)),cy+r*math.sin(math.radians(rot+k*90))) for k in range(4)]

def icon3(S,detailed):
    SS=S*4; im=emerald_bg(SS); d=ImageDraw.Draw(im); cx=cy=SS/2; gold=(222,186,112,255)
    if detailed:
        d.ellipse([SS*0.045,SS*0.045,SS*0.955,SS*0.955],outline=gold,width=int(SS*0.008))
        for rot in (-90,-45):
            p=square_pts(cx,cy,SS*0.455,rot); d.line(p+[p[0]],fill=gold,width=int(SS*0.009),joint="curve")
        octp=[(cx+SS*0.345*math.cos(math.radians(-90+k*45)),cy+SS*0.345*math.sin(math.radians(-90+k*45))) for k in range(8)]
        d.line(octp+[octp[0]],fill=(222,186,112,190),width=int(SS*0.006),joint="curve")
        paste_meem3(im,cx,cy+SS*0.01,int(SS*0.56))
    else:
        # filled khatam silhouette (union of two squares) via mask
        m=Image.new("L",(SS,SS),0); md=ImageDraw.Draw(m)
        for rot in (-90,-45): md.polygon(square_pts(cx,cy,SS*0.475,rot),fill=255)
        fill=Image.new("RGBA",(SS,SS),(20,80,60,255)); fill.putalpha(m); im.alpha_composite(fill)
        for rot in (-90,-45):
            p=square_pts(cx,cy,SS*0.475,rot); d.line(p+[p[0]],fill=gold,width=int(SS*0.026),joint="curve")
        paste_meem3(im,cx,cy+SS*0.01,int(SS*0.70),solid=True)
    return im.resize((S,S),Image.LANCZOS)

for S,det in [(512,True),(180,True),(32,False),(16,False)]:
    icon3(S,det).convert("RGB").save(f"{OUT}/favicon-{S}.png")
icon3(512,True).convert("RGB").save(f"{OUT}/mutqin-icon-512.png")
icon3(256,False).save(f"{OUT}/favicon.ico",sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])
sheet=Image.new("RGB",(1500,620),(240,240,240))
sheet.paste(Image.open(f"{OUT}/favicon-512.png").resize((512,512)),(20,20))
sheet.paste(Image.open(f"{OUT}/favicon-180.png"),(560,20))
sheet.paste(Image.open(f"{OUT}/favicon-32.png").resize((256,256),Image.NEAREST),(780,20))
sheet.paste(Image.open(f"{OUT}/favicon-16.png").resize((256,256),Image.NEAREST),(1060,20))
sheet.paste(Image.open(f"{OUT}/favicon-32.png").resize((32,32)),(560,240))
sheet.paste(Image.open(f"{OUT}/favicon-16.png"),(620,240))
sheet.save("/tmp/meem-icon/contact3.png")
print("v3 done")

# ---- v4 detailed: v1 star polygon + vertex-up octagon + bold meem ----
def icon4(S):
    SS=S*4; im=emerald_bg(SS); d=ImageDraw.Draw(im); cx=cy=SS/2; gold=(222,186,112,255)
    d.ellipse([SS*0.045,SS*0.045,SS*0.955,SS*0.955],outline=gold,width=int(SS*0.008))
    pts=star_points(cx,cy,SS*0.455,SS*0.375)
    d.line(pts+[pts[0]],fill=gold,width=int(SS*0.010),joint="curve")
    octp=[(cx+SS*0.345*math.cos(math.radians(-90+k*45)),cy+SS*0.345*math.sin(math.radians(-90+k*45))) for k in range(8)]
    d.line(octp+[octp[0]],fill=(222,186,112,190),width=int(SS*0.006),joint="curve")
    paste_meem3(im,cx,cy+SS*0.01,int(SS*0.56))
    return im.resize((S,S),Image.LANCZOS)
for S in (512,180):
    icon4(S).convert("RGB").save(f"{OUT}/favicon-{S}.png")
icon4(512).convert("RGB").save(f"{OUT}/mutqin-icon-512.png")
print("v4 done")
