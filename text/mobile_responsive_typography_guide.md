# How to Make Text Mobile-Responsive & Fit Any Screen

Oversized headings or overflowing words on mobile happen when fixed desktop font sizes (`54px`) are squeezed onto narrow screens (`320px–390px`). Use the techniques below in your **Next.js + Tailwind CSS** project to make every piece of text adapt automatically.

---

## 1. Use Fluid Typography with `clamp()` (Best Fix)

Instead of jumping abruptly between screen sizes, CSS `clamp(MIN, PREFERRED, MAX)` scales text smoothly based on the phone's screen width (`vw`).

* **Minimum (`MIN`):** Smallest allowed size on a `320px` phone (never shrinks below this).
* **Preferred (`PREFERRED`):** Scales dynamically with screen width (`vw`).
* **Maximum (`MAX`):** Largest allowed size on wide desktop monitors (never grows bigger than this).

### Next.js + Tailwind Example (`app/page.tsx`)

```tsx
export default function HeroSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
      {/* Fluid Hero Headline: 28px on tiny phones -> scales smoothly -> 54px on desktop */}
      <h1 className="text-[clamp(1.75rem,4.5vw,3.375rem)] font-black text-[#1B5E20] leading-[1.15] tracking-tight text-balance">
        Automate Every Zone of Your Greenhouse Over Wi-Fi
      </h1>

      {/* Fluid Subheadline: 15px on phones -> 18px on desktop */}
      <p className="mt-4 text-[clamp(0.95rem,1.4vw,1.125rem)] text-[#1B5E20]/80 leading-relaxed max-w-[60ch]">
        Place wireless sensor nodes in each growing zone—they link automatically
        to one Central Hub using built-in Wi-Fi.
      </p>
    </section>
  );
}
```

### Recommended `clamp()` Cheat Sheet

| Element | Tailwind Class | Mobile Size (`360px`) | Desktop Size (`1280px+`) |
| :--- | :--- | :--- | :--- |
| **Hero H1** | `text-[clamp(1.75rem,4.5vw,3.375rem)]` | `28px` | `54px` |
| **Section H2** | `text-[clamp(1.375rem,3vw,2.25rem)]` | `22px` | `36px` |
| **Card Title H3** | `text-[clamp(1.1rem,1.8vw,1.35rem)]` | `17.6px` | `21.6px` |
| **Body Copy** | `text-[clamp(0.95rem,1.2vw,1.0625rem)]` | `15.2px` | `17px` |
| **Badges / Labels** | `text-xs sm:text-sm` | `12px` | `14px` |

---

## 2. Prevent Awkward Line Breaks & Overflow

Even properly sized letters can break layouts if a long word or narrow badge overflows on mobile:

1. **Balanced Headings (`text-balance`):**
   Add `text-balance` to headings so lines split evenly instead of leaving a single orphan word on the last line.
2. **Safe Word Wrapping (`break-words`):**
   Add `break-words` on dynamic badges, zone names, or user-submitted text so long strings never push sideways off the screen.
3. **Readable Line Length (`max-w-[60ch]`):**
   Limit paragraphs to `55–65` characters wide (`max-w-prose` or `max-w-[60ch]`) so desktop text doesn't stretch too wide while mobile text uses the full container width.
4. **Tighter Mobile Line Height (`leading-[1.15]`):**
   Large headings need tighter line spacing (`1.12–1.2`) than body text (`1.5–1.65`) so wrapped mobile titles look connected rather than floating apart.

---

## 3. Ensure Next.js Has the Viewport Meta Tag

Without a proper viewport setting, mobile browsers zoom out and make text look broken. In Next.js App Router (`app/layout.tsx`), verify you export `viewport`:

```tsx
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};
```

---

## 4. How to Predict & Catch Text Issues Before Publishing

Use this 4-step inspection routine every time you build a new section:

1. **Test the "Worst-Case" Width (`320px`):**
   Open Chrome DevTools (`F12` or `Cmd + Option + I`) → click the **Toggle Device Toolbar** icon (`Ctrl + Shift + M`) → set width to **`320px`** (iPhone SE / compact Android). If your text fits cleanly at `320px` without horizontal scrolling, it will fit every modern phone.
2. **Test Standard Mobile (`375px` & `390px`) and Tablet (`768px`):**
   Check `768px` (`md:` breakpoint) specifically—this is where 2-column grids often squeeze headings the hardest.
3. **Check for Horizontal Overflow:**
   In DevTools Console, paste this snippet to instantly highlight any element wider than the phone screen:
   ```js
   document.querySelectorAll('*').forEach(el => {
     if (el.offsetWidth > document.documentElement.clientWidth) {
       el.style.outline = '2px solid red';
       console.warn('Overflowing element:', el);
     }
   });
   ```
4. **Keep Floating Badges Compact on Small Screens:**
   Inside components like your `Hardware3D` showcase, use `text-[10px] sm:text-xs` and `px-2.5 py-1.5 sm:px-3.5 sm:py-2.5` on floating cards so they never cover the 3D hardware on a phone screen.