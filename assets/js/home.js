/* Home page: paints the star total. Loaded in place of an inline block so the page
   works under a script-src 'self' CSP. The service worker is registered by
   sw-register.js, which the page loads right after this file. */
(function () {
  'use strict';

  /* Locale switcher: the dropdown lives in <div id="locale-picker">
     and is built by assets/js/locale-picker.js (loaded below with
     defer). It calls App.i18n.setLocale(loc) on change, so we no
     longer wire per-button click handlers here — the locale
     change + reload is handled by the picker. */

  App.chrome.paintStars(
    App.storage.estrellasTotales(), document.getElementById('estrellasTotales'));
  document.getElementById('estrellasTotales').title = App.i18n.t('yourStars');

  /* Language change without a reload: repaint the static text and the star total's title. */
  window.LocalePicker = window.LocalePicker || {};
  window.LocalePicker.onChange = function (locale) {
    document.documentElement.lang = locale;
    App.i18n.apply();
    document.getElementById('estrellasTotales').title = App.i18n.t('yourStars');
  };
})();
