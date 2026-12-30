#!/usr/bin/env python3
"""Regenerate educational plates as filled, readable infographics.

Design fixes from the expert council: no missing-glyph separators, no clipped
footer, no mostly-empty rows, and a visual diagram band on every plate.
"""
import ast
import math
import os
import random
import re

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "app", "plates")
os.makedirs(OUT, exist_ok=True)
W, H = 1600, 2200
FK = "/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf"
FN = "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Regular.ttf"
FNB = "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf"
FSB = "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def load_plates():
    plates = {}
    for name in ("make_plates.py", "make_plates2.py"):
        tree = ast.parse(open(os.path.join(ROOT, name), encoding="utf-8").read())
        for node in tree.body:
            if isinstance(node, ast.Assign) and getattr(node.targets[0], "id", "") in {"PLATES", "PLATES_OLD"}:
                for item in ast.literal_eval(node.value):
                    plates[item[0]] = item
    return list(plates.values())


def clean(text):
    text = str(text)
    text = text.replace("—", "،").replace("–", " إلى ").replace("-", " إلى ")
    text = text.replace("+", " فأكثر").replace("/", " و").replace("%", " بالمئة")
    text = re.sub(r"\s+", " ", text).strip(" ،")
    return text


def fit_font(draw, text, path, start, max_width, minimum=34):
    size = start
    while size > minimum:
        f = font(path, size)
        if draw.textlength(text, font=f, direction="rtl") <= max_width:
            return f
        size -= 4
    return font(path, minimum)


def wrap(draw, text, f, max_width):
    words, lines, line = clean(text).split(), [], ""
    for word in words:
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=f, direction="rtl") <= max_width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def draw_centered(draw, box, text, f, fill, spacing=8):
    x0, y0, x1, y1 = box
    lines = wrap(draw, text, f, x1 - x0 - 36)
    heights = [draw.textbbox((0, 0), line, font=f, direction="rtl")[3] for line in lines]
    total = sum(heights) + spacing * max(0, len(lines) - 1)
    y = y0 + max(0, (y1 - y0 - total) // 2)
    for line, h in zip(lines, heights):
        draw.text(((x0 + x1) // 2, y), line, font=f, fill=fill, anchor="ma", direction="rtl")
        y += h + spacing
    return lines


def lighten(color, amount=0.82):
    return tuple(round(c + (255 - c) * amount) for c in color)


def darken(color, amount=0.28):
    return tuple(round(c * (1 - amount)) for c in color)


PROMPTS = [
    "عرّف بدقة، ثم اذكر مثالًا واحدًا.",
    "فسّر العلاقة السببية أو المجالية.",
    "قارن مع عنصر قريب وبيّن الفرق.",
    "اربطه بوثيقة أو خريطة أو مبيان.",
    "اذكر خطأ شائعًا وصحّحه.",
    "لخّص دلالته في جواب المباراة.",
    "وظّفه في وضعية تعليمية قصيرة.",
    "حدّد مؤشرًا أو دليلًا يدعمه.",
    "رتّبه زمنيًا أو مجاليًا مع التعليل.",
    "استخرج منه سؤال تقويم وجوابه.",
    "بيّن حدوده أو شروط تحققه.",
    "اختم بخلاصة قابلة للتوظيف.",
]


def diagram(draw, slug, items, color, box):
    x0, y0, x1, y1 = box
    draw.rounded_rectangle(box, 42, fill=(255, 255, 255), outline=lighten(color, .45), width=4)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2 + 18
    accent = (201, 162, 39)
    if slug in {"timeline", "resistance", "piaget", "oral", "exam"}:
        draw.line([(x0 + 100, cy), (x1 - 100, cy)], fill=color, width=10)
        n = min(6, len(items))
        for i in range(n):
            x = x1 - 130 - i * ((x1 - x0 - 260) // max(1, n - 1))
            draw.ellipse([x - 42, cy - 42, x + 42, cy + 42], fill=color if i % 2 == 0 else accent)
            draw.text((x, cy - 25), str(i + 1), font=font(FSB, 42), fill="white", anchor="mm")
            if i:
                draw.polygon([(x + 62, cy), (x + 92, cy - 18), (x + 92, cy + 18)], fill=darken(color))
        caption = "اقرأ التسلسل من اليمين إلى اليسار، وعلّل كل انتقال."
    elif slug in {"regions", "relief", "climate", "world", "africa", "europe", "sahara", "water", "medina", "heritage"}:
        # Stylised teaching map: contour bands, river/route and located points.
        for k in range(6):
            inset = k * 42
            draw.rounded_rectangle([x0 + 90 + inset, y0 + 105 + inset // 2, x1 - 90 - inset, y1 - 45 - inset // 2],
                                   90, outline=lighten(color, .25 + k * .11), width=7)
        pts = [(x1 - 250, y0 + 120), (cx + 130, cy - 55), (cx - 80, cy + 35), (x0 + 250, y1 - 120)]
        draw.line(pts, fill=accent, width=12, joint="curve")
        for i, (x, y) in enumerate(pts):
            draw.ellipse([x - 34, y - 34, x + 34, y + 34], fill=color)
            draw.text((x, y), str(i + 1), font=font(FSB, 36), fill="white", anchor="mm")
        draw.rounded_rectangle([x0 + 92, y0 + 112, x0 + 190, y0 + 238], 24, fill=(255,255,255), outline=lighten(color,.45), width=3)
        draw.polygon([(x0 + 141, y0 + 126), (x0 + 116, y0 + 182), (x0 + 166, y0 + 182)], fill=darken(color))
        draw.text((x0 + 141, y0 + 190), "شمال", font=font(FNB, 34), fill=darken(color), anchor="ma", direction="rtl")
        caption = "مخطط تعليمي تقريبي: حدّد الموقع، ثم فسّر العلاقات المجالية."
    elif slug in {"population", "urban", "agriculture", "industry"}:
        base = y1 - 105
        draw.line([(x0 + 110, base), (x1 - 110, base)], fill=darken(color), width=7)
        heights = [.34, .55, .42, .68, .49, .61]
        bw = (x1 - x0 - 300) // len(heights)
        for i, ratio in enumerate(heights):
            x = x1 - 150 - (i + 1) * bw
            top = base - int((y1 - y0 - 190) * ratio)
            draw.rounded_rectangle([x + 14, top, x + bw - 14, base], 18,
                                   fill=color if i % 2 == 0 else accent)
            draw.text((x + bw // 2, top - 34), str(i + 1), font=font(FSB, 36), fill=darken(color), anchor="mm")
        caption = "مخطط مفاهيمي للترتيب والعلاقات، لا يمثل قيمًا عددية."
    else:
        # Learning cycle / concept network.
        radius_x, radius_y = 430, 150
        points = []
        for i in range(6):
            a = math.pi * 2 * i / 6 - math.pi / 2
            points.append((cx + int(math.cos(a) * radius_x), cy + int(math.sin(a) * radius_y)))
        draw.line(points + [points[0]], fill=lighten(color, .25), width=9, joint="curve")
        draw.ellipse([cx - 150, cy - 78, cx + 150, cy + 78], fill=lighten(color, .88), outline=color, width=5)
        draw_centered(draw, (cx - 145, cy - 72, cx + 145, cy + 72), "فهم وتوظيف وتقويم", font(FK, 40), darken(color))
        for i, (x, y) in enumerate(points):
            draw.ellipse([x - 48, y - 48, x + 48, y + 48], fill=color if i % 2 == 0 else accent)
            draw.text((x, y), str(i + 1), font=font(FSB, 44), fill="white", anchor="mm")
        caption = "دورة تعلم: نشاط، تغذية راجعة، إصلاح، ثم توظيف جديد."
    draw.rounded_rectangle([x0 + 180, y0 + 18, x1 - 180, y0 + 82], 30, fill=(255,255,255), outline=lighten(color,.55), width=3)
    draw.text((cx, y0 + 50), caption, font=font(FNB, 36), fill=darken(color), anchor="mm", direction="rtl")


def render(plate):
    slug, title, subtitle, items, note, color = plate
    title, subtitle, note = clean(title), clean(subtitle), clean(note)
    items = [clean(x) for x in items]
    img = Image.new("RGB", (W, H), (250, 246, 236))
    d = ImageDraw.Draw(img, "RGBA")
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=(250 - int(12 * t), 246 - int(10 * t), 236 - int(8 * t)))
    random.seed(abs(hash(slug)) % 10000)
    for _ in range(5000):
        x, y = random.randrange(W), random.randrange(H)
        d.ellipse([x, y, x + 3, y + 3], fill=color + (18,))

    # Identity strip: flowering open book, abstract and owl-free.
    d.rounded_rectangle([64, 54, W - 64, 350], 48, fill=color)
    d.line([(105, 225), (240, 258), (375, 225)], fill=(255, 255, 255), width=11, joint="curve")
    d.line([(105, 225), (118, 292), (240, 322), (362, 292), (375, 225)], fill=(255, 255, 255), width=10, joint="curve")
    d.line([(240, 258), (240, 322)], fill=(255, 255, 255), width=9)
    d.line([(140, 252), (218, 272)], fill=(167, 230, 198), width=7)
    d.line([(340, 252), (262, 272)], fill=(167, 230, 198), width=7)
    for x, y in [(185, 145), (240, 112), (295, 145)]:
        d.line([(240, 245), (x, y + 38)], fill=(167, 230, 198), width=7)
        d.line([(x - 25, y - 28), (x - 18, y + 28), (x, y + 42), (x + 18, y + 28), (x + 25, y - 28), (x + 8, y - 8), (x, y - 34), (x - 8, y - 8), (x - 25, y - 28)], fill=(255, 255, 255), width=8, joint="curve")
    title_f = fit_font(d, title, FK, 82, 1080, 48)
    d.text((W - 105, 105), title, font=title_f, fill="white", anchor="ra", direction="rtl")
    sub_f = fit_font(d, subtitle, FN, 50, 1080, 36)
    d.text((W - 105, 235), subtitle, font=sub_f, fill=(255, 243, 205), anchor="ra", direction="rtl")

    diagram(d, slug, items, color, (64, 386, W - 64, 850))

    # Two-column learning cards fill the page and turn labels into tasks.
    cols = 2
    gap, margin, top = 28, 64, 886
    card_w = (W - margin * 2 - gap) // cols
    rows = math.ceil(len(items) / cols)
    footer_h = 190
    available = H - top - footer_h - 58
    card_h = min(250, (available - gap * (rows - 1)) // rows)
    for i, item in enumerate(items):
        row, col = divmod(i, cols)
        # RTL reading order: first card at right.
        x1 = W - margin - col * (card_w + gap)
        x0 = x1 - card_w
        y0 = top + row * (card_h + gap)
        y1 = y0 + card_h
        d.rounded_rectangle([x0, y0, x1, y1], 34, fill=(255, 255, 255), outline=lighten(color, .42), width=4)
        d.ellipse([x1 - 92, y0 + 24, x1 - 28, y0 + 88], fill=color)
        d.text((x1 - 60, y0 + 56), str(i + 1), font=font(FSB, 38), fill="white", anchor="mm")
        item_f = fit_font(d, item, FNB, 46, card_w - 150, 34)
        lines = wrap(d, item, item_f, card_w - 150)
        y = y0 + 24
        for line in lines[:3]:
            d.text((x1 - 112, y), line, font=item_f, fill=(23, 53, 42), anchor="ra", direction="rtl")
            y += 58
        prompt = PROMPTS[i % len(PROMPTS)]
        py = y + 10 if card_h < 190 else max(y + 18, y1 - 118)
        d.line([(x0 + 34, py - 8), (x1 - 34, py - 8)], fill=lighten(color, .55), width=3)
        draw_centered(d, (x0 + 24, py, x1 - 24, y1 - 46), prompt, font(FN, 31 if card_h < 190 else 34), darken(color))
        if card_h >= 190:
            d.rounded_rectangle([x1 - 58, y1 - 42, x1 - 28, y1 - 14], 6, outline=color, width=4)
            d.text((x1 - 72, y1 - 28), "تحقق ذاتي", font=font(FN, 30), fill=darken(color), anchor="rm", direction="rtl")

    fy = H - footer_h - 34
    d.rounded_rectangle([64, fy, W - 64, H - 34], 38, fill=(254, 243, 199), outline=(201, 162, 39), width=4)
    draw_centered(d, (100, fy + 18, W - 100, H - 52), "الخلاصة: " + note, font(FNB, 42), (104, 64, 8), spacing=6)
    path = os.path.join(OUT, slug + ".png")
    img.save(path, optimize=True)
    return path, os.path.getsize(path)


if __name__ == "__main__":
    total = 0
    for plate in load_plates():
        path, size = render(plate)
        total += size
        print(os.path.basename(path), size)
    print("TOTAL", total)
