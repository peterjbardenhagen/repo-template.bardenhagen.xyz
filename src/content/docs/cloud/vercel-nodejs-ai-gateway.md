---
title: "Vercel, Node.js and Vercel AI Gateway"
description: "Portable Node.js architecture, Vercel AI SDK patterns, Key Vault rotation rules, and production checklists."
category: "Cloud & AI"
---

# Vercel, Node.js and Vercel AI Gateway

This guide establishes the standard architectural baseline for deploying portable Node.js services and AI-powered applications on Vercel.

## Core Principles

1. **Portability First:** Keep cloud-specific deployment and authentication adapters isolated behind clean interfaces.
2. **Model-Agnostic Routing:** Use the **Vercel AI SDK** paired with **Vercel AI Gateway** to centralise rate limits, spending caps, fallbacks, and observability.
3. **Zero-Trust Secret Hygiene:** Never commit credentials. Enforce automated secret scanning, rotate keys via a managed Key Vault, and isolate preview environments from production data.

## Pre-Production Checklist

- [ ] TypeScript `strict` mode enabled and lockfile pinned.
- [ ] Prompt and PII redaction configured before external telemetry ingestion.
- [ ] Non-production preview deployments scoped to sandboxed API keys.
- [ ] Rollback procedure verified via Vercel instant rollback.
