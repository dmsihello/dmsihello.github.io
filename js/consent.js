/* DMSI cookie consent.
   Google Analytics (Google tag GTM-5CQTTD8K) is loaded ONLY after a visitor clicks "Accept".
   The choice is kept in this browser (localStorage "dmsi-consent" = granted | denied).
   "Cookie settings" in the footer reopens the banner (window.dmsiCookieSettings). */
(function () {
  var TAG_ID = 'GTM-5CQTTD8K';
  var KEY = 'dmsi-consent';
  var loaded = false;

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  function loadTag() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + TAG_ID;
    document.head.appendChild(s);
  }

  // Remove Google Analytics cookies (_ga, _ga_XXXX, _gid) after a visitor declines.
  function clearCookies() {
    var host = location.hostname;
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga|^_gid|^_gat/.test(name)) return;
      ['', host, '.' + host].forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function hideBanner() {
    var b = document.getElementById('consent-banner');
    if (b) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById('consent-banner')) return;
    var b = document.createElement('div');
    b.id = 'consent-banner';
    b.className = 'consent-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-live', 'polite');
    b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML =
      '<div class="wrap consent-inner">' +
        '<p>May we use Google Analytics cookies to count visits and see which pages are read? ' +
        'This helps us plan future DMSI sessions. Nothing is set unless you accept, and you can change your mind ' +
        'at any time under &ldquo;Cookie settings&rdquo; at the bottom of each page.</p>' +
        '<div class="consent-btns">' +
          '<button type="button" class="btn btn-gold" data-consent="granted">Accept</button>' +
          '<button type="button" class="btn btn-line" data-consent="denied">Decline</button>' +
        '</div>' +
      '</div>';
    b.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-consent');
      if (!v) return;
      var before = getChoice();
      setChoice(v);
      hideBanner();
      if (v === 'granted') {
        loadTag();
      } else {
        clearCookies();
        // the tag is already running on this page: reload so it stops
        if (loaded || before === 'granted') location.reload();
      }
    });
    document.body.appendChild(b);
  }

  window.dmsiCookieSettings = function () { showBanner(); return false; };

  var choice = getChoice();
  if (choice === 'granted') {
    loadTag();
  } else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
    else showBanner();
  }
})();
