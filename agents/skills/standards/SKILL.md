---
name: engineering-standards
description: Establish, review or apply software architecture, security, privacy, compliance, accessibility, reliability, coding and delivery standards. Produces proportionate controls, ownership and evidence. Not for applying every standard indiscriminately.
---

# Engineering standards

- Select standards from workload risk, data classification, sector obligations, platform and customer commitments. State scope and exclusions.
- Apply secure-by-design, least privilege, defence in depth, privacy by design, data minimisation and explicit trust boundaries.
- Use recognised frameworks where relevant: Azure Well-Architected Framework, OWASP ASVS and Top 10, OWASP API Security, WCAG 2.2 AA, NIST CSF and relevant ISO controls.
- Distinguish mandatory legal/regulatory obligations from voluntary guidance and internal engineering preferences.
- Prefer measurable requirements with an owner, implementation mechanism, verification method, exception process and review cadence.
- Keep architecture decisions in ADRs; keep policy in version-controlled files; keep operational procedures in runbooks.
- Use Context7 and primary vendor/standards sources to verify current technology-specific requirements. Cite exact references and versions/dates.
- Apply proportionate governance: do not create controls that cannot be operated or verified.
- Require independent review for high-risk changes and human approval for production, destructive, identity, data and external-impact actions.
- Review exceptions, incidents, dependency changes and platform lifecycle updates; remove obsolete controls rather than allowing standards to accumulate.
