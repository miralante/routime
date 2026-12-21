/* Service worker registration for a page whose inline script a CSP would drop.
   The page loads this file in place of an inline block. The service worker path is
   read from the page's data-sw attribute (relative to the page), so each depth passes
   its own path; the default is the tools' path, ../../sw.js. */
(function () {
  var script = document.currentScript;
  var path = (script && script.getAttribute('data-sw')) || '../../sw.js';
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register(path).catch(function () {});
  }
})();
