/* ============================================================
   Routime — Preferences (hidden route for the caregiver).
   Font size and sounds, saved together under 'routime:prefs'
   (one JSON object). These apply to every activity.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var FONT_SCALE = { normal: 1, grande: 1.15, muygrande: 1.3 };

  function renderPreferences() {
    var prefs = App.storage.get('prefs');
    var size = prefs.tamanoLetra || 'normal';
    var sounds = prefs.sonidos !== false ? 'on' : 'off';
    App.utils.$$('#selectorTamano .btn-pref').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.valor === size ? 'true' : 'false');
    });
    App.utils.$$('#selectorSonidos .btn-pref').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.valor === sounds ? 'true' : 'false');
    });
  }

  function savePreference(key, value) {
    var prefs = App.storage.get('prefs');
    prefs[key] = value;
    App.storage.set('prefs', prefs);
    if (key === 'tamanoLetra') {
      document.documentElement.style.setProperty('--escala-texto', FONT_SCALE[value] || 1);
    }
    renderPreferences();
  }

  App.utils.$$('#selectorTamano .btn-pref').forEach(function (b) {
    b.addEventListener('click', function () { savePreference('tamanoLetra', b.dataset.valor); });
  });
  App.utils.$$('#selectorSonidos .btn-pref').forEach(function (b) {
    b.addEventListener('click', function () { savePreference('sonidos', b.dataset.valor === 'on'); });
  });
  renderPreferences();
})();
