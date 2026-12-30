#!/usr/bin/env python3
"""Professional app icon: flowering open book, emerald/gold, no owl."""
import os
from PIL import Image, ImageEnhance, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "identity", "app-icon-foreground-1024.png")
IDENTITY = os.path.join(ROOT, "identity")
RES = os.path.join(ROOT, "android", "res")


def foreground(size=1024, occupancy=0.80):
    src = Image.open(SRC).convert("RGBA")
    bbox = src.getchannel("A").getbbox()
    mark = src.crop(bbox)
    mark = ImageEnhance.Color(mark).enhance(1.18)
    mark = ImageEnhance.Contrast(mark).enhance(1.08)
    target_w = int(size * occupancy)
    target_h = round(mark.height * target_w / mark.width)
    if target_h > int(size * 0.72):
        target_h = int(size * 0.72)
        target_w = round(mark.width * target_h / mark.height)
    mark = mark.resize((target_w, target_h), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(mark, ((size - target_w) // 2, int(size * 0.52 - target_h / 2)))
    return canvas


def background(size=1024):
    img = Image.new("RGB", (size, size))
    px = img.load()
    top, bottom = (8, 84, 62), (14, 140, 102)
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * size)
            px[x, y] = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
    return img.convert("RGBA")


def main():
    fg = foreground()
    icon = background()
    icon.alpha_composite(fg)
    icon = icon.filter(ImageFilter.UnsharpMask(radius=2, percent=65, threshold=2))
    icon.save(os.path.join(IDENTITY, "app-icon-v6-1024.png"), optimize=True)
    fg.save(os.path.join(IDENTITY, "app-icon-v6-foreground-1024.png"), optimize=True)
    icon.resize((512, 512), Image.LANCZOS).save(
        os.path.join(ROOT, "app", "library", "app-icon-512.png"), optimize=True)

    densities = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
    for name, size in densities.items():
        folder = os.path.join(RES, f"mipmap-{name}")
        os.makedirs(folder, exist_ok=True)
        icon.resize((size, size), Image.LANCZOS).save(os.path.join(folder, "ic_launcher.png"), optimize=True)
        # Round variant: circular mask over the same identity.
        round_icon = icon.resize((size, size), Image.LANCZOS)
        mask = Image.new("L", (size, size), 0)
        from PIL import ImageDraw
        ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
        round_icon.putalpha(mask)
        round_icon.save(os.path.join(folder, "ic_launcher_round.png"), optimize=True)
        fg.resize((size * 2, size * 2), Image.LANCZOS).save(
            os.path.join(folder, "ic_launcher_foreground.png"), optimize=True)

    anydpi = os.path.join(RES, "mipmap-anydpi-v26")
    values = os.path.join(RES, "values")
    os.makedirs(anydpi, exist_ok=True)
    os.makedirs(values, exist_ok=True)
    adaptive = """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
"""
    for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
        with open(os.path.join(anydpi, name), "w", encoding="utf-8") as f:
            f.write(adaptive)
    with open(os.path.join(values, "colors.xml"), "w", encoding="utf-8") as f:
        f.write("""<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#08543E</color>
</resources>
""")
    print("icon", icon.size, os.path.getsize(os.path.join(IDENTITY, "app-icon-v6-1024.png")))


if __name__ == "__main__":
    main()
