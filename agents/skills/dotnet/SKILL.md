---
name: dotnet-engineering
description: Build, modernise, review or troubleshoot C# and .NET applications, APIs, workers, libraries and cloud services. Produces idiomatic, secure, tested .NET changes aligned to the repository's target framework and SDK. Not for unrelated languages.
---

# .NET engineering

## Before coding

- Inspect `global.json`, target frameworks, SDK/runtime support policy, solution structure, analyzers, nullable settings, package lock files and existing architecture. Do not assume the latest SDK is installed or change target frameworks without an explicit requirement.
- Use Context7 against the exact .NET, ASP.NET Core, EF Core, Azure SDK and package documentation/version before using APIs or changing dependencies.
- Follow existing project conventions unless they are demonstrably unsafe or inconsistent.

## Implementation

- Prefer dependency injection, explicit composition roots, options pattern with validation at startup, structured logging and typed configuration.
- Use async/await end-to-end for I/O; avoid sync-over-async, `.Result`, `.Wait()` and unnecessary `async void`. Use cancellation tokens across request and background boundaries.
- Keep domain logic independent of infrastructure where the project warrants it; avoid premature abstraction and over-layering.
- Use nullable reference types, analyzers, deterministic builds and clear public API contracts.
- Validate inputs at boundaries; encode output; apply authentication, authorisation, CSRF protections and rate limits appropriate to the application.
- Use parameterised SQL and reviewed ORM queries. Avoid leaking secrets or personal data in logs.
- Make resilience explicit: timeouts, bounded retries with jitter, idempotency and circuit-breaking only where justified.
- Keep configuration strongly typed and validate required settings on startup.

## Verification

- Build the solution with the pinned SDK and warnings/analyzers enabled.
- Run unit, integration and contract tests; use realistic test databases or isolated containers.
- Test auth/authorization boundaries, cancellation, retries, concurrency and failure paths.
- Check package vulnerabilities, licence policy, secrets, API compatibility and deployment artefact provenance.
- Record commands and results; do not claim tests passed unless they ran.
