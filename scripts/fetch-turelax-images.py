"""Fetch licensed TURELAX catalogue photography via the Openverse API
(https://api.openverse.org) — Creative Commons / public-domain images only.

Authorised image pipeline (same approach as scripts/fetch-portfolio-images.py):
- Restricted to CC0 / Public Domain / CC-BY licences with full attribution.
- Deduplicates, minimum width 800px, optimises to WebP (max width 1600).
- Saves attribution + licensing metadata to ATTRIBUTION.json.

When a licensed photo cannot be retrieved for an asset, a neutral procedural
material texture is generated locally (clearly generic — replaceable by real
product photography later). Every asset path therefore always resolves.

Usage: python3 scripts/fetch-turelax-images.py
"""
import hashlib
import json
import math
import os
import random
import urllib.request
import urllib.parse
from datetime import datetime, timezone
from io import BytesIO

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "images", "turelax")
ATTR_PATH = os.path.join(OUT_DIR, "ATTRIBUTION.json")
UA = "TURELAX-catalog-fetch/1.0 (licensed image pipeline)"
ALLOWED_LICENSES = "cc0,pdm,by"
MIN_WIDTH = 800
MAX_WIDTH = 1600

# (asset name, search query)
ASSETS = [
    ("hero-main", "scandinavian living room interior wood furniture"),
    ("hero-detail", "oak wood table surface detail"),
    ("hero-editorial", "wooden dining table interior design"),
    ("band-materials", "wood samples types timber"),
    ("band-custom", "carpenter workshop wood crafting hands"),
    ("band-professional", "wooden pallets warehouse logistics"),
    ("mat-oak", "oak wood texture surface close up"),
    ("mat-walnut", "walnut wood grain texture dark"),
    ("mat-ash", "light ash wood texture surface"),
    ("mat-pine", "pine wood plank texture"),
    ("mat-pallet", "pallet wood planks texture"),
    ("mat-cardboard", "kraft cardboard texture close up"),
    ("life-office", "modern office interior wooden desk"),
    ("life-living", "scandinavian living room wooden furniture"),
    ("life-garden", "garden terrace wooden outdoor furniture"),
    ("life-workshop", "woodworking workshop interior shelves"),
    ("p-bureau-chene-1", "oak wood desk workspace"),
    ("p-bureau-chene-2", "wood desk drawer detail"),
    ("p-table-nordique-1", "wooden dining table home"),
    ("p-table-nordique-2", "dining room wooden table chairs"),
    ("p-etagere-minimal-1", "wall shelf wood books"),
    ("p-etagere-minimal-2", "wooden shelf detail"),
    ("p-buffet-noyer-1", "wooden sideboard cabinet"),
    ("p-buffet-noyer-2", "cabinet wood furniture detail"),
    ("p-banc-contemporain-1", "simple wooden bench seat"),
    ("p-banc-contemporain-2", "wood bench detail"),
    ("p-lounge-palette-1", "pallet sofa furniture"),
    ("p-lounge-palette-2", "pallet furniture cushions"),
    ("p-accueil-premium-1", "wooden counter reception"),
    ("p-accueil-premium-2", "reception desk wood"),
    ("p-coffret-luxe-1", "wooden box gift packaging"),
    ("p-coffret-luxe-2", "kraft box packaging"),
    ("p-display-retail-1", "shop shelves wood display"),
    ("p-display-retail-2", "store display stand"),
    ("p-jardin-contemporain-1", "garden bench wood outdoor"),
    ("p-jardin-contemporain-2", "outdoor furniture wood terrace"),
    ("p-caisse-palette-1", "wooden crates boxes storage"),
    ("p-caisse-palette-2", "stacked wooden boxes"),
    ("p-bureau-laiton-1", "desk wood metal workspace"),
    ("p-bureau-laiton-2", "workspace desk wood"),
    ("col-natural-wood", "natural wood furniture still life"),
    ("col-nordic-living", "nordic scandinavian living interior"),
    ("col-modern-office", "modern office wooden furniture workspace"),
    ("col-professional-essentials", "warehouse wooden equipment professional"),
    ("col-sustainable-packaging", "sustainable kraft packaging wood crate"),
    ("col-outdoor-living", "outdoor living terrace wooden furniture"),
    ("col-pallet-creations", "pallet furniture creative design"),
    ("col-signature-materials", "wood material samples elegant flat lay"),
]
PALETTES = {
    "wood": [(196, 164, 122), (166, 130, 88), (214, 188, 152), (142, 108, 74)],
    "paper": [(238, 236, 230), (228, 223, 213), (245, 243, 238)],
}

# Deterministic per-asset wood tones so fallbacks read as different materials
# (oak / walnut / ash / pine / weathered pallet / kraft) instead of one flat tan.
NAME_TONES = [
    (("noyer", "walnut"), [(92, 62, 42), (74, 48, 32), (112, 80, 56), (58, 38, 26)]),
    (("laiton", "bureau"), [(180, 148, 108), (150, 116, 80), (202, 174, 136), (122, 92, 62)]),
    (("nordique", "etagere"), [(216, 198, 170), (192, 172, 142), (232, 218, 196), (166, 146, 118)]),
    (("palette", "caisse", "lounge"), [(178, 158, 130), (150, 130, 104), (198, 180, 154), (124, 106, 84)]),
    (("jardin", "banc"), [(166, 140, 104), (138, 114, 82), (188, 166, 132), (110, 90, 64)]),
    (("coffret", "display", "accueil"), [(188, 158, 118), (158, 128, 92), (210, 184, 148), (130, 102, 72)]),
    (("hero", "band", "col-"), [(150, 138, 122), (120, 110, 96), (172, 162, 148), (96, 88, 76)]),
]


def tones_for(name, kind):
    for keys, tones in NAME_TONES:
        if any(k in name for k in keys):
            return tones
    return PALETTES[kind]


def openverse_images(query, want=20):
    """Search Openverse for CC0/PDM/CC-BY images. Returns list of dicts."""
    params = urllib.parse.urlencode({
        "q": query,
        "license": ALLOWED_LICENSES,
        "page_size": want,
        "mature": "false",
    })
    url = "https://api.openverse.org/v1/images/?" + params
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.loads(r.read().decode("utf-8", "ignore"))
    out = []
    for item in data.get("results", []):
        u = item.get("url") or ""
        if not u.startswith("https://"):
            continue
        out.append({
            "url": u,
            "page": item.get("foreign_landing_url") or "",
            "license": f"{item.get('license', '')} {item.get('license_version', '')}".strip(),
            "licenseUrl": item.get("license_url") or "",
            "creator": item.get("creator") or "",
            "creatorUrl": item.get("creator_url") or "",
            "provider": item.get("provider") or "openverse",
        })
    return out


def generate_texture(path, seed, kind="wood"):
    """Neutral procedural material texture — clearly generic, license-free."""
    rng = random.Random(seed)
    tones = tones_for(str(seed), kind)
    w, h = 1400, 1000
    base = tones[0]
    img = Image.new("RGB", (w, h), base)
    draw = ImageDraw.Draw(img, "RGBA")
    for y in range(h):
        t = y / h
        c = tuple(int(base[i] * (1 - 0.12 * t) + 255 * 0.05 * (1 - t)) for i in range(3))
        draw.line([(0, y), (w, y)], fill=c)
    for _ in range(140):
        y0 = rng.uniform(-60, h)
        amp = rng.uniform(6, 28)
        freq = rng.uniform(0.002, 0.007)
        phase = rng.uniform(0, math.tau)
        tone = tones[rng.randrange(len(tones))]
        alpha = rng.randint(12, 42)
        width = rng.randint(2, 9)
        pts = []
        for x in range(0, w + 20, 20):
            pts.append((x, y0 + amp * math.sin(freq * x + phase)))
        draw.line(pts, fill=tone + (alpha,), width=width, joint="curve")
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    vign = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vign)
    vd.ellipse((-w * 0.25, -h * 0.35, w * 1.25, h * 1.35), fill=255)
    vign = vign.filter(ImageFilter.GaussianBlur(160))
    dark = Image.new("RGB", (w, h), (32, 26, 20))
    img = Image.composite(img, dark, vign)
    img.save(path, "WEBP", quality=82, method=5)
def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    attribution = []
    if os.path.exists(ATTR_PATH):
        attribution = json.load(open(ATTR_PATH))
    seen_urls = {e["sourceUrl"] for e in attribution if e.get("sourceUrl")}

    for name, query in ASSETS:
        fname = f"{name}.webp"
        fpath = os.path.join(OUT_DIR, fname)
        if os.path.exists(fpath):
            print(f"[{name}] exists, skipped")
            continue
        saved = False
        try:
            results = openverse_images(query)
        except Exception as e:
            print(f"[{name}] search failed: {e}")
            results = []
        for cand in results:
            if cand["url"] in seen_urls:
                continue
            try:
                req = urllib.request.Request(cand["url"], headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=30) as r:
                    data = r.read()
            except Exception:
                continue
            if len(data) < 20_000:
                continue
            try:
                img = Image.open(BytesIO(data))
                img.load()
            except Exception:
                continue
            w0, _h0 = img.size
            if w0 < MIN_WIDTH:
                continue
            scale = min(1.0, MAX_WIDTH / w0)
            if scale < 1.0:
                img = img.resize((int(img.size[0] * scale), int(img.size[1] * scale)), Image.LANCZOS)
            if img.mode not in ("RGB", "L"):
                img = img.convert("RGB")
            img.save(fpath, "WEBP", quality=82, method=5)
            seen_urls.add(cand["url"])
            attribution.append({
                "file": fname,
                "asset": name,
                "source": f"Openverse / {cand['provider']}",
                "sourceUrl": cand["url"],
                "sourcePage": cand["page"],
                "license": cand["license"],
                "licenseUrl": cand["licenseUrl"],
                "creator": cand["creator"],
                "creatorUrl": cand["creatorUrl"],
                "retrievedAt": datetime.now(timezone.utc).isoformat(),
                "query": query,
                "width": img.size[0],
                "height": img.size[1],
                "generated": False,
            })
            print(f"[{name}] saved ({cand['license']} by {cand['creator'] or 'unknown'})")
            saved = True
            break
        if not saved:
            kind = "wood" if any(k in name for k in ("mat-", "hero-detail", "-1", "-2", "palette", "caisse", "band-")) else "paper"
            generate_texture(fpath, seed=name, kind=kind)
            attribution.append({
                "file": fname,
                "asset": name,
                "source": "Generated (procedural texture)",
                "sourceUrl": "",
                "sourcePage": "",
                "license": "Generated locally — replaceable by owner photography",
                "licenseUrl": "",
                "creator": "",
                "creatorUrl": "",
                "retrievedAt": datetime.now(timezone.utc).isoformat(),
                "query": query,
                "width": 1400,
                "height": 1000,
                "generated": True,
            })
            print(f"[{name}] generated fallback texture")

    with open(ATTR_PATH, "w") as f:
        json.dump(attribution, f, indent=2)
    real = sum(1 for a in attribution if not a.get("generated"))
    print(f"Done. {len(attribution)} assets ({real} licensed photos) in {OUT_DIR}")


if __name__ == "__main__":
    main()