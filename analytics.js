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

  // ---------------------------------------------------------
  // REKLAMA MANBAI — qaysi reklama mijoz olib kelganini bilish
  // Reklama havolasiga UTM qo'shing, masalan:
  //   https://targetbot.uz/?utm_source=instagram&utm_campaign=klinika
  // Shunda Telegram'ga kelgan xabar oxirida "Manba: instagram · klinika"
  // yozuvi bo'ladi. Instagram reklamasidan kelganlar (fbclid) UTM'siz
  // ham "Instagram/Facebook reklama" deb belgilanadi.
  // ---------------------------------------------------------
  var SOURCE_KEY = 'mb_source';
  function readSource() {
    var q = new URLSearchParams(location.search);
    var parts = ['utm_source', 'utm_campaign', 'utm_content']
      .map(function (k) { return (q.get(k) || '').trim().slice(0, 40); })
      .filter(Boolean);
    if (parts.length) return parts.join(' · ');
    if (q.get('fbclid')) return 'Instagram/Facebook reklama';
    return '';
  }
  var source = readSource();
  try {
    if (source) sessionStorage.setItem(SOURCE_KEY, source);
    else source = sessionStorage.getItem(SOURCE_KEY) || '';
  } catch (e) { /* storage bloklangan — faqat URL'dagi qiymat ishlatiladi */ }

  // Telegram xabariga manba qo'shish (forma va tugmalar uchun)
  window.withSource = function (text) {
    return source ? text + '\n\n(Manba: ' + source + ')' : text;
  };

  // Har qanday Telegram havolasi bosilishi — "Contact" + xabarga manba
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="t.me/"]');
    if (!a) return;
    track('Contact', { content_name: a.dataset.track || a.textContent.trim().slice(0, 40) });
    if (!source) return;
    try {
      var u = new URL(a.href);
      var text = u.searchParams.get('text') || 'Salom!';
      if (text.indexOf('(Manba:') === -1) {
        // encodeURIComponent: bo'sh joy "%20" bo'ladi ("+" emas — Telegram uni plyus deb ko'rsatadi)
        a.href = u.origin + u.pathname + '?text=' + encodeURIComponent(window.withSource(text));
      }
    } catch (err) { /* noto'g'ri havola — o'zgartirmaymiz */ }
  }, true);
})();
