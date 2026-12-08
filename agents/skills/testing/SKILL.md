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

## Agent evaluation and regression testing

For an agentic feature or material prompt/tool change, define capability and regression evaluations before implementation. Treat eval cases as executable acceptance criteria for behaviour that ordinary unit tests cannot fully express.

1. **Define expected behaviour first.** Record the task, input/context, permitted tools, expected result, forbidden actions, stop conditions and measurable pass criteria.
2. **Keep a baseline.** Record the baseline commit and the relevant model, prompt, skill, tool and evaluation-set versions. Compare like with like; flag changes in the evaluation environment.
3. **Use multiple grader types deliberately.**
   - Prefer deterministic code, schema, policy and exact-match graders where possible.
   - Use model-based graders for open-ended quality, with a rubric and calibrated examples.
   - Use human review for security, privacy, safety, architecture and other high-impact judgement.
   - A model reviewing its own output must never be the sole evidence of correctness.
4. **Measure reliability across attempts.** Use pass@k when one successful attempt within k is the objective; use pass^k when all k attempts must succeed. Set thresholds from the use case and risk, not from a generic target.
5. **Version eval cases and report results.** Record attempts, pass/fail, grader, evidence, environment, baseline and regressions. Keep representative hold-out cases to reduce overfitting to the visible suite.
6. **Turn discovered defects into regressions.** Add the smallest test that reproduces the failure and prove it fails before the fix and passes afterwards.

### Guard against self-review blind spots

When the same agent writes and reviews a change, both passes can share the same mistaken assumption. Require independent evidence for critical paths: deterministic tests, contract checks, a second reviewer/agent with a different brief, mutation or adversarial cases, or human review. Do not treat a confident self-review as a substitute for tests.

### Test sandbox and production parity

Where a project has sandbox/mock and production paths, exercise the same externally visible contract in both modes. Verify required response fields, permission decisions, error semantics and side effects. Keep sandbox fixtures isolated from production data and credentials; do not make the production test depend on a permissive mock.

### Minimum evaluation record

For each material agent capability, capture:

- Capability and regression cases with acceptance criteria.
- Baseline commit plus model/prompt/tool/skill version where relevant.
- Grader type and why it is appropriate.
- Attempt count and pass@k or pass^k result where repeated trials matter.
- Failed cases, regression coverage and human-review decisions.
- Known limitations and whether the evidence is sufficient for the intended risk.
