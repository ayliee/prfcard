
Plan: shimmer the name "Ayliee" and apply the Retro Pixel font to it.

Steps:
1. **Add the Retro Pixel font** — Dafont fonts aren't on Google Fonts, so I'll bundle it locally. Download the TTF (Retro Pixel - Thick) into `src/assets/fonts/RetroPixelThick.ttf` and register it in `src/styles.css` via `@font-face` as `"Retro Pixel"`. Add a `.font-retro-pixel` utility class.
2. **Update the name in `src/components/ProfilePage.tsx`** — locate the `<h1>Ayliee</h1>` (or equivalent) heading and:
   - Add `className="font-retro-pixel shimmer-text"` (preserving existing size classes).
   - The existing `.shimmer-text` class in `styles.css` already produces the white-to-grey shimmer used on the Contact button, so it will match.
3. **Verify** the heading still aligns with the bio (no layout shift from the new font's metrics) and that the shimmer animates correctly.

Files touched:
- `src/assets/fonts/RetroPixelThick.ttf` (new — downloaded from dafont)
- `src/styles.css` (add `@font-face` + `.font-retro-pixel`)
- `src/components/ProfilePage.tsx` (add classes to the name)

No other components, routes, or behavior change.
