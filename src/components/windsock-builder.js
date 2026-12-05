import { element, icon, productImage } from '../lib/dom.js';
import { language, t } from '../lib/locale.js';
import { formatPrice, getProductName, getProductPrice } from '../lib/storefront.js';
import { productCode } from '../lib/product-profile.js';
import { markNextLockedStep } from '../lib/locked-steps.js';
import { SIZES } from '../data/windsock.js';
import { createQuantityStepper } from './quantity-stepper.js';
import { createStepper } from './purchase-stepper.js';
import { createOrderCompletion } from './order-completion.js';

const STATE_KEY = 'windsock.builder.v2';
const text = (item, field) => item[`${field}_${language}`] ?? item[`${field}_en`];

// The ORDER section for windsocks (template §16): 1 size · 2 review and add, then the shared Shipping and
// Payment steps. Colour and bracket steps were removed on 2026-12-05 (no prices for them in the export).
export function createWindsockBuilder({ catalogue, cart, announce, checkout }) {
  let session;
  try { session = window.sessionStorage; } catch { /* Builder works without storage. */ }
  const state = restore();

  const section = element('section', 'configurator mix-builder windsock-builder');
  section.id = 'find-your-sign';
  section.setAttribute('aria-labelledby', 'configurator-title');
  const heading = element('div', 'configurator-heading');
  const title = element('h2', '', t('ORDER'));
  title.id = 'configurator-title';
  const reset = element('button', 'configurator-reset', t('Reset selection'));
  reset.type = 'button';
  heading.append(title, reset);

  const main = element('div', 'configurator-main');
  const steps = element('div', 'configuration-steps');
  const completion = createOrderCompletion(checkout);
  completion.setStartNumber(3);
  main.append(steps, completion.element);
  section.append(heading, main);

  const priceOf = product => { const p = getProductPrice(product, language); return formatPrice(p.amount, p.currency); };

  // Step 1: size (price shown on each card so sizes can be compared, template §9 rule 11).
  const sizeStep = step(1, t('Choose windsock size'), 'size', 'Throat diameter × length.');
  const options = element('div', 'mix-sizes ws-options');
  const buttons = SIZES.map(size => {
    const product = catalogue.getById(size.id);
    const button = element('button', 'attribute-option mix-size ws-option');
    button.type = 'button';
    button.dataset.value = size.id;
    const check = element('span', 'option-check', '✓');
    check.setAttribute('aria-hidden', 'true');
    button.append(element('span', 'option-label', size.metric), element('span', 'option-detail', [size.imperial, text(size, 'detail')].filter(Boolean).join(' · ')),
      element('span', 'mix-size-price', priceOf(product)), check);
    button.addEventListener('click', () => { state.size = size.id; update(); }); // no automatic jump (§16.2)
    options.append(button);
    return button;
  });
  sizeStep.content.append(options);

  // Step 2: review and add.
  const reviewStep = step(2, t('Review and add'), 'review', 'Check your windsock, then add it to your cart.');
  reviewStep.root.classList.add('edition-purchase');
  const identity = element('div', 'edition-identity');
  const imageSlot = element('div', 'edition-preview');
  const details = element('div', 'edition-details');
  const copy = element('div', 'result-copy');
  const productTitle = element('h3', 'result-title');
  const sizeLine = element('p', 'result-impa');
  const codeLine = element('p', 'result-reference');
  copy.append(productTitle, sizeLine, codeLine);
  const form = element('form', 'edition-controls');
  const price = element('div', 'result-price');
  const priceValue = element('strong');
  price.append(element('span', 'price-label', t('Unit price')), priceValue);
  const quantity = createQuantityStepper('', { onChange() { updateAddButton(); } });
  const quantityGroup = element('div', 'edition-quantity');
  quantityGroup.append(element('span', 'price-label', t('Quantity')), quantity.element);
  const addButton = element('button', 'button button-primary add-to-cart', t('Add to order'));
  addButton.type = 'submit';
  const feedback = element('p', 'edition-feedback');
  feedback.setAttribute('role', 'status');
  form.append(price, quantityGroup, addButton, feedback);
  details.append(copy, form);
  identity.append(imageSlot, details);
  reviewStep.content.append(identity);

  let product = null;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!product) return;
    try {
      cart.add(product.id, quantity.getValue());
      quantity.setValue(1);
      feedback.replaceChildren(icon('check'), element('span', '', t('Added to order')));
      setTimeout(() => feedback.replaceChildren(), 1200);
    } catch (error) { announce(t(error.message)); }
  });

  steps.append(sizeStep.root, reviewStep.root);
  section.insertBefore(createStepper(section, {
    labels: ['Size', 'Review', 'Shipping', 'Payment'],
    next: ['REVIEW', 'NEXT', 'CONTINUE TO PAYMENT'],
  }), main);

  function step(number, label, field, description) {
    const root = element('fieldset', 'configuration-step');
    root.dataset.field = field;
    const legend = element('legend');
    legend.tabIndex = -1;
    legend.append(element('span', 'step-number', String(number)), element('span', '', label));
    const message = element('p', 'locked-message');
    message.id = `locked-${field}`;
    const content = element('div', 'step-choices');
    root.append(legend, element('p', 'step-description', t(description)), content, message);
    return { root, legend, content, message };
  }

  function setStepState(item, stateName, lockedText) {
    item.root.dataset.state = stateName;
    const locked = stateName === 'locked';
    item.root.disabled = locked;
    item.root.setAttribute('aria-disabled', String(locked));
    item.message.textContent = locked ? t(lockedText) : '';
    item.message.hidden = !locked;
    if (locked) item.root.setAttribute('aria-describedby', item.message.id); else item.root.removeAttribute('aria-describedby');
    if (stateName === 'current') item.legend.setAttribute('aria-current', 'step'); else item.legend.removeAttribute('aria-current');
  }

  function update() {
    for (const button of buttons) {
      const on = button.dataset.value === state.size;
      button.setAttribute('aria-pressed', String(on));
      button.querySelector('.option-check').hidden = !on;
    }
    product = state.size ? catalogue.getById(state.size) : null;
    setStepState(sizeStep, state.size ? 'complete' : 'current');
    setStepState(reviewStep, !product ? 'locked' : cart.getItems().length ? 'complete' : 'current', 'Select a size first');
    if (product) {
      const size = SIZES.find(item => item.id === state.size);
      productTitle.textContent = getProductName(product, language);
      sizeLine.textContent = [size.imperial, text(size, 'detail')].filter(Boolean).join(' · ');
      codeLine.textContent = productCode(product);
      priceValue.textContent = priceOf(product);
      if (!imageSlot.firstChild) imageSlot.append(productImage(product, { eager: true }));
    }
    updateAddButton();
    reset.disabled = !state.size;
    save();
    markNextLockedStep(section);
  }

  function updateAddButton() {
    addButton.disabled = !product || !quantity.element.querySelector('input').validity.valid;
  }

  function restore() {
    try {
      const saved = JSON.parse(session?.getItem(STATE_KEY) ?? 'null');
      return { size: SIZES.some(s => s.id === saved?.size) ? saved.size : null };
    } catch { return { size: null }; }
  }
  function save() { try { session?.setItem(STATE_KEY, JSON.stringify(state)); } catch { /* Ignore. */ } }

  reset.addEventListener('click', () => {
    state.size = null;
    update();
    buttons[0].focus();
  });

  update();
  cart.subscribe(() => update()); // re-check step 2 when items are added or removed
  return section;
}
