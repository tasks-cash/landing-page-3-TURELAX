#!/usr/bin/env python3
"""Generate professional portfolio category cover images."""

from pathlib import Path
import random
import math

from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "portfolio" / "covers"
W, H = 1200, 750


def lerp(a: int, b: int, t: float) -> int:
    return int(a + (b - a) * t)


def gradient_bg(draw: ImageDraw.ImageDraw, c1, c2, c3):
    for y in range(H):
        t = y / H
        if t < 0.55:
            u = t / 0.55
            r = lerp(c1[0], c2[0], u)
            g = lerp(c1[1], c2[1], u)
            b = lerp(c1[2], c2[2], u)
        else:
            u = (t - 0.55) / 0.45
            r = lerp(c2[0], c3[0], u)
            g = lerp(c2[1], c3[1], u)
            b = lerp(c2[2], c3[2], u)
        draw.line([(0, y), (W, y)], fill=(r, g, b))


def glow(img: Image.Image, cx: int, cy: int, radius: int, color, alpha=90):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for i in range(radius, 0, -8):
        a = int(alpha * (i / radius) ** 2)
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(*color, a))
    return Image.alpha_composite(img.convert("RGBA"), layer)


def rounded_rect(draw, xy, radius, fill, outline=None):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline)


def draw_dashboard(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (2, 6, 23), (15, 23, 42), (8, 14, 28))
    img = glow(img, 900, 120, 280, accent)
    draw = ImageDraw.Draw(img)
    rounded_rect(draw, [80, 80, 1120, 670], 24, (15, 23, 42, 255), (40, 50, 70))
    for i, w in enumerate([220, 180, 160]):
        rounded_rect(draw, [110 + i * 250, 110, 110 + i * 250 + w, 200], 12, (30, 41, 59))
    rounded_rect(draw, [110, 230, 720, 620], 16, (22, 32, 50))
    for y in range(270, 580, 55):
        draw.line([(140, y), (690, y)], fill=(45, 58, 78), width=2)
        draw.rectangle([140, y + 10, 220, y + 30], fill=accent + (180,))
    rounded_rect(draw, [750, 230, 1090, 420], 16, (22, 32, 50))
    for i in range(5):
        h = 40 + i * 22
        draw.rectangle([780, 260 + i * 28, 780 + h, 400], fill=accent if i % 2 == 0 else (56, 189, 248))
    rounded_rect(draw, [750, 440, 1090, 620], 16, (22, 32, 50))
    draw.ellipse([820, 480, 1020, 580], outline=accent + (200,), width=3)
    return img


def draw_saas(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (4, 8, 26), (17, 24, 39), (6, 11, 24))
    img = glow(img, 200, 180, 240, accent)
    img = glow(img, 980, 500, 220, (129, 140, 248))
    draw = ImageDraw.Draw(img)
    rounded_rect(draw, [120, 100, 1080, 650], 20, (12, 18, 35), (50, 60, 85))
    rounded_rect(draw, [120, 100, 1080, 160], 20, (20, 28, 48))
    for x in range(160, 1040, 90):
        draw.ellipse([x, 118, x + 24, 142], fill=(45, 55, 72))
    rounded_rect(draw, [150, 190, 280, 610], 14, (18, 26, 44))
    for y in range(220, 560, 50):
        draw.rectangle([170, y, 260, y + 20], fill=accent if (y // 50) % 2 == 0 else (55, 65, 82))
    rounded_rect(draw, [310, 190, 1050, 380], 14, (18, 26, 44))
    draw.line([(340, 340), (1020, 340)], fill=accent, width=3)
    pts = [(340, 340), (480, 260), (620, 290), (760, 210), (900, 250), (1020, 180)]
    draw.line(pts, fill=(56, 189, 248), width=4)
    rounded_rect(draw, [310, 400, 650, 610], 14, (18, 26, 44))
    rounded_rect(draw, [670, 400, 1050, 610], 14, (18, 26, 44))
    return img


def draw_ai(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (8, 4, 22), (20, 12, 40), (6, 8, 20))
    img = glow(img, 600, 360, 320, accent)
    draw = ImageDraw.Draw(img)
    nodes = [(300, 200), (500, 140), (700, 180), (900, 220), (400, 380), (600, 420), (800, 360), (550, 540)]
    for i, (x, y) in enumerate(nodes):
        for j in range(i + 1, len(nodes)):
            x2, y2 = nodes[j]
            if math.hypot(x - x2, y - y2) < 350:
                draw.line([(x, y), (x2, y2)], fill=(80, 70, 120, 120), width=2)
    for x, y in nodes:
        draw.ellipse([x - 28, y - 28, x + 28, y + 28], fill=accent + (220,), outline=(180, 160, 255))
    draw.text((90, 80), "AI", fill=(220, 210, 255))
    rounded_rect(draw, [90, 580, 420, 680], 16, (25, 18, 45, 180), accent)
    draw.text((110, 610), "Neural Automation", fill=(200, 190, 255))
    return img


def draw_ecommerce(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (10, 8, 18), (22, 18, 32), (8, 10, 20))
    img = glow(img, 350, 350, 260, accent)
    draw = ImageDraw.Draw(img)
    for i, (x, y) in enumerate([(180, 180), (480, 160), (780, 190), (980, 220)]):
        rounded_rect(draw, [x, y, x + 200, y + 260], 16, (24, 28, 42), (55, 65, 85))
        draw.rectangle([x + 20, y + 20, x + 180, y + 150], fill=(35, 42, 58))
        draw.text((x + 60, y + 200), "Product", fill=(180, 190, 210))
    draw.polygon([(1050, 520), (1080, 560), (1120, 560), (1090, 590), (1100, 630), (1050, 605), (1000, 630), (1010, 590), (980, 560), (1020, 560)], fill=accent)
    rounded_rect(draw, [90, 520, 380, 680], 18, (20, 24, 38), accent)
    draw.text((120, 560), "Storefront", fill=(210, 215, 230))
    return img


def draw_web(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (3, 8, 20), (12, 20, 38), (5, 10, 22))
    img = glow(img, 620, 280, 300, accent)
    draw = ImageDraw.Draw(img)
    rounded_rect(draw, [200, 90, 1000, 660], 18, (14, 20, 36), (45, 55, 75))
    rounded_rect(draw, [200, 90, 1000, 145], 18, (22, 30, 48))
    for x in range(230, 340, 28):
        draw.ellipse([x, 108, x + 14, 122], fill=(239, 68, 68) if x == 230 else (250, 204, 21) if x == 258 else (34, 197, 94))
    rounded_rect(draw, [240, 180, 960, 600], 12, (18, 26, 42))
    draw.rectangle([270, 210, 620, 260], fill=accent + (200,))
    draw.rectangle([270, 290, 900, 320], fill=(45, 55, 72))
    draw.rectangle([270, 340, 780, 360], fill=(45, 55, 72))
    for i in range(3):
        rounded_rect(draw, [270 + i * 210, 390, 450 + i * 210, 560], 10, (28, 36, 52))
    return img


def draw_mobile(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (6, 10, 24), (16, 22, 40), (8, 12, 26))
    img = glow(img, 600, 380, 260, accent)
    draw = ImageDraw.Draw(img)
    for i, x in enumerate([320, 520, 720]):
        rounded_rect(draw, [x, 120, x + 160, 630], 28, (16, 22, 38), (55, 65, 85))
        draw.rectangle([x + 15, 160, x + 145, 520], fill=(24, 32, 50))
        draw.ellipse([x + 65, 130, x + 95, 150], fill=(40, 48, 65))
        if i == 1:
            draw.rectangle([x + 30, 200, x + 130, 280], fill=accent + (200,))
            for y in range(310, 480, 40):
                draw.rectangle([x + 30, y, x + 130, y + 22], fill=(45, 55, 72))
    return img


def draw_automation(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (5, 12, 20), (14, 26, 36), (6, 14, 24))
    img = glow(img, 500, 350, 280, accent)
    draw = ImageDraw.Draw(img)
    boxes = [(150, 250), (420, 180), (690, 260), (960, 200), (420, 480), (690, 520)]
    for i, (x, y) in enumerate(boxes):
        rounded_rect(draw, [x, y, x + 180, y + 90], 14, (20, 30, 44), accent)
        draw.text((x + 20, y + 30), f"Step {i + 1}", fill=(190, 210, 220))
    arrows = [(330, 295, 420, 225), (600, 225, 690, 295), (870, 245, 960, 245), (510, 450, 690, 520)]
    for x1, y1, x2, y2 in arrows:
        draw.line([(x1, y1), (x2, y2)], fill=accent, width=4)
        draw.polygon([(x2, y2), (x2 - 14, y2 - 8), (x2 - 14, y2 + 8)], fill=accent)
    return img


def draw_enterprise(img, accent):
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, (8, 10, 18), (18, 22, 34), (10, 12, 22))
    img = glow(img, 600, 200, 300, accent)
    draw = ImageDraw.Draw(img)
    for i in range(5):
        w = 80 + i * 35
        h = 180 + i * 70
        x = 250 + i * 130
        draw.rectangle([x, 650 - h, x + w, 650], fill=(28 + i * 8, 34 + i * 6, 50 + i * 5), outline=(55, 65, 85))
    draw.rectangle([180, 620, 1020, 650], fill=(35, 42, 58))
    rounded_rect(draw, [90, 90, 420, 220], 16, (18, 24, 38, 200), accent)
    draw.text((120, 130), "Enterprise", fill=(210, 220, 235))
    return img


def save(name: str, img: Image.Image):
    OUT.mkdir(parents=True, exist_ok=True)
    rgb = img.convert("RGB")
    rgb = rgb.filter(ImageFilter.GaussianBlur(radius=0.3))
    rgb.save(OUT / name, "JPEG", quality=92, optimize=True)
    print(f"  {name}")


def main():
    random.seed(42)
    print("Generating portfolio covers...")
    save("dashboard.jpg", draw_dashboard(Image.new("RGBA", (W, H)), (34, 211, 238)))
    save("saas.jpg", draw_saas(Image.new("RGBA", (W, H)), (99, 102, 241)))
    save("saas-2.jpg", draw_saas(Image.new("RGBA", (W, H)), (56, 189, 248)))
    save("ai-ml.jpg", draw_ai(Image.new("RGBA", (W, H)), (168, 85, 247)))
    save("ai-ml-2.jpg", draw_ai(Image.new("RGBA", (W, H)), (236, 72, 153)))
    save("ecommerce.jpg", draw_ecommerce(Image.new("RGBA", (W, H)), (251, 146, 60)))
    save("ecommerce-2.jpg", draw_ecommerce(Image.new("RGBA", (W, H)), (244, 114, 182)))
    save("web-app.jpg", draw_web(Image.new("RGBA", (W, H)), (56, 189, 248)))
    save("web-app-2.jpg", draw_web(Image.new("RGBA", (W, H)), (129, 140, 248)))
    save("landing-page.jpg", draw_web(Image.new("RGBA", (W, H)), (45, 212, 191)))
    save("mobile-app.jpg", draw_mobile(Image.new("RGBA", (W, H)), (96, 165, 250)))
    save("automation.jpg", draw_automation(Image.new("RGBA", (W, H)), (52, 211, 153)))
    save("enterprise.jpg", draw_enterprise(Image.new("RGBA", (W, H)), (148, 163, 184)))
    save("fallback.jpg", draw_saas(Image.new("RGBA", (W, H)), (100, 116, 139)))
    save("tasks-cash.jpg", draw_saas(Image.new("RGBA", (W, H)), (52, 211, 153)))
    print("Done.")


if __name__ == "__main__":
    main()
