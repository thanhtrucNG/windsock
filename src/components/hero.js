import { element, icon } from '../lib/dom.js';
import { SIZES } from '../data/windsock.js';
import { t } from '../lib/locale.js';
import { scrollToElement } from '../lib/scroll.js';
import { productProfile } from '../lib/product-profile.js';

// Hero background photo. None has been supplied for windsocks yet: until the file exists the hero keeps the
// designed navy backdrop and shows the windsock photo on a light panel instead (same fallback as Calibration Gas).
const HERO_PHOTO = './src/assets/products/windsock/hero.webp';

function createStage() {
  const stage = element('figure', 'hero-stage');
  const image = element('img', 'hero-stage-image');
  image.src = productProfile.productImage;
  image.alt = t('Handyman windsocks in orange and orange/white');
  image.width = 450;
  image.height = 450;
  image.loading = 'eager';
  image.decoding = 'async';
  stage.append(image);
  return stage;
}

export function createHero() {
  const hero = element('section', 'hero');
  hero.setAttribute('aria-labelledby', 'hero-title');
  const probe = new Image();
  probe.addEventListener('load', () => {
    // Absolute URL: a relative url() inside a custom property resolves against the stylesheet, not the page.
    hero.style.setProperty('--hero-photo', `url('${new URL(HERO_PHOTO, document.baseURI).href}')`);
    hero.classList.add('hero-has-photo');
  });
  probe.src = HERO_PHOTO;

  const backdrop = element('div', 'hero-backdrop');
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.append(element('div', 'hero-backdrop-photo'));
  hero.append(backdrop);

  const inner = element('div', 'container hero-inner');
  const copy = element('div', 'hero-copy');
  const eyebrow = element('p', 'eyebrow');
  eyebrow.append(`${productProfile.brand} `, element('span', 'eyebrow-accent', 'BY HANDYMAN'));
  const title = element('h1', '', t('Windsocks for Airports, Heliports and Offshore Sites'));
  title.id = 'hero-title';
  const intro = element('p', 'hero-intro', t('High-visibility orange windsocks in {s} sizes, from {min} to {max}.')
    .replace('{s}', SIZES.length).replace('{min}', SIZES[0].metric).replace('{max}', SIZES.at(-1).metric));

  const actions = element('div', 'hero-actions');
  const order = element('a', 'button button-primary hero-action');
  order.append(element('span', '', t('Order')), icon('arrow'));
  order.href = '#find-your-sign';
  order.addEventListener('click', event => {
    const target = document.querySelector('#find-your-sign');
    if (!target) return;
    event.preventDefault();
    scrollToElement(target, { focus: true });
    history.replaceState(null, '', '#find-your-sign');
  });
  const catalogue = element('a', 'button hero-action hero-action-secondary');
  catalogue.append(element('span', '', t('View catalogue')), icon('arrow'));
  catalogue.href = `./${productProfile.catalogueURL}`;
  catalogue.target = '_blank';
  catalogue.rel = 'noopener';
  actions.append(order, catalogue);
  copy.append(eyebrow, title, intro, actions); // facts strip removed 2026-12-04 at the business's request

  inner.append(copy, createStage());
  hero.append(inner);
  return hero;
}
