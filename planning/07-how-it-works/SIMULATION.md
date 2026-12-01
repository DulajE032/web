# Greenhouse simulation implementation

The supplied ten-zone simulator now runs as a local bilingual asset at `/simulation.html?lang=en` or `/simulation.html?lang=si`. Use the selected URL for both the embedded iframe and the standalone link. The HTML, compiled CSS and fonts live under `website/public/`.

## Completed

- Preserved the greenhouse diagram, central hub, router, manual inspection loop, individual zone controls and climate spike comparison.
- Localized controls, status changes, legends, mode names and the document title. Metric labels describe the demonstration and avoid presenting example labor savings as measured outcomes.
- Added keyboard-operable zone buttons, persistent focus, a live event status and pressed mode states. Narrow screens rearrange the central hub. The reduced-motion setting disables decorative animation.
- Bundled local Poppins and Noto Sans Sinhala fonts with license files. To rebuild the simulator stylesheet after changing utility classes, run `npx tailwindcss -c simulation.tailwind.cjs -i simulation.input.css -o public/simulation.css --minify` inside `website/`.

## Verified

Both tests in `website/checks/simulation.test.mjs` passed. They exercise English and Sinhala modes, repeated stress events, recovery and timer cancellation on a mode switch. Headless Microsoft Edge also passed the English 1440px and Sinhala 360px checks for local CSS, ten clickable zones, climate recovery, focus preservation, mode state and horizontal overflow.

The simulator uses illustrative timings. Physical hardware response and physical-phone gestures still require a device check.