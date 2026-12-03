/* Speed: get the next page ready before the click, and keep fixed files on the device for the next visit.
   Loaded with defer on every page, after settings.js.
   A page is made ready when the pointer rests on its link: drawn in the background where the browser can do that,
   fetched where it cannot. HEAVY lists the pages that carry audio or a very large file: those are only fetched,
   and only once the press begins, so resting on their link costs the reader nothing.
   While a page is drawn in the background, its animations are held at their start and released when the reader
   arrives, so they play as on a normal visit.
   Nothing is fetched ahead on a connection that asks to save data. */
(function () {
  var HEAVY = ['/about/', '/projects/tsumugu-story/', '/projects/tsumugu-core/'];
  var net = navigator.connection || {};
  var light = net.saveData || /(^|-)2g$/.test(net.effectiveType || '');
  var rules = 'prerendering' in document && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules');

  if (!light && rules) {
    var heavy = { href_matches: HEAVY.map(function (p) { return p + '*'; }) };
    var page = { or: [{ href_matches: '/' }, { href_matches: '/*/' }] };
    var plain = { not: { selector_matches: '[target], [download]' } };
    var tag = document.createElement('script');
    tag.type = 'speculationrules';
    tag.textContent = JSON.stringify({
      prerender: [{ where: { and: [page, { not: heavy }, plain] }, eagerness: 'moderate' }],
      prefetch: [{ where: { and: [heavy, plain] }, eagerness: 'conservative' }]
    });
    document.head.appendChild(tag);
  }

  if (!light && !rules) {
    var asked = {};
    var timer = 0;
    var fetchAhead = function (a) {
      var url = a.origin + a.pathname;
      if (asked[url]) return;
      asked[url] = true;
      var link = document.createElement('link');
      if (link.relList && link.relList.supports && link.relList.supports('prefetch')) {
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
      } else {
        fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.blob(); }).catch(function () {});
      }
    };
    var linkOf = function (event) {
      var a = event.target && event.target.closest ? event.target.closest('a[href]') : null;
      if (!a || a.origin !== location.origin || a.target || a.hasAttribute('download')) return null;
      if (a.pathname === location.pathname || a.pathname.slice(-1) !== '/') return null;
      return a;
    };
    var isHeavy = function (a) {
      return HEAVY.some(function (p) { return a.pathname.indexOf(p) === 0; });
    };
    document.addEventListener('mouseover', function (event) {
      var a = linkOf(event);
      clearTimeout(timer);
      if (a && !isHeavy(a)) timer = setTimeout(fetchAhead, 100, a);
    }, { passive: true });
    ['mousedown', 'touchstart'].forEach(function (name) {
      document.addEventListener(name, function (event) {
        var a = linkOf(event);
        if (a) fetchAhead(a);
      }, { passive: true });
    });
  }

  if (document.prerendering) {
    var hold = document.createElement('style');
    hold.textContent = '*,*::before,*::after{animation-play-state:paused!important}';
    document.head.appendChild(hold);
    document.addEventListener('prerenderingchange', function () {
      hold.remove();
      var L = window.L52;
      if (!L) return;
      ['theme', 'text', 'notes', 'contrast'].forEach(function (k) { L.prefs[k] = L.get(k, L.prefs[k]); });
      L.apply();
    }, { once: true });
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
