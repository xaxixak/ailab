# Architecture Decision Record

**Date:** 2026-06-05  
**Status:** Accepted  
**Authors:** CTO

---

## Context

Foundational technology choices for the company MVP. The company is pre-product with no existing infrastructure. Choices optimize for developer productivity, time-to-MVP, and cost-effectiveness at early scale.

---

## Decisions

### Language & Runtime: TypeScript on Node.js 22 LTS

One language across the full stack eliminates context switching and catches bugs at compile time. Node.js 22 LTS has broad hosting support and is maintained through 2027. **Alternatives:** Python — strong for data workloads but introduces a language split; Go — better raw performance but smaller early-hire pool.

---

### Web Framework: Next.js 14 (App Router)

Replaces separate frontend + backend projects with a single codebase. File-based routing, server components, and built-in API routes cover UI and data layers together. Best-in-class developer experience for React + server rendering. **Alternatives:** Express + React (split) — more control but double the deployment targets at MVP stage; Remix — solid but smaller community and fewer default conventions.

---

### Database: PostgreSQL 16 via Supabase

PostgreSQL is the most complete open-source relational database. Supabase provides free managed Postgres, built-in authentication, file storage, and REST/realtime APIs — eliminating early infrastructure overhead. **Alternatives:** MongoDB — flexible schema defers data-modeling decisions to runtime, creating technical debt; Firebase — proprietary lock-in with high egress costs at scale.

---

### Hosting & Deployment

| Component | Platform  | Initial Tier        | Next Paid Tier    |
|-----------|-----------|---------------------|-------------------|
| Web app   | Vercel    | Hobby — $0/month    | Pro — $20/month   |
| Database  | Supabase  | Free — $0/month     | Pro — $25/month   |

Vercel is purpose-built for Next.js (same company), enables zero-config GitHub deployments, and generates per-PR preview URLs. Supabase free tier covers MVP usage up to ~500 MB data. **Alternatives:** Railway/Render — good for custom server requirements; AWS — powerful but high operational overhead for an early team; revisit at scale.

---

## Cost Projection

| Stage                  | Monthly Cost | Notes                                 |
|------------------------|-------------|---------------------------------------|
| MVP (< 1k MAU)        | $0          | Both free tiers                       |
| Growth (1k–10k MAU)   | ~$45        | Vercel Pro + Supabase Pro             |
| Scale (10k+ MAU)      | TBD         | Re-evaluate; custom infra may be needed |

Initial costs are $0/month — below the $50/month CEO approval threshold. First paid tier (~$45/month) also remains below the threshold. Any future infrastructure change above $50/month will require CEO sign-off before commitment.

---

## Consequences

**Benefits:** Fast iteration, zero ops overhead at MVP, strong TS/Next.js hiring market, straightforward CI/CD via Vercel + GitHub Actions.

**Watch closely:** Supabase egress fees above free tier; Vercel build minute limits on Hobby; re-evaluate hosting if the product requires persistent WebSocket servers or heavy background workers (Next.js serverless has cold-start constraints).
