---
description: Execute one numbered Uni Link plan end to end, from reading the plan to updating completion evidence.
---

# Workflow — Execute a Plan

**Input:** a plan number, e.g. `002`.

Do not skip a step. Do not reorder steps 6–12.

## 1. Read the plan

Read `plans/NNN-*.md` completely. Note its Objective, Scope, Preconditions, Files Expected to
Change, and **Files That Must Not Change**.

## 2. Read the source documents

- `docs/PHASE_1_TECHNICAL_CONSTRAINTS.pdf` — authoritative
- `docs/SRS.pdf`
- `docs/DOMAIN_RULES.md` — the requirement ids the plan traces to
- `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT_RULES.md`, `docs/API_CONTRACT.md`

Extract a PDF with:

```bash
uvx --with pypdf --from pypdf python scripts/pdftext.py docs/SRS.pdf
```

## 3. Inspect the current implementation

Look at what actually exists in `backend/` and `frontend/`. Do not trust the plan's description of
the current state — verify it. Note anything that has drifted from the plan's assumptions.

## 4. Confirm preconditions

Check every item in the plan's Preconditions section against reality, including that each
prerequisite plan is `VERIFIED` in `docs/IMPLEMENTATION_STATUS.md`.

**If a precondition is unmet: stop and report.** Do not implement around it and do not
opportunistically implement the missing prerequisite.

Check the open-questions table in `docs/decisions.md`. If an open question blocks this plan, apply
the stated default and flag it prominently in your report — do not resolve the question yourself.

## 5. Use Plan Mode

For any meaningful multi-file or multi-domain change, enter Plan Mode first and get the approach
agreed before editing.

## 6. Implement

Follow the plan's Backend Changes, API Changes, and Frontend Changes sections. Respect the rules in
`.agents/rules/`.

Touch nothing in the plan's **Files That Must Not Change** list. If the work seems to require it,
that is a conflict — go to `escalate-conflict.md`.

## 7. Add and update tests

In the **same change** as the implementation. Cover every item in the plan's Tests Required
section. See `.agents/rules/40-testing-and-verification.md`.

## 8. Run verification

```bash
make verify
```

Then any additional commands in the plan's Verification Commands section.

## 9. Browser / E2E verification

Where the plan calls for it, follow `browser-verification.md`. Capture evidence.

## 10. Repair failures

Follow `bug-diagnosis.md`. **Autonomous repair limit: 3 attempts** per distinct failure, then stop
and report.

Never weaken a test, add a skip, or loosen an assertion to get a green run.

## 11. Re-run verification

`make verify` must pass cleanly. A passing run with a skipped mandatory test does not count.

## 12. Update status and evidence

- `docs/IMPLEMENTATION_STATUS.md` — set the plan's status. Use `VERIFIED` **only** when the gate
  passed. Use `REQUIRES REVIEW` when it passed but you took a judgment call worth checking.
- `docs/phase-1/requirements-traceability.md` — fill in implementation, tests, verification, and
  status for every requirement id the plan covers.
- `docs/API_CONTRACT.md` — for every endpoint added or changed.
- `docs/decisions.md` — for any material decision you had to take.
- The plan file's **Completion Evidence** section — commands run, their results, test counts,
  browser evidence, and anything you deliberately left out and why.

## Report format

```text
Plan NNN — <name>
Status:            IMPLEMENTED | VERIFIED | BLOCKED | REQUIRES REVIEW
Preconditions:     confirmed / list what was unmet
Implemented:       what was built, per layer
Tests added:       count and the invariants they protect
Verification:      exact commands and their results
Browser/E2E:       what was exercised and observed
Decisions taken:   with decision-record ids
Conflicts found:   with the affected requirement ids
Not done:          anything in scope you did not complete, and why
```

Report faithfully. If tests fail, say so and include the output. If you skipped a step, say which.
