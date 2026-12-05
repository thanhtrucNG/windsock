import { createFooter } from './components/footer.js';
// Prices: list price × PRICE_FACTOR (10% off, template §12.2) — see lib/pricing.js.
import { discounted } from './lib/pricing.js';
import { productProfile } from './lib/product-profile.js';
import { windsockProducts } from './data/windsock.js';
import { createWindsockBuilder } from './components/windsock-builder.js';
import { createFinalCta } from './components/final-cta.js';
import { createCatalogue } from './lib/product-catalogue.js';
import { createCartStore } from './cart/cart-store.js';
import { checkoutConfig } from './checkout/config.js';
import { createPaymentService } from './checkout/payment-service.js';
import { createCheckoutStore } from './checkout/checkout-store.js';
import { createHeader } from './components/header.js';
import { createHero } from './components/hero.js';
// Feature section (template §1.1). The Story variant (§1.2) needs 9 product photos that do not exist yet.
import { createSignConstructionSection } from './components/sign-construction.js';
import { language, t } from './lib/locale.js';
import { createOrderSummary } from './components/order-summary.js';
import { element } from './lib/dom.js';
import { installClearDataShortcut } from './lib/clear-data.js';

const feedback = document.querySelector('#cart-feedback');
let toastTimer;
function positionToast() {
  if (!feedback.classList.contains('is-visible')) return;
  feedback.classList.remove('toast-announcement-only');
  feedback.style.left = ''; feedback.style.top = ''; feedback.style.bottom = ''; feedback.style.right = '';
  const box = feedback.getBoundingClientRect();
  const obstacles = [...document.querySelectorAll('button,input,a,select,.site-header,.mobile-summary-bar')]
    .map(el => el.getBoundingClientRect()).filter(r => r.width && r.height && r.bottom > 0 && r.top < innerHeight);
  const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
  const candidates = [[box.left, box.top], [16, box.top], [innerWidth - box.width - 16, headerBottom + 8], [16, headerBottom + 8]];
  const safe = candidates.find(([x,y]) => y >= 0 && y + box.height <= innerHeight && !obstacles.some(r => x < r.right && x + box.width > r.left && y < r.bottom && y + box.height > r.top));
  if (safe) { feedback.style.left = `${safe[0]}px`; feedback.style.top = `${safe[1]}px`; feedback.style.bottom = 'auto'; feedback.style.right = 'auto'; }
  else feedback.classList.add('toast-announcement-only'); // Keep the live announcement; the shared summary remains visible feedback.
}
window.addEventListener('scroll', positionToast, { passive: true });
window.addEventListener('resize', positionToast);
function announce(message) {
  clearTimeout(toastTimer);
  feedback.textContent = '';
  requestAnimationFrame(() => {
    feedback.textContent = message;
    feedback.classList.add('is-visible');
    positionToast();
    toastTimer = setTimeout(() => feedback.classList.remove('is-visible'), 2200);
  });
}

installClearDataShortcut(); // Alt + Shift + R clears the cart and saved details (lib/clear-data.js)

async function start() {
  // Product data lives in src/data/windsock.js (list prices). The one place prices enter the app: −10% here.
  const products = windsockProducts(productProfile.productImage).map(product => ({ ...product, prices: discounted(product.prices) }));
  const catalogue = createCatalogue(products);
  let storage;
  try { storage = window.localStorage; } catch { /* Session-only cart remains usable. */ }
  const cart = createCartStore(catalogue, storage, language);
  const checkout = createCheckoutStore({ cart, storage, currency: language === 'vi' ? 'VND' : 'USD', language, config: checkoutConfig,
    service: createPaymentService(checkoutConfig),
    onEvent: (type, order) => window.dispatchEvent(new CustomEvent(`hyperion:${type}`, { detail: order })),
  });
  document.querySelector('.skip-link').textContent = t('Skip to order');
  // index.html is in Vietnamese (the default); the English page swaps in its own title and description.
  document.title = t('Windsocks for Airports and Heliports | Handyman');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('Handyman windsocks in 6 sizes, Ø 23 × 100 cm to Ø 61 × 244 cm, high-visibility orange, for airports, heliports and offshore sites. Order online.'));
  document.querySelector('#site-header').replaceWith(createHeader());
  const workflow = element('div', 'shopping-layout container');
  const shopping = element('div', 'shopping-main');
  shopping.append(createWindsockBuilder({ catalogue, cart, announce, checkout }));
  const summary = createOrderSummary({ catalogue, cart, announce, checkout });
  workflow.append(shopping, summary.element);
  document.querySelector('#main').replaceChildren(createHero(products), createSignConstructionSection(), workflow, createFinalCta());
  document.querySelector('#main').after(createFooter());
}
start().catch(() => {
  const message = document.createElement('p');
  message.className = 'container startup-message';
  message.textContent = t('The product catalogue could not be loaded. Reload this page to try again.');
  message.setAttribute('role', 'alert');
  document.querySelector('#main').replaceChildren(message);
});
