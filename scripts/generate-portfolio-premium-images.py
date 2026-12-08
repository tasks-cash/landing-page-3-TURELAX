#!/usr/bin/env python3
"""Download premium Unsplash images for portfolio projects (Tasks Cash excluded)."""

from __future__ import annotations

import hashlib
import io
import ssl
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
PORTFOLIO = PUBLIC / "images" / "portfolio"
PROJECTS_DIR = PORTFOLIO / "projects"

COVER_W, COVER_H = 1280, 800  # 16:10
SHOT_W, SHOT_H = 1280, 800

# Curated Unsplash photo IDs — professional SaaS, dashboards, tech, eCommerce
THEME_POOLS: dict[str, dict[str, list[str]]] = {
    "saas": {
        "cover": [
            "photo-1551288049-bebda4e38f71",
            "photo-1460925895917-afdab827c52f",
            "photo-1551434678-e076c223a692",
            "photo-1553877522-43269d4ea984",
            "photo-1504868584819-f8e8b4b6d7e3",
        ],
        "home": [
            "photo-1552664730-d307ca884978",
            "photo-1522071820081-009f0129c71c",
            "photo-1600880292203-757bb62b4baf",
            "photo-1553877522-43269d4ea984",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1542744173-8e7e53415bb0",
            "photo-1554224155-6726b3ff858f",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1551650975-87deedd944c3",
            "photo-1586297134965-422e4c788065",
            "photo-1555066931-4365d14bab8c",
        ],
        "feature": [
            "photo-1553877522-43269d4ea984",
            "photo-1556761175-b413da4baf72",
            "photo-1552664730-d307ca884978",
        ],
        "admin": [
            "photo-1551434678-e076c223a692",
            "photo-1497366216548-37526070297c",
            "photo-1522071820081-009f0129c71c",
        ],
    },
    "dashboard": {
        "cover": [
            "photo-1551288049-bebda4e38f71",
            "photo-1542744173-8e7e53415bb0",
            "photo-1542744173-8e7e53415bb0",
            "photo-1554224155-6726b3ff858f",
        ],
        "home": [
            "photo-1460925895917-afdab827c52f",
            "photo-1553877522-43269d4ea984",
            "photo-1504868584819-f8e8b4b6d7e3",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1542744173-8e7e53415bb0",
            "photo-1542744173-8e7e53415bb0",
            "photo-1554224155-6726b3ff858f",
            "photo-1460925895917-afdab827c52f",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1551650975-87deedd944c3",
        ],
        "feature": [
            "photo-1553877522-43269d4ea984",
            "photo-1556761175-b413da4baf72",
        ],
        "admin": [
            "photo-1551434678-e076c223a692",
            "photo-1497366216548-37526070297c",
        ],
    },
    "ai-ml": {
        "cover": [
            "photo-1677442136019-21780ecad995",
            "photo-1620712943543-bcc4688e7485",
            "photo-1485827404703-89b55fcc595e",
        ],
        "home": [
            "photo-1677442136019-21780ecad995",
            "photo-1620712943543-bcc4688e7485",
            "photo-1485827404703-89b55fcc595e",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1553877522-43269d4ea984",
            "photo-1677442136019-21780ecad995",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1551650975-87deedd944c3",
        ],
        "feature": [
            "photo-1485827404703-89b55fcc595e",
            "photo-1620712943543-bcc4688e7485",
        ],
        "admin": [
            "photo-1522071820081-009f0129c71c",
            "photo-1551434678-e076c223a692",
        ],
    },
    "web-app": {
        "cover": [
            "photo-1498050108023-c5249f4df085",
            "photo-1547658719-da2b51169166",
            "photo-1555066931-4365d14bab8c",
            "photo-1555949963-aa79dcee981c",
        ],
        "home": [
            "photo-1498050108023-c5249f4df085",
            "photo-1555066931-4365d14bab8c",
            "photo-1555949963-aa79dcee981c",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1460925895917-afdab827c52f",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
        ],
        "feature": [
            "photo-1547658719-da2b51169166",
            "photo-1555066931-4365d14bab8c",
        ],
        "admin": [
            "photo-1522071820081-009f0129c71c",
            "photo-1497366216548-37526070297c",
        ],
    },
    "mobile-app": {
        "cover": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1555066931-4365d14bab8c",
            "photo-1555949963-aa79dcee981c",
        ],
        "home": [
            "photo-1512941937669-90a1b58e7e9c",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1553877522-43269d4ea984",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1555066931-4365d14bab8c",
        ],
        "feature": [
            "photo-1555066931-4365d14bab8c",
            "photo-1555949963-aa79dcee981c",
        ],
        "admin": [
            "photo-1522071820081-009f0129c71c",
            "photo-1551434678-e076c223a692",
        ],
    },
    "ecommerce": {
        "cover": [
            "photo-1556742049-0cfed4f6a45d",
            "photo-1563013544-824ae1b704d3",
            "photo-1556742111-a301076d9d18",
        ],
        "home": [
            "photo-1563013544-824ae1b704d3",
            "photo-1556742111-a301076d9d18",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1554224155-6726b3ff858f",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
        ],
        "feature": [
            "photo-1556742049-0cfed4f6a45d",
            "photo-1556742111-a301076d9d18",
        ],
        "admin": [
            "photo-1522071820081-009f0129c71c",
            "photo-1551434678-e076c223a692",
        ],
    },
    "enterprise": {
        "cover": [
            "photo-1486406146926-c627a92ad1ab",
            "photo-1497366216548-37526070297c",
            "photo-1497215842964-222b430dc094",
        ],
        "home": [
            "photo-1497366216548-37526070297c",
            "photo-1497215842964-222b430dc094",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1542744173-8e7e53415bb0",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1551650975-87deedd944c3",
        ],
        "feature": [
            "photo-1486406146926-c627a92ad1ab",
            "photo-1497215842964-222b430dc094",
        ],
        "admin": [
            "photo-1522071820081-009f0129c71c",
            "photo-1551434678-e076c223a692",
            "photo-1497215842964-222b430dc094",
        ],
    },
    "automation": {
        "cover": [
            "photo-1454165804606-c3d57bc86b40",
            "photo-1555949963-aa79dcee981c",
            "photo-1558494949-ef010cbdcc31",
            "photo-1504639725590-34d0984388bd",
        ],
        "home": [
            "photo-1454165804606-c3d57bc86b40",
            "photo-1558494949-ef010cbdcc31",
        ],
        "dashboard": [
            "photo-1551288049-bebda4e38f71",
            "photo-1553877522-43269d4ea984",
        ],
        "mobile": [
            "photo-1512941937669-90a1b58e7e9c",
            "photo-1551650975-87deedd944c3",
        ],
        "feature": [
            "photo-1555949963-aa79dcee981c",
            "photo-1504639725590-34d0984388bd",
        ],
        "admin": [
            "photo-1522071820081-009f0129c71c",
            "photo-1551434678-e076c223a692",
        ],
    },
}

FALLBACK_PHOTO = "photo-1551288049-bebda4e38f71"

CAT_MAP = {
    "Web Application": "web-app",
    "Mobile App": "mobile-app",
    "AI/ML": "ai-ml",
    "Cloud Infrastructure": "enterprise",
    "Enterprise Software": "enterprise",
    "E-commerce": "ecommerce",
    "Data Analytics": "dashboard",
    "Cybersecurity": "enterprise",
    "SaaS Platform": "saas",
    "Dashboard": "dashboard",
    "Automation": "automation",
}

PREFIXES = [
    "Nova", "Apex", "Zenith", "Quantum", "Nexus", "Pulse", "Vertex",
    "Prism", "Helix", "Catalyst", "Horizon", "Meridian", "Atlas",
    "Cipher", "Echo", "Flux", "Orbit", "Sigma", "Titan", "Vortex",
]
SUFFIXES = [
    "Platform", "Hub", "Suite", "Portal", "Engine", "Cloud",
    "Analytics", "Systems", "Solutions", "Network", "Labs",
]
CATEGORIES = list(CAT_MAP.keys())

_cache: dict[str, Image.Image] = {}


def seed_int(text: str) -> int:
    return int(hashlib.md5(text.encode()).hexdigest()[:8], 16)


def pick_photo(theme: str, shot: str, slug: str) -> str:
    pools = THEME_POOLS.get(theme, THEME_POOLS["web-app"])
    pool = pools.get(shot, pools["cover"])
    return pool[seed_int(f"{slug}:{shot}") % len(pool)]


def fetch_photo(photo_id: str) -> Image.Image:
    if photo_id in _cache:
        return _cache[photo_id].copy()
    url = f"https://images.unsplash.com/{photo_id}?auto=format&fit=crop&w=1920&h=1200&q=90"
    ctx = ssl.create_default_context()
    req = urllib.request.Request(url, headers={"User-Agent": "PortfolioImageGenerator/1.0"})
    last_error: Exception | None = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, context=ctx, timeout=45) as resp:
                data = resp.read()
            img = Image.open(io.BytesIO(data)).convert("RGB")
            _cache[photo_id] = img.copy()
            return img
        except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, OSError) as exc:
            last_error = exc
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Failed to fetch {photo_id}: {last_error}")


def fetch_with_fallback(theme: str, shot: str, slug: str) -> Image.Image:
    primary = pick_photo(theme, shot, slug)
    candidates = [primary, FALLBACK_PHOTO]
    pools = THEME_POOLS.get(theme, THEME_POOLS["web-app"])
    for alt in pools.get("cover", []):
        if alt not in candidates:
            candidates.append(alt)
    for photo_id in candidates:
        try:
            return fetch_photo(photo_id)
        except RuntimeError:
            continue
    raise RuntimeError(f"No photos available for {slug}/{shot}")


def apply_premium_grade(img: Image.Image, width: int, height: int, shot: str) -> Image.Image:
    src_w, src_h = img.size
    target_ratio = width / height
    src_ratio = src_w / src_h

    if src_ratio > target_ratio:
        new_w = int(src_h * target_ratio)
        left = (src_w - new_w) // 2
        img = img.crop((left, 0, left + new_w, src_h))
    else:
        new_h = int(src_w / target_ratio)
        top = (src_h - new_h) // 2
        img = img.crop((0, top, src_w, top + new_h))

    img = img.resize((width, height), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(img).enhance(1.06)
    img = ImageEnhance.Color(img).enhance(0.92)
    img = ImageEnhance.Sharpness(img).enhance(1.08)

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    for y in range(height):
        t = y / height
        alpha = int(12 + 38 * t)
        draw.line([(0, y), (width, y)], fill=(4, 12, 28, alpha))
    draw.rectangle([0, 0, width, height], fill=(6, 14, 32, 12))

    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    return img.filter(ImageFilter.UnsharpMask(radius=0.8, percent=80, threshold=3))


def save_jpeg(path: Path, img: Image.Image):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "JPEG", quality=90, optimize=True, progressive=True)


def portfolio_projects():
    items = []
    for i in range(1, 109):
        title = f"{PREFIXES[i % len(PREFIXES)]} {SUFFIXES[(i // len(PREFIXES)) % len(SUFFIXES)]}"
        slug = f"{title.lower().replace(' ', '-')}-{i}"
        category = CATEGORIES[i % len(CATEGORIES)]
        items.append({"slug": slug, "theme": CAT_MAP[category], "category": category})
    return items


def generate_one(slug: str, theme: str, shot: str, out_path: Path, w: int, h: int):
    raw = fetch_with_fallback(theme, shot, slug)
    processed = apply_premium_grade(raw, w, h, shot)
    save_jpeg(out_path, processed)
    return str(out_path)


def main():
    print("Generating premium portfolio images (Tasks Cash unchanged)...")

    jobs = []
    for proj in portfolio_projects():
        slug, theme = proj["slug"], proj["theme"]
        out_dir = PROJECTS_DIR / slug
        for shot in ("cover", "home", "dashboard", "mobile", "feature", "admin"):
            fname = f"{shot}.jpg"
            w, h = (COVER_W, COVER_H) if shot == "cover" else (SHOT_W, SHOT_H)
            jobs.append((slug, theme, shot, out_dir / fname, w, h))

    fallback_raw = fetch_photo(FALLBACK_PHOTO)
    save_jpeg(PORTFOLIO / "fallback.jpg", apply_premium_grade(fallback_raw, COVER_W, COVER_H, "cover"))
    print("  fallback.jpg")

    done = 0
    errors = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = {
            pool.submit(generate_one, slug, theme, shot, path, w, h): (slug, shot)
            for slug, theme, shot, path, w, h in jobs
        }
        for fut in as_completed(futures):
            slug, shot = futures[fut]
            try:
                fut.result()
                done += 1
                if done % 50 == 0:
                    print(f"  {done}/{len(jobs)} images...")
            except Exception as exc:
                errors.append(f"{slug}/{shot}: {exc}")

    print(f"Portfolio: {done} images for {len(portfolio_projects())} projects")
    if errors:
        print(f"Errors ({len(errors)}):")
        for e in errors[:10]:
            print(f"  {e}")
    else:
        print("All portfolio images generated successfully.")


if __name__ == "__main__":
    main()
