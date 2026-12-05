import { t } from './locale.js';

// Keyboard shortcut to clear everything this page saved in the browser (2026-12-05): the cart, the shipping /
// invoice form draft, the chosen size and any unfinished payment attempt. A web page cannot empty the browser's
// own cache; for that the customer uses Ctrl + F5 (Windows) or Cmd + Shift + R (Mac). After clearing, the page
// reloads with nothing saved.
//
// Shortcut: Alt + Shift + R (Option + Shift + R on Mac). event.code is used so it works on any keyboard layout,
// including Vietnamese input methods. Ctrl + Shift + R / Delete are left alone: those belong to the browser.
const PREFIX = 'windsock.';

function clearSavedData() {
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      for (const key of Object.keys(storage)) if (key.startsWith(PREFIX)) storage.removeItem(key);
    } catch { /* Storage blocked: nothing was saved. */ }
  }
}

export function installClearDataShortcut() {
  document.addEventListener('keydown', event => {
    if (!(event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyR') || event.repeat) return;
    event.preventDefault();
    if (!window.confirm(t('Clear your cart and the details saved on this page? This cannot be undone.'))) return;
    clearSavedData();
    // Drop any #hash so the reloaded page starts at the top.
    location.replace(location.pathname + location.search);
  });
}
