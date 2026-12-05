// Windsock catalogue (A4, EN + VI). Reads the same data as the landing page: src/data/windsock.js
// (sizes, codes, list prices −10% via lib/pricing.js) and the site footer.
import { element } from '../src/lib/dom.js';
import { language, t } from '../src/lib/locale.js';
import { discounted } from '../src/lib/pricing.js';
import { formatPrice } from '../src/lib/storefront.js';
import { SIZES, windsockProducts } from '../src/data/windsock.js';
import { createFooter } from '../src/components/footer.js';

const vi = language === 'vi';
const L = (en, viText) => (vi ? viText : en);
const pick = (item, field) => item[`${field}_${vi ? 'vi' : 'en'}`];

async function build() {
  const currency = vi ? 'VND' : 'USD';
  const products = windsockProducts(null).map(p => ({ ...p, prices: discounted(p.prices) }));
  const price = id => formatPrice(products.find(p => p.id === id).prices[currency], currency);
  const sheet = document.querySelector('#sheet');

  const header = element('header', 'cat-header');
  const logo = element('img', 'cat-logo');
  logo.src = './assets/handyman-logo.png';
  logo.alt = 'Handyman — Where jobs get done';
  header.append(logo, element('p', 'cat-doc', L('Product catalogue', 'Catalogue sản phẩm')));

  const hero = element('section', 'cat-hero');
  const heroCopy = element('div', 'cat-hero-copy');
  const eyebrow = element('p', 'cat-eyebrow');
  eyebrow.append('WINDSOCKS ', element('span', '', 'BY HANDYMAN'));
  heroCopy.append(eyebrow, element('h1', '', t('Windsocks for Airports, Heliports and Offshore Sites')),
    element('p', 'cat-hero-text', t('High-visibility orange windsocks in {s} sizes, from {min} to {max}.').replace('{s}', SIZES.length).replace('{min}', SIZES[0].metric).replace('{max}', SIZES.at(-1).metric)));
  hero.append(heroCopy);

  // One row per windsock (Odoo export, 2026-12-05).
  const socks = element('section', 'cat-block');
  socks.append(element('h2', 'cat-h2', L('Windsocks', 'Ống gió')));
  const table = element('table', 'cat-table');
  const head = element('tr');
  for (const label of [L('Code', 'Mã'), L('Size', 'Kích thước'), L('Imperial', 'Hệ inch'), L('Description', 'Mô tả'), L('Unit price', 'Đơn giá')])
    head.append(element('th', '', label));
  table.append(element('thead'));
  table.tHead.append(head);
  const body = element('tbody');
  for (const size of SIZES) {
    const row = element('tr');
    row.append(element('td', 'cat-code', size.code), element('td', 'cat-mix cat-cyl', size.metric), element('td', 'cat-cyl', size.imperial),
      element('td', '', pick(size, 'detail')), element('td', 'cat-price', price(size.id)));
    body.append(row);
  }
  table.append(body);
  socks.append(table, element('p', 'cat-note', L('Size = throat diameter × length. Prices exclude VAT and shipping. Custom sizes and printed windsocks: contact sales.',
    'Kích thước = đường kính miệng × chiều dài. Giá chưa gồm VAT và phí vận chuyển. Kích thước riêng và in logo: liên hệ sales.')));

  const footer = createFooter();
  footer.classList.add('cat-footer');
  footer.querySelector('.footer-legal')?.remove(); // catalogue keeps contacts only (template §10)
  sheet.append(header, hero, socks, footer);
  document.title = L('Handyman Windsocks — Catalogue', 'Ống gió Handyman — Catalogue');
  await document.fonts.ready;
  await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
  window.catalogueReady = true;
}

build();
