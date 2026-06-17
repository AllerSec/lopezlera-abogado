/* cookies.js — LSSI-CE / RGPD cookie consent (no third-party by default).
   Shows the banner until a choice is stored; choice persists 180 days. */
(function () {
  'use strict';
  var KEY = 'll_cookie_consent';
  var doc = document;
  var banner = doc.querySelector('.cookie');
  if (!banner) return;

  function read() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }
  function hide() { banner.setAttribute('data-show', 'false'); }
  function show() { banner.setAttribute('data-show', 'true'); }

  var prev = read();
  // expire after 180 days
  var fresh = prev && (Date.now() - prev.t) < 180 * 864e5;
  if (!fresh) {
    // delay so it doesn't fight the loader
    setTimeout(show, 1400);
  }

  banner.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cookie]');
    if (!b) return;
    var choice = b.getAttribute('data-cookie'); // accept | reject
    save(choice);
    hide();
    if (choice === 'accept') {
      // place to load analytics if/when added — kept empty by default
      doc.dispatchEvent(new CustomEvent('ll:consent', { detail: { analytics: true } }));
    }
  });

  // expose a way for the cookies page to re-open preferences
  window.LLCookies = { open: show, reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} show(); } };
})();
