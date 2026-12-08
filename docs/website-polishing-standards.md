---
title: Website polishing checklist
description: A practical release checklist for polishing responsive, accessible, fast and discoverable websites.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Website polishing checklist

Use this checklist before publishing a website or substantial product experience. It complements the detailed [website standards](marketing/standards.md), [accessibility guide](quality/accessibility.md) and [technical SEO standard](quality/seo.md).

## Content and interaction

- [ ] Clear audience, primary task and value proposition.
- [ ] Navigation is consistent, task-oriented and usable on mobile.
- [ ] Every control has focus, hover, disabled, loading and error states as appropriate.
- [ ] Forms have labels, inline validation, useful errors and confirmation.
- [ ] Empty, loading, offline and permission-denied states are designed.
- [ ] Content is accurate, concise and reviewed by an owner.

## Visual quality

- [ ] Design tokens and components are consistent.
- [ ] Typography hierarchy and line lengths are readable.
- [ ] Layout works at mobile, tablet and desktop widths.
- [ ] No clipped content, overflow, layout shifts or inconsistent spacing.
- [ ] Light and dark modes are legible if both are supported.
- [ ] Reduced-motion preference is respected.

## Accessibility

- [ ] WCAG 2.2 AA checks completed.
- [ ] Keyboard-only navigation and visible focus verified.
- [ ] Images have meaningful alternative text.
- [ ] Colour contrast and non-text contrast verified.
- [ ] Forms and dynamic status messages are screen-reader accessible.
- [ ] Zoom/reflow and touch targets checked.

## Performance and SEO

- [ ] LCP, INP and CLS measured on representative journeys.
- [ ] Images and fonts optimised; non-essential scripts deferred.
- [ ] Page titles, descriptions and canonical URLs are unique and accurate.
- [ ] Open Graph/social metadata is present where appropriate.
- [ ] Sitemap, robots.txt and redirects validated.
- [ ] Broken links and missing assets checked.

## Security and privacy

- [ ] HTTPS and appropriate security headers enabled.
- [ ] Secrets and personal data are not exposed in client code or logs.
- [ ] Analytics and tracking are proportionate and consent-aware.
- [ ] Untrusted input and HTML are safely handled.

## Release evidence

- [ ] Screenshots captured at mobile and desktop sizes.
- [ ] Accessibility automation and manual checks recorded.
- [ ] Browser console and network errors reviewed.
- [ ] Performance and SEO results recorded.
- [ ] Known limitations and owner documented.
