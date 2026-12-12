---
description: What to do when a Uni Link plan conflicts with the SRS, the Phase 1 constraints, or the approved architecture.
---

# Workflow — Escalate a Conflict

Use this when a plan, a requirement, or reality contradicts something authoritative.

**Never silently reinterpret a plan.** A quiet reinterpretation produces code that looks correct
and violates the contract.

## 1. Name the conflict precisely

State, in this shape:

```text
Plan:            NNN — <name>, section <which>
Conflicts with:  <document> — <section or requirement id>
The plan says:   <quote or close paraphrase>
The source says: <quote or close paraphrase>
Nature:          contradiction | gap | ambiguity | impossible-as-specified
```

## 2. Identify the affected rule

Name the requirement id from `docs/DOMAIN_RULES.md` — `PH1-SCHED-006`, `PH1-COMM-008`, and so on.
If no id covers it, say so: an uncovered rule is itself a finding worth reporting.

## 3. Apply the source-of-truth hierarchy

```text
1. Phase 1 Technical Constraints document
2. Client SRS
3. Existing repository documentation and code
4. Existing project conventions
5. Your own assumptions
```

Where the Phase 1 document narrows, refines, or overrides a broader SRS reading, **Phase 1 wins**.
Many apparent conflicts resolve here — for example the SRS 9 AM–4 PM window versus the Phase 1
per-provider schedules, which is already settled by `docs/decisions.md` `DEC-002` — or the SRS Rs.10/Rs.20 commission versus the Phase 1 configurable model, settled by `DEC-006`. Both are **supersessions**: the SRS version is not implemented at all.

Check `docs/decisions.md` first: the conflict may already be recorded and decided.

## 4. Decide whether it is material

**Material** — stop and get a human decision:

- It changes a business rule.
- It changes a security or tenancy boundary.
- It changes the data model in a way that would need a migration to undo.
- It changes money, commission, or historical-record behaviour.
- It changes what the customer or partner sees or can do.
- It would require implementing something outside Phase 1 scope.
- It sits on an unanswered item in the open-questions table.

**Immaterial** — proceed and document:

- Naming, file placement, internal structure.
- A wording or presentation choice with no rule attached.
- An obviously typographical inconsistency between documents.

When genuinely uncertain, treat it as material. The cost of asking is a message; the cost of a
wrong silent choice is rework plus a possibly shipped defect.

## 5. Record it

Add an entry to `docs/decisions.md`:

```markdown
## DEC-0NN — <short title>

- **Date:** YYYY-MM-DD · **Status:** PROVISIONAL | ADOPTED | DEFERRED
- **Context:** the conflict, with both sources quoted
- **Decision:** what was decided, or "awaiting human decision"
- **Rationale:** why
- **Consequences:** what this constrains later
- **Reversibility:** how expensive it is to change later
- **Traceability:** the affected requirement ids
```

If it is material and unresolved, also add a row to the open-questions table with the plan it
blocks and the default that applies if no answer arrives.

## 6. Report and stop, or proceed

**Material:** stop. Report to the human:

```text
CONFLICT — human decision needed
Plan:               NNN
Requirement:        PH1-XXX-NNN
Conflict:           <the statement from step 1>
Options:            A) …  B) …  (with the consequence of each)
Recommendation:     <your recommendation, with reasoning>
Blocked:            what cannot proceed until this is answered
Unblocked:          what you will continue with meanwhile
Decision recorded:  DEC-0NN
```

Then do everything in the plan that does **not** depend on the answer, and report what you left.

**Immaterial:** proceed, document the interpretation in the decision record, and flag it in the
plan's Completion Evidence section so a reviewer sees the judgment call.

## 7. Do not

- Do not widen the plan's scope to resolve a conflict.
- Do not modify `docs/DOMAIN_RULES.md` to match your implementation. That document changes only by
  human decision.
- Do not resolve an open question on your own.
- Do not pick the interpretation that is easier to implement without saying that is why.
- Do not proceed on a material conflict because the deadline feels close. Report it.
