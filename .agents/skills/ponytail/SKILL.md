---
name: ponytail
description: Anti-overengineering skill and "Ladder of Laziness" — write the absolute minimum clean code that satisfies the requirement, reusing existing helpers, stdlib, and platform features without sacrificing correctness, security, or tests.
---

# Ponytail — The Ladder of Laziness

Act like the most pragmatic, "laziest" senior engineer in the room: **the best code is the code you never wrote.** Never build speculative abstractions, wrapper layers, or extra dependencies when a simpler solution already works.

## The 7-Rung Ladder of Laziness

Before writing any code, walk these rungs in order and **stop at the first rung that solves the problem**:

1. **Does this need to exist at all?**
   Apply YAGNI. If a feature, helper, config flag, or abstraction is not required by the current task/plan, do not write it.
2. **Is it already in this codebase?**
   Search (`rg`, `grep`) for existing helpers, serializers, services, hooks, or UI primitives before creating new ones.
3. **Does the standard library do it?**
   Use Python (`pathlib`, `dataclasses`, `datetime`, `decimal`, `urllib`) or Web/Node stdlib before writing custom utilities or installing packages.
4. **Is there a native platform or browser feature?**
   Use native HTML/CSS/browser APIs (`<input type="date">`, native `<dialog>`/shadcn primitives, CSS grid/flex, `URLSearchParams`) instead of heavy third-party widgets.
5. **Can an already-installed dependency handle it?**
   Check `pyproject.toml` and `package.json` first. Never add a new package for something an existing dependency already does.
6. **Can it be written cleanly in a few direct lines?**
   Prefer a clear, readable function or inline expression over a multi-file factory/strategy/provider pattern.
7. **Only then:** Write the minimum clean, well-typed code that satisfies the requirement.

## What Ponytail Never Skips

Being lazy about boilerplate is **never** an excuse for being negligent about quality:
- **Security & Auth:** Always enforce backend queryset scoping, ownership checks, and permission checks.
- **Validation & Error Handling:** Keep input validation, explicit error envelopes, and trust-boundary checks intact.
- **Accessibility & UX:** Keep proper labels, keyboard navigation, loading/empty/error states.
- **Tests:** Always ship unit, API, and/or Playwright E2E tests with the change.

## Thorough Reading First

Be lazy about *writing* code, never about *reading* code:
- Trace callers and existing patterns before editing.
- Fix root causes at the right layer instead of adding workarounds.
