#!/usr/bin/env python3
"""
Generate on-brand placeholder JPEGs for Carmina's Curry.

Saladify palette painted onto each card with the dish/section name
in the centre, in a Passion-One-style chunky display. Looks like the
hand-painted A-frame board outside the shop.

Replace these with real food photography per PLACEHOLDERS.md.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from pathlib import Path
import os

OUT = Path(__file__).parent.parent / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

# Saladify palette
P = {
    "cream":      (255, 242, 230),
    "paper":      (255, 255, 255),
    "lime":       (219, 247, 134),
    "grass":      (155, 202,  63),
    "forest":     ( 18,  58,  20),
    "pink":       (239, 152, 193),
    "saffron":    (252,  97,  45),
    "yellow":     (255, 222,  24),
    "sky":        (152, 209, 249),
    "cream_deep": (241, 242, 222),
    "ink":        (  0,   0,   0),
    "ink_soft":   ( 34,  30,  27),
}

# Find a heavy display font on the system (Passion One isn't installed,
# fall back to a chunky alternative)
def find_font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Impact.ttf",
        "/System/Library/Fonts/Avenir Next.ttc",
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/SFNS.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()

def find_body_font(size: int) -> ImageFont.FreeTypeFont:
    for p in [
        "/System/Library/Fonts/SFNS.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]:
        if Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


def draw_card(
    name: str,
    label: str,
    bg: str,
    fg: str = "ink",
    eyebrow: str = "",
    width: int = 1200,
    height: int = 900,
    file_name: str = None,
):
    img = Image.new("RGB", (width, height), P[bg])
    d = ImageDraw.Draw(img)

    # Subtle inner border ring (paper card on cream feel) — only for non-cream bgs
    border_color = tuple(min(255, c + 12) for c in P[bg]) if bg != "cream" else P["rule"] if "rule" in P else (211, 210, 209)
    d.rectangle([(36, 36), (width - 36, height - 36)], outline=border_color, width=2)

    # Decorative floating dot top-left (saladify motif)
    dot_radius = 18
    dot_x = 100
    dot_y = 110
    if bg in ("cream", "paper", "cream_deep", "lime", "yellow", "sky", "pink"):
        dot_color = P["forest"]
    else:
        dot_color = P["cream"]
    d.ellipse(
        [(dot_x - dot_radius, dot_y - dot_radius), (dot_x + dot_radius, dot_y + dot_radius)],
        fill=dot_color,
    )

    # Eyebrow text — top
    if eyebrow:
        ef = find_body_font(20)
        eb = d.textbbox((0, 0), eyebrow, font=ef)
        ew = eb[2] - eb[0]
        d.text(((width - ew) / 2, 60), eyebrow, fill=P[fg], font=ef)

    # Main label — centred big
    big_size = 96 if len(label) <= 14 else 72 if len(label) <= 22 else 56
    f = find_font(big_size)

    # Word wrap to width 90% of canvas
    max_w = int(width * 0.82)
    words = label.split()
    lines = []
    cur = ""
    for w in words:
        test = (cur + " " + w).strip()
        bb = d.textbbox((0, 0), test, font=f)
        if bb[2] - bb[0] <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)

    line_heights = []
    for line in lines:
        bb = d.textbbox((0, 0), line, font=f)
        line_heights.append((bb[2] - bb[0], bb[3] - bb[1]))

    total_h = sum(h for _, h in line_heights) + (len(lines) - 1) * 12
    y0 = (height - total_h) / 2 - 20

    for line, (lw, lh) in zip(lines, line_heights):
        d.text(((width - lw) / 2, y0), line, fill=P[fg], font=f)
        y0 += lh + 12

    # Tag line at the bottom
    tag_font = find_body_font(22)
    tag = "CARMINA'S CURRY  ·  MARGAO  ·  HOT FOOD"
    tb = d.textbbox((0, 0), tag, font=tag_font)
    tw = tb[2] - tb[0]
    d.text(((width - tw) / 2, height - 90), tag, fill=P[fg], font=tag_font)

    # Soft grain via tiny noise — subtle texture
    out_path = OUT / (file_name if file_name else f"{name}.jpg")
    img.save(out_path, "JPEG", quality=88, optimize=True)
    return out_path


# ── Slots ─────────────────────────────────────────────────────────────
SLOTS = [
    # Home
    ("hero-thali",        "FISH CURRY · RICE · SOL KADHI", "saffron",  "cream",  "TODAY'S THALI"),
    ("dish-fish-curry",   "Fish Curry Rice",               "saffron",  "cream",  "MOST ORDERED"),
    ("dish-xacuti",       "Mutton Xacuti",                 "forest",   "cream",  "STRONG"),
    ("dish-balchao",      "Prawn Balchão",                 "pink",     "ink",    "SOUR & HOT"),
    ("dish-cafreal",      "Chicken Cafreal",               "grass",    "cream",  "HOUSE SPECIAL"),
    ("dish-caldine",      "Veg Caldine",                   "yellow",   "ink",    "MILD · VEG"),
    ("dish-sorpotel",     "Pork Sorpotel",                 "forest",   "cream",  "SUNDAYS ONLY"),
    ("story-carmina",     "Carmina, since 1989",           "cream_deep", "ink",  "FOUNDER"),
    ("avatar-lakshmi",    "LN",                            "lime",     "ink",    ""),
    ("avatar-ramesh",     "RK",                            "saffron",  "cream",  ""),
    ("avatar-glenda",     "GD",                            "pink",     "ink",    ""),
    ("visit-storefront",  "The Green Door",                "grass",    "cream",  "REIS MAGOS LANE"),
    ("og-default",        "Carmina's Curry",               "saffron",  "cream",  "MARGAO, GOA"),
    # Menu
    ("menu-hero-spread",  "On the stove today",            "yellow",   "ink",    "TODAY'S MENU"),
    ("dish-fish-thali",   "Fish Curry Thali",              "saffron",  "cream",  "₹220"),
    ("dish-caldine-thali","Veg Caldine Thali",             "yellow",   "ink",    "₹180"),
    ("dish-xacuti-thali", "Mutton Xacuti Thali",           "forest",   "cream",  "₹340"),
    ("dessert-bebinca",   "Bebinca",                       "cream_deep","ink",   "SATURDAYS"),
    ("og-menu",           "The Menu",                      "yellow",   "ink",    "CARMINA'S CURRY"),
    # About
    ("about-team",        "Marisa · Jude · Carmina",       "saffron",  "cream",  "THE FAMILY"),
    ("team-marisa",       "Marisa",                        "lime",     "ink",    "HEAD COOK"),
    ("team-jude",         "Jude",                          "sky",      "ink",    "COUNTER"),
    ("team-carmina",      "Carmina",                       "pink",     "ink",    "FOUNDER"),
    ("team-boys",         "Sebastian · Romeo",             "grass",    "cream",  "WEEKENDS"),
    ("og-about",          "About Us",                      "pink",     "ink",    "CARMINA'S CURRY"),
    # Story
    ("story-hero-kitchen","Thirty-six years on the stove", "forest",   "cream",  "1989 — TODAY"),
    ("story-1989",        "1989 · Tiffin Lunches",         "cream_deep","ink",   "PORT WORKERS"),
    ("story-2003",        "2003 · The Green Door Opens",   "grass",    "cream",  "REIS MAGOS LANE"),
    ("story-2017",        "2017 · Marisa Takes Over",      "saffron",  "cream",  "NEXT GENERATION"),
    ("story-2020",        "2020 · The Tiffin Run Returns", "yellow",   "ink",    "PANDEMIC YEAR"),
    ("story-today",       "Same Door · Same Recipes",      "pink",     "ink",    "TODAY"),
    ("og-story",          "Our Story",                     "forest",   "cream",  "CARMINA'S CURRY"),
    ("og-contact",        "Visit Us",                      "lime",     "ink",    "CARMINA'S CURRY"),
]

P["rule"] = (211, 210, 209)

count = 0
for name, label, bg, fg, eyebrow in SLOTS:
    # Avatars are square 600x600
    if name.startswith("avatar-") or name.startswith("team-"):
        draw_card(name, label, bg, fg, eyebrow, width=600, height=600)
    elif name.startswith("og-"):
        draw_card(name, label, bg, fg, eyebrow, width=1200, height=630)
    else:
        draw_card(name, label, bg, fg, eyebrow, width=1200, height=900)
    count += 1

print(f"Generated {count} placeholder images at {OUT}")
