#!/usr/bin/env python3
"""Structural validation for Mermaid fenced blocks; actual rendering runs in-browser."""
from pathlib import Path
import re
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "docs").resolve()
supported = {
    "flowchart", "graph", "sequenceDiagram", "classDiagram", "stateDiagram-v2",
    "erDiagram", "journey", "gantt", "pie", "mindmap", "timeline", "gitGraph",
    "quadrantChart", "sankey-beta", "xychart-beta", "block-beta",
    "architecture-beta", "requirementDiagram", "zenuml",
}
errors = []
count = 0
files = list(root.rglob("*.md"))

for file in files:
    source = file.read_text(encoding="utf-8")
    if source.count("```mermaid") != len(re.findall(r"^\s*```mermaid\s*$", source, re.M)):
        errors.append(f"{file.relative_to(root)}: malformed Mermaid fence")
    for match in re.finditer(r"^\s*```mermaid\s*\n([\s\S]*?)^\s*```\s*$", source, re.M):
        count += 1
        diagram = [line.strip() for line in match.group(1).splitlines() if line.strip() and not line.strip().startswith("%%")]
        if not diagram:
            errors.append(f"{file.relative_to(root)}: empty Mermaid diagram")
            continue
        first = diagram[0]
        kind = first.split()[0]
        if kind not in supported and not re.match(r"^(C4Context|C4Container|C4Component|C4Dynamic|C4Deployment)\b", first):
            errors.append(f"{file.relative_to(root)}: unsupported or missing Mermaid diagram declaration: {first[:80]}")
        if first.startswith(("flowchart", "graph")) and not re.search(r"\b(TB|TD|BT|RL|LR)\b", first):
            errors.append(f"{file.relative_to(root)}: flowchart should declare a direction")

if count == 0:
    errors.append("No Mermaid diagrams found in documentation source")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors), file=sys.stderr)
    sys.exit(1)
print(f"Mermaid structure checks passed: {count} diagrams across {len(files)} Markdown pages. Browser renderer handles SVG generation.")
