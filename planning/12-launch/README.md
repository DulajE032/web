# Verification and Cloudflare launch

Check the whole visitor journey on a production preview before publishing.

## Materials and tools

Use `output: 'export'` in the Next.js configuration, local pre-sized images and export-compatible image settings. Configure Cloudflare Pages with `website` as the project root, `npm run build` as the command and `out` as the output. [Next.js export guide](https://nextjs.org/docs/app/guides/static-exports) · [Cloudflare Pages guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)

## Build steps

Add a meaningful page title, summary, favicon and sharing image. Apply optional CSS/IntersectionObserver reveals using transform and opacity over 0.3–0.6 seconds. Disable motion under reduced-motion preferences and keep content visible by default. Run ESLint, TypeScript and a production build. Serve the exported files locally and then deploy a preview.

## Completion check

At 360, 768 and 1440px, follow navigation → six steps → simulation → enquiry in both languages. Test an actual phone, keyboard focus, 200% zoom, reduced motion, WebGL fallback, sticky header, asset URLs and console errors. Record build result, preview URL and open issues. Confirm final copy and contact destinations, publish to the approved domain, repeat the path there and retain the previous deployment for rollback.

[Back to the plan](../README.md)
