#!/usr/bin/env python3
"""Inject each documentation page's latest Git source date into rendered HTML."""
from pathlib import Path
import os
import re
import subprocess
import sys

site = Path(sys.argv[1] if len(sys.argv) > 1 else "site").resolve()
repo = Path.cwd()
require = os.environ.get("REQUIRE_GIT_DATES", "false").lower() == "true"
count = 0
missing = []

for source in sorted((repo / "docs").rglob("*.md")):
    relative = source.relative_to(repo)
    try:
        date = subprocess.check_output(
            ["git", "log", "-1", "--format=%cs", "--", str(relative)],
            cwd=repo, text=True, stderr=subprocess.DEVNULL,
        ).strip()
    except (FileNotFoundError, subprocess.CalledProcessError):
        date = ""
    if not date:
        missing.append(str(relative))
        continue

    page = relative.relative_to("docs")
    output = site / (page.parent / "index.html" if page.name.lower() == "index.md" else page.with_suffix("") / "index.html")
    if not output.is_file():
        continue
    html = output.read_text(encoding="utf-8")
    if "class=\"page-freshness\"" in html:
        continue
    marker = re.search(r"<(?:article|div)[^>]*class=\"[^\"]*md-content__inner[^\"]*\"[^>]*>", html)
    if not marker:
        missing.append(f"{relative} (rendered content container not found)")
        continue
    freshness = f'\n<p class="page-freshness"><span>Last updated</span>: <time datetime="{date}">{date}</time></p>\n'
    html = html[:marker.end()] + freshness + html[marker.end():]
    output.write_text(html, encoding="utf-8")
    count += 1

if require and missing:
    print("Missing Git revision dates or rendered page containers:\n" + "\n".join(missing), file=sys.stderr)
    sys.exit(1)
print(f"Injected source-control freshness dates into {count} rendered documentation pages.")
if missing:
    print(f"Skipped {len(missing)} pages without available Git history or a matching rendered page.")
