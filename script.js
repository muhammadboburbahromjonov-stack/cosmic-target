// ===========================================================
// SOZLAMALAR
// ===========================================================
const TELEGRAM_URL = 'https://t.me/pila2837';

// Forma ma'lumotlari Telegram'da tayyor xabar bo'lib ochiladi.
// (Serverga yuborish yo'q — /api/lead repoda mavjud emas edi va
//  Instagram ichidagi brauzer kechiktirilgan window.open'ni bloklaydi.)


// Telegram fallback uchun matn
function formatTelegramText(d) {
  return [
    'Salom! Saytdan yozyapman (targetbot.uz)',
    '',
    '👤 Ism: ' + (d.name || '—'),
    '📱 Tel: ' + (d.phone || '—'),
    '💼 Biznes: ' + (d.business || '—'),
    '📷 Instagram: ' + (d.social || '—'),
    '🛠 Kerak: ' + (d.service || '—'),
    '📝 Izoh: ' + (d.note || '—')
  ].join('\n');
}


// ===========================================================
// OVERLAY
// ===========================================================
function showOverlay(state) {
  const overlay = document.getElementById('loaderOverlay');
  if (!overlay) return;
  document.getElementById('stateLoading').classList.remove('active');
  document.getElementById('stateSuccess').classList.remove('active');
  const target = document.getElementById('state' + state);
  if (target) target.classList.add('active');
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
}
function hideOverlay() {
  const overlay = document.getElementById('loaderOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
}


// ===========================================================
// FORMA — validatsiya va yuborish
// ===========================================================
const leadForm = document.getElementById('leadForm');
if (leadForm) {
  const phoneInput = document.getElementById('leadPhone');

  // Telefon maskasi
  phoneInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/[^\d+]/g, '');
    if (v && !v.startsWith('+')) v = '+' + v;
    if (v === '+') v = '+998 ';
    e.target.value = v;
  });

  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name  = document.getElementById('leadName');
    const phone = document.getElementById('leadPhone');
    const biz   = document.getElementById('leadBiz');
    const social = document.getElementById('leadSocial');
    const note  = document.getElementById('leadNote');

    [name, phone, biz].forEach(el => el.closest('.field').classList.remove('error'));

    let hasError = false;
    if (!name.value.trim() || name.value.trim().length < 2) {
      name.closest('.field').classList.add('error'); hasError = true;
    }
    const digits = phone.value.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      phone.closest('.field').classList.add('error'); hasError = true;
    }
    if (!biz.value.trim() || biz.value.trim().length < 2) {
      biz.closest('.field').classList.add('error'); hasError = true;
    }
    if (hasError) {
      const first = leadForm.querySelector('.field.error input');
      if (first) first.focus();
      return;
    }

    const serviceEl = leadForm.querySelector('input[name="service"]:checked');
    const service = serviceEl ? serviceEl.value : "Ko'rsatilmagan";

    const leadData = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      business: biz.value.trim(),
      social: social.value.trim(),
      service: service,
      note: note.value.trim()
    };

    // Shu bosishning o'zida Telegram'ga o'tamiz — popup bloklanmaydi,
    // Instagram ichidagi brauzerda ham Telegram ilovasi ochiladi.
    if (window.trackLead) window.trackLead('sayt-form');
    const tgUrl = TELEGRAM_URL + '?text=' + encodeURIComponent(window.withSource ? window.withSource(formatTelegramText(leadData)) : formatTelegramText(leadData));
    showOverlay('Loading');
    window.location.href = tgUrl;
    setTimeout(() => showOverlay('Success'), 1200);
    setTimeout(() => { hideOverlay(); leadForm.reset(); }, 6000);
  });

  // Yozayotganda xatoni olib tashlash
  leadForm.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => el.closest('.field').classList.remove('error'));
  });
}


// ===========================================================
// NAVBAR — scroll holati
// ===========================================================
const nav = document.getElementById('nav');
let navTicking = false;
window.addEventListener('scroll', () => {
  if (!navTicking) {
    requestAnimationFrame(() => {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
      navTicking = false;
    });
    navTicking = true;
  }
}, { passive: true });


// ===========================================================
// MOBIL MENYU
// ===========================================================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (menuToggle && mobileMenu) {
  function toggleMenu(open) {
    const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
  }
  menuToggle.addEventListener('click', () => toggleMenu());
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) toggleMenu(false);
  });
}


// ===========================================================
// SMOOTH SCROLL
// ===========================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || !href) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ===========================================================
// REVEAL — nozik fade
// ===========================================================
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement?.children || []);
        const delay = Math.min(siblings.indexOf(entry.target) * 70, 350);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => observer.observe(el));
}


// ===========================================================
// COUNT-UP — raqamlar 0'dan sanab o'sadi (premium effekt)
// ===========================================================
(function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (n) => n.toLocaleString('ru-RU'); // bo'sh joy ajratuvchi: 124 000

  function animate(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const dur = 1500;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out — tez boshlanib sekinlashadi
      el.textContent = fmt(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (reduced) {
        el.textContent = fmt(parseInt(el.dataset.count, 10) || 0) + (el.dataset.suffix || '');
      } else {
        // Funnel raqamlari — barlar o'sishi bilan sinxron (1.3s kechikish)
        const delay = el.classList.contains('fs-num') ? 1300 : 0;
        setTimeout(() => animate(el), delay);
      }
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  els.forEach(el => obs.observe(el));
})();


// ===========================================================
// REKLAMA ↔ SAHIFA MOSLIGI
// Reklama havolasida soha bo'lsa (masalan ?soha=klinika yoki
// ?utm_campaign=klinika), sarlavha "Klinikangiz uchun..." bo'lib
// qotadi, namunada o'sha sohaning sayti ochiq turadi va Telegram
// xabari ham shu sohaga moslanadi.
// ===========================================================
const NICHES = {
  dokon:      { word: "Do'koningiz",       biz: "Kiyim do'koni",       keys: ["dokon", "do'kon", 'magazin', 'shop', 'kiyim', 'savdo', 'butik'] },
  klinika:    { word: 'Klinikangiz',       biz: 'Stomatologiya',       keys: ['klinika', 'stomat', 'tish', 'medits', 'shifokor', 'sanator', 'clinic'] },
  talim:      { word: "O'quv markazingiz", biz: "O'quv markazi",       keys: ['talim', "ta'lim", 'oquv', "o'quv", 'kurs', 'maktab', 'markaz'] },
  salon:      { word: 'Saloningiz',        biz: "Go'zallik saloni",    keys: ['salon', 'gozallik', "go'zallik", 'beauty', 'barber', 'manikyur'] },
  kafe:       { word: 'Kafengiz',          biz: 'Kafe',                keys: ['kafe', 'cafe', 'restoran', 'fastfood', 'oshxona'] },
  avto:       { word: 'Avtosaloningiz',    biz: 'Avtosalon',           keys: ['avto', 'auto', 'moto', 'mashina', 'car'] },
  qurilish:   { word: 'Biznesingiz',       biz: "Ta'mirlash xizmati",  keys: ['qurilish', 'tamir', "ta'mir", 'remont', 'stroy'] },
  mehmonxona: { word: 'Mehmonxonangiz',    biz: 'Dam olish maskani',   keys: ['mehmonxona', 'hotel', 'otel', 'dacha', 'turizm'] },
  fitnes:     { word: 'Sport zalingiz',    biz: 'Sport zal',           keys: ['fitnes', 'fitness', 'sport', 'gym', 'zal'] },
  uyjoy:      { word: 'Agentligingiz',     biz: 'Uy-joy agentligi',    keys: ['uyjoy', 'uy-joy', 'kvartira', 'rieltor', 'nedvij'] },
  xizmat:     { word: 'Kompaniyangiz',     biz: 'Yuridik firma',       keys: ['xizmat', 'yurist', 'kompaniya', 'firma', 'service'] },
  ishlab:     { word: 'Korxonangiz',       biz: 'Ishlab chiqarish',    keys: ['ishlab', 'zavod', 'fabrika', 'optom', 'factory'] }
};
const AD_NICHE = (function detectNiche() {
  try {
    const q = new URLSearchParams(location.search);
    const raw = ['soha', 'utm_campaign', 'utm_content', 'utm_term']
      .map((k) => (q.get(k) || '').toLowerCase()).join(' ');
    if (!raw.trim()) return null;
    if (NICHES[raw.trim()]) return raw.trim();
    for (const k of Object.keys(NICHES)) {
      if (NICHES[k].keys.some((w) => raw.includes(w))) return k;
    }
  } catch (e) { /* URLSearchParams yo'q — oddiy rejim */ }
  return null;
})();

// Soha ma'lum bo'lsa — barcha "narxini bilish" tugmalari xabarini moslaymiz
if (AD_NICHE) {
  const msg = 'Salom! ' + NICHES[AD_NICHE].biz + ' uchun sayt narxini bilmoqchi edim';
  document.querySelectorAll('a[href*="t.me/pila2837?text=Salom!%20Sayt%20narxini"]').forEach((a) => {
    a.href = 'https://t.me/pila2837?text=' + encodeURIComponent(msg);
  });
}


// ===========================================================
// HERO — almashinuvchi so'z ("Do'koningiz uchun...")
// ===========================================================
(function initRotator() {
  const el = document.getElementById('rotWord');
  if (!el) return;
  // Reklamadan aniq soha bilan kelgan — so'z o'sha sohada qotadi
  if (AD_NICHE) { el.textContent = NICHES[AD_NICHE].word; return; }
  const words = ["Do'koningiz", 'Klinikangiz', "O'quv markazingiz", 'Saloningiz', 'Kafengiz', 'Biznesingiz'];
  let i = 0;
  setInterval(() => {
    el.classList.add('out');
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      // yangi so'z pastdan kiradi (eski so'z tepaga chiqib ketgan)
      el.classList.remove('out');
      el.classList.add('enter');
      void el.offsetWidth;
      requestAnimationFrame(() => el.classList.remove('enter'));
    }, 420);
  }, 2400);
})();


// ===========================================================
// HERO — telefonda saytlar almashinib turadi
// ===========================================================
(function initPhoneSlider() {
  const shots = document.querySelectorAll('.hero-phone .ps');
  const label = document.getElementById('phoneLabel');
  if (shots.length < 2) return;
  const names = ['Sanatoriya', 'Moto salon', 'Dorisoat ilovasi', 'Targetolog'];
  let i = 0;
  setInterval(() => {
    shots[i].classList.remove('active');
    i = (i + 1) % shots.length;
    shots[i].classList.add('active');
    if (label) label.textContent = names[i] || '';
  }, 3000);
})();


// ===========================================================
// DEMO — biznesingizni yozing, SOHANGIZGA MOS saytingiz namunasi chiqadi
// Har bir soha o'z tuzilmasiga ega (o'sha sohadagi kuchli saytlar uslubida):
// do'kon — katalog+savat, klinika — onlayn yozilish, kafe — menyu+yetkazish va h.k.
// ===========================================================
(function initDemo() {
  const input = document.getElementById('demoBiz');
  const mock = document.getElementById('mock');
  if (!input || !mock) return;

  const cta = document.getElementById('demoCta');
  const chips = document.querySelectorAll('.demo-chips button');
  const hint = document.getElementById('demoHint');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tg = '<div class="mk-tg">✈ Telegram orqali yozish</div>';

  // ---------- Har bir soha: kalit so'zlar + o'z dizayni ----------
  const L = {
    dokon: {
      label: "Onlayn do'kon", keys: ["do'kon", 'dokon', 'magazin', 'sotaman', 'sotuv', 'sotish', 'asal', 'kiyim', 'savdo', 'oyoq', 'poyabzal', 'sumka', 'butik', 'market', 'parfyum', 'atir', 'kosmetika', 'gilam', 'onlayn', 'shop', 'optom', 'ulgurji', 'aksessuar', 'soat', 'telefon', 'texnika', 'maishiy', 'oyinchoq', "o'yinchoq", 'mato', 'libos', 'ko\'ylak', 'hijob', 'bolalar kiyim'],
      def: "Sizning do'koningiz",
      html: (n) => `
        <div class="mk mk-shop">
          <div class="mk-bar"><span class="mk-burger">☰</span><b class="mk-brand">${n}</b><span class="mk-cart">🛒<i>2</i></span></div>
          <div class="sh-search">🔍 Mahsulot qidirish...</div>
          <div class="sh-hero"><div><small>YANGI KOLLEKSIYA</small><h5>Qishki<br>chegirmalar<br><em>−30%</em></h5><span>Xarid qilish →</span></div><div class="sh-hero-art">🧥</div></div>
          <div class="sh-cats"><span class="on">Hammasi</span><span>Ayollar</span><span>Erkaklar</span><span>Bolalar</span></div>
          <div class="sh-grid">
            ${[['🧥', 'Palto', '459 000', '650 000'], ['👟', 'Krossovka', '289 000', ''], ['👜', 'Sumka', '199 000', '249 000'], ['👗', "Ko'ylak", '239 000', '']].map(([i, t, p, o]) => `
              <div class="sh-card"><div class="sh-img">${i}<span class="sh-heart">♡</span>${o ? '<span class="sh-sale">−30%</span>' : ''}</div>
              <b>${t}</b><div class="sh-price">${p} so'm ${o ? `<s>${o}</s>` : ''}</div><span class="sh-add">Savatga</span></div>`).join('')}
          </div>
          <div class="sh-trust"><span>🚚 Yetkazib berish</span><span>↩ Qaytarish 14 kun</span></div>
          ${tg}
        </div>`
    },
    klinika: {
      label: 'Klinika', keys: ['klinika', 'stomat', 'tish', 'shifokor', 'doktor', 'vrach', 'sanator', 'medits', 'tibbiy', 'kasalxona', 'laborator', 'diagnost', 'lor', 'ginekolog', 'pediatr', 'nevrolog', 'kardiolog', 'uzi', 'mrt', 'reabilit', 'massaj', 'fizioterap'],
      def: 'Sizning klinikangiz',
      html: (n) => `
        <div class="mk mk-clinic">
          <div class="mk-bar"><span class="cl-logo">✚</span><b class="mk-brand">${n}</b><span class="cl-phone">📞</span></div>
          <div class="cl-hero"><span class="cl-lic">✓ Litsenziyalangan</span><h5>Sog'lig'ingiz — tajribali shifokorlar qo'lida</h5><p>Onlayn yoziling — navbatsiz qabul</p></div>
          <div class="cl-book">
            <b>Qabulga yozilish</b>
            <div class="cl-sel">🦷 Stomatolog <span>▾</span></div>
            <div class="cl-days">${['Du 2', 'Se 3', 'Cho 4', 'Pa 5'].map((d, i) => `<span class="${i === 1 ? 'on' : ''}">${d}</span>`).join('')}</div>
            <div class="cl-times">${['09:00', '10:30', '14:00', '16:30'].map((t, i) => `<span class="${i === 2 ? 'on' : ''}">${t}</span>`).join('')}</div>
            <div class="cl-btn">Yozilish</div>
          </div>
          <div class="mk-sec">Shifokorlar</div>
          ${[['👨‍⚕️', 'Dr. Aliyev', 'Stomatolog · 12 yil'], ['👩‍⚕️', 'Dr. Karimova', 'Terapevt · 9 yil']].map(([a, d, s]) => `
            <div class="cl-doc"><span class="cl-ava">${a}</span><div><b>${d}</b><small>${s}</small><em>★★★★★</em></div></div>`).join('')}
          <div class="mk-sec">Narxlar</div>
          <div class="cl-prices"><div><span>Konsultatsiya</span><b>100 000</b></div><div><span>Tish tozalash</span><b>250 000</b></div><div><span>Plomba</span><b>300 000</b></div></div>
          ${tg}
        </div>`
    },
    talim: {
      label: "O'quv markaz", keys: ["o'quv", 'oquv', "ta'lim markaz", 'kurs', 'maktab', 'ingliz', 'til ', 'tili', 'repetitor', 'akademiya', "ta'lim", 'talim', 'dasturlash', 'matematika', "bog'cha", 'bogcha', 'ielts', 'abituriyent', 'trening', 'it '],
      def: "Sizning o'quv markazingiz",
      html: (n) => `
        <div class="mk mk-edu">
          <div class="mk-bar"><span class="ed-logo">🎓</span><b class="mk-brand">${n}</b><span class="mk-burger">☰</span></div>
          <div class="ed-hero"><span class="ed-tag">🔥 Yangi guruhlar ochildi</span><h5>Farzandingiz uchun <em>natijali</em> ta'lim</h5>
            <div class="ed-stats"><div><b>1200+</b><small>o'quvchi</small></div><div><b>95%</b><small>natija</small></div><div><b>8</b><small>yil</small></div></div>
            <span class="ed-btn">Bepul sinov darsiga yozilish</span></div>
          <div class="mk-sec">Kurslar</div>
          ${[['🇬🇧', 'Ingliz tili · IELTS', '6 oy', '450 000'], ['💻', 'Dasturlash', '8 oy', '600 000'], ['➗', 'Matematika', '4 oy', '400 000']].map(([i, t, d, p]) => `
            <div class="ed-course"><span class="ed-ic">${i}</span><div><b>${t}</b><small>⏱ ${d} · haftada 3 kun</small></div><em>${p}<small>/oy</small></em></div>`).join('')}
          <div class="ed-teacher"><span>👩‍🏫</span><div><b>Ustozlarimiz</b><small>IELTS 8.0 · 5+ yil tajriba</small></div></div>
          ${tg}
        </div>`
    },
    salon: {
      label: "Go'zallik saloni", keys: ['salon', "go'zallik", 'gozallik', 'sartarosh', 'barber', 'manikyur', 'pedikyur', 'spa', 'kosmetolog', 'soch', 'makiyaj', 'nail', 'qosh', 'kiprik', 'brow', 'lash', 'epilyats', 'stilist', 'kelinlar'],
      def: 'Sizning saloningiz',
      html: (n) => `
        <div class="mk mk-salon">
          <div class="mk-bar"><span class="mk-burger">☰</span><b class="mk-brand sl-brand">${n}</b><span>♡</span></div>
          <div class="sl-hero"><div class="sl-art">💐</div><h5>Go'zalligingiz —<br><em>bizning san'atimiz</em></h5><span class="sl-btn">Onlayn yozilish</span></div>
          <div class="mk-sec sl-sec">Xizmatlar</div>
          ${[['Soch turmagi', '60 daq', '120 000'], ['Manikyur + gel', '90 daq', '90 000'], ['Kelin makiyaji', '120 daq', '400 000']].map(([t, d, p]) => `
            <div class="sl-srv"><div><b>${t}</b><small>${d}</small></div><em>${p}</em><span>+</span></div>`).join('')}
          <div class="mk-sec sl-sec">Ustalar</div>
          <div class="sl-masters">${[['👩🏻', 'Madina'], ['👩🏼', 'Sevara'], ['👩🏽', 'Nilufar']].map(([a, m]) => `<div><span>${a}</span><b>${m}</b><small>★ 5.0</small></div>`).join('')}</div>
          <div class="sl-slots"><b>Bugun bo'sh:</b>${['11:00', '13:30', '17:00'].map((t) => `<span>${t}</span>`).join('')}</div>
          ${tg}
        </div>`
    },
    kafe: {
      label: 'Kafe / restoran', keys: ['kafe', 'cafe', 'restoran', 'oshxona', 'fastfood', 'fast food', 'pitsa', 'pizza', 'burger', 'tort', 'shirinlik', 'qandolat', 'choyxona', 'lavash', 'shashlik', 'somsa', 'yetkazib', 'non ', 'nonvoy', 'kofe', 'coffee', 'sushi', 'milliy taom', 'catering', 'to\'yxona', 'toyxona'],
      def: 'Sizning kafengiz',
      html: (n) => `
        <div class="mk mk-food">
          <div class="mk-bar"><span class="fd-logo">🍔</span><b class="mk-brand">${n}</b><span class="mk-cart">🛍<i>3</i></span></div>
          <div class="fd-deliv">🛵 Yetkazib berish <b>30–40 daq</b> · ⭐ 4.9</div>
          <div class="fd-promo"><div><b>2-pitsa −50%</b><small>Faqat bugun</small></div><span>🍕</span></div>
          <div class="fd-tabs"><span class="on">🔥 Xit</span><span>Lavash</span><span>Burger</span><span>Ichimlik</span></div>
          ${[['🌯', 'Lavash klassik', 'Mol go\'shti, sabzavot, sous', '32 000'], ['🍔', 'Cheeseburger', 'Ikki qavat pishloq', '35 000'], ['🍕', 'Pitsa Pepperoni', '30 sm, pishloq', '79 000'], ['🥤', 'Limonad', '0.5 l', '15 000']].map(([i, t, d, p]) => `
            <div class="fd-item"><span class="fd-img">${i}</span><div><b>${t}</b><small>${d}</small><em>${p} so'm</em></div><span class="fd-add">+</span></div>`).join('')}
          <div class="fd-cart"><span>🛍 3 ta · 146 000 so'm</span><b>Buyurtma →</b></div>
        </div>`
    },
    avto: {
      label: 'Avtosalon', keys: ['avtosalon', 'avto salon', 'moto salon', 'motosalon', 'avto', 'mashina', 'moto', 'skuter', 'samokat', 'ehtiyot', 'zapchast', 'shina', 'disk', 'moyka', 'avtoservis', 'servis', 'ijara', 'rent', 'taksi', 'elektromobil', 'byd', 'chevrolet', 'tyuning'],
      def: 'Sizning avtosaloningiz',
      html: (n) => `
        <div class="mk mk-auto">
          <div class="mk-bar"><b class="mk-brand au-brand">${n}</b><span class="au-call">📞</span></div>
          <div class="au-hero"><small>2026 · YANGI</small><h5>Orzuingizdagi<br>mashina — bugun</h5><div class="au-car">🚙</div>
            <div class="au-btns"><span class="au-b1">Katalog</span><span class="au-b2">Test-drayv</span></div></div>
          <div class="au-filter"><span>Narx ▾</span><span>Yil ▾</span><span>Turi ▾</span></div>
          ${[['🚗', 'Sedan Comfort', '2025', '0 km', '$23 900'], ['🚙', 'SUV Premium', '2026', '0 km', '$34 500'], ['🏍', 'Mototsikl 650', '2024', '1 200 km', '$7 800']].map(([i, t, y, k, p]) => `
            <div class="au-card"><span class="au-img">${i}</span><div><b>${t}</b><div class="au-spec"><span>${y}</span><span>${k}</span><span>Avtomat</span></div><em>${p}</em></div></div>`).join('')}
          <div class="au-perks"><span>✓ Kredit / muddatli</span><span>✓ Trade-in</span><span>✓ Kafolat</span></div>
          ${tg}
        </div>`
    },
    qurilish: {
      label: "Qurilish / ta'mir", keys: ['qurilish', 'remont', "ta'mir", 'tamir', 'interyer', 'eshik', 'deraza', 'plitka', 'santexnik', 'elektrik', 'pardoz', 'potolok', 'shift', 'beton', 'g\'isht', 'gisht', 'qurilish mollari', 'stroy', 'loyiha', 'arxitekt', 'mebel', 'oshxona mebel', 'shkaf'],
      def: "Sizning ta'mirlash kompaniyangiz",
      html: (n) => `
        <div class="mk mk-build">
          <div class="mk-bar"><span class="bd-logo">🏗</span><b class="mk-brand">${n}</b><span class="mk-burger">☰</span></div>
          <div class="bd-hero"><h5>Uyingizni <em>kalit topshirish</em> darajasida ta'mirlaymiz</h5><span>✓ Shartnoma · ✓ 2 yil kafolat</span></div>
          <div class="bd-calc"><b>Narxni hisoblang</b>
            <div class="bd-row"><span>Maydon</span><em>65 m²</em></div><div class="bd-range"><i></i></div>
            <div class="bd-types"><span>Kosmetik</span><span class="on">Kapital</span><span>Dizayner</span></div>
            <div class="bd-res">≈ 58 500 000 so'm</div></div>
          <div class="mk-sec">Ishlarimiz: oldin / keyin</div>
          <div class="bd-ba"><div class="bd-before">Oldin<br>🧱</div><div class="bd-after">Keyin<br>🛋</div></div>
          <div class="bd-steps"><span>1 O'lchov</span><span>2 Smeta</span><span>3 Ish</span><span>4 Topshirish</span></div>
          ${tg}
        </div>`
    },
    mehmonxona: {
      label: 'Mehmonxona', keys: ['mehmonxona', 'hotel', 'otel', 'hostel', 'dacha', 'dam olish', 'turizm', 'tur ', 'sayohat', 'travel', 'umra', 'haj', 'ziyorat', 'bron', 'kottej', 'glamping', 'zona otdix'],
      def: 'Sizning mehmonxonangiz',
      html: (n) => `
        <div class="mk mk-hotel">
          <div class="mk-bar"><b class="mk-brand ht-brand">${n}</b><span>☰</span></div>
          <div class="ht-hero"><div class="ht-art">🏞</div><h5>Shahar shovqinidan<br>uzoqda dam oling</h5><small>★★★★★ · 4.9 (320 sharh)</small></div>
          <div class="ht-book"><div><small>Kirish</small><b>12 dek</b></div><div><small>Chiqish</small><b>15 dek</b></div><div><small>Mehmon</small><b>2</b></div><span>Tekshirish</span></div>
          <div class="mk-sec">Xonalar</div>
          ${[['🛏', 'Standart', '25 m² · 2 kishi', '450 000'], ['🛁', 'Lyuks', '40 m² · nonushta', '850 000']].map(([i, t, d, p]) => `
            <div class="ht-room"><span class="ht-img">${i}</span><div><b>${t}</b><small>${d}</small><em>${p} so'm<small>/kecha</small></em></div></div>`).join('')}
          <div class="ht-amen"><span>📶 Wi-Fi</span><span>🏊 Hovuz</span><span>🍳 Nonushta</span><span>🅿 Parking</span></div>
          ${tg}
        </div>`
    },
    fitnes: {
      label: 'Fitnes zal', keys: ['fitnes', 'fitness', 'sport', 'zal', 'gym', 'trener', 'yoga', 'boks', 'kurash', 'karate', 'suzish', 'basseyn', 'crossfit', 'pilates', 'raqs', 'dance', 'ozish'],
      def: 'Sizning sport zalingiz',
      html: (n) => `
        <div class="mk mk-fit">
          <div class="mk-bar"><b class="mk-brand ft-brand">${n}</b><span>☰</span></div>
          <div class="ft-hero"><h5>KUCHLI<br><em>BO'L.</em></h5><p>Birinchi mashg'ulot — tanishuv</p><span class="ft-btn">Abonement olish</span><div class="ft-art">🏋️</div></div>
          <div class="mk-sec ft-sec">Abonementlar</div>
          <div class="ft-plans">${[['1 oy', '350 000', ''], ['3 oy', '900 000', 'Ommabop'], ['12 oy', '3 000 000', '']].map(([t, p, b]) => `
            <div class="${b ? 'on' : ''}">${b ? `<i>${b}</i>` : ''}<b>${t}</b><em>${p}</em></div>`).join('')}</div>
          <div class="mk-sec ft-sec">Bugungi jadval</div>
          ${[['07:00', 'Crossfit', 'Jasur'], ['18:00', 'Boks', 'Akmal'], ['19:30', 'Yoga', 'Dilnoza']].map(([t, c, tr]) => `
            <div class="ft-row"><b>${t}</b><span>${c}</span><small>${tr}</small></div>`).join('')}
          ${tg}
        </div>`
    },
    uyjoy: {
      label: "Ko'chmas mulk", keys: ['uy-joy', 'uy joy', 'kvartira', 'rieltor', 'riyeltor', "ko'chmas", 'kochmas', 'novostroyka', 'yangi uy', 'quruvchi', 'zastroyshik', 'hovli', 'yer uchastka', 'ofis ijara', 'nedvijim'],
      def: 'Sizning agentligingiz',
      html: (n) => `
        <div class="mk mk-estate">
          <div class="mk-bar"><span class="es-logo">🏢</span><b class="mk-brand">${n}</b><span class="mk-burger">☰</span></div>
          <div class="es-search"><b>Uy qidirish</b><div class="es-tabs"><span class="on">Sotish</span><span>Ijara</span></div><div class="es-f"><span>Tuman ▾</span><span>Xona ▾</span><span>Narx ▾</span></div></div>
          ${[['🏙', '3 xonali, Yunusobod', '78 m² · 5/9 qavat', '$89 000'], ['🏡', 'Hovli, Qibray', '6 sotix · 4 xona', '$145 000'], ['🏢', '2 xonali, yangi uy', '54 m² · ipoteka', '$58 000']].map(([i, t, d, p]) => `
            <div class="es-card"><div class="es-img">${i}<span>♡</span></div><div class="es-body"><em>${p}</em><b>${t}</b><small>${d}</small></div></div>`).join('')}
          <div class="es-mort">🏦 Ipoteka kalkulyatori · oyiga ≈ 4,2 mln</div>
          ${tg}
        </div>`
    },
    xizmat: {
      label: 'Xizmat / kompaniya', keys: ['yurist', 'advokat', 'huquq', 'buxgalter', 'audit', 'soliq', 'notarius', 'konsalting', 'agentlik', 'marketing', 'reklama', 'smm', 'target', 'dizayn', 'foto', 'video', 'tadbir', 'event', 'logistika', 'yuk', 'kargo', 'tarjima', 'sug\'urta', 'kompaniya', 'firma', 'it kompaniya', 'hamshira', 'tozalash', 'klining'],
      def: 'Sizning kompaniyangiz',
      html: (n) => `
        <div class="mk mk-pro">
          <div class="mk-bar"><span class="pr-logo">◆</span><b class="mk-brand">${n}</b><span class="mk-burger">☰</span></div>
          <div class="pr-hero"><small>10 YILLIK TAJRIBA</small><h5>Muammongizni<br>biz hal qilamiz</h5><span class="pr-btn">Bepul konsultatsiya</span></div>
          <div class="pr-nums"><div><b>500+</b><small>mijoz</small></div><div><b>10</b><small>yil</small></div><div><b>24/7</b><small>aloqa</small></div></div>
          <div class="mk-sec">Xizmatlar</div>
          ${[['📑', 'Hujjatlar tayyorlash'], ['⚖', 'Maslahat va himoya'], ['📊', 'Hisobot va soliq']].map(([i, t]) => `
            <div class="pr-srv"><span>${i}</span><b>${t}</b><em>→</em></div>`).join('')}
          <div class="pr-quote">"Tez, aniq va ishonchli. Rahmat!"<small>— Mijozimiz fikri</small></div>
          ${tg}
        </div>`
    },
    ishlab: {
      label: 'Ishlab chiqarish / optom', keys: ['ishlab chiqarish', 'zavod', 'fabrika', 'sex', 'tsex', 'tikuv', 'qadoq', 'upakovka', 'mahsulot ishlab', 'eksport', 'import', 'distribyut', 'agro', 'ferma', 'issiqxona', 'parranda', 'chorva', 'meva', 'sabzavot', 'un ', 'yog\''],
      def: 'Sizning korxonangiz',
      html: (n) => `
        <div class="mk mk-factory">
          <div class="mk-bar"><span class="fc-logo">🏭</span><b class="mk-brand">${n}</b><span class="mk-burger">☰</span></div>
          <div class="fc-hero"><small>ISHLAB CHIQARUVCHIDAN</small><h5>Ulgurji narxlarda<br>to'g'ridan-to'g'ri</h5><span>Narxlar ro'yxatini olish</span></div>
          <div class="fc-badges"><span>✓ Sertifikat</span><span>✓ O'z ishlab chiqarish</span><span>✓ Eksport</span></div>
          <div class="mk-sec">Mahsulotlar</div>
          <div class="fc-grid">${[['📦', 'Mahsulot A', '500 kg dan'], ['🧴', 'Mahsulot B', '1000 dona dan'], ['🥫', 'Mahsulot C', '200 quti dan'], ['🧵', 'Mahsulot D', 'buyurtma asosida']].map(([i, t, m]) => `
            <div><span>${i}</span><b>${t}</b><small>${m}</small></div>`).join('')}</div>
          <div class="fc-form"><b>Ulgurji so'rov</b><span>Mahsulot · Hajm · Telefon</span><em>Yuborish</em></div>
          ${tg}
        </div>`
    }
  };
  const ORDER = Object.keys(L);

  function norm(t) { return ' ' + t.toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").replace(/\s+/g, ' ') + ' '; }
  function pick(text) {
    const t = norm(text);
    let best = null, bestLen = 0;
    for (const k of ORDER) {
      for (const w of L[k].keys) {
        if (t.includes(w) && w.length > bestLen) { best = k; bestLen = w.length; }
      }
    }
    return best;
  }
  function titleCase(s) { s = s.trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

  let lastKey = null, lastName = null, peekTimer;
  // Foydalanuvchi namunani o'zi aylantirsa — avtomatik ko'rsatishni to'xtatamiz
  function stopPeek() {
    clearTimeout(peekTimer);
    const inner = mock.firstElementChild;
    if (inner && inner.style.transform) { inner.style.transition = 'none'; inner.style.transform = ''; }
  }
  mock.addEventListener('wheel', stopPeek, { passive: true });
  mock.addEventListener('pointerdown', stopPeek, { passive: true });
  function render(text, forceKey) {
    const found = forceKey || pick(text);
    const key = found || (text.trim() ? 'xizmat' : 'dokon');
    const lay = L[key];
    const name = titleCase(text) || lay.def;
    if (key === lastKey && name === lastName) return;
    const changedLayout = key !== lastKey;
    mock.innerHTML = lay.html(esc(name));
    if (changedLayout) {
      mock.classList.remove('swap'); void mock.offsetWidth; mock.classList.add('swap');
      mock.scrollTop = 0;
      // Namunani qisqa "ko'rsatib o'tish": pastga va yana tepaga.
      // scrollTo o'rniga transform — GPU'da silliq, asosiy oqimni band qilmaydi.
      clearTimeout(peekTimer);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const touch = window.matchMedia('(hover: none), (max-width: 900px)').matches;
        const inner = mock.firstElementChild;
        peekTimer = setTimeout(() => {
          if (!inner) return;
          const full = Math.max(mock.scrollHeight, inner.scrollHeight);
          const room = full - mock.clientHeight; // haqiqatan yashirin qolgan qism
          const depth = Math.max(0, Math.round(touch ? room : Math.min(room, full * 0.35)));
          if (!depth) return;
          const dur = Math.min(2400, 900 + depth * 1.6);
          inner.style.transition = 'transform ' + dur + 'ms cubic-bezier(0.45, 0, 0.2, 1)';
          inner.style.transform = 'translate3d(0,' + (-depth) + 'px,0)';
          peekTimer = setTimeout(() => {
            inner.style.transform = 'translate3d(0,0,0)';
          }, dur + (touch ? 1400 : 700));
        }, 900);
      }
    }
    if (hint) {
      hint.textContent = text.trim()
        ? (found ? 'Soha: ' + lay.label + ' — shu sohaga mos dizayn' : "Sohangizni aniq topa olmadim — umumiy xizmat sayti ko'rsatildi. Masalan: \"kiyim do'koni\" deb yozing")
        : '';
    }
    lastKey = key; lastName = name;
    if (cta) {
      const msg = text.trim()
        ? 'Salom! Menga ham shunaqa sayt kerak. Biznesim: ' + text.trim()
        : 'Salom! Menga ham shunaqa sayt kerak';
      cta.href = 'https://t.me/pila2837?text=' + encodeURIComponent(msg);
    }
  }

  let timer;
  input.addEventListener('input', () => {
    chips.forEach((c) => c.classList.remove('on'));
    clearTimeout(timer);
    timer = setTimeout(() => render(input.value), 250);
  });

  // Telefonda namuna pastda qoladi — tanlagandan keyin unga aylantiramiz
  const phone = document.querySelector('.demo-phone');
  function showPhone() {
    if (!phone || window.innerWidth > 900) return;
    const r = phone.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight) phone.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  input.setAttribute('enterkeyhint', 'done');
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); render(input.value); input.blur(); showPhone(); }
  });
  input.addEventListener('change', () => { render(input.value); showPhone(); });

  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => x.classList.remove('on'));
    c.classList.add('on');
    input.value = c.dataset.biz;
    render(input.value, c.dataset.kind);
    showPhone();
  }));

  // Reklamadan soha bilan kelgan bo'lsa — namunada darhol o'sha soha
  const adChip = AD_NICHE && document.querySelector('.demo-chips button[data-kind="' + AD_NICHE + '"]');
  if (adChip) {
    adChip.classList.add('on');
    input.value = adChip.dataset.biz;
    render(input.value, AD_NICHE);
  } else {
    render('');
  }

  // Birinchi ekrandagi tez tanlash: namunada shu sohani ochib, unga olib boradi
  document.querySelectorAll('.quick-row button').forEach((b) => b.addEventListener('click', () => {
    const chip = document.querySelector('.demo-chips button[data-kind="' + b.dataset.kind + '"]');
    if (!chip) return;
    document.querySelectorAll('.quick-row button').forEach((x) => x.classList.toggle('on', x === b));
    chip.click();
    if (window.innerWidth > 900) {
      const demo = document.getElementById('demo');
      if (demo) demo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }));
})();


// ===========================================================
// Pastki Telegram tugmasi: sahifadagi katta tugma ko'ringanda yashirinadi
// (ikki tugma ustma-ust chiqmasligi uchun)
// ===========================================================
(function initTgBar() {
  const bar = document.querySelector('.tg-bar');
  const btns = document.querySelectorAll('.big-btn');
  if (!bar || !btns.length || !('IntersectionObserver' in window)) return;
  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    bar.classList.toggle('hide', visible.size > 0);
  }, { threshold: 0.6 });
  btns.forEach((b) => io.observe(b));
})();
