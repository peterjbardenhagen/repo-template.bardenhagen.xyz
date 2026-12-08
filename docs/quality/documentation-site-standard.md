---
title: Documentation website standard
description: Standards for rendered HTML documentation, public URLs, SEO, sitemap, accessibility, performance and quality gates.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Documentation website standard

This standard defines how repository documentation is published as a reliable, accessible, search-friendly website. Markdown is the authoring format; rendered HTML is the public experience.

## Source and public output

- Keep source pages in version control as Markdown.
- Generate static HTML as part of the production build; do not serve raw Markdown as the public page.
- Use stable directory routes such as `/agentic/sdlc/` and `/engineering/template-guide/`.
- Redirect legacy `.md` requests permanently to the corresponding HTML route.
- Use the production domain in canonical tags, sitemap entries and social metadata.
- Keep source links relative so the generator rewrites them to public HTML routes.

## Navigation and interface

- Organise navigation around user tasks and platform domains.
- Provide global search, breadcrumbs, clear page hierarchy and related links.
- Keep the content column readable and tables responsive.
- Use consistent callouts, code blocks, copy controls and accessible focus states.
- Support light/dark themes, keyboard operation and reduced motion.
- Keep navigation labels concise and avoid duplicating the same page in multiple sections unless the context materially differs.

## SEO and metadata

- Unique page title and summary; one H1; meaningful headings.
- Canonical HTTPS URL for each page.
- Open Graph and Twitter metadata for sharing.
- Generated sitemap and root robots.txt referencing the sitemap.
- No staging URLs, duplicate routes, orphan pages or internal Markdown links in rendered HTML.
- Structured data only where it matches visible, verifiable content.

## Freshness and review

Show each page's latest source revision date using Git history. A build-time fallback is not equivalent to a source modification date and must not be represented as one. Assign owners to high-impact standards and review content when underlying platform guidance changes.

## Quality gates

Build in strict mode and validate:
- All navigation targets resolve.
- All internal links and assets exist in the generated site.
- No rendered internal link ends in `.md`.
- Sitemap and robots files exist and use the production domain.
- Expected pages return HTML; legacy Markdown routes return permanent redirects.
- Metadata, accessibility, responsive layout and security headers are checked.
- The preview is reviewed before production promotion.

## Documentation toolchain lifecycle

The current site uses pinned MkDocs and Material for MkDocs versions. The Material for MkDocs build emits an upstream end-of-life notice for **5 May 2027**, with Zensical identified by its maintainers as the successor.

- Keep the current pinned toolchain stable while it remains supported.
- Evaluate Zensical compatibility and migration effort before March 2027.
- Validate theme overrides, plugins, Markdown extensions, search, sitemap, revision dates and Mermaid rendering before switching.
- Do not upgrade or migrate the documentation generator without a preview build and full route/accessibility/SEO regression checks.
- Keep the Markdown source format and public URL contract stable across any migration.

## Ownership

The repository is the source of truth for documentation. The deployed website is a generated artefact and must be reproducible from a reviewed commit.
