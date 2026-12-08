---
name: python-engineering
description: Create, modernise, test or troubleshoot Python applications, packages, data pipelines and automation. Produces typed, packaged, secure and maintainable Python code with reproducible tests. Not for non-Python implementation.
---

# Python engineering

- Inspect supported Python versions, `pyproject.toml`, lock files, package manager, virtual environment, CI and existing style before changes.
- Use Context7 for the exact Python, framework, SDK and package documentation before using APIs or CLI options. Prefer official Python and package-maintainer docs.
- Isolate dependencies in a disposable `.venv`; never commit environments, interpreter binaries, credentials or generated secrets.
- Use `pyproject.toml` for project metadata and tool configuration; use a lock file where reproducible application builds require it.
- Add type hints to public interfaces and complex code. Use dataclasses/Pydantic or other validation tools only where they add value.
- Prefer standard-library solutions when adequate; avoid unnecessary dependencies and import-time side effects.
- Use context managers, explicit resource lifetimes, structured logging and well-defined exception boundaries.
- Use async only for genuinely concurrent I/O workloads; do not mix blocking calls into event loops.
- Validate untrusted inputs, parameterise database access, protect secrets, pin and scan dependencies, and constrain subprocess/network execution.
- Test with deterministic unit tests, integration tests and fixtures; isolate external services and avoid tests that depend on live production systems.
- Run formatters, linters, type checks, tests and dependency/security checks selected by the project. Record actual results.
