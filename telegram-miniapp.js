/* Expand Telegram's initial half-height sheet; ordinary browsers stay unchanged. */
(() => {
  'use strict';
  const app = window.Telegram?.WebApp;
  if (!app || !app.platform || app.platform === 'unknown') return;
  app.ready();
  app.expand();
  // A restored Mini App may be shown as a compact sheet again.
  app.onEvent('activated', () => app.expand());
})();
