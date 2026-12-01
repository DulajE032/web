# AgroZonexLk website build plan

One bilingual Next.js business page introduces the greenhouse project to growers and prospective partners. Visitors can see the TECHNO 2026 AgroNode showcase after the hero, learn about agricultural challenges, follow the workflow and compare manual checks with the smart hub, explore benefits and hardware, and request a demo. **AgroZonexLk** is the team name; **AgroNode** is the project name used on the current website.

The intended page flow is: hero → TECHNO 2026 showcase → agricultural challenges → How it works (including the manual-checks-versus-smart-hub simulation) → benefits → hardware → FAQ → contact.

## Implementation order

Start with setup and bilingual styling, then build tasks 03–11. Follow the intended visitor-facing page flow above; task numbers preserve the original planning sequence. Use the final task to verify the production export. Each folder covers the intended result, materials, implementation and completion check.

| Task | Outcome |
| --- | --- |
| [01 · Project setup and supplied materials](01-foundation/README.md) | Create a single Next.js App Router site in a future `website/` folder beside `planning/`. The workspace currently contains source materials and no application manifest. |
| [02 · Theme and language switch](02-theme-languages/README.md) | Give the whole page consistent colors, typography and English/Sinhala controls. |
| [03 · Sticky navigation](03-navigation/README.md) | Give visitors direct access to the product explanation, showcases, hardware, benefits and enquiry form. |
| [04 · Hero and 3D hardware](04-hero/README.md) | Explain the product in one sentence and let the visitor explore the supplied model. |
| [05 · Problem and solution strip](05-problems/README.md) | Connect all eight growing challenges in the brief to specific responses. |
| [06 · Core capabilities](06-benefits/README.md) | Explain the eight capabilities in a grid buyers can scan. |
| [07 · Six grower steps and interactive simulation](07-how-it-works/README.md) | Teach the workflow in plain language, then let visitors compare manual operation with the smart hub. |
| [08 · Hardware ecosystem and evidence](08-hardware/README.md) | Explain the path from sensor node to hub to router and distinguish local operation from internet access. |
| [09 · TECHNO 2026 article](09-event/README.md) | Show AgroZonexLk’s AgroNode exhibition work using its event photograph and a short factual article after the hero. |
| [10 · Buyer FAQ](10-faq/README.md) | Answer practical questions that come up after the demo. |
| [11 · Partnership, quote form and footer](11-contact/README.md) | Give growers and prospective partners a direct way to reach AgroZonexLk. |
| [12 · Verification and Cloudflare launch](12-launch/README.md) | Check the whole visitor journey on a production preview before publishing. |

## Project boundaries

Keep planning documents here and create the application in a sibling `website/` folder during implementation. The [original brief](../guide%20for%20make%20web/i%20want%20to%20make%20business%20web%20page%20fo.txt) supplies the content, theme and assets. Carry the corrected team name into all new copy. The source brief remains the original reference.

The initial quote flow opens a prepared email through the visitor’s mail app. Automatic delivery from the page would require a delivery service. The exhibition article can use the supplied showcase account immediately. An award title and numerical savings require supporting details before publication.
