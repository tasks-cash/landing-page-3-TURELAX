#!/usr/bin/env python3
"""Generate premium cover + screenshot images for portfolio and ready-made stores."""

from __future__ import annotations

import hashlib
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
SEED_JSON = ROOT / "scripts" / "ready-made-stores-seed.json"

W, H = 1280, 800
SW, SH = 1280, 720  # screenshots slightly wider


def seed_int(text: str) -> int:
    return int(hashlib.md5(text.encode()).hexdigest()[:8], 16)


def lerp(a: int, b: int, t: float) -> int:
    return int(a + (b - a) * t)


def gradient(draw: ImageDraw.ImageDraw, c1, c2, c3, height: int):
    for y in range(height):
        t = y / height
        if t < 0.55:
            u = t / 0.55
            r, g, b = lerp(c1[0], c2[0], u), lerp(c1[1], c2[1], u), lerp(c1[2], c2[2], u)
        else:
            u = (t - 0.55) / 0.45
            r, g, b = lerp(c2[0], c3[0], u), lerp(c2[1], c3[1], u), lerp(c2[2], c3[2], u)
        draw.line([(0, y), (W, y)], fill=(r, g, b))


THEMES: dict[str, dict] = {
    "saas": {"bg": ((4, 8, 26), (14, 18, 36), (6, 10, 22)), "accent": (99, 102, 241)},
    "dashboard": {"bg": ((2, 6, 23), (15, 23, 42), (8, 14, 28)), "accent": (34, 211, 238)},
    "ai-ml": {"bg": ((8, 4, 22), (20, 12, 40), (6, 8, 20)), "accent": (168, 85, 247)},
    "ai": {"bg": ((8, 4, 22), (20, 12, 40), (6, 8, 20)), "accent": (168, 85, 247)},
    "ecommerce": {"bg": ((10, 8, 18), (22, 18, 32), (8, 10, 20)), "accent": (251, 146, 60)},
    "web-app": {"bg": ((3, 8, 20), (12, 20, 38), (5, 10, 22)), "accent": (56, 189, 248)},
    "mobile-app": {"bg": ((6, 10, 24), (16, 22, 40), (8, 12, 26)), "accent": (96, 165, 250)},
    "enterprise": {"bg": ((8, 10, 18), (18, 22, 34), (10, 12, 22)), "accent": (148, 163, 184)},
    "automation": {"bg": ((5, 12, 20), (14, 26, 36), (6, 14, 24)), "accent": (52, 211, 153)},
    "fashion": {"bg": ((18, 8, 16), (36, 14, 28), (12, 6, 14)), "accent": (236, 72, 153)},
    "electronics": {"bg": ((4, 10, 22), (12, 22, 38), (6, 12, 24)), "accent": (56, 189, 248)},
    "beauty": {"bg": ((16, 8, 14), (36, 16, 28), (12, 6, 10)), "accent": (244, 114, 182)},
    "furniture": {"bg": ((12, 10, 8), (28, 22, 18), (10, 8, 6)), "accent": (180, 140, 100)},
    "restaurant": {"bg": ((20, 10, 8), (40, 20, 14), (14, 8, 6)), "accent": (251, 146, 60)},
    "food": {"bg": ((20, 10, 8), (40, 20, 14), (14, 8, 6)), "accent": (251, 146, 60)},
    "real-estate": {"bg": ((6, 12, 18), (14, 24, 32), (8, 14, 20)), "accent": (52, 211, 153)},
    "construction": {"bg": ((14, 10, 6), (32, 22, 12), (12, 8, 5)), "accent": (251, 146, 60)},
    "business": {"bg": ((6, 12, 16), (14, 24, 30), (6, 10, 14)), "accent": (45, 212, 191)},
    "agency": {"bg": ((8, 10, 24), (18, 20, 40), (8, 10, 22)), "accent": (129, 140, 248)},
    "education": {"bg": ((8, 10, 24), (18, 20, 40), (8, 10, 22)), "accent": (129, 140, 248)},
    "fitness": {"bg": ((16, 6, 8), (32, 12, 16), (14, 6, 8)), "accent": (239, 68, 68)},
    "jewelry": {"bg": ((12, 10, 8), (28, 22, 16), (10, 8, 6)), "accent": (250, 204, 21)},
    "car-rental": {"bg": ((10, 12, 18), (20, 24, 34), (10, 12, 20)), "accent": (148, 163, 184)},
    "travel": {"bg": ((8, 14, 28), (16, 28, 48), (8, 16, 32)), "accent": (250, 204, 21)},
    "medical": {"bg": ((4, 14, 16), (10, 28, 30), (4, 12, 14)), "accent": (45, 212, 191)},
    "marketplace": {"bg": ((12, 8, 18), (28, 16, 36), (10, 6, 16)), "accent": (244, 114, 182)},
    "digital": {"bg": ((10, 8, 22), (22, 16, 38), (8, 6, 18)), "accent": (129, 140, 248)},
    "portfolio": {"bg": ((6, 12, 16), (14, 24, 30), (6, 10, 14)), "accent": (45, 212, 191)},
    "landing": {"bg": ((4, 10, 20), (12, 20, 36), (6, 12, 24)), "accent": (45, 212, 191)},
    "crypto": {"bg": ((4, 10, 18), (12, 20, 32), (6, 12, 22)), "accent": (34, 211, 238)},
    "finance": {"bg": ((4, 10, 18), (12, 20, 32), (6, 12, 22)), "accent": (34, 211, 238)},
    "logistics": {"bg": ((6, 12, 14), (14, 24, 28), (8, 14, 16)), "accent": (52, 211, 153)},
    "event": {"bg": ((12, 8, 22), (28, 16, 38), (10, 6, 18)), "accent": (168, 85, 247)},
    "job-board": {"bg": ((8, 10, 18), (18, 22, 34), (8, 10, 20)), "accent": (148, 163, 184)},
    "crm": {"bg": ((6, 10, 24), (16, 20, 38), (8, 12, 26)), "accent": (99, 102, 241)},
    "architecture": {"bg": ((8, 12, 18), (18, 26, 36), (10, 14, 22)), "accent": (148, 163, 184)},
    "interior": {"bg": ((14, 10, 12), (32, 22, 24), (12, 8, 10)), "accent": (244, 114, 182)},
}


def shift_color(rgb: tuple[int, int, int], seed: int) -> tuple[int, int, int]:
    r = max(0, min(255, rgb[0] + (seed % 41) - 20))
    g = max(0, min(255, rgb[1] + ((seed >> 4) % 41) - 20))
    b = max(0, min(255, rgb[2] + ((seed >> 8) % 41) - 20))
    return (r, g, b)


def glow(img: Image.Image, cx: int, cy: int, radius: int, color, alpha=70):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for i in range(radius, 0, -12):
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(*color, int(alpha * (i / radius) ** 2)))
    return Image.alpha_composite(img.convert("RGBA"), layer)


def rr(draw, xy, radius, fill, outline=None):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline)


def draw_ui_frame(draw, accent, panel=(80, 80, 1200, 720), header_h=56):
    rr(draw, panel, 18, (14, 20, 36), accent)
    rr(draw, [panel[0], panel[1], panel[2], panel[1] + header_h], 18, (22, 30, 48))
    for x in range(panel[0] + 24, panel[0] + 96, 24):
        draw.ellipse([x, panel[1] + 18, x + 12, panel[1] + 30], fill=(45, 55, 72))


def render_screenshot(theme: str, shot_type: str, slug: str, is_cover=False) -> Image.Image:
    meta = THEMES.get(theme, THEMES["web-app"])
    seed = seed_int(f"{slug}:{shot_type}")
    accent = shift_color(meta["accent"], seed)
    bg = tuple(shift_color(c, seed + i * 7) for i, c in enumerate(meta["bg"]))
    height = H if is_cover else SH
    img = Image.new("RGBA", (W, height))
    draw = ImageDraw.Draw(img)
    gradient(draw, bg[0], bg[1], bg[2], height)
    img = glow(img, 320 + seed % 400, 180 + seed % 200, 240 + seed % 80, accent)
    draw = ImageDraw.Draw(img)

    panel_top = 70 if is_cover else 40
    panel = (60, panel_top, 1220, height - 40)
    draw_ui_frame(draw, accent, panel)

    inner = [panel[0] + 24, panel[1] + 70, panel[2] - 24, panel[3] - 24]

    if shot_type in ("home", "cover"):
        rr(draw, inner[:2] + [inner[0] + 560, inner[1] + 90], 10, accent + (180,))
        for y in range(inner[1] + 120, inner[3] - 20, 48):
            rr(draw, [inner[0], y, inner[2], y + 28], 8, (28, 36, 52))
    elif shot_type == "dashboard":
        for i, w in enumerate([180, 150, 140]):
            rr(draw, [inner[0] + i * 210, inner[1], inner[0] + i * 210 + w, inner[1] + 80], 10, (28, 36, 52))
        rr(draw, [inner[0], inner[1] + 100, inner[0] + 640, inner[3]], 12, (22, 30, 48))
        for y in range(inner[1] + 130, inner[3] - 20, 44):
            draw.line([(inner[0] + 20, y), (inner[0] + 620, y)], fill=(45, 58, 78), width=2)
        rr(draw, [inner[0] + 660, inner[1] + 100, inner[2], inner[3]], 12, (22, 30, 48))
        for i in range(6):
            h = 30 + (seed + i * 17) % 80
            draw.rectangle([inner[0] + 690, inner[1] + 130 + i * 38, inner[0] + 690 + h, inner[3] - 30], fill=accent if i % 2 == 0 else (56, 189, 248))
    elif shot_type == "mobile":
        phone_x = inner[0] + (inner[2] - inner[0]) // 2 - 90
        rr(draw, [phone_x, inner[1] + 20, phone_x + 180, inner[3] - 20], 28, (16, 22, 38), accent)
        rr(draw, [phone_x + 16, inner[1] + 60, phone_x + 164, inner[3] - 60], 12, (24, 32, 50))
        rr(draw, [phone_x + 28, inner[1] + 90, phone_x + 152, inner[1] + 170], 8, accent + (200,))
    elif shot_type in ("feature", "product"):
        rr(draw, [inner[0], inner[1], inner[0] + 480, inner[3]], 12, (22, 30, 48))
        rr(draw, [inner[0] + 520, inner[1], inner[2], inner[1] + 220], 12, accent + (160,))
        for y in range(inner[1] + 250, inner[3], 36):
            rr(draw, [inner[0] + 520, y, inner[2], y + 20], 6, (40, 48, 62))
    elif shot_type in ("admin", "checkout", "cart"):
        rr(draw, [inner[0], inner[1], inner[0] + 220, inner[3]], 12, (18, 26, 44))
        for y in range(inner[1] + 20, inner[3] - 20, 42):
            rr(draw, [inner[0] + 16, y, inner[0] + 204, y + 24], 6, accent if (y // 42) % 2 == 0 else (40, 48, 62))
        rr(draw, [inner[0] + 240, inner[1], inner[2], inner[3]], 12, (22, 30, 48))
        if shot_type == "cart":
            draw.polygon([(inner[0] + 900, inner[1] + 200), (inner[0] + 980, inner[1] + 280), (inner[0] + 1060, inner[1] + 200)], fill=accent)
        elif shot_type == "checkout":
            rr(draw, [inner[0] + 280, inner[1] + 40, inner[2] - 40, inner[1] + 360], 14, (28, 36, 52), accent)
    else:
        rr(draw, inner, 12, (22, 30, 48))
        draw.line([(inner[0] + 40, inner[1] + 120), (inner[2] - 40, inner[1] + 120)], fill=accent, width=4)

    label = shot_type.replace("-", " ").title()
    if is_cover:
        label = "Project Cover"
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
    except OSError:
        font = ImageFont.load_default()
    draw.text((panel[0] + 24, panel[1] + 16), label, fill=(200, 210, 230), font=font)

    return img.convert("RGB").filter(ImageFilter.GaussianBlur(radius=0.2))


def save_img(path: Path, img: Image.Image, ext: str):
    path.parent.mkdir(parents=True, exist_ok=True)
    if ext == "png":
        img.save(path, "PNG", optimize=True)
    else:
        img.save(path, "JPEG", quality=92, optimize=True)


def portfolio_projects():
    prefixes = ["Nova", "Apex", "Zenith", "Quantum", "Nexus", "Pulse", "Vertex", "Prism", "Helix", "Catalyst", "Horizon", "Meridian", "Atlas", "Cipher", "Echo", "Flux", "Orbit", "Sigma", "Titan", "Vortex"]
    suffixes = ["Platform", "Hub", "Suite", "Portal", "Engine", "Cloud", "Analytics", "Systems", "Solutions", "Network", "Labs"]
    categories = ["Web Application", "Mobile App", "AI/ML", "Cloud Infrastructure", "Enterprise Software", "E-commerce", "Data Analytics", "Cybersecurity", "SaaS Platform", "Dashboard", "Automation"]
    cat_map = {
        "Web Application": "web-app", "Mobile App": "mobile-app", "AI/ML": "ai-ml",
        "Cloud Infrastructure": "enterprise", "Enterprise Software": "enterprise",
        "E-commerce": "ecommerce", "Data Analytics": "dashboard", "Cybersecurity": "enterprise",
        "SaaS Platform": "saas", "Dashboard": "dashboard", "Automation": "automation",
    }
    items = []
    for i in range(1, 109):
        title = f"{prefixes[i % len(prefixes)]} {suffixes[(i // len(prefixes)) % len(suffixes)]}"
        slug = f"{title.lower().replace(' ', '-')}-{i}"
        category = categories[i % len(categories)]
        items.append({"slug": slug, "theme": cat_map[category], "category": category})
    return items


def main():
    count = 0

    # Tasks Cash — keep existing PNG assets (do not regenerate)
    print("Tasks Cash: skipped (preserving existing tasks-cash-*.png)")

    # Portfolio images use premium Unsplash assets — run generate-portfolio-premium-images.py
    print("Portfolio projects: skipped (use pnpm run generate:portfolio-images)")

    # Store fallback
    save_img(PUBLIC / "images" / "ready-made-stores" / "fallback.jpg", render_screenshot("business", "cover", "fallback", True), "jpg")
    count += 1

    POOL_VARIANTS = 8
    STORE_THEMES = [
        "fashion", "electronics", "beauty", "furniture", "restaurant", "food",
        "real-estate", "architecture", "interior", "construction", "saas", "ai",
        "business", "agency", "education", "fitness", "jewelry", "car-rental",
        "travel", "medical", "marketplace", "digital", "portfolio", "landing",
        "crypto", "finance", "logistics", "event", "job-board", "crm",
        "enterprise", "mobile-app", "ecommerce", "dashboard",
    ]
    SHOT_MAP = {
        "cover": "cover",
        "screenshot-1": "home",
        "screenshot-2": "product",
        "screenshot-3": "dashboard",
        "screenshot-4": "mobile",
    }

    for theme in STORE_THEMES:
        for v in range(POOL_VARIANTS):
            slug = f"pool-{theme}-v{v}"
            out_dir = PUBLIC / "images" / "ready-made-stores" / "pools" / theme / f"v{v}"
            for file_key, shot_type in SHOT_MAP.items():
                ext = "cover.jpg" if file_key == "cover" else f"{file_key}.jpg"
                img = render_screenshot(theme, shot_type, slug, is_cover=(file_key == "cover"))
                save_img(out_dir / ext, img, "jpg")
                count += 1

    print(f"Ready-made store pools: {len(STORE_THEMES)} themes x {POOL_VARIANTS} variants x {len(SHOT_MAP)} images")
    print(f"Total images generated: {count}")


if __name__ == "__main__":
    main()
