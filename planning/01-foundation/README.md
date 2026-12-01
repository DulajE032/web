# Project setup and supplied materials

Create a single Next.js App Router site in a future `website/` folder beside `planning/`. The workspace currently contains source materials and no application manifest.

## Materials and tools

Use TypeScript, npm, ESLint and Tailwind CSS. The supplied hero already uses Tailwind classes. Scaffold `website/` with `create-next-app`, selecting the `src/` directory and App Router. Install `three`, `lucide-react`, `i18next`, `react-i18next` and development dependency `@types/three`. Keep the lockfile.

## Build steps

Use `src/app/layout.tsx` for fonts and metadata, `src/app/page.tsx` for section order, `src/app/globals.css` for shared styles, `src/components/` for sections, `src/locales/` for dictionaries and `public/` for static assets. Copy `logo and product logo/web site logo.png`, `logo and product logo/product_logo.jpg` and `events/1792309442118.jpg` into `public/images/` as `site-logo.png`, `product-logo.jpg` and `techno-2026.jpg`. Tasks 04 and 07 cover the two interactive assets.

## Completion check

Run the starter site and a production build. Open all three public image URLs. Confirm the site uses Next.js throughout, including the capability cards described as Vite components in the source guide.

[Back to the plan](../README.md)
