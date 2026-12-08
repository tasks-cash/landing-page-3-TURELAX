#!/usr/bin/env python3
"""Download professional category-matched images for ready-made store pools."""

from __future__ import annotations

import json
import ssl
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
POOLS = PUBLIC / "images" / "ready-made-stores" / "pools"
FALLBACK = PUBLIC / "images" / "ready-made-stores" / "fallback.jpg"
VARIANTS = 8

# Curated Pexels photo IDs — verified commercial-use, category-matched
THEME_PHOTOS: dict[str, list[int]] = {
    "real-estate": [
        106399, 1571460, 259588, 271743, 259950, 1396122, 2219024, 323780,
        280229, 1029599, 280222, 259591, 1571468, 2102587, 273222,
    ],
    "architecture": [
        1109541, 316376, 323705, 1029600, 323775, 106399, 1571460, 259950,
        271743, 280222, 1396122, 2219024, 323780, 259588, 1029599,
    ],
    "interior": [
        1571468, 2102587, 3184292, 3184293, 3184465, 3184296, 3183150, 3184639,
        276724, 279691, 276551, 1571453, 2102593, 3184360, 3182812,
    ],
    "construction": [
        1625535, 159306, 121658, 159358, 159073, 213812, 324861, 1109541,
        316376, 323705, 159358, 121658, 1625535, 159306, 213812,
    ],
    "travel": [
        338504, 271624, 261181, 261105, 250692, 271619, 263173, 261102,
        189296, 338504, 271624, 261181, 250692, 263173, 261105,
    ],
    "restaurant": [
        262978, 941861, 1267320, 260922, 958545, 941864, 67468, 696218,
        1267320, 262978, 941861, 260922, 958545, 696218, 67468,
    ],
    "food": [
        958545, 941861, 67468, 696218, 262978, 1267320, 260922, 941864,
        1640777, 958545, 67468, 696218, 941861, 262978, 1267320,
    ],
    "fashion": [
        1181396, 994517, 1926769, 2983468, 1536619, 1462637, 985584, 994523,
        1040945, 1181396, 1926769, 2983468, 1536619, 994517, 1462637,
    ],
    "beauty": [
        3373736, 3992202, 256736, 3680877, 3992212, 4046316, 3373736, 256736,
        3680877, 3992202, 4046316, 3373736, 3992212, 256736, 3680877,
    ],
    "jewelry": [
        1191531, 265906, 3266700, 15155686, 1191531, 265906, 3266700, 15155686,
        1191531, 265906, 3266700, 15155686, 1191531, 265906, 3266700,
    ],
    "electronics": [
        3560560, 788946, 343077, 442150, 3861969, 4442441, 3560560, 788946,
        343077, 442150, 3861969, 4442441, 3560560, 788946, 343077,
    ],
    "car-rental": [
        120049, 1164778, 372038, 170811, 1149137, 2365454, 116675, 120049,
        1164778, 372038, 170811, 1149137, 2365454, 116675, 120049,
    ],
    "logistics": [
        4484078, 906494, 1108101, 219692, 424616, 360142, 4484078, 906494,
        1108101, 219692, 424616, 360142, 4484078, 906494, 1108101,
    ],
    "medical": [
        417325, 4021775, 263402, 6129504, 846011, 846013, 417325, 4021775,
        263402, 6129504, 846011, 846013, 417325, 4021775, 263402,
    ],
    "education": [
        5212345, 5212361, 8199522, 5905706, 8199564, 414515, 4260477, 5212383,
        5212345, 5212361, 8199522, 5905706, 8199564, 414515, 4260477,
    ],
    "ai": [
        3861969, 1181263, 577210, 1181675, 265087, 546819, 669619, 590022,
        7947704, 6801874, 3861969, 1181263, 577210, 590022, 669619,
    ],
    "saas": [
        3861969, 1181263, 577210, 590022, 669619, 546819, 265087, 1181675,
        7947704, 6801874, 7688336, 3861969, 1181263, 590022, 577210,
    ],
    "crm": [
        7688336, 3184290, 3183153, 3861969, 1181263, 590022, 7947704, 7688460,
        3184460, 3182814, 7688336, 3861969, 590022, 1181263, 7947704,
    ],
    "dashboard": [
        590022, 669619, 7947704, 6801874, 3861969, 1181263, 577210, 546819,
        590022, 7947704, 6801874, 669619, 3861969, 1181263, 577210,
    ],
    "enterprise": [
        7688336, 3184290, 7688460, 3184460, 3182814, 7692826, 3182812, 3861969,
        7688336, 3184290, 7688460, 3184460, 7692826, 3182812, 3861969,
    ],
    "digital": [
        3861969, 1181263, 265087, 577210, 546819, 669619, 590022, 1181675,
        3861969, 1181263, 265087, 577210, 546819, 590022, 669619,
    ],
    "mobile-app": [
        1092644, 607812, 788946, 3560560, 3861969, 1181263, 265087, 196644,
        1092644, 607812, 788946, 3560560, 3861969, 1181263, 265087,
    ],
    "ecommerce": [
        5632401, 5632399, 1350789, 2983468, 1926769, 994517, 1181396, 5632401,
        5632399, 1350789, 2983468, 1926769, 5632401, 5632399, 1350789,
    ],
    "fitness": [
        2261483, 863988, 841130, 1229356, 416476, 2264846, 2261483, 863988,
        841130, 1229356, 416476, 2264846, 2261483, 863988, 841130,
    ],
    "finance": [
        6801874, 7947704, 7948003, 5980773, 4968384, 6801648, 4386431, 6801874,
        7947704, 5980773, 4968384, 6801648, 4386431, 7948003, 6801874,
    ],
    "crypto": [
        6801874, 5980773, 4968384, 6801648, 4386431, 7947704, 7948003, 6801874,
        5980773, 4968384, 6801648, 4386431, 6801874, 7947704, 5980773,
    ],
    "marketplace": [
        7688336, 7688460, 3184290, 3183153, 541216, 3184460, 7688336, 7688460,
        3184290, 541216, 3183153, 3184460, 7688336, 7688460, 3184290,
    ],
    "job-board": [
        7688336, 7688460, 3184290, 541216, 3183153, 3184460, 7692826, 7688336,
        7688460, 3184290, 541216, 3183153, 7692826, 3184460, 7688336,
    ],
    "event": [
        2774557, 2774556, 1763075, 11575598, 2774557, 2774556, 1763075, 11575598,
        2774557, 2774556, 1763075, 11575598, 2774557, 2774556, 1763075,
    ],
    "agency": [
        3184290, 3183153, 3184460, 3182814, 7692826, 7688336, 3182812, 3184290,
        3183153, 3184460, 7692826, 7688336, 3182814, 3182812, 3184290,
    ],
    "business": [
        3184290, 3183153, 3184460, 3182814, 7692826, 7688336, 7688460, 3182812,
        3184290, 3183153, 3184460, 7692826, 7688336, 3182814, 3182812,
    ],
    "landing": [
        3861969, 1181263, 265087, 196644, 577210, 546819, 669619, 590022,
        3861969, 1181263, 265087, 196644, 577210, 546819, 590022,
    ],
    "portfolio": [
        3861969, 1181263, 265087, 196644, 577210, 3184290, 3184460, 7688336,
        3861969, 1181263, 265087, 196644, 577210, 3184290, 3184460,
    ],
    "furniture": [
        1350789, 1571468, 2102587, 276724, 279691, 1571453, 276551, 1350789,
        1571468, 2102587, 276724, 279691, 1571453, 276551, 1350789,
    ],
}

FILES = ["cover.jpg", "screenshot-1.jpg", "screenshot-2.jpg", "screenshot-3.jpg", "screenshot-4.jpg"]


def pexels_url(photo_id: int, width: int = 1280, height: int = 800) -> str:
    return (
        f"https://images.pexels.com/photos/{photo_id}/pexels-photo-{photo_id}.jpeg"
        f"?auto=compress&cs=tinysrgb&w={width}&h={height}&fit=crop"
    )


def download(url: str, dest: Path) -> bool:
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "PTFClosing-ImageSync/1.0"})
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=60) as resp:
            data = resp.read()
        if len(data) < 5000:
            return False
        dest.write_bytes(data)
        return True
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError):
        return False


def assign_photos(theme: str, variant: int) -> list[int]:
    pool = THEME_PHOTOS.get(theme, THEME_PHOTOS["business"])
    base = variant * len(FILES)
    return [pool[(base + i) % len(pool)] for i in range(len(FILES))]


def main() -> None:
    stats = {"ok": 0, "fail": 0}
    manifest: dict[str, dict] = {}

    for theme, pool in THEME_PHOTOS.items():
        manifest[theme] = {"pool_size": len(pool), "variants": {}}
        for v in range(VARIANTS):
            photo_ids = assign_photos(theme, v)
            manifest[theme]["variants"][f"v{v}"] = {}
            for file_name, photo_id in zip(FILES, photo_ids):
                dest = POOLS / theme / f"v{v}" / file_name
                url = pexels_url(photo_id)
                ok = download(url, dest)
                if ok:
                    stats["ok"] += 1
                    manifest[theme]["variants"][f"v{v}"][file_name] = photo_id
                    print(f"  OK  {dest.relative_to(ROOT)}")
                else:
                    stats["fail"] += 1
                    print(f"  FAIL {dest.relative_to(ROOT)} (pexels:{photo_id})")

    # Fallback — business professional image
    fb_id = 3184290
    if download(pexels_url(fb_id), FALLBACK):
        stats["ok"] += 1
        print(f"  OK  {FALLBACK.relative_to(ROOT)}")
    else:
        stats["fail"] += 1

    manifest_path = ROOT / "scripts" / "store-image-manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"\nDownloaded: {stats['ok']} ok, {stats['fail']} failed")
    print(f"Manifest: {manifest_path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
