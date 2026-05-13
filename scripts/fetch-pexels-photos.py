#!/usr/bin/env python3
"""Fetch the slots that Unsplash rate-limit prevented us from filling,
using the Pexels Photos API instead (25k/hour limit)."""

from __future__ import annotations
import json
import time
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).parent.parent
PUBLIC_IMG = ROOT / "public" / "images"

env = {}
for line in (ROOT / ".env.local").read_text().splitlines():
    if "=" in line and not line.startswith("#"):
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"')
PEXELS = env["PEXELS_API_KEY"]

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 carminas-fetch"


def http_get(url: str, headers: dict | None = None) -> bytes:
    h = dict(headers or {})
    h.setdefault("User-Agent", UA)
    req = urllib.request.Request(url, headers=h)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def fetch(query: str, out: Path, w: int, h: int) -> bool:
    q = urllib.parse.quote_plus(query)
    orient = "landscape" if w >= h else "portrait" if h > w * 1.3 else "square"
    url = f"https://api.pexels.com/v1/search?query={q}&orientation={orient}&per_page=8"
    try:
        body = http_get(url, {"Authorization": PEXELS})
        data = json.loads(body)
        photos = data.get("photos", [])
        if not photos:
            print(f"  ✗ {out.name}: no photos for '{query}'")
            return False
        # Try a few candidates in order; some can be illustrations
        for p in photos[:5]:
            try:
                src = p["src"]["large2x"] if w >= 1200 else p["src"]["large"]
                img_bytes = http_get(src)
                img = Image.open(BytesIO(img_bytes)).convert("RGB")
                # Resize / crop to exact w×h, keeping cover semantics
                ratio_target = w / h
                ratio_have = img.size[0] / img.size[1]
                if ratio_have > ratio_target:
                    new_w = int(img.size[1] * ratio_target)
                    left = (img.size[0] - new_w) // 2
                    img = img.crop((left, 0, left + new_w, img.size[1]))
                else:
                    new_h = int(img.size[0] / ratio_target)
                    top = (img.size[1] - new_h) // 2
                    img = img.crop((0, top, img.size[0], top + new_h))
                img = img.resize((w, h), Image.LANCZOS)
                img.save(out, "JPEG", quality=82, optimize=True)
                print(f"  ✓ {out.name}  ←  {query[:40]:40}  by {p.get('photographer','Pexels')}")
                return True
            except Exception as inner:
                continue
        print(f"  ✗ {out.name}: all candidates failed for '{query}'")
        return False
    except Exception as e:
        print(f"  ✗ {out.name}: {e}")
        return False


# Slots Unsplash failed — re-query via Pexels with the same intent
SLOTS = [
    ("hero-thali.jpg",        "fresh coriander leaves close",       1200, 1500),
    ("dish-balchao.jpg",      "kokum berries red",                   1200,  900),
    ("avatar-glenda.jpg",     "indian woman professional smile",      600,  600),
    ("menu-hero-spread.jpg",  "indian spice market",                 1200, 1500),
    ("about-team.jpg",        "indian family kitchen warm",          1200, 1500),
    ("team-jude.jpg",         "indian man counter shop apron",        600,  600),
    ("story-1989.jpg",        "vintage indian tiffin lunchbox",      1200,  900),
    ("story-2003.jpg",        "old wooden door entrance",            1200,  900),
    ("story-2017.jpg",        "hands grinding masala spices",        1200,  900),
    ("story-2020.jpg",        "delivery scooter india street",       1200,  900),
    ("story-today.jpg",       "indian kitchen window light warm",    1200,  900),
]

print("── Pexels Photos fallback for missed slots ──")
ok = 0
fail = 0
for name, q, w, h in SLOTS:
    if fetch(q, PUBLIC_IMG / name, w, h):
        ok += 1
    else:
        fail += 1
    time.sleep(0.3)
print(f"\nDone: {ok} ok / {fail} failed")
