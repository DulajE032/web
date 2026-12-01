# How it works

The six bilingual grower steps lead to the supplied Next.js greenhouse simulation. The section now renders the supplied component directly, with its ten sensor nodes, central hub, router and manual-check mode. The previous box-style implementation and alternate simulator link have been replaced. Verified matching file hashes, TypeScript compilation and the production static export. The supplied component uses English controls. Browser interaction was not tested.


## Responsive simulator update

The installed component now stacks the mode controls on narrow phones, uses one zone column below 600px, and places the hub and router below the zones on smaller screens. Wide desktops retain the central hub and animated connections. The production build and TypeScript passed. Headless Edge tested both modes and the climate-spike control at widths of 320, 375, 390, 600, 768, 1024, 1280 and 1440px. All ten zones rendered and the simulator and page stayed within the available width in all 16 cases. Physical devices and other browser engines were not tested.
