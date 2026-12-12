---
description: Browser and end-to-end verification procedure for Uni Link user-visible flows.
---

# Workflow — Browser / E2E Verification

Use for any change with a user-visible surface. Automated tests prove rules; browser verification
proves the flow actually works for a person.

## 1. Bring the stack up

```bash
make dev     # backend on :8000, frontend on :3000
make seed    # idempotent: areas uop/uom, roles, permissions, delivery types, commission rule
```

Confirm both are serving before proceeding. Confirm the seed ran against a **local development**
database — never against a shared or production database.

## 2. Test-account matrix

Exercise every relevant actor. Multi-area coverage is mandatory for anything area-scoped.

| Actor | Area(s) | Use for |
|---|---|---|
| Guest | — | public browsing, sign-in gate |
| Customer A | `uop` | browse, cart, checkout, order history, profile |
| Customer B | `uom` | cross-area isolation |
| Provider A | `uop` | guided setup, store, products, schedule, today, orders, finance |
| Provider B | `uop` | provider-vs-provider isolation inside one area |
| Provider C | `uom` | cross-area isolation |
| Area Manager | `uop` | area-scoped operations, approval queue |
| Area Manager | `uop` + `uom` | active-area switching |
| Central Admin | global | areas, commission, appointments, cross-area reports |

## 3. Flows to exercise

Run the flows relevant to the change. For Plan 019 run all of them.

1. Register → OTP verify (code from the terminal in development) → profile visible
2. Guest browses an area catalogue → sign-in gate blocks cart
3. Customer browses → adds to cart → checkout with COD → order confirmation → order in history
4. Provider guided setup → store profile → product with delivery-type association → weekly
   schedule → open today
5. Provider sees the incoming order → advances `PLACED → … → DELIVERED` → records COD collection
6. Finance reflects the completed order for the provider; the platform share appears for admin
7. Change the product's price and name, then re-open the completed order — **the order must still
   show the original values**
8. Admin creates a new commission version → a new order uses it → the earlier order is unchanged
9. Admin appoints an Area Manager → that manager sees only their area
10. Multi-area actor switches active area → content changes accordingly
11. Provider closes today via the current-day override → the customer cannot order → the **weekly
    schedule is unchanged** → deleting the override restores the recurring behaviour
12. Attempt to order from a provider whose window is closed → clear, plain-language refusal

## 4. Manual isolation probes

Automated tests cover these, but confirm them in the browser too, since these are the failures that
matter most:

- Signed in as Customer A (`uop`), change the URL slug to `uom` → must not reveal `uom` private data
- Signed in as Provider A, put Provider B's resource id in the URL → must be refused
- Signed in as the `uop` Area Manager, request a `uom` order id → must be refused
- Change the `X-Uni-Area` header to a non-member area → `403`

## 5. Responsive and state checks

- Customer flow at mobile width (375 px) and desktop
- Provider dashboard at mobile width — routine daily tasks must remain usable
- Loading and skeleton states appear rather than a blank frame
- Empty states show an obvious next action
- Error states render the plain-language message from the API error envelope
- Destructive actions ask for confirmation
- Customer surfaces use the brand palette; dashboards use shadcn/ui components

## 6. Console and network

- No console errors and no unhandled promise rejections
- No failed request that the UI silently swallows
- No secret, token, or internal identifier in a response body visible in the network panel

## 7. Evidence

Capture, per flow: what was exercised, the actor used, the observed result, and a screenshot of any
significant state. Record these in the plan's **Completion Evidence** section.

## 8. Report

```text
Flows exercised:      <list, with actor per flow>
Isolation probes:     result of each
Responsive:           mobile / desktop findings
Console / network:    clean? list anything found
Defects found:        with severity and where they were filed
Not exercised:        anything applicable you skipped, and why
```

Report what you actually observed. Do not describe a flow you did not run.
