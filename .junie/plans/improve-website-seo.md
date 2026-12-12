---
sessionId: session-261212-155510-1fxq
---

# Requirements

### Goal
Improve organic discoverability of the AgroZonexLk business website for English- and Sinhala-speaking growers while preserving its existing static-export deployment.

### Scope
- Keep `/` as the English homepage and add `/si` as a separately crawlable Sinhala version.
- Provide accurate, localized page titles and descriptions; add canonical and `hreflang` links between the language versions.
- Generate a sitemap and robots file for the confirmed production domain.
- Improve visible page content around real product capabilities, service area, and contact details; avoid keyword stuffing, unsupported claims, and thin duplicate pages.
- After deployment, verify the site and submit the sitemap through Google Search Console and Bing Webmaster Tools.

### Out of scope
- SEO ranking guarantees, paid promotion, and claims about customers, service availability, or product performance that the company has not confirmed.

# Technical Design

### Current Implementation
- The Next.js App Router lives under `website/src/app`; `src/app/page.tsx` renders `BusinessPage` inside the client-side `Language` provider.
- `src/components/Language.tsx` initializes English and switches to Sinhala in the browser, persisting the choice in local storage. This leaves both languages on one URL.
- `src/app/layout.tsx` defines shared English metadata and `<html lang="en">`. `src/components/BusinessPage.tsx` renders the homepage’s product, FAQ, and contact content using `src/locales/en.json`, `si.json`, `content-en.json`, and `content-si.json`.
- `website/next.config.mjs` enables `output: 'export'`; `website/public` currently has no sitemap or robots file. `website/checks/content.test.mjs` checks translation parity and homepage content structure.

### Key Decisions
- Preserve `/` for English and add `/si` for Sinhala; do not introduce `/en` or require server-side runtime routing.
- Render each route with its correct language on the initial static page load, rather than relying on local storage or a post-hydration language change. Provide route-specific document language, metadata, canonical URLs, and reciprocal `hreflang` alternates.
- Use Next.js App Router metadata routes for sitemap and robots output, with absolute URLs based on the confirmed production domain; avoid adding an SEO dependency.
- Keep content factual and useful. Expand or split content only where distinct, accurate information is available.

### Proposed Changes
- Adapt the existing `Language` and `BusinessPage` integration so route selection controls initial locale and the language control navigates to the matching localized URL.
- Add the Sinhala route while reusing the existing page content and locale JSON; preserve the English homepage path.
- Localize metadata and provide canonical/alternate-language links for both URLs.
- Add static-export-compatible sitemap and robots metadata routes, then improve on-page copy using validated search intent and company information.

### Architecture Diagram
```mermaid
graph LR
  Root[ / English ] --> Shared[Shared business page]
  Sinhala[ /si Sinhala ] --> Shared
  Shared --> Metadata[Localized metadata]
  Metadata --> CrawlFiles[Sitemap and robots]
```

### Risks
- The production domain is not provided. Sitemap, robots, canonical, and alternate URLs must use the final HTTPS domain before release.
- The current root layout hardcodes `lang="en"`; ensure the generated `/si` HTML has Sinhala document language before relying on search crawlers to execute client JavaScript.
- Localized copy and any Sri Lanka-specific search wording must reflect the actual market and supported services.

# Testing

### Validation Approach
- Run the existing content tests, lint, typecheck, and production static build.
- Inspect generated output to confirm both `/` and `/si` exist as static pages and each contains the intended language, localized metadata, canonical, and reciprocal `hreflang` links.
- Verify the generated sitemap includes only the preferred public language URLs and the robots file allows intended crawling and references that sitemap.
- Check that the existing English/Sinhala translation-parity and content-structure checks continue to pass after adding route-aware rendering.

### Post-deployment Checks
- Once the production domain is confirmed, verify ownership in Google Search Console and Bing Webmaster Tools, submit the sitemap, and review crawl/indexing reports.

# Delivery Steps

### ✓ Step 1: Create independently crawlable English and Sinhala routes
The site statically renders English at `/` and Sinhala at `/si`, with language selection reflected in the URL.
- Add the `/si` route under `website/src/app` while preserving the existing English homepage.
- Adapt `website/src/components/Language.tsx` and `website/src/components/BusinessPage.tsx` so each route receives its language before initial rendering and the language switch navigates to the corresponding URL.
- Ensure each route’s generated document has the correct `lang` attribute; reuse the current locale JSON and page content.

### ✓ Step 2: Add localized metadata and crawl discovery files
Both language pages expose accurate metadata and the static site publishes a sitemap and robots file for its production domain.
- Update metadata currently defined in `website/src/app/layout.tsx` and add route-specific localized titles, descriptions, canonical URLs, and reciprocal `hreflang` alternates.
- Add Next.js App Router metadata routes for sitemap and robots, compatible with `output: 'export'` in `website/next.config.mjs`.
- Use a single confirmed production base URL for all absolute SEO URLs; do not invent a domain.

### ✓ Step 3: Improve search-focused content and validate the exported site
The site’s crawlable copy accurately reflects the product and passes static SEO and regression checks.
- Refine the English and Sinhala text in `website/src/locales/en.json`, `si.json`, `content-en.json`, and `content-si.json` around real product capabilities, customer questions, service area, and contact details.
- Add distinct product or installation pages only when there is enough original, validated information to make them genuinely useful; avoid thin or duplicated landing pages.
- Extend `website/checks/content.test.mjs` to check route/locale parity and run the existing tests, lint, typecheck, and static build; inspect generated metadata and crawl files.
- After deployment and domain confirmation, submit the sitemap through Google Search Console and Bing Webmaster Tools and review indexing reports.