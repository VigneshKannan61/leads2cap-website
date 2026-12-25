import os
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

TEXT_EXTS = {".html", ".css", ".js", ".json", ".svg", ".py", ".webmanifest"}
IMG_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".ico", ".svg"}
MOJIBAKE_PATTERNS = [
    "\u00e2\u20ac\u201d",  # â€”
    "\u00e2\u20ac\u201c",  # â€“
    "\u00e2\u20ac\u00a2",  # â€¢
    "\u00e2\u0153\u201c",  # âœ“
    "\u00e2\u02c6\u2019",  # âˆ’
    "\u00e2\u2020\u2019",  # â†’
    "\u00c2\u00a9",        # Â©
    "\ufffd",              # Unicode replacement char
]


class SiteHTMLParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.ids = []
        self.has_favicon = False
        self.refs = []

    def handle_starttag(self, tag, attrs):
        self.tags.append(tag)
        attr_dict = dict(attrs)
        if "id" in attr_dict and attr_dict["id"]:
            self.ids.append(attr_dict["id"])
        if tag == "link":
            rel = attr_dict.get("rel", "").lower()
            if "icon" in rel:
                self.has_favicon = True
            href = attr_dict.get("href")
            if href:
                self.refs.append(("link", href))
        elif tag in ("img", "script"):
            src = attr_dict.get("src")
            if src:
                self.refs.append((tag, src))
        elif tag == "a":
            href = attr_dict.get("href")
            if href:
                self.refs.append(("a", href))


def check_text_files(errors):
    for p in ROOT.rglob("*"):
        if not p.is_file() or p.suffix.lower() not in TEXT_EXTS:
            continue
        if ".git" in p.parts or "node_modules" in p.parts:
            continue
        # Skip this validator's own MOJIBAKE_PATTERNS definition
        if p.resolve() == Path(__file__).resolve():
            continue
        try:
            text = p.read_text(encoding="utf-8")
        except UnicodeDecodeError as e:
            errors.append(f"UTF-8 decode error in {p.relative_to(ROOT)}: {e}")
            continue
        for pat in MOJIBAKE_PATTERNS:
            if pat in text:
                errors.append(f"Mojibake/replacement char {repr(pat)} in {p.relative_to(ROOT)}")


def check_image_signatures(errors):
    for p in ROOT.rglob("*"):
        if not p.is_file() or p.suffix.lower() not in IMG_EXTS:
            continue
        if ".git" in p.parts or "node_modules" in p.parts:
            continue
        data = p.read_bytes()[:32]
        ext = p.suffix.lower()
        rel = p.relative_to(ROOT)
        if ext == ".png" and not data.startswith(b"\x89PNG\r\n\x1a\n"):
            errors.append(f"Invalid PNG signature: {rel}")
        elif ext in (".jpg", ".jpeg") and not data.startswith(b"\xff\xd8\xff"):
            errors.append(f"Invalid JPEG signature: {rel}")
        elif ext == ".webp" and not (data[:4] == b"RIFF" and data[8:12] == b"WEBP"):
            errors.append(f"Invalid WebP signature: {rel}")
        elif ext == ".ico" and not data.startswith(b"\x00\x00\x01\x00"):
            errors.append(f"Invalid ICO signature: {rel}")
        elif ext == ".svg" and b"<svg" not in p.read_bytes()[:512].lower():
            errors.append(f"Invalid SVG markup: {rel}")


def check_html_files(errors):
    html_files = sorted(p for p in ROOT.rglob("*.html") if ".git" not in p.parts)
    for p in html_files:
        rel = p.relative_to(ROOT)
        raw = p.read_text(encoding="utf-8")
        head_chunk = raw[:1024].lower()
        if '<meta charset="utf-8">' not in head_chunk and "<meta charset='utf-8'>" not in head_chunk:
            errors.append(f"Missing <meta charset=\"UTF-8\"> in first 1024 bytes: {rel}")
        if raw.lower().count("<!doctype html>") != 1:
            errors.append(f"Expected 1 <!DOCTYPE html> in {rel}")
        if "file:///" in raw:
            errors.append(f"Forbidden file:/// URL in {rel}")
        if re.search(r'https?://localhost[:/]', raw, re.IGNORECASE):
            errors.append(f"Forbidden localhost URL in {rel}")

        parser = SiteHTMLParser()
        parser.feed(raw)
        if not parser.has_favicon:
            errors.append(f"Missing favicon <link> in {rel}")
        dup_ids = [i for i in set(parser.ids) if parser.ids.count(i) > 1]
        if dup_ids:
            errors.append(f"Duplicate IDs {dup_ids} in {rel}")

        for tag, ref in parser.refs:
            if ref.startswith(("http://", "https://", "data:", "mailto:", "tel:", "#")):
                continue
            clean = ref.split("?")[0].split("#")[0]
            if not clean:
                continue
            if clean.startswith("/"):
                target = (ROOT / clean.lstrip("/")).resolve()
            else:
                target = (p.parent / clean).resolve()
            if not target.exists():
                errors.append(f"Broken {tag} reference '{ref}' in {rel}")
    return len(html_files)


def main():
    errors = []
    check_text_files(errors)
    check_image_signatures(errors)
    html_count = check_html_files(errors)

    print(f"HTML pages checked: {html_count}")
    print(f"Total validation errors: {len(errors)}")
    if errors:
        for err in errors[:50]:
            print(f"  ERROR: {err}")
        sys.exit(1)
    print("ALL SITE VALIDATION CHECKS PASSED.")


if __name__ == "__main__":
    main()
