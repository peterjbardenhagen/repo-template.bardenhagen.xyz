---
title: Technical SEO standard
description: Technical SEO, crawlability, metadata, sitemap, canonical URLs and search discoverability for documentation websites.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Technical SEO and documentation discoverability standard

This standard applies to the public documentation website generated from the repository. Optimise for people first: clear information architecture, fast and accessible pages, accurate metadata and crawlable canonical URLs. Do not use keyword-density targets, doorway pages or thin duplicate content.

## Public URL contract

- Markdown remains the source format in Git.
- Public documentation URLs must resolve to rendered HTML, never raw Markdown.
- Use stable, lowercase, human-readable routes with trailing slashes, for example `/engineering/template-guide/`.
- Enable directory-style URLs in the static-site generator.
- Permanently redirect legacy `.md` URLs to the corresponding HTML route.
- Use one canonical HTTPS origin: `https://repo-template.bardenhagen.xyz/`.
- Do not publish staging or preview URLs as canonical URLs.
- Keep internal links relative to source Markdown pages so the documentation generator can resolve them.

## Metadata and social previews

- Give every important page a unique, descriptive title and concise summary.
- Use one clear H1 and a logical heading hierarchy.
- Emit canonical URLs, Open Graph title/description/site name/URL and Twitter card metadata.
- Use descriptive link text and meaningful image alternative text.
- Avoid duplicating metadata tags or generating titles from filename slugs.
- Add structured data only when it accurately represents visible page content. Breadcrumb and website schema may be appropriate; do not invent product reviews, ratings or organisation facts.

## Sitemap and crawl controls

- Generate `sitemap.xml` from the rendered documentation pages during the build.
- Set the sitemap's host to the production canonical domain.
- Publish `robots.txt` at the site root and reference the sitemap.
- Include canonical, indexable pages only. Do not list redirects, previews, error pages or duplicate URLs.
- Do not block CSS, JavaScript or images required to render pages.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools when the property is verified.
- Check crawl and indexing reports rather than assuming sitemap submission guarantees indexing.

## Performance and user experience

- Use a responsive layout with readable line lengths, consistent spacing and clear hierarchy.
- Provide persistent, searchable navigation and visible breadcrumbs for deep content.
- Optimise images and fonts; avoid unnecessary third-party scripts and tracking.
- Prefer static HTML and cache immutable assets aggressively.
- Keep HTML revalidatable so documentation updates are visible promptly.
- Respect reduced-motion preferences and keyboard navigation.
- Test mobile, tablet and desktop breakpoints.
- Measure Core Web Vitals on representative production pages; set budgets from real measurements.

## Accessibility

- Target WCAG 2.2 AA for the rendered website.
- Maintain visible focus, semantic landmarks, accessible names and sufficient contrast.
- Ensure tables have headers and do not require horizontal scrolling on narrow screens where avoidable.
- Provide text alternatives for meaningful imagery and diagrams.
- Do not communicate status or meaning through colour alone.
- Test keyboard-only operation and automated accessibility checks; manually inspect critical journeys.

## Build and release quality gates

Every documentation change should:
1. Build the site in strict mode.
2. Validate navigation and source links.
3. Verify every internal rendered link and asset exists.
4. Fail if a rendered internal link exposes a `.md` URL.
5. Confirm expected HTML routes, canonical origin, sitemap and robots file.
6. Smoke-test legacy Markdown redirects.
7. Check page titles, descriptions, canonical tags and social metadata.
8. Run accessibility and security checks on representative pages.
9. Preview before production promotion.

## Freshness and ownership

Display the source-control revision date on each page. The date must come from the latest commit touching the source page when Git history is available; build-time fallback should be visibly understood as a fallback, not a true content-edit timestamp.

Assign an owner to important standards and review them when platform behaviour, security guidance or supported versions change. Keep review dates and source references accurate. Do not claim a page is current merely because the website was rebuilt.

## Search quality

- Answer a clear audience question on each page.
- Use specific titles and summaries that describe the page's actual content.
- Consolidate overlapping guidance and link to authoritative primary sources.
- Keep pages maintained, accurate and useful; avoid artificial word-count and keyword-density requirements.
- Review Search Console impressions, clicks, queries, indexing and Core Web Vitals periodically.

## References

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search Central: Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google Search Central: Robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [MkDocs: Linking to pages](https://www.mkdocs.org/user-guide/writing-your-docs/#linking-to-pages)
- [Material for MkDocs: Revision dates](https://squidfunk.github.io/mkdocs-material/setup/adding-a-git-repository/#revisioning)
