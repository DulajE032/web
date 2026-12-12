---
trigger: always_on
description: Non-negotiable AgroZonexLk Phase 1 guardrails. Always in force.
---

# AgroZonexLk Phase 1 — Core Guardrails

Phase 1 delivers:
1. **Public Website** (`/` — AgroZonexLk showcase, About, Solutions/3D preview, Contact, social links).
2. **Admin Platform** (`/admin` — internal admins manage Owners, Plants, and Greenhouses with full permissions).
3. **Owner Dashboard** (`/dashboard` — owners log in via Email+Password or Google, register Plants, and create Greenhouses under each Plant).

## Authority

Source-of-truth order:
`docs/PHASE_1_SCOPE.md` > `docs/DOMAIN_RULES.md` > `docs/TECH_STACK.md` > `docs/ARCHITECTURE.md` > `docs/API_CONTRACT.md` > `plans/NNN-*.md` > code conventions.

## Never do these

1. Do not implement physical hardware/IoT products (hubs, sensor nodes, live telemetry, MQTT/WebSockets) in Phase 1.
2. Do not implement live Three.js 3D inside-greenhouse rendering in Phase 1 (only document/preview it on the public Solutions page if static/mocked).
3. Do not rely on frontend filtering to enforce Owner ownership or Admin permissions.
4. Do not trust client-supplied `owner_id` or role flags for authorization.
5. Do not store secrets, API keys, or OAuth client secrets in source code.
6. Do not introduce a second UI component library for `/admin` or `/dashboard` (shadcn/ui only).
7. Do not make `fetch` or network calls outside `agrozonex-frontend/lib/api/`.
8. Do not expose raw Django model structure as an accidental API contract.
9. Do not couple domain logic directly to S3/R2 SDK calls; use `media/storage/StorageBackend`.
10. Do not bypass automated tests (Pytest, Vitest, Playwright) for business rules or auth boundaries.

## Always do these

- Apply **Ponytail** (`.agents/skills/ponytail/SKILL.md`): avoid over-engineering and unnecessary abstractions.
- Enforce authorization and ownership isolation on the **backend** at the queryset level.
- Ensure Admins have full CRUD/management permissions across all Owners, Plants, and Greenhouses.
- Ensure Owners can only read/write their own Plants and Greenhouses.
- Write tests in the same change as the implementation.
- Run `make verify` before reporting completion (and `make test-e2e` for UI/flow changes).

## Escalation

- Autonomous repair limit: **3 attempts** on the same failure, then stop and report.
- Never weaken or skip a test to make a suite green.
