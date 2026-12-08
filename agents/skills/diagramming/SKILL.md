---
name: engineering-diagramming
description: Create or update technical architecture, data-flow, sequence, deployment, agent workflow and product UX diagrams. Selects the best of rendered Mermaid, editable Excalidraw and polished Figma, with source files and validation. Not for decorative diagrams without a communication goal.
---

# Engineering diagramming

## Choose the right medium

| Need | Default | Why |
|---|---|---|
| Version-controlled flows, sequence, state, ER and CI/CD diagrams | Mermaid | Text source, code review, diffs and build-time rendering |
| Concept exploration, trust boundaries, workshops and hand-drawn architecture | Excalidraw | Fast spatial thinking and editable canvas |
| Polished UI/UX, design systems, stakeholder narratives and product journeys | Figma | Components, variables, prototypes and shared design libraries |

Do not force all diagrams into one format. Use Mermaid for living engineering diagrams, Excalidraw for collaborative architecture exploration, and Figma when visual fidelity or design-system context matters.

## Mermaid

- Keep source in Markdown fenced blocks and render it to SVG in the docs site.
- Use supported diagram types only; validate syntax during build where practical.
- Prefer clear node names, consistent direction, short labels and manageable diagram size.
- Use strict Mermaid security settings. Do not rely on diagram click callbacks or embed arbitrary HTML.
- Include a concise explanation and accessible text equivalent for complex diagrams.
- Keep generated SVG out of hand edits; source Mermaid is authoritative.

## Excalidraw

- Keep editable `.excalidraw` scene JSON beside its documentation source or in a dedicated `docs/diagrams/` folder.
- Export SVG for inline documentation and retain the source file for future edits. Keep exports reproducible and review them for clipped labels, overlap, contrast and legibility.
- Use a consistent colour meaning for trust boundaries, data stores, external actors, approvals and failure states.
- Do not use Excalidraw for dense diagrams that are better expressed as a sequence or structured graph.

## Figma

- Use Figma for design-system tokens, reusable components, responsive layouts, user journeys and polished stakeholder diagrams.
- Use variables and components rather than detached one-off styling. Include desktop and mobile states, focus/hover/error/empty/loading states and accessibility annotations.
- Link to the authoritative Figma file and identify page/frame/version. Do not copy screenshots as if they were editable source.
- Do not invent file IDs or claim access when the Figma connection is unavailable. Require an authenticated connection and explicit file access.

## Review and decision

Evaluate each representative diagram for correctness, readability at page width, editability, accessibility, maintenance cost and fidelity. Choose the simplest medium that meets the audience's needs. Keep source-of-truth clear: Mermaid text, Excalidraw scene, or Figma file; never maintain competing manually edited exports.
