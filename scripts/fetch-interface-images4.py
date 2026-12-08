#!/usr/bin/env python3
"""Round 2: fetch REAL software UI screenshots from Wikimedia Commons only.

Openverse is skipped (book scans / video frames / slides). Queries name
specific open-source software whose screenshots are real interfaces.
Same safety rules: commercial-usable free licenses only, dedupe,
edge-density check, WebP optimization, ATTRIBUTION.json.

Usage: python3 scripts/fetch-interface-images2.py
"""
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
WEBP_QUALITY = 82

LICENSE_ALLOW = re.compile(r"(cc0|public domain|pd[- ]?mark|pdm|cc[ -]by[ -]?sa|cc[ -]by(?![- ]?nc|[- ]?nd))", re.I)
LICENSE_DENY = re.compile(r"(nc|nd|non[- ]?commercial|no[- ]?deriv|fair use|gfdl|copyright)", re.I)
BAD_TITLE = re.compile(
    r"\.(pdf|webm|ogv|mp4|djvu)$|quarterly|check-in|keynote|slide|presentation|"
    r"conference|panel|proposal|welcome|final report|usability|research|"
    r"minutes|agenda|workshop|meetup|offsite|all[- ]hands",
    re.I,
)

# (slug, [software-specific queries])
QUERIES2 = {
    "crm-dashboard": ["suitecrm screenshot", "odoo screenshot", "espocrm screenshot", "vtiger screenshot", "sugarcrm screenshot", "erp screenshot", "salesforce screenshot", "dynamics crm screenshot", "hubspot screenshot", "zoho crm screenshot", "erpnext screenshot", "dolibarr screenshot"],
    "ecommerce-dashboard": ["woocommerce screenshot", "magento screenshot", "prestashop screenshot", "opencart screenshot", "shopify screenshot", "nopcommerce screenshot", "medusa commerce screenshot", "saleor screenshot", "shopware screenshot", "bigcommerce screenshot", "sylius screenshot", "spree commerce screenshot"],
    "finance-dashboard": ["gnucash screenshot", "kmymoney screenshot", "homebank screenshot", "money manager ex screenshot", "hledger screenshot", "ledger cli screenshot", "portfolio performance screenshot", "ghostfolio screenshot", "firefly iii screenshot", "actual budget screenshot", "quickbooks screenshot", "xero screenshot", "sage screenshot accounting"],
    "storefront-ui": ["online shop screenshot", "woocommerce storefront screenshot", "restaurant website screenshot", "booking system screenshot", "hotel website screenshot", "shop website design screenshot", "product page screenshot", "checkout page screenshot", "marketplace website screenshot", "catalog website screenshot"],
    "project-dashboard": ["openproject screenshot", "taiga screenshot", "wekan screenshot", "kanboard screenshot", "phabricator screenshot", "leantime screenshot", "projectlibre screenshot", "ganttproject screenshot", "onlyoffice project screenshot", "wrike screenshot"],
    "mobile-app-ui": ["android app screenshot", "ios app screenshot", "f-droid screenshot", "mobile application screenshot ui", "wikipedia app screenshot", "signal screenshot", "telegram screenshot", "element messenger screenshot", "k-9 mail screenshot", "nextcloud mobile screenshot", "spotify screenshot mobile"],
    "webapp-interface": ["discourse screenshot", "dokuwiki screenshot", "zammad screenshot", "rocketchat screenshot", "gitea screenshot", "forgejo screenshot", "hedgedoc screenshot", "standard notes screenshot", "joplin screenshot", "mailpile screenshot", "protonmail screenshot", "tutanota screenshot"],
    "admin-dashboard": ["cpanel screenshot", "webmin screenshot", "cockpit linux screenshot", "portainer screenshot", "adminer screenshot", "plesk screenshot", "directadmin screenshot", "virtualmin screenshot", "ispconfig screenshot", "cloudron screenshot"],
    "analytics-dashboard": ["plausible analytics screenshot", "umami analytics screenshot", "matomo screenshot", "metabase screenshot", "apache superset screenshot", "redash screenshot", "countly screenshot", "goaccess screenshot", "awstats screenshot", "piwik screenshot"],
    "saas-interface": ["notion screenshot", "airtable screenshot", "clickup screenshot", "monday.com screenshot", "slack screenshot", "discord screenshot", "zoom screenshot", "miro screenshot", "figma screenshot"],
    "website-ui": ["wordpress theme screenshot", "ghost cms screenshot", "jekyll theme screenshot", "hugo theme screenshot", "astro theme screenshot", "portfolio website screenshot", "agency website screenshot", "saas landing page screenshot"],
    "healthcare-interface": ["openmrs screenshot", "gnu health screenshot", "hospital software screenshot", "electronic health record screenshot", "openemr screenshot", "freemed screenshot", "orthanc screenshot"],
    "graphic-design-layout": ["poster design modern", "typography specimen", "infographic example", "business card design", "brand identity design", "annual report design", "magazine spread design", "book cover design", "packaging design", "brochure design"],
}

KEEP = {
    "crm-dashboard": 12, "ecommerce-dashboard": 12, "finance-dashboard": 12,
    "storefront-ui": 10, "project-dashboard": 10, "mobile-app-ui": 10,
    "webapp-interface": 12, "admin-dashboard": 10, "analytics-dashboard": 12,
    "saas-interface": 12, "website-ui": 10, "healthcare-interface": 8,
    "graphic-design-layout": 10,
}

# Interface categories must look like real software screens (title hint).
UI_HINT = re.compile(r"screenshot|screen ?shot|screen\b|interface|dashboard|panel|admin|backend|app|ui\b|shop|store", re.I)


def get_json(url, retries=4):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode("utf-8", "ignore"))
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < retries - 1:
                wait = 15 * (attempt + 1)
                print(f"    429 rate-limited, waiting {wait}s…")
                time.sleep(wait)
                continue
            raise
    return {}


def commons_candidates(query, want=25):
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
        title = p.get("title", "").replace("File:", "")
        if BAD_TITLE.search(title):
            continue
        meta = ii.get("extmetadata", {}) or {}
        lic = (meta.get("LicenseShortName", {}) or {}).get("value", "")
        author = re.sub(r"<[^>]+>", "", (meta.get("Artist", {}) or {}).get("value", "") or "").strip()
        out.append({
            "url": ii.get("thumburl") or ii["url"],
            "page": ii.get("descriptionurl", ""),
            "title": title,
            "license": lic,
            "author": author[:120],
            "provider": "Wikimedia Commons",
            "width": ii.get("width", 0),
            "height": ii.get("height", 0),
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
    gray = img.convert("L").resize((256, 256))
    edges = gray.filter(ImageFilter.FIND_EDGES)
    hist = edges.histogram()
    total = sum(hist)
    strong = sum(hist[40:])
    return strong / max(total, 1)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    attribution = {}
    if os.path.exists(ATTR_PATH):
        try:
            attribution = json.load(open(ATTR_PATH))
        except Exception:
            attribution = {}
    seen_hashes = set(attribution.get("_hashes", []))
    hash_list = list(seen_hashes)

    def is_dupe(h):
        for h2 in hash_list:
            if sum(c1 != c2 for c1, c2 in zip(h, h2)) <= 6:
                return True
        return False

    for slug, queries in QUERIES2.items():
        keep = KEEP[slug]
        existing_keys = [k for k in attribution if k.startswith(slug + "-")]
        saved = len(existing_keys)
        next_no = max([int(k.rsplit("-", 1)[1]) for k in existing_keys] or [0]) + 1
        if saved >= keep:
            print(f"[{slug}] already have {saved}, skipping")
            continue
        print(f"\n=== {slug} (have {saved}, want {keep}) ===")
        candidates = []
        for q in queries:
            candidates.extend(commons_candidates(q))
            time.sleep(2.5)

        seen_urls = set()
        uniq = []
        for c in candidates:
            if not c["url"] or c["url"] in seen_urls:
                continue
            seen_urls.add(c["url"])
            if not license_ok(c["license"]):
                continue
            if not UI_HINT.search(c["title"] or ""):
                continue
            uniq.append(c)
        print(f"  {len(candidates)} candidates → {len(uniq)} after filters")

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
            if w < 1000 and not (h >= 1400 and w >= 800):
                continue
            if edge_density(img) <= 0.045:
                continue

            ph = img_hash(img)
            if is_dupe(ph):
                continue
            seen_hashes.add(ph)
            hash_list.append(ph)

            img = img.convert("RGB")
            scale = min(1.0, MAX_DIM / max(img.size))
            if scale < 1.0:
                img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
            saved += 1
            fname = f"{slug}-{next_no:03d}.webp"
            next_no += 1
            img.save(os.path.join(OUT_DIR, fname), "WEBP", quality=WEBP_QUALITY, method=5)
            attribution[fname.replace(".webp", "")] = {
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
            print(f"  saved {fname} ({img.width}x{img.height}) — {c['title'][:55]}")

        attribution["_hashes"] = sorted(seen_hashes)
        json.dump(attribution, open(ATTR_PATH, "w"), indent=2, ensure_ascii=False)

    total = len([k for k in attribution if not k.startswith("_")])
    print(f"\nDone. {total} licensed interface images total in {OUT_DIR}")


if __name__ == "__main__":
    main()