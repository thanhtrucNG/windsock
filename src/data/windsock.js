// Windsock product line (2026-12-05) — the Handyman windsocks in windsocl-price.xlsx (Odoo export).
// WS-18.VN (Billy Pugh WS-18) is not sold here, at the business's request. Brackets and colour choices were
// dropped because the export has no prices for them.
// This file is the single source for every size, code and price shown on the page and the catalogue.
//
// `listVND` = "Giá bán" from the export (list price). Shown price = list × 0.9 (template §12.2, lib/pricing.js).
// USD = VND ÷ USD_RATE_VND, whole dollars (estimate).

export const USD_RATE_VND = 26_000;

// Sizes use no-break spaces so a size never splits across lines (template §5.4). Sorted small → large. `metric` is throat diameter × length; `tail` only where the export gives it.
export const SIZES = Object.freeze([
  {
    id: 'WS9x3', code: '23.3.11.1.45', metric: 'Ø 23 × 100 cm', imperial: '9″ × 3 ft',
    detail_en: 'Nylon, orange', detail_vi: 'Nylon, màu cam', listVND: 1_440_000,
  },
  {
    id: 'WS18x4', code: '23.3.11.1.2', metric: 'Ø 45 × 120 cm', imperial: '18″ × 4 ft',
    detail_en: 'Nylon, orange', detail_vi: 'Nylon, màu cam', listVND: 2_320_000,
  },
  {
    id: 'WS450x1400', code: '23.3.11.1.51', metric: 'Ø 45 × 140 cm', imperial: '18″ × 4.6 ft',
    detail_en: 'Nylon, orange', detail_vi: 'Nylon, màu cam', listVND: 3_920_000,
  },
  {
    id: 'AWCS18-60', code: '23.3.11.1.50', metric: 'Ø 45 × 152 cm', imperial: '18″ × 60″',
    detail_en: '', detail_vi: '', listVND: 1_920_000, // the export gives no material or colour
  },
  {
    id: 'W06DS', code: '23.3.11.1.60', metric: 'Ø 61 × 180 cm', imperial: '24″ × 6 ft', tail: '30 cm',
    detail_en: 'Tail Ø 30 cm', detail_vi: 'Đuôi Ø 30 cm', listVND: 1_920_000,
  },
  {
    id: 'W08D', code: '23.3.11.1.16', metric: 'Ø 61 × 244 cm', imperial: '2 ft × 8 ft', tail: '30 cm',
    detail_en: 'PU-coated polyester, orange, tail Ø 30 cm, SS316 swivel frame with twin bearings',
    detail_vi: 'Polyester phủ PU, màu cam, đuôi Ø 30 cm, kèm khung xoay inox 316 hai vòng bi', listVND: 24_800_000,
  },
]);

const usd = vnd => Math.round(vnd / USD_RATE_VND);

/** Every SKU on sale, same shape as products.json, with LIST prices (main.js applies the −10%). */
export function windsockProducts(imageURL) {
  return SIZES.map(size => ({
    id: size.id, barcode: size.code, internal_reference: size.id, product_family_id: 'WINDSOCK',
    display_name_en: `Windsock ${size.metric}`, display_name_vi: `Ống gió ${size.metric}`,
    dimensions_display: size.metric, edition: size.imperial,
    prices: { VND: size.listVND, USD: usd(size.listVND) }, currency: 'VND', unit: 'piece', image_url: imageURL,
  }));
}
