# Theme and language switch

Give the whole page consistent colors, typography and English/Sinhala controls.

## Materials and tools

Use Poppins for English and Noto Sans Sinhala for Sinhala. Use white for the base, mint `#E8F5E9` for large surfaces, sage `#A5D6A7` for borders, leaf `#66BB6A` for highlights and forest `#1B5E20` for headings and actions. Use `#143617` for body text and `#388E3C` for capability icons. Apply the guide’s 60/20/10/10 proportions to the green palette.

## Build steps

Create matching `src/locales/en.json` and `si.json`. Read the original guide as UTF-8 and reuse its supplied Sinhala text. Fill remaining keys with natural Sinhala, including validation, buttons, captions and image descriptions. Use a client `react-i18next` provider with English on the first render. Load Sinhala on demand, switch without reloading, update the document language and restore the saved localStorage choice after hydration.

## Completion check

Compare dictionary keys, switch twice and reload. Check font rendering, alignment, focus visibility, text contrast and long Sinhala strings at phone width.

[Back to the plan](../README.md)
