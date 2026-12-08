---
name: testing-and-quality
description: Design, implement or assess automated and manual quality gates for applications, APIs, databases, documentation, agentic workflows and releases. Produces a risk-based test plan and reproducible evidence.
---

# Testing and quality

- Derive tests from requirements, acceptance criteria, data boundaries, failure modes and user journeys.
- Use the test pyramid pragmatically: fast deterministic unit tests, focused integration/contract tests and a small set of high-value end-to-end tests.
- Isolate tests from production data and external side effects. Use disposable environments, seeded fixtures and deterministic clocks/IDs where appropriate.
- Cover positive, negative, boundary, permission, tenant-isolation, concurrency, retry, timeout and recovery scenarios.
- For agentic systems, test both outcomes and actions: tool allowlists, argument validation, prompt injection, data exfiltration, denied actions, escalation, budgets, loop limits and human approval.
- For documentation sites, validate strict build, navigation, source links, rendered HTML, internal assets, canonical metadata, sitemap, robots, redirects, accessibility and responsive layout.
- Use Context7 for test framework and browser automation APIs before writing tests or commands.
- Avoid flaky sleeps; use condition-based waits and bounded timeouts. Capture actionable diagnostics on failure.
- Treat coverage as a signal, not proof. Prioritise risk and meaningful assertions.
- Publish test results, environment/version, commands, known gaps and links to CI. Never report an unrun test as passed.
