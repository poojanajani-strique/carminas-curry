#!/usr/bin/env python3
"""
Fetch atmospheric stock photos from Unsplash + a hero background video
from Pexels for Carmina's Curry.

NO RECIPE PHOTOS — the team will add real food photography later. We
fetch ingredient close-ups, kitchen atmosphere, market scenes, hands
cooking, spices, herbs, doors, and people-in-aprons portraits.

Saves to public/images/ and public/videos/ with the same filenames the
content JSONs already reference, so no code changes needed.
"""

from __future__ import annotations
import os
import sys
import json
import time
import urllib.parse
import urllib.request
from pathlib import Path
from io import BytesIO
from PIL import Image

ROOT = Path(__file__).parent.parent
PUBLIC_IMG = ROOT / "public" / "images"
PUBLIC_VID = ROOT / "public" / "videos"
PUBLIC_VID.mkdir(parents=True, exist_ok=True)

# ── Load .env.local ────────────────────────────────────────────────────
env = {}
env_file = ROOT / ".env.local"
if env_file.exists():
    for line in env_file.read_text().splitlines():
        if "=" in line and not line.startswith("#"):
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"')
UNSPLASH = env.get("UNSPLASH_ACCESS_KEY") or os.environ.get("UNSPLASH_ACCESS_KEY")
PEXELS = env.get("PEXELS_API_KEY") or os.environ.get("PEXELS_API_KEY")
if not UNSPLASH:
    sys.exit("Missing UNSPLASH_ACCESS_KEY in .env.local")
if not PEXELS:
    sys.exit("Missing PEXELS_API_KEY in .env.local")


UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15 carminas-fetch"

def http_get(url: str, headers: dict | None = None) -> bytes:
    h = dict(headers or {})
    h.setdefault("User-Agent", UA)
    req = urllib.request.Request(url, headers=h)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def unsplash_search(query: str, orientation: str = "landscape") -> dict | None:
    """Pick the top result for a query, biasing towards real (photo) content."""
    q = urllib.parse.quote_plus(query)
    url = (
        f"https://api.unsplash.com/search/photos?query={q}"
        f"&orientation={orientation}&per_page=5&content_filter=high"
    )
    try:
        body = http_get(url, {"Authorization": f"Client-ID {UNSPLASH}"})
        data = json.loads(body)
        if not data.get("results"):
            return None
        # Pick first non-illustration result
        for r in data["results"]:
            if r.get("links", {}).get("download_location"):
                return r
        return data["results"][0]
    except Exception as e:
        print(f"  ⚠ Unsplash error for '{query}': {e}")
        return None


def unsplash_track_download(download_location: str) -> None:
    """Per Unsplash API guidelines."""
    try:
        http_get(download_location, {"Authorization": f"Client-ID {UNSPLASH}"})
    except Exception:
        pass


def fetch_unsplash(query: str, out_path: Path, w: int, h: int, fmt_for_og: bool = False) -> bool:
    res = unsplash_search(query, "landscape" if w >= h else "portrait" if h > w * 1.3 else "squarish")
    if not res:
        return False

    # Track the download per Unsplash terms
    if res.get("links", {}).get("download_location"):
        unsplash_track_download(res["links"]["download_location"])

    # Use the raw URL so we can request our exact size with proper Imgix params
    raw = res["urls"]["raw"]
    sized_url = f"{raw}&w={w}&h={h}&fit=crop&crop=entropy&q=80&fm=jpg"
    try:
        body = http_get(sized_url)
        img = Image.open(BytesIO(body)).convert("RGB")
        # Final crop to exact dimensions (Imgix usually does this but be defensive)
        if img.size != (w, h):
            img = img.resize((w, h), Image.LANCZOS)
        img.save(out_path, "JPEG", quality=82, optimize=True)
        author = res.get("user", {}).get("name", "Unsplash")
        print(f"  ✓ {out_path.name}  ←  {query[:42]:42}  [by {author}]")
        return True
    except Exception as e:
        print(f"  ✗ {out_path.name}: {e}")
        return False


def fetch_pexels_video(query: str, out_path: Path, min_w: int = 1280, target_secs: int = 12) -> bool:
    q = urllib.parse.quote_plus(query)
    url = f"https://api.pexels.com/videos/search?query={q}&orientation=landscape&size=medium&per_page=8"
    body = http_get(url, {"Authorization": PEXELS})
    data = json.loads(body)
    if not data.get("videos"):
        print(f"  ✗ no videos for '{query}'")
        return False

    # Pick a video close to target_secs and find an HD-ish file under min_w
    candidates = sorted(data["videos"], key=lambda v: abs(v.get("duration", 0) - target_secs))
    for v in candidates:
        files = sorted(
            (f for f in v.get("video_files", []) if f.get("width", 0) >= min_w and f.get("file_type") == "video/mp4"),
            key=lambda f: f.get("width", 0),
        )
        if files:
            # Pick the smallest HD file (≤1920w) for fastest load
            chosen = next((f for f in files if f.get("width", 0) <= 1920), files[0])
            print(f"  Found '{query}': {v.get('duration')}s, {chosen['width']}x{chosen['height']}, by {v.get('user',{}).get('name','Pexels')}")
            try:
                body = http_get(chosen["link"])
                out_path.write_bytes(body)
                kb = len(body) // 1024
                print(f"  ✓ {out_path.name}  ({kb} KB)")
                return True
            except Exception as e:
                print(f"  ✗ download failed: {e}")
                continue
    print(f"  ✗ no suitable HD MP4 for '{query}'")
    return False


# ── SLOT MAP ───────────────────────────────────────────────────────────
# Filename ← (query, width, height)
# All queries are atmospheric / ingredient close-ups — NO plated dishes.

SLOTS: list[tuple[str, str, int, int]] = [
    # Home hero card (now an ingredient close-up, not a dish)
    ("hero-thali.jpg",       "fresh coriander leaves close up",       1200, 1500),  # 4:5 portrait
    # Featured "bowls" — ingredient & spice atmosphere
    ("dish-fish-curry.jpg",  "dry red chillies pile",                 1200,  900),
    ("dish-xacuti.jpg",      "grated coconut bowl",                   1200,  900),
    ("dish-balchao.jpg",     "kokum berries",                         1200,  900),
    ("dish-cafreal.jpg",     "fresh coriander mint herbs",            1200,  900),
    ("dish-caldine.jpg",     "turmeric powder spice",                 1200,  900),
    ("dish-sorpotel.jpg",    "jackfruit slices wooden board",         1200,  900),
    # Story / founder card
    ("story-carmina.jpg",    "indian woman cooking kitchen",          1200, 1500),
    # Visit / shop door
    ("visit-storefront.jpg", "green door indian shop",                1200, 1500),
    # Avatars (square portraits — generic working-people)
    ("avatar-lakshmi.jpg",   "indian woman portrait smiling",          600,  600),
    ("avatar-ramesh.jpg",    "indian man worker portrait",             600,  600),
    ("avatar-glenda.jpg",    "indian woman professional",              600,  600),
    # OG cards (1200x630)
    ("og-default.jpg",       "indian spices flatlay top down",        1200,  630),
    ("og-menu.jpg",          "spice market colorful",                 1200,  630),
    ("og-about.jpg",          "hands cooking indian kitchen",          1200,  630),
    ("og-story.jpg",          "vintage indian kitchen wood",           1200,  630),
    ("og-contact.jpg",        "indian shopfront door",                 1200,  630),
    # Menu page
    ("menu-hero-spread.jpg", "indian spice market top down",          1200, 1500),
    ("dish-fish-thali.jpg",  "ginger root garlic fresh",              1200,  900),
    ("dish-caldine-thali.jpg","mustard seeds curry leaves",           1200,  900),
    ("dish-xacuti-thali.jpg","banana leaf texture",                   1200,  900),
    ("dessert-bebinca.jpg",  "cardamom pods cinnamon",                1200,  900),
    # About — team (square)
    ("about-team.jpg",       "indian family kitchen working",         1200, 1500),
    ("team-marisa.jpg",      "indian woman chef apron",                600,  600),
    ("team-jude.jpg",        "indian man counter shop",                600,  600),
    ("team-carmina.jpg",     "older indian woman warm",                600,  600),
    ("team-boys.jpg",        "young indian men working casual",        600,  600),
    # Story chapters
    ("story-hero-kitchen.jpg","indian kitchen wide warm",             1200,  900),
    ("story-1989.jpg",       "vintage indian tiffin lunchbox",        1200,  900),
    ("story-2003.jpg",       "old wooden door shop entrance",         1200,  900),
    ("story-2017.jpg",       "hands mixing masala spices",            1200,  900),
    ("story-2020.jpg",       "delivery scooter bag indian street",    1200,  900),
    ("story-today.jpg",      "warm indian kitchen window light",      1200,  900),
]


def main():
    print(f"\nFetching {len(SLOTS)} stock images from Unsplash + 1 video from Pexels.")
    print(f"Output: {PUBLIC_IMG}\n")

    ok = 0
    fail = 0
    print("── Images ─────────────────────────────────────────────────")
    for name, query, w, h in SLOTS:
        out = PUBLIC_IMG / name
        if fetch_unsplash(query, out, w, h):
            ok += 1
        else:
            fail += 1
        time.sleep(0.6)  # gentle on the rate limit (50/hour for demo apps)

    print(f"\nImages: {ok} ok / {fail} failed")

    print("\n── Hero background video (Pexels) ─────────────────────────")
    # Try a few queries until one returns a usable HD MP4
    for query in [
        "indian cooking spices kitchen",
        "spices grinding stone",
        "indian kitchen flame stove",
        "spice market colorful",
    ]:
        if fetch_pexels_video(query, PUBLIC_VID / "hero-bg.mp4"):
            break

    # Also fetch a hero poster (first frame fallback) — same atmospheric image
    fetch_unsplash(
        "indian spices kitchen cooking",
        PUBLIC_IMG / "hero-bg-poster.jpg",
        1920, 1080,
    )


if __name__ == "__main__":
    main()
