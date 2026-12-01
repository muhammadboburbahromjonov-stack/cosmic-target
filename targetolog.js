// ===========================================================
// SOZLAMALAR
// ===========================================================
const TELEGRAM_URL = 'https://t.me/pila2837';

// Forma ma'lumotlari Telegram'da tayyor xabar bo'lib ochiladi.
// (/api/lead serveri yo'q; kechiktirilgan window.open esa Instagram
//  ichidagi brauzerda bloklanadi — shuning uchun darhol o'tamiz.)


// Telegram fallback uchun matn
function formatTelegramText(d) {
  return [
    'Salom! Reklama bo\'yicha yozyapman (targetbot.uz)',
    '',
    '👤 Ism: ' + (d.name || '—'),
    '📱 Tel: ' + (d.phone || '—'),
    '💼 Biznes: ' + (d.business || '—'),
    '🔗 Ijtimoiy: ' + (d.social || '—'),
    '💰 Byudjet: ' + (d.budget || '—'),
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

  leadForm.addEventListener('submit', (e) => {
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

    const budgetEl = leadForm.querySelector('input[name="budget"]:checked');
    const budget = budgetEl ? budgetEl.value : 'Ko\'rsatilmagan';

    const leadData = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      business: biz.value.trim(),
      social: social.value.trim(),
      budget: budget,
      note: note.value.trim()
    };

    if (window.trackLead) window.trackLead('targetolog-form');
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
