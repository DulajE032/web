---
trigger: glob
globs: agrozonex-backend/**/*.py
description: Django + DRF engineering rules for the AgroZonexLk backend.
---

# Backend Rules — Django + Django REST Framework

## Layering

```text
DRF class-based view -> serializer -> service (if cross-model/workflow) -> model
```

- **Class-based views only.** No function-based API views.
- Keep serializers focused on transport shape and field-level validation.
- Keep views thin: no complex business logic or raw SQL inside views.
- Follow Ponytail: only extract a service module when there is genuine cross-model workflow or non-trivial domain logic.

## App boundaries

Apps in `agrozonex-backend/`:
- `config` — settings (`base`, `local`, `test`, `prod`), root URLs, WSGI/ASGI
- `common` — shared pagination, error envelope, base timestamps/UUID mixins
- `identity` — Custom User model, Email+Password auth, Google OAuth verification, JWT + cookie helpers
- `plants` — `Plant` (physical farm/site) and `Greenhouse` models, serializers, owner-scoped & admin-scoped views
- `media` — `StorageBackend` abstraction (local dev storage + S3/R2 prod storage) and upload endpoints

Circular app imports are a defect. `media` imports no domain app.

## API

- Prefix `/api/v1/`. All endpoints versioned.
- Consistent pagination (`page`, `page_size`, max 100), allowlisted filtering, allowlisted ordering.
- Use the standard error envelope (`code`, `message`, `details`) defined in `docs/API_CONTRACT.md`.
- `drf-spectacular` schema generation (`python manage.py spectacular --file schema.yml --fail-on-warn`) must pass without warnings.

## Authorization & Scoping

- **Owner** endpoints scope querysets by `request.user` (the authenticated owner). Accessing another owner's Plant or Greenhouse returns `404` or `403` per contract.
- **Admin** endpoints (`/api/v1/admin/...`) require `is_admin` / admin role permission and allow full management of all Owners, Plants, and Greenhouses.

## Models & Migrations

- Explicit `Meta.ordering` on any listed model.
- Index fields used for ownership filtering (`owner`, `plant`, `created_at`).
- Use `Database` constraints (`UniqueConstraint`, `CheckConstraint`) where applicable.
- `makemigrations --check --dry-run` must be clean.

## Storage

- No `boto3` or S3/R2 symbol outside `media/storage/`. Domain code depends on `StorageBackend` only.

## Quality

`ruff check`, `ruff format --check`, `mypy`, and `pytest` must all pass.
