/* ============================================================
   Routime — scripts/browser/network-quiet.js
   Opens a URL and waits until the page has had no request in flight
   for half a second. The browser scripts use it instead of
   Playwright's 'networkidle', which sometimes never arrives although
   every request has ended.
   ============================================================ */
'use strict';

var QUIET_MS = 500;

async function gotoUntilQuiet(page, url, timeout) {
  var open = new Set();
  var last = Date.now();
  function started(request) { open.add(request); last = Date.now(); }
  function ended(request) { open.delete(request); last = Date.now(); }
  page.on('request', started);
  page.on('requestfinished', ended);
  page.on('requestfailed', ended);
  try {
    await page.goto(url, { timeout: timeout });
    var limit = Date.now() + timeout;
    while (open.size || Date.now() - last < QUIET_MS) {
      if (Date.now() > limit) {
        throw new Error('the page still has requests in flight after ' + timeout + ' ms: ' +
          Array.from(open).map(function (request) { return request.url(); }).join(', '));
      }
      await page.waitForTimeout(50);
    }
  } finally {
    page.off('request', started);
    page.off('requestfinished', ended);
    page.off('requestfailed', ended);
  }
}

module.exports = { gotoUntilQuiet: gotoUntilQuiet };
