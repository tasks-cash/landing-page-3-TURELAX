#!/usr/bin/env python3
"""Assign licensed interface images to portfolio projects — zero repeats.

Reads public/images/portfolio/interfaces/ATTRIBUTION.json (visually audited
pool) and writes lib/data/portfolio-images.ts with one cover + 4 gallery
images per project (24 projects) + 3 case-study images. Every image is used
exactly once across the entire portfolio.

Usage: python3 scripts/assign-portfolio-images.py
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATTR = os.path.join(ROOT, "public", "images", "portfolio", "interfaces", "ATTRIBUTION.json")
OUT = os.path.join(ROOT, "lib", "data", "portfolio-images.ts")

a = json.load(open(ATTR))
pool = {}
for k, v in a.items():
    if k.startswith("_"):
        continue
    pool.setdefault(v["type"], []).append(v)
for t in pool:
    pool[t].sort(key=lambda v: v["file"])

used = set()
def take(t, fallbacks, min_width=0):
    for tt in [t] + fallbacks:
        for v in pool.get(tt, []):
            if v["file"] in used:
                continue
            if min_width and v.get("width", 0) < min_width:
                continue
            used.add(v["file"])
            return v["file"]
    # Global fallback: any unused image (still respecting min_width).
    for tt in pool:
        for v in pool[tt]:
            if v["file"] in used:
                continue
            if min_width and v.get("width", 0) < min_width:
                continue
            used.add(v["file"])
            return v["file"]
    raise SystemExit(f"POOL EMPTY for {t} (min_width={min_width})")

G = "graphic-design-layout"
# Cover/gallery type plan per project — matches project titles in
# lib/data/portfolio.ts and covers all 10 requested visual types
# (analytics, admin, SaaS, website UI/UX, mobile app, e-commerce, CRM,
# financial dashboards, graphic design layouts, modern web apps).
PLAN = [
    # (title, cover type, [4 gallery types])
    ("Minimal Monoline Logo Concept",     G, [G, "website-ui", "webapp-interface", "saas-interface"]),
    ("Emblematic Brand Mark Concept",     G, [G, "website-ui", "saas-interface", "admin-dashboard"]),
    ("Modern Wordmark Concept",           G, [G, "website-ui", "analytics-dashboard", "webapp-interface"]),
    ("Complete Visual Identity System",   G, [G, "website-ui", "admin-dashboard", "ecommerce-dashboard"]),
    ("Rebranding Direction Study",        G, [G, "website-ui", "webapp-interface", "saas-interface"]),
    ("Corporate Stationery Suite",        G, [G, "website-ui", "ecommerce-dashboard", "analytics-dashboard"]),
    ("Instagram Content System",          "mobile-app-ui", ["mobile-app-ui", "mobile-app-ui", "website-ui", "analytics-dashboard"]),
    ("Multi-Platform Campaign Kit",       "website-ui", ["website-ui", "mobile-app-ui", "analytics-dashboard", "saas-interface"]),
    ("YouTube Channel Visual Identity",   "webapp-interface", ["webapp-interface", "mobile-app-ui", "website-ui", G]),
    ("Digital Ad Creative Set",           "website-ui", ["website-ui", "analytics-dashboard", "mobile-app-ui", "saas-interface"]),
    ("Launch Campaign Graphics",          "saas-interface", ["website-ui", "analytics-dashboard", "ecommerce-dashboard", "mobile-app-ui"]),
    ("Event Promotion Materials",         "webapp-interface", ["website-ui", "mobile-app-ui", "saas-interface", "crm-dashboard"]),
    ("Artisan Product Packaging",         G, [G, "ecommerce-dashboard", "storefront-ui", "website-ui"]),
    ("Label & Seal Design Study",         G, [G, "ecommerce-dashboard", "mobile-app-ui", "storefront-ui"]),
    ("Editorial Catalog Layout",          G, [G, "website-ui", "analytics-dashboard", "ecommerce-dashboard"]),
    ("Poster Series Concept",             G, [G, "website-ui", "saas-interface", "webapp-interface"]),
    ("Menu Design Collection",            G, ["storefront-ui", "ecommerce-dashboard", "mobile-app-ui", "website-ui"]),
    ("E-Commerce Interface Design",       "ecommerce-dashboard", ["ecommerce-dashboard", "ecommerce-dashboard", "storefront-ui", "analytics-dashboard"]),
    ("Mobile App UI Concept",             "mobile-app-ui", ["mobile-app-ui", "mobile-app-ui", "finance-dashboard", "webapp-interface"]),
    ("SaaS Dashboard UI Concept",         "analytics-dashboard", ["saas-interface", "analytics-dashboard", "admin-dashboard", "crm-dashboard"]),
    ("Interactive Prototype Study",       "project-dashboard", ["project-dashboard", "webapp-interface", "crm-dashboard", "admin-dashboard"]),
    ("Digital Illustration Series",       G, [G, "website-ui", "mobile-app-ui", "webapp-interface"]),
    ("Photo Manipulation Composition",    G, [G, "website-ui", "saas-interface", "storefront-ui"]),
    ("Infographic Design System",         "analytics-dashboard", ["analytics-dashboard", "finance-dashboard", "crm-dashboard", "healthcare-interface"]),
]

rows = []
# Phase 1: reserve every cover first (preferred type, ≥1200px wide) so
# galleries can never steal a later project's cover image.
covers = []
for title, cover_t, gal_t in PLAN:
    covers.append((title, take(cover_t, ["website-ui", "analytics-dashboard", "saas-interface", "webapp-interface", "admin-dashboard", G], min_width=1200)))
# Phase 2: fill galleries from what remains.
gal_map = {}
for title, cover_t, gal_t in PLAN:
    gal_map[title] = [take(t, ["website-ui", "analytics-dashboard", "saas-interface", G]) for t in gal_t]
for title, cover in covers:
    rows.append((title, cover, gal_map[title]))

cases = [
    ("brand-identity", take(G, ["website-ui"], min_width=1200)),
    ("social-campaign", take("analytics-dashboard", ["website-ui"], min_width=1200)),
    ("packaging", take(G, ["storefront-ui"], min_width=1200)),
]

# ---- emit TS ----
def q(s):
    return '"' + s + '"'

lines = [
    "/**",
    " * Generated by scripts/assign-portfolio-images.py — DO NOT EDIT BY HAND.",
    " *",
    " * Licensed interface imagery (see",
    " * public/images/portfolio/interfaces/ATTRIBUTION.json for source + license",
    " * of every file). Each image is used exactly once across the portfolio.",
    " */",
    "",
    "export type ProjectImages = { cover: string; gallery: string[] };",
    "",
    "const B = \"/images/portfolio/interfaces/\";",
    "",
    "export const PORTFOLIO_IMAGES: Record<string, ProjectImages> = {",
]
for title, cover, gal in rows:
    key = title.replace('"', '\\"')
    lines.append(f"  {q(key)}: {{")
    lines.append(f"    cover: B + {q(cover)},")
    lines.append("    gallery: [")
    for f in gal:
        lines.append(f"      B + {q(f)},")
    lines.append("    ],")
    lines.append("  },")
lines.append("};")
lines.append("")
lines.append("export const CASE_STUDY_IMAGES: Record<string, string> = {")
for name, f in cases:
    lines.append(f"  {q(name)}: B + {q(f)},")
lines.append("};")

open(OUT, "w").write("\n".join(lines) + "\n")
print(f"wrote {OUT}: {len(rows)} projects, {len(used)} unique images used")