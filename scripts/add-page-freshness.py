#!/usr/bin/env python3
"""Display Git source modification dates and human-reviewed dates on docs pages."""
from pathlib import Path
import os
import re
import subprocess
import sys

site = Path(sys.argv[1] if len(sys.argv) > 1 else "site").resolve()
repo = Path.cwd()
require_git = os.environ.get("REQUIRE_GIT_DATES", "false").lower() == "true"
count = 0
missing = []

for source in sorted((repo / "docs").rglob("*.md")):
    relative = source.relative_to(repo)
    content = source.read_text(encoding="utf-8")
    frontmatter = re.match(r"^---\s*\n(.*?)\n---\s*\n", content, re.S)
    reviewed_match = re.search(r"^last_updated:\s*(\d{4}-\d{2}-\d{2})$", frontmatter.group(1), re.M) if frontmatter else None
    reviewed = reviewed_match.group(1) if reviewed_match else ""

    try:
        source_date = subprocess.check_output(
            ["git", "log", "-1", "--format=%cs", "--", str(relative)],
            cwd=repo, text=True, stderr=subprocess.DEVNULL,
        ).strip()
    except (FileNotFoundError, subprocess.CalledProcessError):
        source_date = ""

    if require_git and not source_date:
        missing.append(f"{relative} (Git source date unavailable)")
    if not source_date and not reviewed:
        missing.append(f"{relative} (no Git source date or last_updated metadata)")
        continue

    page = relative.relative_to("docs")
    output = site / (page.parent / "index.html" if page.name.lower() == "index.md" else page.with_suffix("") / "index.html")
    if not output.is_file():
        continue
    html = output.read_text(encoding="utf-8")
    if 'class="page-freshness"' in html:
        continue

    marker = re.search(r"<(?:article|div)[^>]*class=\"[^\"]*md-content__inner[^\"]*\"[^>]*>", html)
    if not marker:
        missing.append(f"{relative} (rendered content container not found)")
        continue

    if source_date:
        label = f'<span>Last updated</span>: <time datetime="{source_date}">{source_date}</time>'
        if reviewed:
            label += f' <span class="page-reviewed">Last reviewed</span>: <time datetime="{reviewed}">{reviewed}</time>'
    else:
        label = f'<span>Last reviewed</span>: <time datetime="{reviewed}">{reviewed}</time>'
    freshness = f'\n<p class="page-freshness">{label}</p>\n'
    html = html[:marker.end()] + freshness + html[marker.end():]
    output.write_text(html, encoding="utf-8")
    count += 1

if require_git and missing:
    print("Required documentation freshness metadata is missing:\n" + "\n".join(missing), file=sys.stderr)
    sys.exit(1)
print(f"Injected freshness metadata into {count} rendered documentation pages.")
if missing:
    print(f"Skipped {len(missing)} pages without usable freshness metadata.")
