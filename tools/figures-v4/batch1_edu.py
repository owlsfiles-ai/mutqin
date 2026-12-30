from figs_common import *

# ---------- Bloom (revised 2001) ----------
f=Fig('هرم بلوم للأهداف التربوية: التصنيف المنقح','ديداكتيك','تصنيف أندرسون وكراثول 2001: ستة مستويات معرفية من التذكر إلى الإبداع، ويُقرأ من القاعدة إلى القمة')
f.header()
levels=[
 ('التذكر','استرجاع المعلومات من الذاكرة','يحدد، يسمي، يذكر، يعرّف','#cfe3f5'),
 ('الفهم','بناء معنى من الرسائل الشفوية والمكتوبة','يشرح، يلخص، يصنف، يقارن','#bcd8ef'),
 ('التطبيق','استعمال إجراء في وضعية معينة','يطبق، يحسب، ينجز، يستعمل','#a6cbe8'),
 ('التحليل','تفكيك المادة إلى أجزائها وبيان العلاقات بينها','يميز، ينظم، يستنتج، يحلل','#f6d7a7'),
 ('التقويم','إصدار حكم وفق معايير ومقاييس','ينقد، يحكم، يبرر، يقيّم','#f2c48a'),
 ('الإبداع','وضع العناصر معًا في بنية جديدة ومتماسكة','يصمم، يبتكر، يخطط، ينتج','#e8a35c'),
]
cx=640; base_y=990; top_y=250; n=6
hh=(base_y-top_y)/n
half_base=520
for i,(name,desc,verbs,col) in enumerate(levels):
    yb=base_y-i*hh; yt=yb-hh
    wb=half_base*(1-i/n); wt=half_base*(1-(i+1)/n)
    pts=f"{cx-wb:.1f},{yb:.1f} {cx+wb:.1f},{yb:.1f} {cx+wt:.1f},{yt:.1f} {cx-wt:.1f},{yt:.1f}"
    f.add(f'<polygon points="{pts}" fill="{col}" stroke="#ffffff" stroke-width="4"/>')
    ym=(yb+yt)/2
    f.text(cx, ym-6, name, 34, '#1d1a14', 700)
    f.text(cx, ym+28, verbs, 21, '#3a3326', 500)
    # side description to the right
    lx=1230
    f.line(cx+wb-10, ym, lx-10, ym, '#8a8068', 2, '6 5')
    f.text(1560, ym+8, desc, 21, '#333', 500, 'end')
f.text(1560, 232, 'وصف المستوى', 22, '#1f4f8a', 700, 'end')
# arrow of complexity on left
f.arrow(70, base_y-10, 70, top_y+10, '#1f4f8a', 6, 24)
f.add(f'<text x="105" y="{(base_y+top_y)/2:.1f}" font-size="24" fill="#1f4f8a" font-weight="700" text-anchor="middle" transform="rotate(-90 105 {(base_y+top_y)/2:.1f})">تزداد درجة التعقيد المعرفي</text>')
f.footer('تركيب تعليمي أصلي وفق: Anderson & Krathwohl (2001), A Taxonomy for Learning, Teaching, and Assessing.',
         'الأفعال المقترحة أمثلة إرشادية لصياغة الأهداف، ويُراعى مستوى المتعلمين وطبيعة المادة.')
FIGS.append(('edu-bloom-taxonomy', f, dict(subject='ديداكتيك', lessons=[], book=[], regions=[])))

# ---------- didactic triangle ----------
f=Fig('المثلث الديداكتيكي','ديداكتيك','ثلاثة أقطاب: المدرس والمتعلم والمعرفة، والعلاقات بينها: التدريس والتكوين والتعلم')
f.header()
T=(800,330); L=(360,880); S=(1240,880)
def node(p, title, sub, col):
    x,y=p
    f.add(f'<ellipse cx="{x}" cy="{y}" rx="190" ry="92" fill="{col}" stroke="#ffffff" stroke-width="5"/>')
    f.text(x, y-4, title, 40, '#fff', 700)
    f.text(x, y+40, sub, 22, '#fff', 500)
# edges
def edge(a,b,col):
    f.line(a[0],a[1],b[0],b[1],col,8)
edge(T,L,'#8a4b1f'); edge(T,S,'#1f6f5c'); edge(L,S,'#6b3fa0')
node(T,'المعرفة','المحتوى والمضامين الدراسية','#1f4f8a')
node(L,'المدرس','ينظم الوضعيات ويوجه التعلم','#8a4b1f')
node(S,'المتعلم','يبني معارفه ويتفاعل مع الوضعية','#1f6f5c')
# relation labels
f.rect(330,540,330,110,'#ffffff','#8a4b1f',3,rx=16)
f.text(495,585,'التدريس',30,'#8a4b1f',700)
f.text(495,624,'علاقة المدرس بالمعرفة',21,'#444',500)
f.rect(940,540,330,110,'#ffffff','#1f6f5c',3,rx=16)
f.text(1105,585,'التعلم',30,'#1f6f5c',700)
f.text(1105,624,'علاقة المتعلم بالمعرفة',21,'#444',500)
f.rect(635,905,330,110,'#ffffff','#6b3fa0',3,rx=16)
f.text(800,950,'التكوين',30,'#6b3fa0',700)
f.text(800,989,'علاقة المدرس بالمتعلم',21,'#444',500)
f.footer('تركيب تعليمي أصلي وفق نموذج المثلث الديداكتيكي المتداول في ديداكتيك المواد (جون هاوساي وأعلام الديداكتيك).',
         'العقد الديداكتيكي ينظم العلاقة بين المدرس والمتعلم حول المعرفة، ولكل قطب دور في بناء التعلم.')
FIGS.append(('edu-didactic-triangle', f, dict(subject='ديداكتيك', lessons=[], book=[], regions=[])))
