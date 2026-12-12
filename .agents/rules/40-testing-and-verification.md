---
trigger: model_decision
description: Testing and verification rules for AgroZonexLk (Pytest, Vitest, Playwright).
---

# Testing & Verification Rules

## Test Layers

1. **Backend Unit Tests (`pytest -m "not api and not e2e"`)**: Model invariants, validation, storage abstraction, auth helpers.
2. **Backend API Tests (`pytest -m api`)**: Auth flows (Email+Password, Google token exchange), Admin CRUD across Owners/Plants/Greenhouses, Owner queryset isolation (cross-owner access rejected).
3. **Frontend Unit Tests (`vitest run`)**: Form validation, API client error handling, UI component states.
4. **Playwright Automated E2E & Flow Tests (`npx playwright test`)**: Full user journeys across public site, `/admin` (create owner, manage plants/greenhouses), and `/dashboard` (owner login, register plant, create greenhouse).

## Non-Negotiables

- Every feature ships with tests in the same change.
- Never mock out backend authorization in API tests.
- Never skip or weaken failing assertions to make a suite pass.
