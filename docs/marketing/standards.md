---
title: Website standards and best practices
description: Reusable guidance for website experience, accessibility, performance, privacy, SEO and secure delivery.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Website standards and best practices

This guide defines a reusable baseline for public websites and product experiences. It is framework-agnostic: choose implementation tools to suit the project and verify their current APIs through Context7.

## Experience and content

- Start with audience, user intent, key tasks, content ownership and measurable outcomes.
- Keep navigation task-oriented and consistent; use plain labels, descriptive links and visible location cues.
- Design responsive layouts from narrow screens upwards. Avoid horizontal overflow and maintain readable line lengths.
- Provide complete interaction states: focus, hover, active, disabled, loading, empty, validation, error and success.
- Use consistent design tokens and reusable components. Avoid one-off styling that fragments the product.
- Respect reduced-motion settings and avoid motion that blocks task completion.

## Accessibility

Target WCAG 2.2 AA unless a stricter contractual requirement applies.

- Use semantic landmarks, heading hierarchy, labels and accessible names.
- Support keyboard-only operation with visible focus and logical focus order.
- Maintain sufficient text and non-text contrast; do not encode meaning by colour alone.
- Provide text alternatives for informative images and accessible names for controls.
- Support zoom and reflow on narrow viewports.
- Make forms understandable, errors actionable and status messages available to assistive technology.
- Test with automated tools and manual keyboard/screen-reader checks.

## Performance

Measure representative real-user journeys. Use Google's Core Web Vitals as the baseline:
- Largest Contentful Paint (LCP): good at 2.5 seconds or less.
- Interaction to Next Paint (INP): good at 200 milliseconds or less.
- Cumulative Layout Shift (CLS): good at 0.1 or less.

Optimise images, fonts, scripts and third-party resources. Prefer static delivery and caching for immutable assets. Avoid loading non-essential scripts before user interaction. Measure on mobile and realistic network/device conditions.

## SEO and discoverability

- Give every indexable page a unique title, accurate description, one H1 and meaningful headings.
- Use canonical HTTPS URLs and stable, readable routes.
- Generate a sitemap from canonical pages and publish a root robots.txt that references it.
- Add Open Graph and social metadata for pages that are likely to be shared.
- Use structured data only when it accurately describes visible page content.
- Fix broken links, duplicate pages, redirect chains and orphan content.
- Review search performance using verified Search Console/Bing Webmaster properties; indexing is not guaranteed by sitemap submission.

See the [technical SEO standard](../quality/seo.md) for the documentation site's specific requirements.

## Security and privacy

- Use HTTPS and appropriate security headers; define a Content Security Policy based on the actual resource requirements.
- Keep secrets server-side and out of source control, browser bundles, logs and analytics events.
- Minimise personal data collection. Obtain consent where required and document retention and access.
- Use privacy-respecting analytics with a clear purpose; avoid session replay or heatmaps on sensitive forms and authenticated data without explicit approval.
- Validate untrusted inputs and avoid rendering untrusted HTML.

## Quality assurance

- Test responsive layouts at mobile, tablet and desktop sizes.
- Run automated accessibility checks and manual keyboard checks.
- Measure Core Web Vitals and performance budgets.
- Validate titles, descriptions, canonical tags, sitemap, robots and redirects.
- Check browser console errors, broken assets and security headers.
- Review real screenshots and task flows before release.

## Related standards

- [UI/UX engineering skill](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/ui-ux/SKILL.md)
- [Engineering standards skill](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/standards/SKILL.md)
- [Accessibility standard](../quality/accessibility.md)
- [Technical SEO standard](../quality/seo.md)
- [Documentation website standard](../quality/documentation-site-standard.md)
