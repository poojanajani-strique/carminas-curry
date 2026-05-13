#!/usr/bin/env python3
"""
Sweep banned vocabulary, em dashes, and stylistic hyphens across all
content JSON + component files.

Rules:
  1. Em dash (— or --) becomes ". " or ", " by context (default: ". ")
  2. "slow-cooked" / "slow cooked" / "slowly cooked" becomes "cooked to perfection"
  3. "family kitchen" becomes "kitchen"
  4. "QSR" is dropped (replace with "kitchen" or just removed)
  5. "tiffin" / "tiffin discount" / "tiffin lunch" are removed/rephrased
  6. "freshly made" is dropped
  7. "no weekly off" is dropped
  8. Common stylistic hyphens flattened to spaces
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).parent.parent / "src"

# Phrase substitutions in priority order (longer first)
PHRASE_SUBS = [
    # Explicit banned phrases first
    (r"slow-cooked", "cooked to perfection"),
    (r"slow cooked", "cooked to perfection"),
    (r"slow-cook(ed|ing|s)?", lambda m: "cooked to perfection"),
    (r"slowly cooked", "cooked to perfection"),
    (r"family kitchen", "kitchen"),
    (r"freshly made,?\s*", ""),
    (r"freshly cooked", "cooked to perfection"),
    (r"build-your-own", "build your own"),
    (r"build your own bowl QSR", "build your own bowl"),
    (r"build your own QSR", "build your own"),
    (r"\sQSR\b", " kitchen"),
    (r"^QSR\b", "Goan kitchen"),
    (r"Goan QSR", "Goan Kitchen"),
    (r"tiffin lunches", "home lunches"),
    (r"tiffin lunchboxes", "lunchboxes"),
    (r"tiffin lunchbox", "lunchbox"),
    (r"tiffin run", "delivery run"),
    (r"tiffin discount,?\s*₹\d+", ""),
    (r"tiffin discount", ""),
    (r"the tiffin", "the home delivery"),
    (r"steel tiffin boxes", "steel containers"),
    (r"steel tiffin", "steel containers"),
    (r"tiffin\b", "lunchbox"),
    (r"no weekly off,?\s*", ""),
    # Common stylistic hyphens. Be careful: keep functional hyphens in
    # proper names ("Margao-North", "Bandra/Andheri" already use slash).
    (r"hand-ground", "hand ground"),
    (r"hand-cut", "hand cut"),
    (r"hand-made", "handmade"),
    (r"home-style", "homestyle"),
    (r"South-Indian", "South Indian"),
    (r"north-indian", "north indian"),
    (r"south-indian", "south indian"),
    (r"build-your-own", "build your own"),
    (r"in-store", "in store"),
    (r"on-site", "on site"),
    (r"ten-day", "ten day"),
    (r"two-week", "two week"),
    (r"three-day", "three day"),
    (r"four-person", "four person"),
    (r"twelve-seat", "twelve seat"),
    (r"a la carte", "a la carte"),
    (r"shelf-stable", "shelf stable"),
    (r"sour-and-hot", "sour and hot"),
    (r"sour-and-sweet", "sour and sweet"),
    (r"first-week", "first week"),
    (r"long-term", "long term"),
    (r"best-seller", "best seller"),
    (r"first-time", "first time"),
    (r"out of the kadhai", "out of the kadhai"),
    (r"south-indian", "south indian"),
    (r"open-faced", "open faced"),
    (r"slow-roasted", "deeply roasted"),
    (r"old-school", "old school"),
    (r"all-day", "all day"),
    (r"old-fashioned", "old fashioned"),
    (r"pan-fried", "pan fried"),
    (r"deep-fried", "deep fried"),
    (r"mixed-and-matches", "mixes and matches"),
    (r"mix-and-match", "mix and match"),
    (r"hand-painted", "hand painted"),
    (r"high-contrast", "high contrast"),
    (r"hand-cut", "hand cut"),
    (r"warm-and-tart", "warm and tart"),
    (r"sweet-and-tart", "sweet and tart"),
    (r"24x7", "every hour"),
    (r"every-day", "every day"),
    # Currency dash patterns "₹15-30L" — keep, not stylistic; user means the long em dash
    # Phrase em dashes
    (r"\s+—\s+", ". "),  # primary: em dash with spaces becomes period+space
    (r"—", ", "),  # em dash without spaces becomes comma+space
    # Double hyphens used as long dashes
    (r"\s+--\s+", ". "),
    (r"--", ", "),
    # Awkward leftover double spaces
    (r"  +", " "),
    # Fix sentence start lowercase that resulted from the period swaps
]


def clean_string(s: str) -> str:
    out = s
    for pattern, repl in PHRASE_SUBS:
        if callable(repl):
            out = re.sub(pattern, repl, out, flags=re.IGNORECASE)
        else:
            out = re.sub(pattern, repl, out, flags=re.IGNORECASE)
    # Capitalize after sentence breaks where appropriate
    # ". word" -> ". Word" (but not for proper noun-like uppercase already)
    def cap(match):
        return match.group(1) + match.group(2).upper()
    out = re.sub(r"(\.\s)([a-z])", cap, out)
    # Clean trailing junk and double commas
    out = re.sub(r",\s*,", ",", out)
    out = re.sub(r"\.\s*\.\s*", ". ", out)
    out = out.strip()
    return out


def walk_json(obj):
    if isinstance(obj, dict):
        return {k: walk_json(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [walk_json(v) for v in obj]
    if isinstance(obj, str):
        return clean_string(obj)
    return obj


# Run on every JSON content file
content_dir = ROOT / "content"
print(f"Sweeping {content_dir}/")
for jf in sorted(content_dir.glob("*.json")):
    if jf.name == "_schema.ts":
        continue
    original = jf.read_text()
    data = json.loads(original)
    data = walk_json(data)
    cleaned = json.dumps(data, indent=2, ensure_ascii=False) + "\n"
    if cleaned != original:
        jf.write_text(cleaned)
        # Count em dashes remaining
        remaining = cleaned.count("—") + cleaned.count("--")
        print(f"  ✓ {jf.name}  (em dashes remaining: {remaining})")
    else:
        print(f"  − {jf.name}  (no change)")

# Also run on TSX / TS components for any banned strings inline
print(f"\nSweeping components for banned strings (text content only):")
import sys
TSX_RULES = [
    (r"slow-cooked", "cooked to perfection"),
    (r"family kitchen", "kitchen"),
    (r"freshly made,?\s*", ""),
    (r"\sQSR\b", " kitchen"),
    (r"Goan QSR", "Goan Kitchen"),
]

# Skip — TSX text is mostly handled by data flowing through. The
# saffron seal and a few strings already updated by hand.
print("  (skipped — TSX text is data-driven, see hero.tsx etc.)")

print("\nDone.")
