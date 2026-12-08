#!/usr/bin/env python3
"""Validate rendered docs routes, links, SEO metadata and basic accessibility."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import os
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "site").resolve()
canonical_origin = "https://repo-template.bardenhagen.xyz"
errors = []

class PageAudit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = []
        self.html_lang = None
        self.title_seen = False
        self.in_title = False
        self.title_text = []
        self.meta_description = False
        self.canonical = None
        self.h1_count = 0
        self.images_without_alt = 0
        self.freshness = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.html_lang = attrs.get("lang")
        if tag == "title":
            self.title_seen = True
            self.in_title = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "img" and "alt" not in attrs:
            self.images_without_alt += 1
        if tag == "meta" and attrs.get("name", "").lower() == "description" and attrs.get("content", "").strip():
            self.meta_description = True
        if tag == "link" and "canonical" in attrs.get("rel", "").lower().split():
            self.canonical = attrs.get("href")
        if tag == "p" and "page-freshness" in attrs.get("class", "").split():
            self.freshness = True
        for key in ("href", "src"):
            value = attrs.get(key)
            if value:
                self.targets.append(value)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title_text.append(data)

if not (root / "index.html").is_file():
    errors.append("Missing rendered home page: index.html")
if not (root / "sitemap.xml").is_file():
    errors.append("Missing sitemap.xml")
if not (root / "robots.txt").is_file():
    errors.append("Missing robots.txt")

html_files = sorted(\n    page for page in root.rglob("*.html")\n    if page.relative_to(root).parts[0] not in {"overrides"} and page.name != "404.html"\n)
if not html_files:
    errors.append("No rendered HTML pages found")

for html_file in html_files:
    parser = PageAudit()
    try:
        parser.feed(html_file.read_text(encoding="utf-8"))
    except (OSError, UnicodeError) as exc:
        errors.append(f"Cannot read {html_file.relative_to(root)}: {exc}")
        continue

    rel = html_file.relative_to(root)
    if not parser.html_lang:
        errors.append(f"{rel}: missing html lang attribute")
    if not parser.title_seen or not "".join(parser.title_text).strip():
        errors.append(f"{rel}: missing page title")
    if not parser.meta_description:
        errors.append(f"{rel}: missing meta description")
    if not parser.canonical or not parser.canonical.startswith(canonical_origin + "/"):
        errors.append(f"{rel}: missing or non-canonical URL")
    if parser.h1_count != 1:
        errors.append(f"{rel}: expected exactly one H1, found {parser.h1_count}")
    if parser.images_without_alt:
        errors.append(f"{rel}: {parser.images_without_alt} image(s) missing alt attributes")

    for target in parser.targets:
        parts = urlsplit(target)
        if parts.scheme or parts.netloc or target.startswith(("#", "data:", "mailto:", "tel:", "javascript:")):
            continue
        if parts.path.lower().endswith(".md"):
            errors.append(f"{rel}: Markdown URL leaked into rendered HTML: {target}")
            continue
        if not parts.path:
            continue
        candidate = (html_file.parent / parts.path).resolve() if not parts.path.startswith("/") else (root / parts.path.lstrip("/")).resolve()
        if candidate != root and not candidate.is_relative_to(root):
            errors.append(f"{rel}: path escapes site root: {target}")
            continue
        if candidate.is_dir():
            candidate = candidate / "index.html"
        elif not candidate.suffix:
            candidate = candidate / "index.html"
        if not candidate.exists():
            errors.append(f"{rel}: broken internal link/asset: {target}")

sitemap = root / "sitemap.xml"
if sitemap.exists():
    xml = sitemap.read_text(encoding="utf-8")
    if canonical_origin + "/" not in xml:
        errors.append("Sitemap does not use the canonical production domain")
    if ".md" in xml:
        errors.append("Sitemap contains a Markdown source URL")
    if "vercel.app" in xml or "localhost" in xml:
        errors.append("Sitemap contains a preview or local URL")
    locs = [line.strip() for line in xml.splitlines() if "<loc>" in line]
    if len(locs) != len(set(locs)):
        errors.append("Sitemap contains duplicate canonical URLs")

robots = root / "robots.txt"
if robots.exists() and "Sitemap: " + canonical_origin + "/sitemap.xml" not in robots.read_text(encoding="utf-8"):
    errors.append("robots.txt does not reference the canonical sitemap")

for expected in ("engineering/template-guide/index.html", "agentic/sdlc/index.html"):
    target = root / expected
    if not target.is_file():
        errors.append(f"Missing expected rendered route: {expected}")
    else:
        html = target.read_text(encoding="utf-8")
        freshness_label = 'Last updated' if os.environ.get('REQUIRE_GIT_DATES', 'false').lower() == 'true' else 'Last reviewed'
        if freshness_label not in html:
            errors.append(f"Missing documentation freshness label ({freshness_label}): {expected}")

required_metadata_pages = (
    "agentic/agentic-engineering-practices.md",
    "agentic/agent-tooling.md",
    "agentic/sdlc.md",
    "agentic/skills-catalogue.md",
    "agentic/diagramming-standard.md",
    "cloud/azure-engineering-standard.md",
    "data/azure-sql-engineering-standard.md",
    "data/supabase-engineering-standard.md",
    "engineering/github-personal-and-enterprise.md",
    "engineering/template-guide.md",
    "quality/seo.md",
    "quality/documentation-site-standard.md",
    "architecture.md",
    "index.md",
)
for relative in required_metadata_pages:
    source = root.parent / "docs" / relative
    if not source.is_file():
        errors.append(f"Missing metadata source page: docs/{relative}")
        continue
    content = source.read_text(encoding="utf-8")
    match = __import__("re").match(r"^---\s*\n(.*?)\n---\s*\n", content, __import__("re").S)
    if not match:
        errors.append(f"docs/{relative}: missing YAML frontmatter")
        continue
    frontmatter = match.group(1)
    for key in ("title", "description", "status", "last_updated", "owner"):
        if not __import__("re").search(rf"^{key}:\s*\S", frontmatter, __import__("re").M):
            errors.append(f"docs/{relative}: missing required frontmatter field '{key}'")
    status = __import__("re").search(r"^status:\s*(\w+)", frontmatter, __import__("re").M)
    if status and status.group(1) not in {"draft", "active", "deprecated", "archived"}:
        errors.append(f"docs/{relative}: invalid status '{status.group(1)}'")
    updated = __import__("re").search(r"^last_updated:\s*(\d{4}-\d{2}-\d{2})$", frontmatter, __import__("re").M)
    if updated is None:
        errors.append(f"docs/{relative}: last_updated must use YYYY-MM-DD")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors), file=sys.stderr)
    sys.exit(1)
print(f"Documentation site checks passed: {len(html_files)} HTML pages, links, metadata, sitemap, freshness and basic accessibility verified.")
