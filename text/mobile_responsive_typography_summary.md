# Responsive typography summary

Applied the guide to the shared site styles, Next.js viewport and floating hardware badges. Headings and paragraph text now scale within the recommended bounds. Long strings can wrap, introductions are limited to 60ch, and Sinhala headings retain extra line height for their letterforms.

Verified both languages on the exported homepage using headless Edge at 320, 375, 390, 768 and 1280 CSS pixels. In every case the document scroll width equalled its client width. The hero heading measured 28px on the phones, 34.56px at tablet width and 54px on desktop. All four automated tests passed and the production build passed TypeScript and static export.

Checks used browser emulation. Physical devices and visual inspection of the model with hardware acceleration were outside this check.
