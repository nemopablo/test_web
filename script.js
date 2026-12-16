(function () {
  // The technical *.pages.dev address serves the same site: send visitors to the real domain.
  if (location.hostname.slice(-10) === '.pages.dev') {
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      location.replace(new URL(location.pathname + location.hash, canonical.href).href);
      return;
    }
  }

  // Phone menu: the button in the header opens and closes the navigation.
  var header = document.querySelector('.site-header');
  var menuButton = document.querySelector('.menu-toggle');
  if (header && menuButton) {
    var setMenu = function (open) {
      header.classList.toggle('menu-open', open);
      document.body.classList.toggle('menu-is-open', open);
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuButton.addEventListener('click', function () { setMenu(!header.classList.contains('menu-open')); });
    header.querySelectorAll('.nav a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', function (e) { if (!header.contains(e.target)) setMenu(false); });
  }

  // ---- Tracking settings: fill these in before launching ads ----
  var GA_ID = '';                 // Google Analytics 4, e.g. 'G-XXXXXXXXXX'
  var ADS_ID = 'AW-18540395911';              // Google Ads, e.g. 'AW-123456789'
  var ADS_CALL_LABEL = 'XYkgCLnmm60dEIf734hF';      // Google Ads conversion label for phone clicks
  var ADS_WHATSAPP_LABEL = 'fZsECLzmm60dEIf734hF';  // Google Ads conversion label for WhatsApp clicks
  var PLERDY_SITE_HASH = '977eee0f7938aacfa0dfdb35f9817e6b'; // Plerdy click maps and visit recordings
  var PLERDY_SUID = 83956;
  // ---------------------------------------------------------------

  var CONSENT_KEY = 'cookieConsent';
  var trackingConfigured = !!(GA_ID || ADS_ID);

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Areas: on phones show the main towns first, with a button for the rest.
  document.querySelectorAll('.areas[data-collapse]').forEach(function (list) {
    var total = list.children.length;
    var show = parseInt(list.getAttribute('data-collapse'), 10) || 8;
    if (total <= show) return;
    list.classList.add('is-collapsed');
    var more = total - show;
    var item = document.createElement('li');
    item.className = 'areas-more';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'areas-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Show all ' + total + ' areas');
    btn.textContent = '+' + more + ' more';
    btn.addEventListener('click', function () {
      var open = !list.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Show fewer areas' : 'Show all ' + total + ' areas');
      btn.textContent = open ? 'Show fewer' : '+' + more + ' more';
    });
    item.appendChild(btn);
    list.appendChild(item);
  });

  // Sliders (reviews, recent jobs): arrows move one card, dots show where you are.
  document.querySelectorAll('[data-slider]').forEach(function (box) {
    var track = box.querySelector('[data-slider-track]');
    var dotsBox = box.nextElementSibling && box.nextElementSibling.hasAttribute('data-slider-dots') ? box.nextElementSibling : null;
    if (!track || !dotsBox) return;
    var slides = track.children;
    var prev = box.querySelector('.slider-prev');
    var next = box.querySelector('.slider-next');
    var autoHeight = box.hasAttribute('data-autoheight');
    var dots = [];
    var target = null; // where a click is still scrolling to, so quick double clicks add up
    var settle;
    var step = function () {
      return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    };
    var lastIndex = function () {
      return Math.max(0, slides.length - Math.round(track.clientWidth / step()));
    };
    var current = function () { return Math.min(lastIndex(), Math.round(track.scrollLeft / step())); };
    var goTo = function (i) {
      i = Math.max(0, Math.min(lastIndex(), i));
      target = i;
      update();
      track.scrollTo({ left: i * step(), behavior: 'smooth' });
      // If smooth scrolling is cut short or unsupported, finish the move without animation.
      clearTimeout(settle);
      settle = setTimeout(function () {
        if (target === null) return;
        if (Math.abs(track.scrollLeft - target * step()) > 2) track.scrollTo({ left: target * step() });
        target = null;
        update();
      }, 700);
    };

    var buildDots = function () {
      dotsBox.innerHTML = '';
      dots = [];
      for (var i = 0; i <= lastIndex(); i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Go to ' + (i + 1));
        dot.addEventListener('click', goTo.bind(null, i));
        dotsBox.appendChild(dot);
        dots.push(dot);
      }
      dotsBox.hidden = dots.length < 2;
    };
    var position = function () { return target !== null ? target : current(); };
    var update = function () {
      var i = position();
      dots.forEach(function (dot, n) { dot.classList.toggle('active', n === i); });
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i >= lastIndex();
      // On phones the reviews box follows the height of the review on screen, so short reviews leave no gap.
      if (autoHeight) track.style.height = window.innerWidth <= 800 && slides[i] ? Math.ceil(slides[i].getBoundingClientRect().height) + 'px' : '';
    };

    if (prev) prev.addEventListener('click', function () { goTo(position() - 1); });
    if (next) next.addEventListener('click', function () { goTo(position() + 1); });
    track.addEventListener('scroll', function () {
      if (target !== null && Math.abs(track.scrollLeft - target * step()) < 2) target = null;
      update();
    }, { passive: true });
    window.addEventListener('resize', function () { buildDots(); update(); });
    buildDots();
    update();
  });

  // Our own click counter: works without consent because it sets no cookies,
  // stores nothing in the browser and sends nothing that identifies the visitor.
  // VISIT_ID is random per page load, only so taps from one visit can be grouped.
  var VISIT_ID = Math.random().toString(36).slice(2, 8);
  // Short one-way code of the ad click id, so taps from the same ad click can be grouped.
  function shortHash(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return h.toString(36).slice(0, 6);
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href]') : null;
    if (!link || !navigator.sendBeacon) return;
    var href = link.getAttribute('href');
    var type = href.indexOf('tel:') === 0 ? 'call' : href.indexOf('wa.me') !== -1 ? 'whatsapp' : '';
    if (!type) return;

    var params = new URLSearchParams(location.search);
    var referrerHost = '';
    try { referrerHost = document.referrer ? new URL(document.referrer).hostname : ''; } catch (err) {}
    var source = params.has('gclid') || params.has('gbraid') || params.has('wbraid') ? 'ads'
      : !referrerHost ? 'direct'
      : referrerHost === location.hostname ? 'site'
      : /(^|\.)google\./.test(referrerHost) ? 'google'
      : 'other';

    var adId = params.get('gclid') || params.get('gbraid') || params.get('wbraid') || '';
    navigator.sendBeacon('/api/click', JSON.stringify({
      type: type,
      visit: VISIT_ID,
      adclick: adId ? shortHash(adId) : '',
      source: source,
      device: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
      page: location.pathname
    }));
  });

  var notice = document.getElementById('cookie-notice');
  var accept = document.getElementById('cookie-accept');
  var reject = document.getElementById('cookie-reject');
  var settingsLinks = document.querySelectorAll('a[href$="#cookie-settings"]');

  // Until tracking IDs are set there is nothing to consent to, so the
  // banner and the "Cookie settings" link stay hidden.
  if (!trackingConfigured) {
    settingsLinks.forEach(function (link) { link.hidden = true; });
    return;
  }

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // Nothing from Google is loaded until the visitor accepts.
  var trackingLoaded = false;
  function loadTracking() {
    if (trackingLoaded) return;
    trackingLoaded = true;

    gtag('consent', 'default', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
    gtag('js', new Date());
    if (GA_ID) gtag('config', GA_ID);
    if (ADS_ID) gtag('config', ADS_ID);

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID || ADS_ID);
    document.head.appendChild(s);

    // Plerdy (click maps, scrolling, visit recordings): same code Plerdy gives, loaded only after consent.
    if (PLERDY_SITE_HASH && !window.__plerdyCode) {
      window.__plerdyCode = 1;
      window._protocol = location.protocol === 'https:' ? 'https://' : 'http://';
      window._site_hash_code = PLERDY_SITE_HASH;
      window._suid = PLERDY_SUID;
      var p = document.createElement('script');
      p.async = true;
      p.setAttribute('data-plerdy_code', '1');
      p.referrerPolicy = 'strict-origin-when-cross-origin';
      p.src = 'https://a.plerdy.com/public/js/click/main.js?v=' + Math.random();
      document.head.appendChild(p);
    }
  }

  function clearTrackingCookies() {
    var host = location.hostname;
    var domains = [host, '.' + host, '.' + host.split('.').slice(-2).join('.'), '.' + host.split('.').slice(-3).join('.')];
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^(_ga|_gcl|_gid|_gat)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + d;
      });
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    });
  }

  // Local storage items set by Google Ads and Plerdy (our own cookieConsent item stays).
  function clearTrackingStorage() {
    try {
      Object.keys(localStorage).forEach(function (key) {
        if (/plerdy|^_suid|^_site_hash_code|^id_page|^_gcl_/.test(key)) localStorage.removeItem(key);
      });
    } catch (e) {}
  }

  // Count taps on the call and WhatsApp buttons (only after consent).
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href]') : null;
    if (!link || !trackingLoaded) return;
    var href = link.getAttribute('href');
    if (href.indexOf('tel:') === 0) {
      gtag('event', 'click_call');
      if (ADS_ID && ADS_CALL_LABEL) gtag('event', 'conversion', { send_to: ADS_ID + '/' + ADS_CALL_LABEL });
    } else if (href.indexOf('wa.me') !== -1) {
      gtag('event', 'click_whatsapp');
      if (ADS_ID && ADS_WHATSAPP_LABEL) gtag('event', 'conversion', { send_to: ADS_ID + '/' + ADS_WHATSAPP_LABEL });
    }
  });

  // Consent banner
  if (getConsent() === 'granted') loadTracking();
  if (!notice || !accept || !reject) return;

  // While the notice is open the page gets extra room at the bottom, so it never hides the end of the page.
  function padForNotice() {
    document.documentElement.style.setProperty('--notice-h', notice.hidden ? '0px' : (notice.offsetHeight + 16) + 'px');
  }
  if ('MutationObserver' in window) new MutationObserver(padForNotice).observe(notice, { attributes: true, attributeFilter: ['hidden'] });
  window.addEventListener('resize', padForNotice);

  if (!getConsent() || location.hash === '#cookie-settings') notice.hidden = false;
  padForNotice();

  accept.addEventListener('click', function () {
    setConsent('granted');
    notice.hidden = true;
    loadTracking();
  });

  reject.addEventListener('click', function () {
    var wasGranted = getConsent() === 'granted';
    setConsent('denied');
    notice.hidden = true;
    if (wasGranted) {
      clearTrackingCookies();
      clearTrackingStorage();
      location.reload();
    }
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href$="#cookie-settings"]') : null;
    if (!link) return;
    e.preventDefault();
    notice.hidden = false;
  });
})();

// Phones: show the sticky Call/WhatsApp bar only after the key tag's call block scrolls off screen
(function () {
  var root = document.documentElement;
  var call = document.querySelector('.th-call');
  if (!call) return;
  if (!('IntersectionObserver' in window)) { root.classList.add('bar-on'); return; }
  new IntersectionObserver(function (entries) {
    root.classList.toggle('bar-on', !entries[0].isIntersecting);
  }).observe(call);
})();
