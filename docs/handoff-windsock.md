# Hand-off — Windsock landing page

Built 2026-12-04 from the Calibration Gas site (`Downloads/calibration-gas`), which already follows template §16 (step bar, one step at a time, Back / Next, cart wording, Inter + Oswald). Template: `docs/landing-page-template.md`.

**Run locally:** start `windsock` from `.claude/launch.json` → http://localhost:8096 (Vietnamese), `?lang=en` for English.
**Product data:** everything (sizes, colours, brackets, specs, prices) is in `src/data/windsock.js`. Change it there, then rebuild the catalogue.
**Catalogue PDFs:** `node scripts/build-catalogue.mjs` → `assets/windsock-catalogue-{en,vi}.pdf` (both are one A4 page).
**Translation check:** `node scripts/check-translations.mjs` (passes).

## Product line (since 2026-12-05: from `windsocl-price.xlsx`, Odoo export)
Six windsocks, list price = "Giá bán"; the site and catalogue show list − 10% (template §12.2). WS-18.VN (Billy Pugh WS-18, 10,040,000 ₫) is **not sold**, at the business's request.

| Odoo ref | Public ref (shown as product code) | Size | List ₫ | Shown ₫ |
|---|---|---|---|---|
| WS9x3 | 23.3.11.1.45 | Ø 23 × 100 cm (9″ × 3 ft), nylon, orange | 1,440,000 | 1,296,000 |
| WS18x4 | 23.3.11.1.2 | Ø 45 × 120 cm (18″ × 4 ft), nylon, orange | 2,320,000 | 2,088,000 |
| WS450x1400 | 23.3.11.1.51 | Ø 45 × 140 cm, nylon, orange | 3,920,000 | 3,528,000 |
| AWCS18-60 | 23.3.11.1.50 | Ø 45 × 152 cm (18″ × 60″) | 1,920,000 | 1,728,000 |
| W06DS | 23.3.11.1.60 | Ø 61 × 180 cm (24″ × 6 ft), tail Ø 30 cm | 1,920,000 | 1,728,000 |
| W08D | 23.3.11.1.16 | Ø 61 × 244 cm (2 ft × 8 ft), PU-coated polyester, orange, tail 30 cm, SS316 swivel frame | 24,800,000 | 22,320,000 |

Brackets and the orange/white colour were removed (no prices in the export).

## Order flow (§16)
Bar: **Size → Review → Shipping → Payment**. Size cards show the price. Payment: ZaloPay Gateway only (as on Calibration Gas).

## Clear saved data (2026-12-05)
**Alt + Shift + R** (Option + Shift + R on Mac) asks for confirmation, then deletes everything the page saved in the browser (every `windsock.*` key: cart, shipping/invoice draft, chosen size, unfinished payment attempt) and reloads. It is not advertised on the page. `src/lib/clear-data.js`. The browser's own cache is cleared with Ctrl + F5 / Cmd + Shift + R; a page cannot do that itself.

## Needs your input
| # | Item | Detail |
|---|---|---|
| 1 | **USD prices are estimates** | VND prices come from the export; USD = VND ÷ 26,000. Check: W06DS (Ø 61 × 180 cm) costs the same as AWCS18-60 and less than the smaller WS450x1400; AWCS18-60 and W06DS have no material/colour in the export. |
| 2 | **Product codes** | The page shows the Odoo public reference (23.3.11.1.x); the order data carries the internal reference (e.g. W08D). |
| 3 | **Hero photo: licence** | Since 2026-12-04 the hero shows `Freiburg_im_Breisgau_-_Flugplatz_-_Windsack.jpg` (supplied), cropped to `src/assets/products/windsock/hero.webp` (1920 × 900, 267 KB, EXIF mirror flag applied). It is a third-party airfield photo, not a Handyman product (template §4.1), and the filename suggests Wikimedia Commons, which usually requires attribution (e.g. CC BY-SA). Please confirm the licence, or replace it with an own photo. Layout: the photo fills the right 60% of the hero and fades into the navy (tablet: right 70%; phone: full width under the uniform overlay). |
| 4 | **Product photo** | The only image is the supplied 450 × 450 range photo, which has English callouts baked in ("Metal buckle", "Reflective strip", "Waterproof material"). It also shows reflective-strip and red variants that we do not sell. Template §4.2 wants 800 × 800 on plain white. Brackets have no photo ("Image unavailable" in the cart). |
| 5 | **Feature card "Six sizes"** | The count in that card is written in the copy; change it if a size is added or removed. |
| 6 | **FAA claim left out** | The brief's "meet all FAA requirements" is not on the page (§16.4: no unsupported claims). Add it back only if the product is certified. |
| 7 | **Default language** | Vietnamese, inherited from Calibration Gas (template §8 says English). One line in `src/lib/locale.js`. |
| 8 | **Vietnamese copy** | All new strings need review by a Vietnamese speaker (they are in `src/lib/locale.js` under "Windsock product copy" and "Windsock order steps"). |

## Deviations from the template
- **Feature section, not Story section:** §1.2 needs 9 photos.
- **Hero H1 wraps** to 2–3 lines (SEO sentence, as on Calibration Gas).
- Unused Calibration Gas code removed: mixture builder, story section, product-configurator chain, JSON data files.

## Tested (preview, 2026-12-04)
- 1440 / 1280px (EN + VI) and 375px (EN): no horizontal scroll.
- Full flow: 18″ × 80″ orange/white + standard bracket → 2 cart lines, 1,782,000 ₫ + 2,115,000 ₫ = 3,897,000 ₫ (−10% correct). The EN page shows $68.40 + $81.00.
- Locked steps and the bar's ✓ marks update. Mobile cart bar appears after the first item.
- Console: no errors once the hero photo was added.
- Not re-run: checkout province tests, payment pop-ups and glide timing. That code is unchanged from Calibration Gas.
