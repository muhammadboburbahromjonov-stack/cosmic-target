// ===========================================================
// ANALITIKA — Meta Pixel (Instagram / Facebook reklama uchun)
// -----------------------------------------------------------
// Faollashtirish: Meta Events Manager'dan Pixel ID'ni oling va
// pastdagi META_PIXEL_ID'ga yozing (masalan: '123456789012345').
// ID bo'sh turguncha hech qanday tashqi skript yuklanmaydi.
//
// Nima kuzatiladi:
//   PageView — sahifa ochilganda
//   Contact  — Telegram tugmasi / havolasi bosilganda
//   Lead     — forma to'ldirilib yuborilganda
// ===========================================================
(function () {
  var META_PIXEL_ID = '';

  var enabled = /^\d{10,20}$/.test(META_PIXEL_ID);

  if (enabled) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function track(event, params) {
    if (enabled && window.fbq) window.fbq('track', event, params || {});
  }

  // Forma yuborilganda chaqiriladi (script.js / targetolog.js)
  window.trackLead = function (source) {
    track('Lead', { content_name: source || 'form' });
  };

  // Har qanday Telegram havolasi bosilishi — "Contact"
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="t.me/"]');
    if (!a) return;
    track('Contact', { content_name: a.dataset.track || a.textContent.trim().slice(0, 40) });
  }, true);
})();
