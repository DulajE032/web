---
trigger: model_decision
description: Quality gate enforcement for AgroZonexLk backend and frontend.
---

# Quality Gate

**Never declare completion while any quality gate check fails.**

## Backend (`agrozonex-backend/`)

| Check | Command |
|---|---|
| Lint | `ruff check .` |
| Format | `ruff format --check .` |
| Types | `mypy .` |
| Migrations | `python manage.py makemigrations --check --dry-run` |
| Unit Tests | `pytest -m "not api and not e2e" -q` |
| API Tests | `pytest -m api -q` |
| OpenAPI Spec | `python manage.py spectacular --file schema.yml --fail-on-warn` |
| Deploy Check | `python manage.py check --deploy --fail-level WARNING` |

## Frontend (`agrozonex-frontend/`)

| Check | Command |
|---|---|
| Lint | `npm run lint` |
| Format | `npm run format:check` |
| Types | `npm run typecheck` |
| Schema Sync | `npm run gen:api` |
| Unit Tests | `npm test` (`vitest run`) |
| Build | `npm run build` |
| E2E / Flow Tests | `npm run test:e2e` (`playwright test`) |

Unified gate: `make verify` (plus `make test-e2e` with stack running).
