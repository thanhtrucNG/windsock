import { language, t } from './locale.js';

// Product-specific facts for this landing page. Shared components read these instead of hard-coding a brand.
export const productProfile = Object.freeze({
  brand: 'WINDSOCKS',
  // Catalogue in the page language (template §8); both are built by scripts/build-catalogue.mjs.
  catalogueURL: `assets/windsock-catalogue-${language === 'vi' ? 'vi' : 'en'}.pdf`,
  catalogueFile: language === 'vi' ? 'Handyman-Ong-Gio-Catalogue.pdf' : 'Handyman-Windsock-Catalogue.pdf',
  productImage: './src/assets/products/windsock/product.webp',
});

/** Cylinder description in the current language, e.g. "3 L carbon steel cylinder". */
export const productCylinder = product => product[`cylinder_${language}`] ?? product.dimensions_display;

/** Product code line, e.g. "Product code 23.3.4.1.77". */
export const productCode = product => `${t('Product code')} ${product.barcode}`;
