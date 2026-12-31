import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

OUTDATED_PRICES = ["$759", "$607", "$999", "$1,499", "$1,199", "$7,284", "$10,608", "$1,824"]


def main():
    errors = []

    # 1. Check pricing.html
    pricing_html = (ROOT / "pricing.html").read_text(encoding="utf-8")
    if pricing_html.count("<table") != 1:
        errors.append(f"pricing.html: expected 1 <table>, found {pricing_html.count('<table')}")

    cat_ids = re.findall(r'data-cat-id="([^"]+)"', pricing_html)
    if len(cat_ids) != 4 or len(set(cat_ids)) != 4:
        errors.append(f"pricing.html: expected 4 unique category IDs, found {cat_ids}")

    feat_ids = re.findall(r'data-feat-id="([^"]+)"', pricing_html)
    if len(feat_ids) != 16 or len(set(feat_ids)) != 16:
        errors.append(f"pricing.html: expected 16 unique feature IDs, found {len(feat_ids)}")

    for val in ("$499", "$399", "$799", "$639", "$1,299", "$1,039", "$1,500", "250", "600", "1,500"):
        if val not in pricing_html:
            errors.append(f"pricing.html: missing expected value {val}")

    # 2. Check all HTML and JS files for Zapier & outdated prices
    for p in ROOT.rglob("*"):
        if not p.is_file() or p.suffix.lower() not in {".html", ".js"}:
            continue
        if ".git" in p.parts:
            continue
        text = p.read_text(encoding="utf-8")
        rel = p.relative_to(ROOT)
        if "zapier" in text.lower():
            errors.append(f"{rel}: contains Zapier reference")
        for old in OUTDATED_PRICES:
            if old in text:
                errors.append(f"{rel}: contains outdated price {old}")

    print(f"Pricing consistency errors: {len(errors)}")
    for e in errors:
        print(f"  ERROR: {e}")
    if errors:
        sys.exit(1)
    print("ALL PRICING CONSISTENCY CHECKS PASSED.")


if __name__ == "__main__":
    main()
