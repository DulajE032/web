---
description: Root-cause diagnosis and repair for a Uni Link failure, with the 3-attempt autonomous limit.
---

# Workflow — Bug Diagnosis and Repair

```text
reproduce -> classify -> identify root cause -> fix the smallest correct layer
          -> add a regression test -> verify
```

**Do not blindly patch symptoms.**

## 1. Reproduce

Establish a deterministic reproduction before changing any code. Record the exact command, request,
or click path; the actor and area used; and the observed versus expected behaviour.

If you cannot reproduce it, say so and stop. Do not "fix" something you have not observed.

## 2. Classify

| Class | Signal | Where the fix belongs |
|---|---|---|
| Implementation bug | Code does not do what the plan and rules say | The implementation |
| Test bug | The test asserts something the rules do not require | The test — say so explicitly |
| Architecture / domain issue | The rule cannot be expressed cleanly in the current design | Escalate; may need a decision record |
| Authorization / security issue | A permission or area boundary can be bypassed | Treat as a vulnerability; fix and add an isolation test |
| Environment / configuration issue | Works elsewhere; missing or wrong env var, migration, or service | Configuration or setup, plus a guard so it fails loudly |
| Requirements ambiguity | The documents do not settle the behaviour | Stop; `escalate-conflict.md` |

State the class explicitly in your report. Misclassifying a domain issue as an implementation bug
produces a patch that hides the real problem.

## 3. Identify the root cause

Trace the failure to the layer that is actually wrong:

```text
view / serializer  ->  application service  ->  domain service  ->  model / queryset  ->  data
```

Ask specifically:

- Is this a **schedule resolution** problem? All open/closed decisions belong to one service —
  check whether something else is deciding.
- Is this a **delivery mode** problem? Mode resolves per provider + delivery type. Check whether
  something treated it as global.
- Is this a **commission** problem? Check which version was selected, and whether the base, bounds,
  and rounding were applied once and centrally.
- Is this a **history** problem? Check whether a live product/commission table was joined where a
  snapshot should have been read.
- Is this an **isolation** problem? Check whether scope came from memberships or from a
  client-supplied value.
- Is this a **money** problem? Check for a float, a wrong scale, or rounding applied twice.
- Is this a **concurrency** problem? Check for a read-then-write without `select_for_update()`.

Write the root cause down in one sentence before fixing. If you cannot, you have not found it.

## 4. Fix the smallest correct layer

- Fix the cause, not the nearest observable symptom.
- Do not move a business rule into a view or serializer to make a failure go away.
- Do not add a special case that contradicts a rule in `docs/DOMAIN_RULES.md`.
- Do not widen an authorization check to make a test pass.
- Do not weaken a test, add a skip, or loosen a tolerance. If the test is genuinely wrong, classify
  it as a test bug and justify the change.

## 5. Add a regression test

The test must **fail before the fix and pass after it**. Demonstrate both. A regression test you
cannot show failing against the old code is not proven to cover the bug.

Name it after the rule it protects, with the requirement id where one applies.

## 6. Verify

```bash
make verify
```

Plus the specific reproduction from step 1, confirming it now behaves correctly. Re-run any
neighbouring suite the fix could plausibly affect.

## 7. The 3-attempt limit

**After three unsuccessful repair attempts at the same failure, stop.** Do not continue trying
variations.

Produce:

```text
Failure summary:        what fails, and the exact reproduction
Classification:         which class, and why
Root-cause hypothesis:  your best current explanation, and your confidence in it
Attempts made:          each attempt, what you changed, and how it failed
Files changed:          full list (state whether you reverted them)
Failing tests:          names and output
Risk:                   what is affected while this is unfixed
Recommended decision:   what you need from a human to proceed
```

Leave the working tree in a clearly described state — either reverted, or with the partial work
explained. Do not leave a half-applied fix undescribed.
