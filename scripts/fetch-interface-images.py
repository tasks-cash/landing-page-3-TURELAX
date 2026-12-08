#!/usr/bin/env python3
"""Fetch properly licensed REAL interface visuals for the SANA Digital portfolio.

Sources (both provide explicit license metadata):
  - Wikimedia Commons API  (software UI screenshots: dashboards, admin panels,
    CRM/finance/analytics interfaces, web apps, mobile apps)
  - Openverse API          (CC0/PDM/CC-BY/CC-BY-SA imagery, commercial use)

Rules:
  - Only commercial-usable free licenses (CC0, PDM, CC-BY, CC-BY-SA).
    Never ND (no derivatives) or NC (non-commercial) or unknown licenses.
  - Min width 1200px for covers (portrait mobile shots: min height 1400px).
  - Exact-duplicate removal via perceptual hash.
  - Reject flat/gradient placeholders via edge-density heuristic.
  - Optimize: max dimension 1600, WebP q82.
  - Store source + license + author for every image in ATTRIBUTION.json.

Usage: python3 scripts/fetch-interface-images.py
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

from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "images", "portfolio", "interfaces")
ATTR_PATH = os.path.join(OUT_DIR, "ATTRIBUTION.json")
UA = "SANA-Digital-Portfolio-ImageFetch/1.0 (licensed interface imagery)"
MAX_DIM = 1600
MIN_W = 1200
MIN_H_PORTRAIT = 1400
WEBP_QUALITY = 82

LICENSE_ALLOW = re.compile(
    r"(cc0|public domain|pd[- ]?mark|pdm|cc[ -]by[ -]?sa|cc[ -]by(?![- ]?nc|[- ]?nd)|attribution[- ]sharealike|attribution)",
    re.I,
)
LICENSE_DENY = re.compile(r"(nc|nd|non[- ]?commercial|no[- ]?deriv|fair use|gfdl|copyright)", re.I)

# (type slug, [queries], keep N)
QUERIES = [
    ("analytics-dashboard", ["grafana dashboard", "analytics dashboard screenshot", "web analytics dashboard", "matomo analytics dashboard", "kibana dashboard screenshot", "statistics dashboard screenshot"], 18),
    ("admin-dashboard", ["admin panel screenshot", "wordpress admin panel", "administration interface screenshot", "backoffice screenshot", "control panel screenshot software", "cms admin screenshot"], 16),
    ("saas-interface", ["web application interface screenshot", "saas application screenshot", "cloud console screenshot", "software as a service interface", "web app dashboard screenshot"], 16),
    ("website-ui", ["website homepage screenshot", "web design screenshot", "website layout screenshot", "responsive website screenshot", "modern website interface"], 16),
    ("mobile-app-ui", ["android application screenshot", "mobile app interface screenshot", "smartphone application screen", "mobile user interface screenshot", "mobile banking app screenshot"], 14),
    ("ecommerce-dashboard", ["woocommerce admin screenshot", "online store admin screenshot", "e-commerce dashboard screenshot", "prestashop back office", "shop management interface", "online shop website screenshot"], 14),
    ("crm-dashboard", ["suitecrm screenshot", "odoo crm screenshot", "crm interface screenshot", "customer management software screenshot", "erp software screenshot"], 14),
    ("finance-dashboard", ["gnucash screenshot", "accounting software screenshot", "financial software interface", "banking application screenshot", "budgeting software screenshot", "stock market dashboard screenshot"], 14),
    ("project-dashboard", ["openproject screenshot", "redmine screenshot", "kanban board screenshot", "project management software screenshot", "issue tracker screenshot"], 14),
    ("healthcare-interface", ["openmrs screenshot", "medical software screenshot", "hospital information system screenshot", "health records interface"], 10),
    ("webapp-interface", ["nextcloud screenshot", "mattermost screenshot", "discourse forum screenshot", "zulip screenshot", "gitlab interface screenshot", "open source software screenshot interface"], 16),
    ("storefront-ui", ["restaurant website screenshot", "real estate website screenshot", "booking website screenshot", "food ordering website screenshot"], 12),
    ("graphic-design-layout", ["poster design typography", "editorial layout design", "infographic design", "brand identity design board", "magazine layout design", "typography layout design"], 16),
]

ALLOWED_HOSTS = ("upload.wikimedia.org", "images.openverse.org", "live.staticflickr.com", "upload.wikimedia.org")
VIDEO_RE = re.compile(r"\.(webm|ogv|mp4|mkv|avi|mov|flv)(\?|$)|official video|lyric video|full movie|trailer\b", re.I)
# Book scans / plain text pages are not design layouts.
TEXT_SCAN_RE = re.compile(r"\(1[0-9]{3}\)\.pdf|dictionary of|novel|encyclop[ae]dia|manual of|handbook", re.I)


def is_bad_media(c):
    """Reject video files/thumbnails and text scans — not interface imagery."""
    return bool(VIDEO_RE.search(c.get("url", "")) or VIDEO_RE.search(c.get("title", "") or ""))


def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8", "ignore"))


def commons_candidates(query, want=20):
    q = urllib.parse.quote(query)
    url = (
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search"
        f"&gsrsearch={q}&gsrnamespace=6&gsrlimit={want}&prop=imageinfo"
        "&iiprop=url|size|extmetadata&iiurlwidth=1600&format=json"
    )
    out = []
    try:
        d = get_json(url)
    except Exception as e:
        print(f"    commons error: {e}")
        return out
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        if not ii.get("url"):
            continue
        meta = ii.get("extmetadata", {}) or {}
        lic = (meta.get("LicenseShortName", {}) or {}).get("value", "")
        author = re.sub(r"<[^>]+>", "", (meta.get("Artist", {}) or {}).get("value", "") or "").strip()
        out.append({
            "url": ii.get("thumburl") or ii["url"],
            "page": ii.get("descriptionurl", ""),
            "title": p.get("title", "").replace("File:", ""),
            "license": lic,
            "author": author[:120],
            "provider": "Wikimedia Commons",
            "width": ii.get("width", 0),
            "height": ii.get("height", 0),
        })
    return out


def openverse_candidates(query, want=20):
    q = urllib.parse.quote(query)
    url = (
        "https://api.openverse.org/v1/images/?q=" + q +
        f"&license_type=commercial&page_size={want}&size=large"
    )
    out = []
    try:
        d = get_json(url)
    except Exception as e:
        print(f"    openverse error: {e}")
        return out
    for r in d.get("results", []):
        out.append({
            "url": r.get("url", ""),
            "page": r.get("foreign_landing_url", r.get("url", "")),
            "title": (r.get("title") or "")[:90],
            "license": f"{r.get('license', '')} {r.get('license_version') or ''}".strip(),
            "author": (r.get("creator") or "")[:120],
            "provider": f"Openverse ({r.get('source', '')})",
            "width": r.get("width") or 0,
            "height": r.get("height") or 0,
        })
    return out


def license_ok(lic):
    if not lic:
        return False
    if LICENSE_DENY.search(lic):
        return False
    return bool(LICENSE_ALLOW.search(lic))


def img_hash(img):
    small = img.convert("L").resize((16, 16))
    px = list(small.getdata())
    avg = sum(px) / len(px)
    return "".join("1" if p > avg else "0" for p in px)


def edge_density(img):
    """High = real UI/detail; low = flat gradient/placeholder."""
    gray = img.convert("L").resize((256, 256))
    edges = gray.filter(ImageFilter.FIND_EDGES)
    hist = edges.histogram()
    total = sum(hist)
    strong = sum(hist[40:])
    return strong / max(total, 1)


def looks_like_interface(img):
    return edge_density(img) > 0.045


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    attribution = {}
    if os.path.exists(ATTR_PATH):
        try:
            attribution = json.load(open(ATTR_PATH))
        except Exception:
            attribution = {}
    seen_hashes = set(attribution.get("_hashes", []))

    for slug, queries, keep in QUERIES:
        saved = len([k for k in attribution if k.startswith(slug + "-")])
        if saved >= keep:
            print(f"[{slug}] already have {saved}, skipping")
            continue
        print(f"\n=== {slug} (need {keep - saved} more) ===")
        candidates = []
        for q in queries:
            candidates.extend(commons_candidates(q))
            candidates.extend(openverse_candidates(q))
            time.sleep(0.4)

        # De-duplicate candidate URLs, filter licenses.
        seen_urls = set()
        uniq = []
        for c in candidates:
            if not c["url"] or c["url"] in seen_urls:
                continue
            seen_urls.add(c["url"])
            if not license_ok(c["license"]):
                continue
            if is_bad_media(c):
                continue
            if slug == "graphic-design-layout" and TEXT_SCAN_RE.search(c.get("title", "") or ""):
                continue
            uniq.append(c)
        print(f"  {len(candidates)} candidates → {len(uniq)} after license filter")

        for c in uniq:
            if saved >= keep:
                break
            try:
                req = urllib.request.Request(c["url"], headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=40) as r:
                    raw = r.read()
                img = Image.open(BytesIO(raw))
                img.load()
            except Exception:
                continue

            w, h = img.size
            if w < MIN_W and not (h >= MIN_H_PORTRAIT and w >= 900):
                continue
            if not looks_like_interface(img):
                continue

            ph = img_hash(img)
            if ph in seen_hashes:
                continue
            seen_hashes.add(ph)

            # Optimize: max dim 1600, WebP.
            img = img.convert("RGB")
            scale = min(1.0, MAX_DIM / max(img.size))
            if scale < 1.0:
                img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
            saved += 1
            fname = f"{slug}-{saved:02d}.webp"
            img.save(os.path.join(OUT_DIR, fname), "WEBP", quality=WEBP_QUALITY, method=5)
            attribution[f"{slug}-{saved:02d}"] = {
                "file": fname,
                "type": slug,
                "title": c["title"],
                "author": c["author"],
                "license": c["license"],
                "provider": c["provider"],
                "sourcePage": c["page"],
                "sourceUrl": c["url"],
                "width": img.width,
                "height": img.height,
                "fetchedAt": datetime.now(timezone.utc).isoformat(),
            }
            print(f"  saved {fname} ({img.width}x{img.height}) — {c['title'][:50]} [{c['license']}]")

        attribution["_hashes"] = sorted(seen_hashes)
        json.dump(attribution, open(ATTR_PATH, "w"), indent=2, ensure_ascii=False)

    total = len([k for k in attribution if not k.startswith("_")])
    print(f"\nDone. {total} licensed interface images in {OUT_DIR}")
    print(f"Attribution: {ATTR_PATH}")


if __name__ == "__main__":
    main()