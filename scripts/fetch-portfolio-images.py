#!/usr/bin/env python3
"""Fetch licensed portfolio photography (Pexels / Unsplash) via Bing image
search restricted to those two free-license sources.

- Only accepts images hosted on images.pexels.com / images.unsplash.com.
- Filters: width >= 1200px, exact-duplicate removal, non-empty.
- Optimizes: max width 1600, WebP q82.
- Saves attribution + licensing metadata to ATTRIBUTION.json.

Usage: python3 scripts/fetch-portfolio-images.py
"""
import hashlib
import json
import os
import re
import time
import urllib.request
import urllib.parse
from datetime import datetime, timezone
from io import BytesIO

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "images", "portfolio", "photos")
ATTR_PATH = os.path.join(OUT_DIR, "ATTRIBUTION.json")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
ALLOWED_HOSTS = ("images.pexels.com", "images.unsplash.com")
MIN_WIDTH = 1200
MAX_WIDTH = 1600

# category slug -> (bing query, how many to keep)
QUERIES = [
    ("branding-stationery", "premium branding stationery mockup business card site:pexels.com", 10),
    ("branding-mockup", "brand identity stationery flat lay site:unsplash.com", 8),
    ("website-design", "laptop website design desk workspace site:pexels.com", 10),
    ("website-desktop", "desktop computer screen website mockup site:unsplash.com", 8),
    ("mobile-app", "smartphone app design mockup mobile phone site:pexels.com", 10),
    ("mobile-device", "phone mockup hand mobile application site:unsplash.com", 6),
    ("product-perfume", "luxury perfume bottle product photography site:pexels.com", 8),
    ("product-cosmetics", "cosmetics skincare product photography minimal site:pexels.com", 10),
    ("social-fashion", "fashion campaign editorial model studio site:unsplash.com", 10),
    ("social-beauty", "beauty products flatlay lifestyle photography site:pexels.com", 8),
    ("ecommerce-product", "online shopping ecommerce product photography site:pexels.com", 8),
    ("ecommerce-retail", "fashion retail clothing store shopping site:unsplash.com", 8),
]


def bing_images(query, want=40):
    url = "https://www.bing.com/images/async?q=" + urllib.parse.quote(query) + f"&count={want}&first=1"
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html"})
    with urllib.request.urlopen(req, timeout=25) as r:
        html = r.read().decode("utf-8", "ignore")
    out = []
    for m in re.finditer(r'm="(\{.*?\})"', html):
        raw = m.group(1).replace("&quot;", '"').replace("&amp;", "&")
        murl = re.search(r'"murl":"(.*?)"', raw)
        purl = re.search(r'"purl":"(.*?)"', raw)
        if murl:
            out.append((murl.group(1), purl.group(1) if purl else ""))
    return out


def upgrade_url(u):
    if "images.pexels.com" in u:
        return u.split("?")[0] + "?auto=compress&cs=tinysrgb&w=1600"
    if "images.unsplash.com" in u:
        return u.split("?")[0] + "?w=1600&q=82&fm=jpg"

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    attribution = []
    if os.path.exists(ATTR_PATH):
        attribution = json.load(open(ATTR_PATH))
    seen_hashes = set()
    seen_urls = set(e["sourceUrl"] for e in attribution)
    for entry in attribution:
        p = os.path.join(OUT_DIR, entry["file"])
        if os.path.exists(p):
            with open(p, "rb") as f:
                seen_hashes.add(hashlib.md5(f.read()).hexdigest())

    for cat, query, keep in QUERIES:
        kept = 0
        try:
            results = bing_images(query)
        except Exception as e:
            print(f"[{cat}] search failed: {e}")
            continue
        print(f"[{cat}] {len(results)} candidates")
        for murl, purl in results:
            if kept >= keep:
                break
            host = urllib.parse.urlparse(murl).netloc
            if host not in ALLOWED_HOSTS:
                continue
            base_url = murl.split("?")[0]
            if base_url in seen_urls:
                continue
            try:
                req = urllib.request.Request(upgrade_url(murl), headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=30) as r:
                    data = r.read()
            except Exception:
                continue
            if len(data) < 25_000:
                continue
            h = hashlib.md5(data).hexdigest()
            if h in seen_hashes:
                continue
            try:
                img = Image.open(BytesIO(data))
                img.load()
            except Exception:
                continue
            w, hh = img.size
            if w < MIN_WIDTH:
                continue
            scale = min(1.0, MAX_WIDTH / w)
            if scale < 1.0:
                img = img.resize((int(w * scale), int(hh * scale)), Image.LANCZOS)
            if img.mode not in ("RGB", "L"):
                img = img.convert("RGB")
            fname = f"{cat}-{kept + 1:02d}.webp"
            img.save(os.path.join(OUT_DIR, fname), "WEBP", quality=82, method=5)
            seen_hashes.add(h)
            seen_urls.add(base_url)
            source = "Pexels" if "pexels" in host else "Unsplash"
            attribution.append({
                "file": fname,
                "category": cat,
                "source": source,
                "sourceUrl": base_url,
                "sourcePage": purl,
                "license": "Pexels License (free use)" if source == "Pexels" else "Unsplash License (free use)",
                "licenseUrl": "https://www.pexels.com/license/" if source == "Pexels" else "https://unsplash.com/license",
                "retrievedAt": datetime.now(timezone.utc).isoformat(),
                "query": query,
                "width": img.size[0],
                "height": img.size[1],
            })
            kept += 1
        print(f"[{cat}] kept {kept}")
        json.dump(attribution, open(ATTR_PATH, "w"), indent=2)
        time.sleep(1.5)

    json.dump(attribution, open(ATTR_PATH, "w"), indent=2)
    print(f"TOTAL {len(attribution)} images in {OUT_DIR}")


if __name__ == "__main__":
    main()
    return u