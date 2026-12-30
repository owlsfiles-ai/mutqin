from html import escape
FONT="'Noto Kufi Arabic','Noto Sans Arabic','Noto Naskh Arabic',sans-serif"
W,H=1600,1100
THEMES={
 'تاريخ':'#8a4b1f','جغرافيا':'#1f6f5c','مواطنة':'#6b3fa0','ديداكتيك':'#1f4f8a','علوم التربية':'#b5651d'
}
import re
def esc(t):
    t=str(t)
    t=re.sub(r"[A-Za-z][A-Za-z0-9 .,+-]*[A-Za-z0-9.]|[A-Za-z]", lambda m: "\u2066"+m.group(0)+"\u2069", t)
    t=re.sub(r"\s+/\s+", " \u00b7 ", t)
    def _rng(m):
        a,b=re.split('[\u2013\u2012-]', m.group(1),1)
        return 'من '+a+' إلى '+b+(m.group(2) or '')
    t=re.sub(r'(?<!\d)(?<!\d\.)(\d+[\u2013\u2012-]\d+)(?!\d)(?!\.\d)(\s*(?:هـ|م))?', _rng, t)
    return escape(t, quote=True)

class Fig:
    def __init__(self, title, subject, subtitle='', w=W, h=H):
        self.w=w; self.h=h; self.title=title; self.subject=subject; self.subtitle=subtitle
        self.parts=[]; self.defs=[]
    def add(self, s): self.parts.append(s)
    def rect(self,x,y,w,h,fill,stroke='none',sw=1,rx=0,op=1,extra=''):
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" opacity="{op}" {extra}/>')
    def text(self,x,y,t,size=26,fill='#222',weight=500,anchor='middle',halo=False,extra=''):
        hs=f' stroke="#ffffff" stroke-width="{max(3,size*0.18):.1f}" paint-order="stroke" stroke-linejoin="round"' if halo else ''
        self.add(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}" font-weight="{weight}" text-anchor="{anchor}"{hs} {extra}>{esc(t)}</text>')
    def lines(self,x,y,ls,size=26,fill='#222',weight=500,anchor='middle',halo=False,lh=1.25):
        for i,t in enumerate(ls):
            self.text(x,y+i*size*lh,t,size,fill,weight,anchor,halo)
    def circle(self,x,y,r,fill,stroke='#fff',sw=3):
        self.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def path(self,d,fill='none',stroke='none',sw=1,op=1,extra=''):
        if not d: return
        self.add(f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" opacity="{op}" stroke-linejoin="round" stroke-linecap="round" {extra}/>')
    def line(self,x1,y1,x2,y2,stroke='#333',sw=2,dash=None,extra=''):
        dd=f' stroke-dasharray="{dash}"' if dash else ''
        self.add(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{sw}"{dd} {extra}/>')
    def arrow(self,x1,y1,x2,y2,color='#333',sw=4,head=16):
        import math
        a=math.atan2(y2-y1,x2-x1)
        bx=x2-head*math.cos(a); by=y2-head*math.sin(a)
        self.line(x1,y1,bx,by,color,sw)
        p1=(x2,y2); p2=(bx+head*0.55*math.sin(a), by-head*0.55*math.cos(a)); p3=(bx-head*0.55*math.sin(a), by+head*0.55*math.cos(a))
        self.add('<polygon points="'+' '.join(f'{p[0]:.1f},{p[1]:.1f}' for p in (p1,p2,p3))+f'" fill="{color}"/>')
    def clip_start(self,x,y,w,h,rx=18):
        cid=f'clip{len(self.defs)}'
        self.defs.append(f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/></clipPath>')
        self.add(f'<g clip-path="url(#{cid})">')
    def clip_end(self):
        self.add('</g>')
    def header(self):
        c=THEMES.get(self.subject,'#1f4f8a')
        self.rect(0,0,self.w,self.h,'#fbf8f1')
        self.rect(24,20,self.w-48,118,c,rx=26)
        self.text(self.w-70,92,self.title,46,'#fff',700,'end')
        self.text(70,92,self.subject,30,'#fff',500,'start')
        if self.subtitle:
            size=24; maxw=1400
            est=len(self.subtitle)*size*0.5
            if est<=maxw:
                self.rect(self.w/2-740,150,1480,46,'#fff',stroke=c,sw=2,rx=23)
                self.text(self.w/2,182,self.subtitle,size,c,500)
            else:
                words=self.subtitle.split(); lines=['']
                for wd in words:
                    if len((lines[-1]+' '+wd).strip())*size*0.5>maxw and lines[-1]: lines.append(wd)
                    else: lines[-1]=(lines[-1]+' '+wd).strip()
                self.rect(self.w/2-740,144,1480,62,'#fff',stroke=c,sw=2,rx=23)
                for k,ln in enumerate(lines[:2]): self.text(self.w/2,170+k*28,ln,22,c,500)
    def footer(self, source, note=''):
        y=self.h-62
        self.line(40,y-14,self.w-40,y-14,'#c9bfa8',2)
        self.text(self.w-40,y+12,'المصدر: '+source,18,'#4a4438',500,'end')
        if note: self.text(self.w-40,y+38,note,17,'#6b6354',400,'end')
        self.text(40,y+38,'مُتقِن — رسم تعليمي أصلي',17,'#6b6354',400,'start')
    def north(self,x,y,s=1.0):
        self.add(f'<g transform="translate({x},{y}) scale({s})"><circle r="34" fill="rgba(255,255,255,.9)" stroke="#5a5446" stroke-width="2"/><polygon points="0,-28 9,8 0,2 -9,8" fill="#222"/><text y="-38" font-size="22" text-anchor="middle" font-weight="700" fill="#222">ش</text></g>')
    def scalebar(self,x,y,proj,lat,km):
        px=km/proj.km_per_px(lat)
        self.rect(x,y,px,10,'#222')
        self.rect(x+px/2,y,px/2,10,'#fff','#222',2)
        self.text(x,y+32,'0',18,'#222',500)
        self.text(x+px,y+32,f'{km} كلم',18,'#222',500)
    def legend(self,x,y,items,title='المفتاح',w=330,size=22):
        wrapped=[]
        for it in items:
            lab=it[1]; maxc=int((w-78)/(size*0.52))
            words=lab.split(); lines=[]; cur=''
            for wd in words:
                if len((cur+' '+wd).strip())>maxc and cur: lines.append(cur); cur=wd
                else: cur=(cur+' '+wd).strip()
            if cur: lines.append(cur)
            wrapped.append(lines or [''])
        h=52+sum(max(38, 14+len(l)*30) for l in wrapped)
        self.rect(x,y,w,h,'rgba(255,255,255,.93)','#8a8068',2,rx=14)
        self.text(x+w-18,y+34,title,24,'#222',700,'end')
        yy=y+52
        for i,(color,label,*rest) in enumerate(items):
            lines=wrapped[i]
            kind=rest[0] if rest else 'box'
            if kind=='dot': self.circle(x+w-34,yy+10,11,color,'#333',1.5)
            elif kind=='line': self.line(x+w-52,yy+10,x+w-16,yy+10,color,5)
            elif kind=='dash': self.line(x+w-52,yy+10,x+w-16,yy+10,color,4,'8 6')
            elif kind=='tri': self.add(f'<polygon points="{x+w-34},{yy-2} {x+w-22},{yy+20} {x+w-46},{yy+20}" fill="{color}" stroke="#333" stroke-width="1.5"/>')
            elif kind=='none': pass
            elif kind=='sq': self.rect(x+w-46,yy-2,24,24,color,'#333',1.5)
            else: self.rect(x+w-50,yy-2,34,24,color,'#555',1.2,rx=3)
            for li,ln in enumerate(lines): self.text(x+w-62,yy+18+li*30,ln,size,'#222',500,'end')
            yy+=max(38, 14+len(lines)*30)
        return h
    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}" lang="ar" role="img" aria-label="{esc(self.title)}">'
                f'<title>{esc(self.title)}</title><style>text{{font-family:{FONT}}}</style>'
                +''.join(self.defs)+''.join(self.parts)+'</svg>')
