/* ==========================================================================
   Routime — Text to speech (Web Speech API)
   Exposes window.App.tts.speak(texto, onEnd) and App.tts.stop()
   Voice and language follow App.i18n.lang() (CLAUDE.md rule 4: rate 0.9).
   Requires i18n.js loaded first.
   ========================================================================== */
(function () {
  'use strict';

  window.App = window.App || {};

  var disponible = 'speechSynthesis' in window;
  var voces = [];

  function activeLocale() {
    return (window.App.i18n && window.App.i18n.lang()) || 'es-ES';
  }

  function pickVoice(prefijo) {
    var elegida = null;
    for (var i = 0; i < voces.length; i++) {
      if (voces[i].lang && voces[i].lang.indexOf(prefijo) === 0) {
        elegida = voces[i];
        if (voces[i].lang === activeLocale()) break;
      }
    }
    return elegida;
  }

  function loadVoices() {
    if (!disponible) return;
    voces = window.speechSynthesis.getVoices();
  }

  if (disponible) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  /**
   * Reads a text aloud. Cancels any previous reading. Strips simple HTML
   * tags (e.g. <mark>, <b>) so the tags themselves are never read aloud.
   * @param {string} texto
   * @param {function} [onEnd] - callback on finish (optional)
   */
  function speak(texto, onEnd) {
    var limpio = String(texto || '').replace(/<[^>]+>/g, '');
    /* Parked suite-wide: nothing is spoken while App.tts.enabled is false,
       even from callers that forget to check the flag. */
    if (!disponible || !window.App.tts.enabled || !limpio) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    var lang = activeLocale();
    var u = new SpeechSynthesisUtterance(limpio);
    u.lang = lang;
    u.rate = 0.9;
    u.pitch = 1;
    var voice = pickVoice(lang.slice(0, 2));
    if (voice) u.voice = voice;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  }

  /** Stops the current reading. */
  function stop() {
    if (disponible) window.speechSynthesis.cancel();
  }

  window.App.tts = {
    speak: speak,
    stop: stop,
    disponible: disponible,
    /* Suite-wide off switch. Activities read text aloud only when this is
       true. Keep it false while the feature is parked; set true to re-enable. */
    enabled: false
  };
})();
