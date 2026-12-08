#!/usr/bin/env python3
"""Generate category cover images for ready-made stores."""

from pathlib import Path
import math
import random

from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "ready-made-stores" / "covers"
W, H = 1200, 750


def lerp(a, b, t):
    return int(a + (b - a) * t)


def gradient(draw, c1, c2, c3):
    for y in range(H):
        t = y / H
        u = t / 0.55 if t < 0.55 else (t - 0.55) / 0.45
        if t < 0.55:
            r, g, b = lerp(c1[0], c2[0], u), lerp(c1[1], c2[1], u), lerp(c1[2], c2[2], u)
        else:
            r, g, b = lerp(c2[0], c3[0], u), lerp(c2[1], c3[1], u), lerp(c2[2], c3[2], u)
        draw.line([(0, y), (W, y)], fill=(r, g, b))


def glow(img, cx, cy, r, color, alpha=80):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for i in range(r, 0, -10):
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(*color, int(alpha * (i / r) ** 2)))
    return Image.alpha_composite(img.convert("RGBA"), layer)


def rr(draw, xy, radius, fill, outline=None):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline)


def buildings(draw, accent):
    for i in range(6):
        w = 70 + i * 25
        h = 120 + i * 55
        x = 120 + i * 145
        rr(draw, [x, 650 - h, x + w, 650], 8, (22 + i * 5, 28 + i * 4, 42 + i * 3), accent)
        for row in range(650 - h + 20, 630, 28):
            for col in range(x + 12, x + w - 12, 22):
                draw.rectangle([col, row, col + 12, row + 14], fill=accent + (120,))


def base(accent, bg):
    img = Image.new("RGBA", (W, H))
    draw = ImageDraw.Draw(img)
    gradient(draw, bg[0], bg[1], bg[2])
    return img, accent


def render_fashion(accent=(236, 72, 153)):
    img, accent = base(accent, ((18, 8, 16), (36, 14, 28), (12, 6, 14)))
    img = glow(img, 350, 280, 260, accent)
    draw = ImageDraw.Draw(img)
    for i, x in enumerate([180, 420, 660, 880]):
        rr(draw, [x, 160, x + 160, 580], 18, (28, 20, 32), accent)
        draw.rectangle([x + 20, 180, x + 140, 420], fill=(40, 28, 38))
        draw.line([(x + 40, 200), (x + 120, 200)], fill=accent, width=3)
    return img


def render_electronics(accent=(56, 189, 248)):
    img, accent = base(accent, ((4, 10, 22), (12, 22, 38), (6, 12, 24)))
    img = glow(img, 600, 300, 280, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [280, 180, 920, 520], 20, (16, 24, 40), accent)
    rr(draw, [380, 220, 820, 480], 12, (10, 16, 28))
    rr(draw, [720, 120, 980, 340], 16, (20, 28, 44), accent)
    draw.rectangle([760, 150, 940, 290], fill=(30, 40, 58))
    return img


def render_food(accent=(251, 146, 60)):
    img, accent = base(accent, ((20, 10, 8), (40, 20, 14), (14, 8, 6)))
    img = glow(img, 500, 350, 260, accent)
    draw = ImageDraw.Draw(img)
    for x in [200, 480, 760]:
        draw.ellipse([x, 280, x + 180, 420], fill=(45, 30, 22), outline=accent, width=3)
    rr(draw, [150, 500, 1050, 620], 20, (30, 22, 18), accent)
    return img


def render_realestate(accent=(52, 211, 153)):
    img, accent = base(accent, ((6, 12, 18), (14, 24, 32), (8, 14, 20)))
    img = glow(img, 620, 200, 300, accent)
    draw = ImageDraw.Draw(img)
    buildings(draw, accent)
    rr(draw, [90, 90, 380, 200], 16, (18, 28, 38, 200), accent)
    return img


def render_saas(accent=(99, 102, 241)):
    img, accent = base(accent, ((4, 8, 26), (14, 18, 36), (6, 10, 22)))
    img = glow(img, 700, 250, 280, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [120, 100, 1080, 650], 20, (12, 18, 35), accent)
    rr(draw, [150, 190, 280, 610], 14, (18, 26, 44))
    rr(draw, [310, 190, 1050, 380], 14, (18, 26, 44))
    draw.line([(340, 340), (1020, 220)], fill=accent, width=4)
    return img


def render_ai(accent=(168, 85, 247)):
    img, accent = base(accent, ((8, 4, 22), (20, 12, 40), (6, 8, 20)))
    img = glow(img, 600, 360, 320, accent)
    draw = ImageDraw.Draw(img)
    nodes = [(300, 200), (500, 140), (700, 180), (900, 220), (400, 380), (600, 420), (800, 360)]
    for i, (x, y) in enumerate(nodes):
        for j in range(i + 1, len(nodes)):
            x2, y2 = nodes[j]
            if math.hypot(x - x2, y - y2) < 350:
                draw.line([(x, y), (x2, y2)], fill=(80, 70, 120), width=2)
    for x, y in nodes:
        draw.ellipse([x - 26, y - 26, x + 26, y + 26], fill=accent + (220,))
    return img


def render_medical(accent=(45, 212, 191)):
    img, accent = base(accent, ((4, 14, 16), (10, 28, 30), (4, 12, 14)))
    img = glow(img, 500, 320, 260, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [250, 160, 950, 580], 24, (12, 28, 30), accent)
    draw.rectangle([580, 260, 620, 380], fill=accent)
    draw.rectangle([540, 300, 660, 340], fill=accent)
    return img


def render_travel(accent=(250, 204, 21)):
    img, accent = base(accent, ((8, 14, 28), (16, 28, 48), (8, 16, 32)))
    img = glow(img, 400, 400, 280, accent)
    draw = ImageDraw.Draw(img)
    draw.polygon([(180, 520), (420, 280), (620, 380), (900, 240), (1050, 520)], fill=(20, 35, 55))
    draw.polygon([(180, 520), (420, 280), (620, 380), (900, 240), (1050, 520)], outline=accent, width=3)
    rr(draw, [720, 120, 1020, 260], 16, (18, 28, 44), accent)
    return img


def render_cars(accent=(148, 163, 184)):
    img, accent = base(accent, ((10, 12, 18), (20, 24, 34), (10, 12, 20)))
    img = glow(img, 550, 380, 260, accent)
    draw = ImageDraw.Draw(img)
    for x in [220, 520, 780]:
        rr(draw, [x, 340, x + 220, 420], 30, (35, 42, 55), accent)
        draw.ellipse([x + 30, 410, x + 70, 450], fill=(25, 30, 40))
        draw.ellipse([x + 150, 410, x + 190, 450], fill=(25, 30, 40))
    return img


def render_finance(accent=(34, 211, 238)):
    img, accent = base(accent, ((4, 10, 18), (12, 20, 32), (6, 12, 22)))
    img = glow(img, 650, 280, 280, accent)
    draw = ImageDraw.Draw(img)
    for i in range(8):
        h = 60 + i * 35
        draw.rectangle([180 + i * 95, 520 - h, 250 + i * 95, 520], fill=accent if i % 2 == 0 else (56, 189, 248))
    draw.line([(160, 540), (1040, 540)], fill=(55, 65, 85), width=2)
    return img


def render_education(accent=(129, 140, 248)):
    img, accent = base(accent, ((8, 10, 24), (18, 20, 40), (8, 10, 22)))
    img = glow(img, 500, 300, 260, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [200, 180, 1000, 560], 20, (16, 22, 38), accent)
    rr(draw, [240, 220, 560, 520], 14, (22, 30, 48))
    for y in range(260, 480, 45):
        draw.rectangle([270, y, 520, y + 18], fill=(45, 55, 72))
    return img


def render_fitness(accent=(239, 68, 68)):
    img, accent = base(accent, ((16, 6, 8), (32, 12, 16), (14, 6, 8)))
    img = glow(img, 500, 350, 260, accent)
    draw = ImageDraw.Draw(img)
    draw.arc([350, 200, 850, 520], 200, 340, fill=accent, width=8)
    draw.line([(420, 480), (780, 240)], fill=accent, width=6)
    return img


def render_jewelry(accent=(250, 204, 21)):
    img, accent = base(accent, ((12, 10, 8), (28, 22, 16), (10, 8, 6)))
    img = glow(img, 600, 320, 280, accent)
    draw = ImageDraw.Draw(img)
    draw.polygon([(600, 180), (680, 320), (600, 460), (520, 320)], fill=accent + (200,), outline=(255, 240, 180))
    for x in [280, 420, 780, 920]:
        draw.ellipse([x, 300, x + 60, 360], outline=accent, width=3)
    return img


def render_logistics(accent=(52, 211, 153)):
    img, accent = base(accent, ((6, 12, 14), (14, 24, 28), (8, 14, 16)))
    img = glow(img, 500, 350, 260, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [180, 320, 480, 460], 12, (24, 32, 40), accent)
    rr(draw, [520, 300, 820, 440], 12, (24, 32, 40), accent)
    rr(draw, [860, 280, 1020, 500], 12, (30, 38, 48), accent)
    return img


def render_office(accent=(148, 163, 184)):
    img, accent = base(accent, ((8, 10, 18), (18, 22, 34), (8, 10, 20)))
    img = glow(img, 600, 300, 260, accent)
    draw = ImageDraw.Draw(img)
    for i, x in enumerate([200, 420, 640, 860]):
        draw.ellipse([x, 260, x + 80, 340], fill=accent + (160,))
        rr(draw, [x - 10, 340, x + 90, 520], 12, (28, 34, 48))
    return img


def render_marketplace(accent=(244, 114, 182)):
    img, accent = base(accent, ((12, 8, 18), (28, 16, 36), (10, 6, 16)))
    img = glow(img, 500, 320, 280, accent)
    draw = ImageDraw.Draw(img)
    for i in range(6):
        x = 140 + (i % 3) * 280
        y = 160 + (i // 3) * 220
        rr(draw, [x, y, x + 220, y + 180], 14, (24, 20, 34), accent)
    return img


def render_portfolio(accent=(45, 212, 191)):
    img, accent = base(accent, ((6, 12, 16), (14, 24, 30), (6, 10, 14)))
    img = glow(img, 600, 280, 260, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [220, 140, 980, 580], 18, (14, 22, 28), accent)
    draw.rectangle([280, 200, 620, 260], fill=accent + (180,))
    for y in range(300, 520, 50):
        draw.rectangle([280, y, 900, y + 20], fill=(35, 45, 55))
    return img


def render_landing(accent=(56, 189, 248)):
    img, accent = base(accent, ((4, 10, 20), (12, 20, 36), (6, 12, 24)))
    img = glow(img, 600, 260, 280, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [240, 120, 960, 620], 18, (14, 20, 36), accent)
    draw.rectangle([320, 200, 880, 280], fill=accent + (200,))
    draw.rectangle([420, 320, 520, 360], fill=accent)
    return img


def render_construction(accent=(251, 146, 60)):
    img, accent = base(accent, ((14, 10, 6), (32, 22, 12), (12, 8, 5)))
    img = glow(img, 500, 280, 260, accent)
    draw = ImageDraw.Draw(img)
    draw.polygon([(300, 520), (600, 180), (900, 520)], fill=(35, 30, 24), outline=accent, width=4)
    draw.rectangle([420, 520, 780, 620], fill=(40, 35, 28))
    return img


def render_furniture(accent=(180, 140, 100)):
    img, accent = base(accent, ((12, 10, 8), (28, 22, 18), (10, 8, 6)))
    img = glow(img, 500, 340, 260, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [280, 380, 920, 480], 16, (40, 32, 26), accent)
    rr(draw, [320, 260, 520, 380], 12, (48, 38, 30))
    rr(draw, [680, 280, 860, 380], 12, (48, 38, 30))
    return img


def render_beauty(accent=(244, 114, 182)):
    img, accent = base(accent, ((16, 8, 14), (36, 16, 28), (12, 6, 10)))
    img = glow(img, 500, 300, 280, accent)
    draw = ImageDraw.Draw(img)
    for x in [220, 480, 740]:
        draw.ellipse([x, 220, x + 140, 360], fill=(42, 24, 36), outline=accent, width=3)
    return img


def render_crm(accent=(99, 102, 241)):
    img, accent = base(accent, ((6, 10, 24), (16, 20, 38), (8, 12, 26)))
    img = glow(img, 650, 280, 280, accent)
    draw = ImageDraw.Draw(img)
    rr(draw, [140, 120, 1060, 620], 20, (12, 18, 35), accent)
    for i, x in enumerate([180, 420, 660, 900]):
        rr(draw, [x, 180, x + 160, 320], 12, (22, 30, 48))
        draw.rectangle([x + 20, 360, x + 140, 380], fill=accent)
    return img


CATEGORY_RENDERERS = {
    "fashion-store": render_fashion,
    "electronics-store": render_electronics,
    "beauty-store": render_beauty,
    "furniture-store": render_furniture,
    "restaurant-website": render_food,
    "food-delivery": render_food,
    "real-estate-website": render_realestate,
    "property-rental-platform": render_realestate,
    "construction-company-website": render_construction,
    "saas-dashboard": render_saas,
    "ai-automation-platform": render_ai,
    "business-website": render_portfolio,
    "agency-website": render_portfolio,
    "education-platform": render_education,
    "fitness-website": render_fitness,
    "jewelry-store": render_jewelry,
    "car-rental-website": render_cars,
    "hotel-booking-website": render_travel,
    "travel-agency-website": render_travel,
    "medical-clinic-website": render_medical,
    "marketplace": render_marketplace,
    "digital-products-store": render_marketplace,
    "portfolio-website": render_portfolio,
    "landing-page": render_landing,
    "crypto-dashboard": render_finance,
    "finance-website": render_finance,
    "logistics-website": render_logistics,
    "event-booking-website": render_travel,
    "job-board-website": render_office,
    "crm-platform": render_crm,
    "fallback": render_saas,
}


def save(name, img):
    OUT.mkdir(parents=True, exist_ok=True)
    rgb = img.convert("RGB").filter(ImageFilter.GaussianBlur(radius=0.25))
    rgb.save(OUT / name, "JPEG", quality=92, optimize=True)
    print(name)


def main():
    random.seed(7)
    for slug, fn in CATEGORY_RENDERERS.items():
        save(f"{slug}.jpg", fn())
        if slug != "fallback":
            save(f"{slug}-2.jpg", fn())
    print("Done.")


if __name__ == "__main__":
    main()
