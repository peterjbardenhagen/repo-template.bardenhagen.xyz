---
title: Diagramming standard
description: How to select and publish Mermaid, Excalidraw and Figma diagrams for architecture, engineering and product design.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Diagramming standard

Use the diagram type that best communicates the decision. The repository includes a rendered Mermaid example and an editable Excalidraw source. Figma is the preferred design-system and polished visual workspace once connected.

## Format comparison

| Criterion | Mermaid | Excalidraw | Figma |
|---|---|---|---|
| Version-controlled source | Excellent: text diff | Good: scene JSON | File history / linked source |
| Engineering flows and sequences | Best fit | Good for concept only | Possible, higher maintenance |
| Workshop exploration | Limited | Best fit | Good for collaborative design |
| UI/UX design systems | Limited | Sketches only | Best fit |
| Automatic docs rendering | Strong | Export SVG/PNG | Export/embed with permissions |
| Accessibility and responsive variants | Text alternative required | Manual review | Prototype states and annotations |

## Decision rule

- Use **Mermaid** for sequence, flow, state, ER, deployment and agent-workflow diagrams that change with code.
- Use **Excalidraw** for early architecture, trust boundaries, whiteboarding and stakeholder discussion. Keep the editable `.excalidraw` source and export a checked SVG for documentation.
- Use **Figma** for UI/UX, reusable design systems, variables, components, prototypes and polished stakeholder communication. Link the source file and frame; do not treat a flattened screenshot as the source.
- Combine formats when they serve different purposes. For example, an Excalidraw conceptual view can lead to a Mermaid implementation flow and a Figma user journey.

## Example: agentic engineering control plane

The Mermaid source is maintained in [the skill examples](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/diagramming/examples/agentic-control-plane.mmd). The docs renderer turns it into SVG in the page.

```mermaid
flowchart TB
    H[Human owner and approval] --> C[AGENTS.md task contract]
    C --> S[agents/skills domain workflows]
    C --> X[Context7 current vendor documentation]
    C --> T[Scoped MCP tools]
    S --> V[Independent verification]
    X --> V
    T --> V
    V --> R[Review and release gate]
    R --> O[Observe, learn and update]
    O --> C
```

The editable Excalidraw scene is [available here](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/diagramming/examples/agentic-control-plane.excalidraw). Open it in Excalidraw to continue editing. Export an SVG from the source after review; do not edit the export independently.

## Figma workflow

1. Use the connected Figma account to locate the team's approved design file or create a new design file in the agreed project.
2. Establish shared variables for colour, typography, spacing, elevation, radius and motion.
3. Build reusable components and document variants, responsive behaviour and interaction states.
4. Prototype key journeys and annotate accessibility, empty/error/loading states and responsive breakpoints.
5. Link the Figma file, page and frame in the repository; export approved diagrams/assets to the docs site only when access and licensing permit.
6. Review implementation against Figma using screenshots and measured layout differences.

A Figma connection is required to inspect or edit private files. Never invent a file key, project or share URL.

## Diagram quality gates

- Correctness: actors, boundaries, data direction and trust zones match the actual architecture.
- Legibility: readable at normal documentation width; no clipped text or crossing edges where avoidable.
- Accessibility: meaningful title, alt text or adjacent explanation; do not encode meaning by colour alone.
- Maintainability: source format is stored and linked; exports are regenerated, not hand-edited.
- Security: no secrets, real customer data, internal endpoints or sensitive identifiers in diagrams.
- Review: diagrams are checked alongside code and ADRs when architecture changes.

## Rendered output testing

The documentation build loads a pinned Mermaid ESM renderer with strict security, and the site test checks rendered pages and links. CI should fail on Mermaid syntax errors where the parser is available. Figma and Excalidraw exports receive a human visual review because syntax checks cannot establish visual quality.
