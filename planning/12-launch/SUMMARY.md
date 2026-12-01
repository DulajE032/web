# Production verification

The Next.js production export completed successfully in website/out. ESLint and TypeScript passed. All four tests passed for dictionary parity, section counts and repeated simulator events in both languages. Verified the exported homepage, simulator, CSS and exhibition image exist.

Cloudflare publication, real-device visual checks and contact-app delivery remain unverified. Configure the final site origin for social previews before launch. For local preview run npm run dev from website/. For Cloudflare Pages use website as root, npm run build as command and out as output.
