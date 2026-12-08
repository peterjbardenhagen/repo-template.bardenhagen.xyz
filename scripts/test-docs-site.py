#!/usr/bin/env python3
"""Validate the rendered MkDocs site before it is packaged for deployment."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "site").resolve()
errors = []

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src"):
            value = attrs.get(key)
            if value:
                self.targets.append(value)

if not (root / "index.html").is_file():
    errors.append("Missing rendered home page: index.html")
if not (root / "sitemap.xml").is_file():
    errors.append("Missing sitemap.xml")
if not (root / "robots.txt").is_file():
    errors.append("Missing robots.txt")

html_files = list(root.rglob("*.html"))
if not html_files:
    errors.append("No rendered HTML pages found")

for html_file in html_files:
    parser = Links()
    try:
        parser.feed(html_file.read_text(encoding="utf-8"))
    except (OSError, UnicodeError) as exc:
        errors.append(f"Cannot read {html_file.relative_to(root)}: {exc}")
        continue
    for target in parser.targets:
        parts = urlsplit(target)
        if parts.scheme or parts.netloc or target.startswith(("#", "data:", "mailto:", "tel:", "javascript:")):
            continue
        if parts.path.lower().endswith(".md"):
            errors.append(f"Markdown URL leaked into rendered HTML: {html_file.relative_to(root)} -> {target}")
            continue
        if not parts.path:
            continue
        candidate = (html_file.parent / parts.path).resolve() if not parts.path.startswith("/") else (root / parts.path.lstrip("/")).resolve()
        if candidate != root and not candidate.is_relative_to(root):
            errors.append(f"Path escapes site root: {html_file.relative_to(root)} -> {target}")
            continue
        if candidate.is_dir():
            candidate = candidate / "index.html"
        elif not candidate.suffix:
            candidate = candidate / "index.html"
        if not candidate.exists():
            errors.append(f"Broken internal link/asset: {html_file.relative_to(root)} -> {target}")

sitemap = (root / "sitemap.xml")
if sitemap.exists():
    xml = sitemap.read_text(encoding="utf-8")
    if "https://repo-template.bardenhagen.xyz/" not in xml:
        errors.append("Sitemap does not use the canonical production domain")

for expected in ("engineering/template-guide/index.html", "agentic/sdlc/index.html"):
    if not (root / expected).is_file():
        errors.append(f"Missing expected rendered route: {expected}")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors), file=sys.stderr)
    sys.exit(1)
print(f"Documentation site checks passed: {len(html_files)} HTML pages, sitemap and internal links verified.")
