#!/usr/bin/env python3
"""Make a personalised Elderberrie Blue card from the original Canva PDF.

The Canva files are two A5 pages: page 1 is the front, page 2 is the back
(logo). This script:
  * adds the buyer's words to the front, in the place set for that card in
    cards.json (and, for some cards, replaces an existing line of text);
  * adds a typed message on the inside right page;
  * writes a fold-ready A4 PDF (page 1 outside, page 2 inside) and an A5 PDF
    (front, back, inside) for anyone printing on A5 card.

Example:
  python3 personalise.py --card daisy-birthday-card --src src/daisy.pdf \
      --front "Nan" --inside "Happy birthday Nan!\nLots of love, Joe x" \
      --out out/

Coordinates in cards.json are in points measured from the TOP-LEFT of the
A5 front (1 point = 1 pixel when the page is rendered at 72 dpi), which is
how the positions were measured.
"""
import argparse
import io
import json
import os
import sys

from pypdf import PdfReader, PdfWriter, Transformation, PageObject
from reportlab.lib.colors import Color
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

HERE = os.path.dirname(os.path.abspath(__file__))
A4_LAND = (841.89, 595.28)
A5 = (420.945, 595.28)

FONTS = {
    "hand": "AmaticSC-Bold.ttf",
    "serif": "Lora-Regular.ttf",
    "serif-italic": "Lora-Italic.ttf",
}
for name, file in FONTS.items():
    pdfmetrics.registerFont(TTFont(name, os.path.join(HERE, "fonts", file)))


def rgb(c):
    return Color(c[0] / 255, c[1] / 255, c[2] / 255)


def text_width(text, font, size, tracking):
    return pdfmetrics.stringWidth(text, font, size) + tracking * max(len(text) - 1, 0)


def draw_tracked(c, text, cx, baseline, font, size, tracking, weight=0.0):
    """Draw text centred on cx with extra letter spacing.

    weight > 0 adds a thin outline in the same colour, to match the heavier
    lettering Canva uses."""
    w = text_width(text, font, size, tracking)
    t = c.beginText()
    t.setFont(font, size)
    t.setCharSpace(tracking)
    if weight:
        c.setLineWidth(weight)
        t.setTextRenderMode(2)
    t.setTextOrigin(cx - w / 2, baseline)
    t.textOut(text)
    c.drawText(t)


def fit_size(text, font, size, tracking, max_width, min_size):
    while size > min_size and text_width(text, font, size, tracking) > max_width:
        size -= 0.25
    return size


def overlay_pdf(page_w, page_h, top, draw):
    """Build a one-page overlay the size of the source page.

    `top` is the y of the page's top edge in PDF space (Canva pages have a
    small y offset in their media box), so callers can work in top-left
    coordinates."""
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=(page_w, top))
    draw(c, lambda y: top - y)
    c.save()
    buf.seek(0)
    return PdfReader(buf).pages[0]


def personalise_front(page, spec, words):
    box = page.mediabox
    w, top = float(box.width), float(box.top)
    line = spec["template"].replace("{name}", words)
    if spec.get("upper"):
        line = line.upper()

    def draw(c, Y):
        cover = spec.get("cover")
        if cover:
            x, y, cw, ch = cover["box"]
            c.setFillColor(rgb(cover["colour"]))
            c.rect(x, Y(y + ch), cw, ch, stroke=0, fill=1)
        size = fit_size(line, spec["font"], spec["size"], spec["tracking"],
                        spec["max_width"], spec["min_size"])
        label = spec.get("label")
        if label:
            # A soft tag in the card's paper colour, so the words stay
            # readable on patterned or busy fronts.
            tw = text_width(line, spec["font"], size, spec["tracking"])
            pad = label.get("pad", 10)
            lh = size * 0.95
            c.setFillColor(rgb(label["colour"]), alpha=label.get("alpha", 0.92))
            c.roundRect(spec["x"] - tw / 2 - pad * 1.6, Y(spec["baseline"]) - size * 0.28 - pad / 2,
                        tw + pad * 3.2, lh + pad, radius=(lh + pad) / 2, stroke=0, fill=1)
        c.setFillColor(rgb(spec["colour"]))
        c.setStrokeColor(rgb(spec["colour"]))
        draw_tracked(c, line, spec["x"], Y(spec["baseline"]), spec["font"], size,
                     spec["tracking"], spec.get("weight", 0.0))

    page.merge_page(overlay_pdf(w, top, top, draw))
    return page


def inside_page(message, spec):
    """A blank A5 page with the message centred in the middle of the page."""
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=A5)
    lines = [l.strip() for l in message.replace("\\n", "\n").split("\n")]
    font, size, lead = "serif-italic", 17, 1.5
    max_w = A5[0] - 110
    # Shrink until every line fits and the block fits the page.
    while size > 10:
        wrapped = []
        for l in lines:
            words, cur = l.split(" "), ""
            for wd in words:
                trial = (cur + " " + wd).strip()
                if pdfmetrics.stringWidth(trial, font, size) <= max_w:
                    cur = trial
                else:
                    wrapped.append(cur)
                    cur = wd
            wrapped.append(cur)
        if len(wrapped) * size * lead <= A5[1] - 160:
            break
        size -= 0.5
    c.setFillColor(rgb(spec.get("inside_colour", [43, 84, 175])))
    block = len(wrapped) * size * lead
    y = A5[1] / 2 + block / 2 - size
    for l in wrapped:
        c.setFont(font, size)
        c.drawCentredString(A5[0] / 2, y, l)
        y -= size * lead
    c.save()
    buf.seek(0)
    return PdfReader(buf).pages[0]


def place(dest, src, x0):
    """Scale an A5 source page into the A5 slot of an A4 landscape page at x0."""
    box = src.mediabox
    sw, sh = float(box.width), float(box.height)
    s = min(A5[0] / sw, A5[1] / sh)
    dx = x0 + (A5[0] - sw * s) / 2 - float(box.left) * s
    dy = (A5[1] - sh * s) / 2 - float(box.bottom) * s
    dest.merge_transformed_page(src, Transformation().scale(s).translate(dx, dy))


def build(card, src, front_words, message, out_dir):
    specs = json.load(open(os.path.join(HERE, "cards.json")))
    if card not in specs:
        sys.exit(f"No layout for '{card}' in cards.json")
    spec = specs[card]
    reader = PdfReader(src)
    front, back = reader.pages[0], reader.pages[1]
    if front_words:
        if len(front_words) > spec["max_chars"]:
            sys.exit(f"Front words are too long: {spec['max_chars']} characters at most")
        front = personalise_front(front, spec, front_words)
    inside = inside_page(message, spec) if message else None

    os.makedirs(out_dir, exist_ok=True)
    stem = os.path.join(out_dir, card + "-personalised")

    a4 = PdfWriter()
    outside = PageObject.create_blank_page(width=A4_LAND[0], height=A4_LAND[1])
    place(outside, back, 0)
    place(outside, front, A5[0])
    a4.add_page(outside)
    if inside is not None:
        spread = PageObject.create_blank_page(width=A4_LAND[0], height=A4_LAND[1])
        place(spread, inside, A5[0])
        a4.add_page(spread)
    a4.add_metadata({"/Title": spec["title"] + " (personalised)", "/Author": "Elderberrie Blue"})
    a4.write(stem + "-A4.pdf")

    a5 = PdfWriter()
    for p in [front, back] + ([inside] if inside is not None else []):
        a5.add_page(p)
    a5.add_metadata({"/Title": spec["title"] + " (personalised, A5)", "/Author": "Elderberrie Blue"})
    a5.write(stem + "-A5.pdf")
    return stem + "-A4.pdf", stem + "-A5.pdf"


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--card", required=True, help="card slug from cards.json")
    ap.add_argument("--src", required=True, help="the card's original two-page A5 PDF from Canva")
    ap.add_argument("--front", default="", help="words for the front (often a name)")
    ap.add_argument("--inside", default="", help="message for the inside; use \\n for a new line")
    ap.add_argument("--out", default=os.path.join(HERE, "out"))
    a = ap.parse_args()
    for f in build(a.card, a.src, a.front.strip(), a.inside.strip(), a.out):
        print(f)
