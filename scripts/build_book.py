#!/usr/bin/env python3
"""Build the static al-Wafi editions from the styled book and current book data.

The existing DOCX is the styled edition (cover, tables, images, RTL styles).
Its prose matches the non-supplementary chapters in web/book-data.js.
This script inserts the supplementary chapters from that data at the end of
their sections, updates each section contents list, and writes the complete
DOCX to book/alwafi-book.docx and the library copies.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
from pathlib import Path

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.text.paragraph import Paragraph

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "book" / "alwafi-book.docx"
OUTPUTS = [
    ROOT / "book" / "alwafi-book.docx",
    ROOT / "web" / "library" / "mubarat-education-book.docx",
    ROOT / "android" / "app" / "library" / "mubarat-education-book.docx",
]

INSERT_BEFORE = {
    "التاريخ": "القسم الثاني: التربية على المواطنة",
    "التربية على المواطنة": "القسم الثالث: الجغرافيا",
    "الجغرافيا": "القسم الرابع: ديداكتيك الاجتماعيات",
    "ديداكتيك الاجتماعيات": "القسم الخامس: علوم التربية",
    "علوم التربية": "القسم السادس: المقابلة الشفوية",
}
CONTENTS_SECTION = {
    "التاريخ": "القسم الأول: التاريخ",
    "التربية على المواطنة": "القسم الثاني: التربية على المواطنة",
    "الجغرافيا": "القسم الثالث: الجغرافيا",
    "ديداكتيك الاجتماعيات": "القسم الرابع: ديداكتيك الاجتماعيات",
    "علوم التربية": "القسم الخامس: علوم التربية",
}


def load_book():
    code = r"""
const fs = require("fs");
const vm = require("vm");
const c = { window: {}, console };
c.window = c;
c.globalThis = c;
vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[1], "utf8"), c);
process.stdout.write(JSON.stringify(vm.runInContext("BOOK", c)));
"""
    raw = subprocess.check_output(
        ["node", "-e", code, str(ROOT / "web" / "book-data.js")],
        text=True,
    )
    return json.loads(raw)


def find_heading(doc, text, style="Heading 1"):
    hits = [p for p in doc.paragraphs if p.style.name == style and p.text.strip() == text]
    if len(hits) != 1:
        raise SystemExit(f"expected one {style} {text!r}, found {len(hits)}")
    return hits[0]


def set_run_font(run, name="Noto Naskh Arabic", bold=None):
    run.font.name = name
    rpr = run._r.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.append(rfonts)
    for attr in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        rfonts.set(qn(attr), name)
    if bold is not None:
        run.bold = bold
    if rpr.find(qn("w:rtl")) is None:
        rpr.append(OxmlElement("w:rtl"))
    lang = rpr.find(qn("w:lang"))
    if lang is None:
        lang = OxmlElement("w:lang")
        rpr.append(lang)
    lang.set(qn("w:val"), "ar-MA")
    lang.set(qn("w:bidi"), "ar-MA")


def add_inline(paragraph, text):
    parts = text.split("**")
    for i, part in enumerate(parts):
        if not part:
            continue
        run = paragraph.add_run(part)
        set_run_font(run, bold=(i % 2 == 1))


def make_paragraph(doc, text, style="Normal", bullet=False):
    p = doc.add_paragraph(style=style)
    ppr = p._p.get_or_add_pPr()
    if ppr.find(qn("w:bidi")) is None:
        bidi = OxmlElement("w:bidi")
        bidi.set(qn("w:val"), "1")
        ppr.append(bidi)
    if style == "Normal":
        jc = ppr.find(qn("w:jc"))
        if jc is None:
            jc = OxmlElement("w:jc")
            ppr.append(jc)
        jc.set(qn("w:val"), "both")
    if bullet:
        run = p.add_run("• ")
        set_run_font(run)
    add_inline(p, text)
    return p


def render_chapter(doc, chapter):
    blocks = [make_paragraph(doc, chapter["t"], "Heading 2")]
    for raw in chapter["b"].splitlines():
        line = raw.strip()
        if not line or line == "---":
            continue
        if line.startswith("### "):
            blocks.append(make_paragraph(doc, line[4:].strip(), "Heading 4"))
        elif line.startswith("#### "):
            blocks.append(make_paragraph(doc, line[5:].strip(), "Heading 4"))
        elif line.startswith("## "):
            blocks.append(make_paragraph(doc, line[3:].strip(), "Heading 3"))
        elif line.startswith("# "):
            blocks.append(make_paragraph(doc, line[2:].strip(), "Heading 2"))
        elif line.startswith("- "):
            blocks.append(make_paragraph(doc, line[2:].strip(), "Normal", bullet=True))
        elif line.startswith("> "):
            blocks.append(make_paragraph(doc, line[2:].strip(), "Normal"))
        else:
            blocks.append(make_paragraph(doc, line, "Normal"))
    return blocks


def insert_before(anchor, paragraphs):
    node = anchor._p
    for p in paragraphs:
        node.addprevious(p._p)


def contents_anchor(doc, section_heading):
    heading = find_heading(doc, section_heading)
    started = False
    last = None
    in_contents = False
    for p in doc.paragraphs:
        if p._p is heading._p:
            started = True
            continue
        if not started:
            continue
        if p.style.name == "Heading 2" and p.text.strip() == "محتويات هذا القسم":
            in_contents = True
            continue
        if in_contents and p.text.startswith("•"):
            last = p
            continue
        if in_contents and last is not None:
            return last
        if p.style.name == "Heading 1":
            break
    if last is None:
        raise SystemExit(f"contents list not found in {section_heading}")
    return last


def already_built(doc):
    return any("فصل تكميلي" in p.text for p in doc.paragraphs)


def has_page_break(paragraph):
    return any(br.get(qn("w:type")) == "page" for br in paragraph._p.iter(qn("w:br")))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", type=Path, default=BASE)
    ap.add_argument("--out", type=Path, default=None)
    args = ap.parse_args()

    book = load_book()
    doc = Document(str(args.source))
    if already_built(doc):
        raise SystemExit("source DOCX already contains supplementary chapters; pass the pre-supplement edition with --source")

    inserted = 0
    for part in book:
        chapters = [ch for ch in part["chapters"] if str(ch.get("t", "")).startswith("فصل تكميلي")]
        if not chapters:
            continue
        title = part["title"]
        if title not in INSERT_BEFORE:
            raise SystemExit(f"no insertion point for part {title}")
        next_heading = find_heading(doc, INSERT_BEFORE[title])
        prev = next_heading._p.getprevious()
        anchor = next_heading
        if prev is not None and prev.tag == qn("w:p"):
            prev_p = Paragraph(prev, next_heading._parent)
            if has_page_break(prev_p):
                anchor = prev_p
        blocks = []
        for ch in chapters:
            blocks.extend(render_chapter(doc, ch))
        insert_before(anchor, blocks)

        last_bullet = contents_anchor(doc, CONTENTS_SECTION[title])
        node = last_bullet._p
        for ch in chapters:
            bullet = make_paragraph(doc, ch["t"], "Normal", bullet=True)
            node.addnext(bullet._p)
            node = bullet._p
        inserted += len(chapters)
        print(f"{title}: inserted {len(chapters)} supplementary chapters")

    if inserted != 36:
        raise SystemExit(f"expected 36 supplementary chapters, inserted {inserted}")

    dest = args.out or OUTPUTS[0]
    dest.parent.mkdir(parents=True, exist_ok=True)
    doc.save(dest)
    if args.out is None:
        for other in OUTPUTS[1:]:
            other.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(dest, other)
    print(f"wrote {dest}")


if __name__ == "__main__":
    main()
