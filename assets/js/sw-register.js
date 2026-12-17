/* Service worker registration for a page whose inline script the CSP would drop.
   The page loads this file in place of an inline block; the registration path is the
   same one the inline block used, resolved from the page. */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('../../sw.js').catch(function () {});
}
