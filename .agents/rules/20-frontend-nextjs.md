---
trigger: glob
globs: agrozonex-frontend/**/*.{ts,tsx,css,js,jsx}
description: Next.js + TypeScript + Tailwind + shadcn/ui rules for the AgroZonexLk frontend.
---

# Frontend Rules — Next.js + TypeScript + Tailwind

## Component library

- `/admin` and `/dashboard` use **shadcn/ui only**. Do not add a second UI component library.
- Public website (`/`, `/about`, `/solutions`, `/contact`) uses Tailwind CSS with the brand palette, plus GSAP and Swiper where appropriate.

## Brand Palette

ColorHunt palette (`https://colorhunt.co/palette/fbf5dde7e1b1306d290d530e`):
- `#FBF5DD` — Warm Cream (light background / surface)
- `#E7E1B1` — Soft Sage (secondary surface / card tint / muted accent)
- `#306D29` — Forest Green (primary brand / CTA / active states)
- `#0D530E` — Deep Pine (dark headings / high-contrast / footer / hover)

Expose these as Tailwind CSS variables/tokens in `tailwind.config.ts` and `globals.css` — avoid raw hex literals scattered in components.

## API access

- **No `fetch`, `axios`, or network calls outside `lib/api/`.**
- `lib/api/client.ts` owns base URL, auth/cookie credentials, and error-envelope decoding.
- Branch on the error `code` from the envelope, never on `message` strings.
- Derive TypeScript API types from `schema.yml` via `npm run gen:api` (`openapi-typescript`).

## Routing & Surfaces

- `/` — Public website (Home, `/about`, `/solutions`, `/contact`)
- `/login` — Shared or role-aware login (Email+Password + Google Sign-In)
- `/dashboard` — Owner Dashboard (manage own Plants & Greenhouses)
- `/admin` — Admin Panel (separate platform experience under `/admin`; manage all Owners, Plants, Greenhouses)

## State handling & TypeScript

- Every async surface has loading/skeleton, empty, and error states.
- TypeScript `strict` mode. Any `any` requires a justifying comment.
- E2E tests live in `agrozonex-frontend/e2e/` using `@playwright/test`. Unit tests use `vitest`.

## Quality

`eslint`, `prettier --check`, `tsc --noEmit`, `vitest run`, and `next build` must all pass.
