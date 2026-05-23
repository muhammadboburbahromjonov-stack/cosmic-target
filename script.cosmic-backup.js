// ===========================
// SOZLAMALAR
// ===========================
const TELEGRAM_URL = 'https://t.me/pila2837';

// Forma ma'lumotlari shu API endpoint'ga yuboriladi (Vercel serverless funksiya).
// api/lead.js — serverda ishlaydi, bot token brauzerga chiqmaydi.
const LEAD_API = '/api/lead';

// Telegram bot'ga inson o'qiy oladigan xabar formati (fallback uchun)
function formatTelegramText(d) {
  return [
    '🔥 Yangi lead — Targetolog sayti',
    '',
    '👤 Ism: ' + (d.name || '—'),
    '📱 Tel: ' + (d.phone || '—'),
    '💼 Biznes: ' + (d.business || '—'),
    '🔗 Ijtimoiy: ' + (d.social || '—'),
    '💰 Byudjet: ' + (d.budget || '—'),
    '📝 Izoh: ' + (d.note || '—')
  ].join('\n');
}

// ===========================
// LEAD'NI SERVERGA YUBORISH (/api/lead → Telegram)
// ===========================
async function sendLead(data) {
  try {
    const res = await fetch(LEAD_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json().catch(() => ({ ok: false }));
    if (res.ok && json.ok) {
      console.log('[Lead] Telegram\'ga yuborildi');
      return { ok: true };
    }
    console.warn('[Lead] Server javobi:', json);
    return { ok: false, reason: json.error || 'server-error' };
  } catch (err) {
    // Mahalliy test (localhost) yoki /api/lead mavjud emas — fallback ishlaydi
    console.warn('[Lead] API ishlamadi — Telegram fallback:', err.message);
    return { ok: false, reason: err.message };
  }
}

// ===========================
// OVERLAY HELPER'LAR
// ===========================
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

// ===========================
// CTA TUGMALAR — TELEGRAMGA
// ===========================
// CTA tugmalar endi <a href="https://t.me/..." target="_blank"> — JS ehtiyoji yo'q.
// Brauzer'da popup-blokerlar window.open kechikishi bilan bloklamasin uchun
// native link'lar ishlatildi. setTimeout-li loader endi yo'q.

// ===========================
// FORMA VALIDATSIYASI VA YUBORISH
// ===========================
const leadForm = document.getElementById('leadForm');
if (leadForm) {
  const phoneInput = document.getElementById('leadPhone');

  // Yumshoq telefon maskasi — +998 XX XXX XX XX
  phoneInput.addEventListener('input', function (e) {
    let v = e.target.value.replace(/[^\d+]/g, '');
    if (v && !v.startsWith('+')) v = '+' + v;
    // O'zbekiston defolt — agar foydalanuvchi 998 dan boshlamaganda
    if (v === '+') v = '+998 ';
    e.target.value = v;
  });

  leadForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name   = document.getElementById('leadName');
    const phone  = document.getElementById('leadPhone');
    const biz    = document.getElementById('leadBiz');
    const social = document.getElementById('leadSocial');
    const note   = document.getElementById('leadNote');

    // Avvalgi xatolarni tozalaymiz
    [name, phone, biz].forEach(el => el.closest('.field').classList.remove('error'));

    let hasError = false;

    if (!name.value.trim() || name.value.trim().length < 2) {
      name.closest('.field').classList.add('error');
      hasError = true;
    }

    // O'zbekiston raqami: +998 XX XXX XX XX = 12 ta raqam
    // Yumshoq qoida: kamida 9 raqam (xalqaro raqamlarga ham mos)
    const digits = phone.value.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      phone.closest('.field').classList.add('error');
      hasError = true;
    }

    if (!biz.value.trim() || biz.value.trim().length < 2) {
      biz.closest('.field').classList.add('error');
      hasError = true;
    }

    if (hasError) {
      const firstErr = leadForm.querySelector('.field.error input, .field.error textarea');
      if (firstErr) firstErr.focus();
      return;
    }

    const budgetEl = leadForm.querySelector('input[name="budget"]:checked');
    const budget = budgetEl ? budgetEl.value : 'Ko\'rsatilmagan';

    showOverlay('Loading');
    document.querySelector('#stateLoading .loader-sub').textContent = 'Ma\'lumot yuborilmoqda...';

    const leadData = {
      timestamp: new Date().toISOString(),
      name: name.value.trim(),
      phone: phone.value.trim(),
      business: biz.value.trim(),
      social: social.value.trim(),
      budget: budget,
      note: note.value.trim(),
      source: 'muhammadbobur-targetolog'
    };

    const result = await sendLead(leadData);

    if (result.ok) {
      // Muvaffaqiyatli — /api/lead Telegram'ga yetkazdi
      showOverlay('Success');
      leadForm.reset();
      setTimeout(hideOverlay, 3500);
    } else {
      // API ishlamadi (mahalliy test yoki sozlanmagan) — Telegram'ga to'g'ridan fallback
      console.warn('[Form] /api/lead ishlamadi — Telegram fallback');
      hideOverlay();
      const tgUrl = TELEGRAM_URL + '?text=' + encodeURIComponent(formatTelegramText(leadData));
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => showOverlay('Success'), 300);
      leadForm.reset();
      setTimeout(hideOverlay, 4500);
    }
  });

  // Foydalanuvchi yozayotganda xato indikatorni olib tashlash
  leadForm.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.closest('.field').classList.remove('error');
    });
  });
}

// ===========================
// SCROLL EFFEKTLARI (passive + rAF)
// ===========================
const nav = document.getElementById('nav');
const mobileCta = document.getElementById('mobileCta');
const scrollTopBtn = document.getElementById('scrollTop');
const contactSection = document.getElementById('contact');

let scrollTicking = false;
function onScrollFrame() {
  const y = window.scrollY;
  if (nav) {
    if (y > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  if (scrollTopBtn) {
    if (y > 300) scrollTopBtn.classList.add('visible');
    else scrollTopBtn.classList.remove('visible');
  }
  if (mobileCta && contactSection) {
    const rect = contactSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      mobileCta.style.opacity = '0';
      mobileCta.style.pointerEvents = 'none';
    } else {
      mobileCta.style.opacity = '1';
      mobileCta.style.pointerEvents = 'auto';
    }
  }
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(onScrollFrame);
    scrollTicking = true;
  }
}, { passive: true });

// ===========================
// REVEAL ANIMATSIYASI
// ===========================
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = Array.from(entry.target.parentElement?.children || []).indexOf(entry.target) * 80;
      setTimeout(() => entry.target.classList.add('visible'), Math.min(delay, 400));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ===========================
// MOBIL MENYU (ARIA bilan)
// ===========================
const menuBtn = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('navLinks') || document.querySelector('.nav-links');
if (menuBtn && navLinks) {
  function toggleMenu(open) {
    const isOpen = open !== undefined ? open : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
  }
  menuBtn.addEventListener('click', () => toggleMenu());
  document.addEventListener('click', (e) => {
    if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
      toggleMenu(false);
    }
  });
  // ESC bilan yopish
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) toggleMenu(false);
  });
}

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || !href) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navLinks && navLinks.classList.contains('open') && menuBtn) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
});


// ===========================================================
// QORA TUYNUK ENTRANCE — saytga kirganda hammasi markazdan chiqadi
// ===========================================================
(function initBlackHoleEntrance() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('bh-revealed');
    return;
  }

  document.body.classList.add('bh-entering');

  const start = () => {
    setTimeout(() => {
      document.body.classList.add('bh-revealed');
    }, 1700);

    setTimeout(() => {
      document.body.classList.remove('bh-entering');
    }, 3500);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();


// ===========================================================
// КИНЕМАТИК АНИМАТСИЯЛАР
// ===========================================================

// ============ 1. HERO TITLE — character-by-character reveal ============
(function initHeroTitleChars() {
  const heroTitle = document.querySelector('[data-hero-title]');
  if (!heroTitle) return;

  const lines = heroTitle.querySelectorAll('.line-1, .line-2');
  let charIndex = 0;

  lines.forEach((line) => {
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT, null, false);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest('.glitch-text')) {
        textNodes.push(node);
      }
    }

    textNodes.forEach((tn) => {
      const text = tn.textContent;
      const frag = document.createDocumentFragment();
      for (const ch of text) {
        if (ch === ' ') {
          frag.appendChild(document.createTextNode(' '));
        } else {
          const span = document.createElement('span');
          span.className = 'char';
          span.textContent = ch;
          span.style.animationDelay = (0.4 + charIndex * 0.035) + 's';
          frag.appendChild(span);
          charIndex++;
        }
      }
      tn.parentNode.replaceChild(frag, tn);
    });
  });

  // Animatsiya tugagach — will-change'ni tushiramiz (xotira tejash)
  const totalMs = (0.4 + charIndex * 0.035 + 0.8) * 1000 + 200;
  const h1 = heroTitle.tagName === 'H1' ? heroTitle : heroTitle.querySelector('h1') || heroTitle;
  setTimeout(() => h1.classList.add('chars-done'), totalMs);
})();

// ============ 2. SPLIT TEXT — word-by-word scroll reveal ============
function splitTextIntoWords(el) {
  if (el.dataset.split === 'done') return;

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.textContent.trim()) textNodes.push(node);
  }

  let wordIndex = 0;
  textNodes.forEach((tn) => {
    const words = tn.textContent.split(/(\s+)/);
    const frag = document.createDocumentFragment();
    words.forEach((w) => {
      if (/^\s+$/.test(w)) {
        frag.appendChild(document.createTextNode(' '));
      } else if (w) {
        const wrap = document.createElement('span');
        wrap.className = 'word';
        const inner = document.createElement('span');
        inner.textContent = w;
        inner.style.transitionDelay = (wordIndex * 0.06) + 's';
        wrap.appendChild(inner);
        frag.appendChild(wrap);
        wordIndex++;
      }
    });
    tn.parentNode.replaceChild(frag, tn);
  });

  el.dataset.split = 'done';
}

const splitTargets = document.querySelectorAll('.split-text');
splitTargets.forEach(splitTextIntoWords);

const splitObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      splitObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

splitTargets.forEach((el) => splitObserver.observe(el));


// ============ 3. CHROMATIC GLITCH — accent so'zga vaqti-vaqti bilan ============
(function initGlitch() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const glitchEls = document.querySelectorAll('.glitch-text');
  if (!glitchEls.length) return;

  function trigger(el) {
    el.classList.add('glitching');
    setTimeout(() => el.classList.remove('glitching'), 700);
  }

  glitchEls.forEach((el) => {
    el.addEventListener('mouseenter', () => trigger(el));
    const loop = () => {
      // Tab ko'rinmasa — glitch'ni o'tkazib yubor (CPU tejaymiz)
      if (!document.hidden) trigger(el);
      const next = 8000 + Math.random() * 6000;
      setTimeout(loop, next);
    };
    setTimeout(loop, 5000 + Math.random() * 3000);
  });
})();


// ============ 4. MAGNETIC BUTTONS — CSS o'zgaruvchi orqali ============
// Avval direct .style.transform yozardik, lekin bu .magnetic + .bh-revealed
// scale animatsiyasi bilan to'qnashardi. Endi CSS custom property orqali —
// HTML'da `transform: translate(var(--mx,0), var(--my,0))` ishlatamiz.
(function initMagnetic() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const magnetics = document.querySelectorAll('.magnetic');

  magnetics.forEach((el) => {
    let rect = null;

    el.addEventListener('mouseenter', () => {
      rect = el.getBoundingClientRect();
      el.style.willChange = 'transform';
    });

    el.addEventListener('mousemove', (e) => {
      if (!rect) rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = 0.15;
      el.style.setProperty('--mx', (x * strength).toFixed(1) + 'px');
      el.style.setProperty('--my', (y * strength).toFixed(1) + 'px');
    });

    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
      el.style.willChange = '';
      rect = null;
    });
  });
})();


// ============ 5. FORMA SLIDE-UP (Video 1 modal animatsiyasi) ============
(function initFormSlideUp() {
  const form = document.getElementById('leadForm');
  if (!form) return;

  const formObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        form.classList.add('is-visible');
        formObserver.unobserve(form);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  formObserver.observe(form);
})();


// ============ 6. TAB KO'RINMASA — animatsiyalarni pauza qilamiz (batareya/CPU tejaydi) ============
document.addEventListener('visibilitychange', () => {
  const playState = document.hidden ? 'paused' : 'running';
  document.body.style.setProperty('--anim-state', playState);
});
