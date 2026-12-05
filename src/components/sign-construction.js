import { element } from '../lib/dom.js';
import { t } from '../lib/locale.js';
import { productProfile } from '../lib/product-profile.js';

const FEATURE_CARDS = [
  { icon: 'eye', title: 'High-visibility orange', body: 'Bright orange fabric reads clearly from a distance.' },
  { icon: 'ruler', title: 'Six sizes', body: 'From Ø 23 × 100 cm up to Ø 61 × 244 cm.' },
  { icon: 'fabric', title: 'Weather-resistant fabric', body: 'Nylon, or PU-coated polyester on the 2 ft × 8 ft model.' },
  { icon: 'bracket', title: 'Swivel frame included', body: 'W08D comes with an SS316 swivel frame on twin bearings.' },
];

const ICON_PATHS = {
  fabric: '<path d="M4 6c2.7-2 5.3 2 8 0s5.3-2 8 0v12c-2.7-2-5.3 2-8 0s-5.3-2-8 0z"/><path d="M4 12c2.7-2 5.3 2 8 0s5.3-2 8 0"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  ruler: '<path d="M3 16.5 16.5 3 21 7.5 7.5 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  bracket: '<path d="M6 21V3M6 6h12l-3 4 3 4H6"/>',
};

function createFeatureIcon(name) {
  const wrapper = element('span', 'sign-construction-feature-icon');
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]}</svg>`;
  return wrapper;
}

function createFeatureCard(feature) {
  const card = element('article', 'sign-construction-feature');
  const copy = element('div', 'sign-construction-feature-copy');
  copy.append(
    element('h3', '', t(feature.title)),
    element('p', '', t(feature.body)),
  );
  card.append(createFeatureIcon(feature.icon), copy);
  return card;
}

/**
 * Marketing section inserted directly after the hero.
 * It is intentionally isolated from catalogue/configurator/cart logic so the
 * existing Phase 16 shopping flow remains unchanged.
 */
export function createSignConstructionSection() {
  const baseURL = import.meta.env?.BASE_URL ?? './';
  const section = element('section', 'sign-construction');
  section.id = 'sign-construction';
  section.setAttribute('aria-labelledby', 'sign-construction-title');

  const inner = element('div', 'container sign-construction-inner');

  const copyColumn = element('div', 'sign-construction-copy');
  const eyebrow = element('p', 'sign-construction-eyebrow', t('WINDSOCK QUALITY'));
  const title = element('h2', 'sign-construction-title', t('Built to show the wind.'));
  title.id = 'sign-construction-title';
  const intro = element(
    'p',
    'sign-construction-intro',
    t('High-visibility windsocks for airports, heliports, offshore platforms and industrial sites.'),
  );

  const features = element('div', 'sign-construction-features');
  FEATURE_CARDS.forEach(feature => features.append(createFeatureCard(feature)));

  const catalogueLink = element('a', 'sign-construction-catalogue-link');
  catalogueLink.href = `${baseURL}${productProfile.catalogueURL}`;
  catalogueLink.download = productProfile.catalogueFile;
  catalogueLink.append(
    element('span', '', t('View Catalogue')),
    element('span', 'sign-construction-link-arrow', '→'),
  );

  const heading = element('div', 'sign-construction-heading');
  heading.append(eyebrow, title, intro);
  copyColumn.append(heading, features, catalogueLink);

  const visualColumn = element('div', 'sign-construction-visual-column');
  const visualPanel = element('figure', 'sign-construction-visual-panel');
  const visual = element('img', 'sign-construction-visual-image');
  visual.src = productProfile.productImage;
  visual.width = 450;
  visual.height = 450;
  visual.alt = t('Handyman windsocks in orange and orange/white');
  visual.loading = 'lazy';
  visual.decoding = 'async';

  visualPanel.append(visual);
  visualColumn.append(visualPanel);

  inner.append(copyColumn, visualColumn);
  section.append(inner);
  return section;
}
