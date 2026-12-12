---
description: Run the Uni Link verification gate for a feature or plan and report the result honestly.
---

# Workflow — Verify a Feature

A feature is not done because code compiles or because the UI exists.

## 1. Establish what "done" means for this feature

From the plan's **Tests Required** and **Acceptance Criteria** sections, list the specific
invariants that must be proven. Do this before running anything, so the run is checked against a
prior expectation rather than rationalised afterwards.

## 2. Run the gate

```bash
make verify
```

This covers, across both repositories:

| Check | Command |
|---|---|
| Backend lint | `ruff check` |
| Backend format | `ruff format --check` |
| Backend types | `mypy` |
| Missing migrations | `makemigrations --check --dry-run` |
| Backend unit tests | `pytest -m "not api and not e2e"` |
| Backend API tests | `pytest -m api` |
| OpenAPI schema | `spectacular --fail-on-warn` |
| Frontend lint | `eslint` |
| Frontend format | `prettier --check` |
| Frontend types | `tsc --noEmit` |
| Frontend unit tests | `vitest run` |
| Frontend build | `next build` |

## 3. Run the plan's extra verification commands

From the plan's **Verification Commands** section.

## 4. Confirm the mandatory invariant tests exist and ran

For the areas this feature touches, confirm the named tests from
`.agents/rules/40-testing-and-verification.md` are present **and actually executed** — not
collected-and-skipped. Check counts, not just the exit code.

Applicable areas: schedule resolution · current-day override precedence · provider × delivery-type
delivery mode · self-delivery financial behaviour · commission version selection · order snapshot
immutability · cross-area access prevention · OTP controls · media processing.

## 5. Verify the isolation tests are real

For each area-isolation test the feature added, disable the scoping temporarily and confirm the
test **fails**. Restore the scoping. A test that passes with the security check removed is not a
security test.

## 6. Browser / E2E

Where applicable, follow `browser-verification.md`.

## 7. Report

```text
Feature / Plan:   NNN — <name>
Gate:             PASS | FAIL
Backend:          lint / format / types / migrations / unit N passed / api N passed / schema
Frontend:         lint / format / types / unit N passed / build
Invariants proven: <list, with test names>
Isolation tests:  confirmed failing when scoping disabled? yes/no
Browser/E2E:      what was exercised
Skipped tests:    every skip, with the reason
Failures:         full output for each
Not verified:     anything in Acceptance Criteria you could not prove, and why
```

## Rules

- **Do not report a plan as `VERIFIED` unless the gate passed.** Use `IMPLEMENTED` or `BLOCKED`.
- Report failures with their output. Do not summarise a failure as "minor".
- A green run containing a skipped mandatory test is **not** a pass. Say which tests were skipped.
- Never weaken an assertion, add a skip, or loosen a tolerance to produce a green run.
- If you could not prove an acceptance criterion, say so explicitly rather than omitting it.
