# 12 ta soha uchun sayt promptlari

Bu promptlar targetbot.uz saytidagi **"Saytingiz qanday bo'lishini hoziroq ko'ring"** bo'limidagi 12 ta namunaga asoslangan.

Har bir prompt **alohida va to'liq** — bittasini nusxalab, AI'ga (Claude, ChatGPT, v0 va h.k.) bering. Hammasida **bir xil dizayn qoidalari** bor, faqat soha ranglari, bloklari va matnlari farq qiladi.

Promptdagi `[BIZNES NOMI]`, `[TELEFON]`, `[TELEGRAM]`, `[MANZIL]` joylariga mijoz ma'lumotini yozing.

## Mundarija

- 1. Onlayn do'kon (kiyim, aksessuar, kosmetika)
- 2. Klinika / stomatologiya / sanatoriya
- 3. O'quv markazi (til, IT, matematika)
- 4. Go'zallik saloni (soch, manikyur, makiyaj)
- 5. Kafe / restoran / yetkazib berish
- 6. Avtosalon / moto salon / avtoservis
- 7. Qurilish / ta'mirlash / mebel
- 8. Mehmonxona / dam olish maskani / dacha
- 9. Fitnes zal / sport klub
- 10. Ko'chmas mulk / rieltor / quruvchi
- 11. Xizmat ko'rsatish / kompaniya (yurist, buxgalter, agentlik)
- 12. Ishlab chiqarish / ulgurji (optom)

---

## 1. Onlayn do'kon (kiyim, aksessuar, kosmetika)

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Onlayn do'kon — katalog + savat.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: OnlineStore.

USHBU SOHA USLUBI:
- Minimal moda uslubi: oq/och kulrang fon #FAFAFA, qora #111 asosiy, chegirma uchun qizil #FF5E5E. Brend nomi KATTA HARFDA, harf oralig'i keng. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: ☰ menyu, o'rtada [BIZNES NOMI] (katta harf), o'ngda savat ikonasi va ichida mahsulot soni.
2. Qidiruv qatori: "🔍 Mahsulot qidirish...".
3. Hero-karta: qora gradient (#111 → #3A3A3A), tepada "YANGI KOLLEKSIYA", sarlavha "Qishki chegirmalar −30%" (−30% qizil), "Xarid qilish →" havolasi, o'ngda mahsulot rasmi.
4. Kategoriya chiplar: Hammasi (tanlangan, qora) · Ayollar · Erkaklar · Bolalar.
5. Mahsulot to'ri (telefonda 2 ustun): rasm, ♡ tugmasi, chegirma belgisi "−30%", nomi, narx + eski narx chizilgan, "Savatga" qora tugma. Namuna: Palto 459 000 (650 000), Krossovka 289 000, Sumka 199 000 (249 000), Ko'ylak 239 000.
6. Ishonch qatori: 🚚 Yetkazib berish · ↩ Qaytarish 14 kun.
7. Savat: mahsulot qo'shilganda pastdan "Savat: N ta · summa" paneli; buyurtma Telegram'ga mahsulotlar ro'yxati bilan ketadi.
8. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 2. Klinika / stomatologiya / sanatoriya

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Tibbiyot markazi — onlayn qabulga yozilish.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: MedicalClinic.

USHBU SOHA USLUBI:
- Toza, ishonchli tibbiy uslub: fon #F4F8FC, asosiy ko'k #1F7AE0, ikkinchi rang firuza #29B6A8, matn #15131A. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: ✚ logo, [BIZNES NOMI], o'ngda 📞 qo'ng'iroq tugmasi (tel:[TELEFON]).
2. Hero-karta: ko'k→firuza gradient, "✓ Litsenziyalangan" belgisi, sarlavha "Sog'lig'ingiz — tajribali shifokorlar qo'lida", pastida "Onlayn yoziling — navbatsiz qabul".
3. Qabulga yozilish bloki (asosiy amal): yo'nalish tanlash (🦷 Stomatolog ▾), 4 kunlik sana chiplari (Du 2, Se 3...), vaqt chiplari (09:00, 10:30, 14:00, 16:30), ko'k "Yozilish" tugmasi → Telegram'ga tanlangan yo'nalish, sana va vaqt bilan.
4. Shifokorlar: avatar, ism (Dr. Aliyev), mutaxassislik va tajriba (Stomatolog · 12 yil), ★★★★★.
5. Narxlar jadvali: Konsultatsiya 100 000 · Tish tozalash 250 000 · Plomba 300 000.
6. Ishonch: litsenziya raqami, manzil xaritasi havolasi, ish vaqti.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 3. O'quv markazi (til, IT, matematika)

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: O'quv markazi — kurslar + bepul sinov darsi.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: EducationalOrganization.

USHBU SOHA USLUBI:
- Yorqin, ishonch beruvchi uslub: fon #F6F4FF, asosiy binafsha #6C4CF5, to'q #2B1A6B, aksent sariq #FFD25E. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: 🎓 logo, [BIZNES NOMI], ☰ menyu.
2. Hero-karta: to'q binafsha gradient (#2B1A6B → #6C4CF5), "🔥 Yangi guruhlar ochildi" belgisi, sarlavha "Farzandingiz uchun natijali ta'lim" ("natijali" sariq), 3 ta raqam: 1200+ o'quvchi · 95% natija · 8 yil.
3. Asosiy amal: sariq tugma "Bepul sinov darsiga yozilish" → Telegram'ga kurs nomi bilan.
4. Kurslar ro'yxati: ikon, nomi, davomiyligi va jadvali, oylik narx. Namuna: 🇬🇧 Ingliz tili · IELTS — 6 oy, haftada 3 kun — 450 000/oy; 💻 Dasturlash — 8 oy — 600 000/oy; ➗ Matematika — 4 oy — 400 000/oy.
5. Ustozlar kartasi: rasm, "IELTS 8.0 · 5+ yil tajriba".
6. Ishonch: o'quvchilar natijalari (sertifikat rasmlari uchun joy), ota-onalar fikri.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 4. Go'zallik saloni (soch, manikyur, makiyaj)

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Go'zallik saloni — xizmat tanlab onlayn yozilish.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: BeautySalon.

USHBU SOHA USLUBI:
- Nafis, ayollarga mo'ljallangan uslub: fon #FBF6F3, pushti-qum #F6D9D5, to'q jigarrang #4A2B2B, aksent atirgul #C2577A. Sarlavha shrifti: serif (Google Fonts "Playfair Display"), urg'u so'z kursivda.

SAHIFA BLOKLARI (shu tartibda):
1. Header: ☰ menyu, o'rtada [BIZNES NOMI] serif shriftda, o'ngda ♡.
2. Hero: tepasi yarim doira (arka) shaklidagi och pushti karta, gul tasviri, sarlavha "Go'zalligingiz — bizning san'atimiz" (ikkinchi qism kursiv, atirgul rangida), to'q jigarrang "Onlayn yozilish" tugmasi.
3. Xizmatlar ro'yxati: nomi, davomiyligi, narxi, "+" tugmasi (tanlash). Namuna: Soch turmagi 60 daq — 120 000; Manikyur + gel 90 daq — 90 000; Kelin makiyaji 120 daq — 400 000.
4. Ustalar: dumaloq rasm, ism (Madina, Sevara, Nilufar), ★ 5.0.
5. "Bugun bo'sh:" vaqt chiplari (11:00, 13:30, 17:00) — bosilganda Telegram'ga xizmat + usta + vaqt bilan.
6. Ishonch: ishlar galereyasi (oldin/keyin), mijozlar fikri.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 5. Kafe / restoran / yetkazib berish

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Kafe — menyu + savat + yetkazib berish.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: Restaurant.

USHBU SOHA USLUBI:
- Ishtahani ochuvchi issiq uslub: fon #FFF8F0, aksent to'q sariq #FF6B1A → #FFB547 gradient, pastki panel qora #15131A. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: 🍔 logo, [BIZNES NOMI], o'ngda savat ikonasi va soni.
2. Ma'lumot qatori: "🛵 Yetkazib berish 30–40 daq · ⭐ 4.9".
3. Aksiya kartasi: to'q sariq gradient, "2-pitsa −50% — Faqat bugun", o'ngda katta pitsa tasviri.
4. Menyu tablari: 🔥 Xit · Lavash · Burger · Ichimlik (gorizontal aylanadi).
5. Taom kartalari: rasm, nomi, tarkibi, narxi, "+" tugmasi. Namuna: Lavash klassik — 32 000; Cheeseburger — 35 000; Pitsa Pepperoni 30 sm — 79 000; Limonad 0.5 l — 15 000.
6. Pastda yopishqoq qora panel: "🛍 3 ta · 146 000 so'm — Buyurtma →" → Telegram'ga buyurtma ro'yxati va summa bilan.
7. Ishonch: ish vaqti, yetkazib berish hududi, minimal buyurtma.
8. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 6. Avtosalon / moto salon / avtoservis

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Avtosalon — katalog + test-drayv + kredit.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: AutoDealer.

USHBU SOHA USLUBI:
- Qorong'i, kuchli uslub: fon #0E0F12, matn #F2F2F2, aksent qizil #E11D2A, karta #16171C. Sarlavha: Inter 900, KATTA HARF va kursiv.

SAHIFA BLOKLARI (shu tartibda):
1. Header: [BIZNES NOMI] chapda, o'ngda 📞 qo'ng'iroq.
2. Hero: to'q fon, pastki o'ngda qizil nur (radial gradient), tepada qizil "2026 · YANGI", sarlavha "ORZUINGIZDAGI MASHINA — BUGUN", katta mashina rasmi, ikki tugma: qizil "Katalog" va chegarali "Test-drayv".
3. Filtr chiplari: Narx ▾ · Yil ▾ · Turi ▾.
4. Mashina kartalari: rasm, nomi, belgilar (yil, probeg, uzatma qutisi), narx. Namuna: Sedan Comfort 2025, 0 km, Avtomat — $23 900; SUV Premium 2026 — $34 500; Mototsikl 650, 2024, 1 200 km — $7 800.
5. Afzalliklar: ✓ Kredit / muddatli · ✓ Trade-in · ✓ Kafolat.
6. "Test-drayvga yozilish" → Telegram'ga model nomi bilan.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 7. Qurilish / ta'mirlash / mebel

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Ta'mir kompaniyasi — narx kalkulyatori + oldin/keyin.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: HomeAndConstructionBusiness.

USHBU SOHA USLUBI:
- Mustahkam, tabiiy uslub: fon #F5F6F2, to'q yashil #1F2A24 → #2F855A gradient, aksent sariq #FFD34E. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: 🏗 logo, [BIZNES NOMI], ☰ menyu.
2. Hero-karta: to'q yashil gradient, sarlavha "Uyingizni kalit topshirish darajasida ta'mirlaymiz" ("kalit topshirish" sariq), pastida "✓ Shartnoma · ✓ 2 yil kafolat".
3. Narx kalkulyatori (asosiy amal): maydon slayderi (m²), ta'mir turi chiplari: Kosmetik / Kapital (tanlangan) / Dizayner, natija yashil qutida "≈ 58 500 000 so'm" (m² × narx). "Aniq smeta olish" → Telegram'ga maydon, tur va summa bilan.
4. Ishlarimiz: "oldin / keyin" juft rasmlar (yonma-yon).
5. Ish bosqichlari: 1 O'lchov · 2 Smeta · 3 Ish · 4 Topshirish.
6. Ishonch: shartnoma, kafolat, bajarilgan ob'ektlar soni.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 8. Mehmonxona / dam olish maskani / dacha

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Mehmonxona — xona tanlash + bron.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: Hotel.

USHBU SOHA USLUBI:
- Tinch, tabiat uslubi: fon #F7F5F0, yashil-firuza #4F8A7B → #20443B gradient, aksent oltin #FFE08A. Sarlavha shrifti: serif ("Playfair Display").

SAHIFA BLOKLARI (shu tartibda):
1. Header: [BIZNES NOMI] serif shriftda, ☰ menyu.
2. Hero-karta: yashil gradient, tabiat rasmi, sarlavha "Shahar shovqinidan uzoqda dam oling", oltin rangda "★★★★★ · 4.9 (320 sharh)".
3. Bron bloki (asosiy amal): Kirish sanasi · Chiqish sanasi · Mehmonlar soni · to'q yashil "Tekshirish" tugmasi → Telegram'ga sanalar va mehmonlar soni bilan.
4. Xonalar: rasm, nomi, maydoni va sig'imi, narx/kecha. Namuna: Standart 25 m² · 2 kishi — 450 000/kecha; Lyuks 40 m² · nonushta bilan — 850 000/kecha.
5. Qulayliklar chiplari: 📶 Wi-Fi · 🏊 Hovuz · 🍳 Nonushta · 🅿 Parking.
6. Ishonch: mehmonlar sharhlari, manzil va yo'l xaritasi.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 9. Fitnes zal / sport klub

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Sport zal — abonement + mashg'ulotlar jadvali.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: ExerciseGym.

USHBU SOHA USLUBI:
- Energiyali qorong'i uslub: fon #0B0B0D, karta #17171B, chegara #2A2A31, aksent neon-yashil #C6FF3D. Sarlavha: Inter 900, juda katta, KATTA HARF, qisiq qator oralig'i.

SAHIFA BLOKLARI (shu tartibda):
1. Header: [BIZNES NOMI] chapda, ☰ menyu.
2. Hero-karta: to'q gradient, katta sarlavha "KUCHLI BO'L." ("BO'L." neon-yashil), "Birinchi mashg'ulot — tanishuv", neon-yashil "Abonement olish" tugmasi, sportchi rasmi.
3. Abonementlar (3 ustun): 1 oy — 350 000; 3 oy — 900 000 ("Ommabop" belgisi, neon chegara); 12 oy — 3 000 000. Tanlanganda → Telegram'ga abonement turi bilan.
4. Bugungi jadval: vaqt · mashg'ulot · murabbiy. Namuna: 07:00 Crossfit — Jasur; 18:00 Boks — Akmal; 19:30 Yoga — Dilnoza.
5. Murabbiylar kartalari, zal rasmlari galereyasi.
6. Ishonch: a'zolar natijalari (oldin/keyin), ish vaqti.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 10. Ko'chmas mulk / rieltor / quruvchi

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Uy-joy agentligi — qidiruv + e'lonlar + ipoteka.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: RealEstateAgent.

USHBU SOHA USLUBI:
- Ishonchli korporativ uslub: fon #F3F5F8, to'q ko'k #0F2A4A, oq kartalar, narx uchun aksent ko'k. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: 🏢 logo, [BIZNES NOMI], ☰ menyu.
2. Qidiruv bloki (hero o'rnida, to'q ko'k karta): "Uy qidirish", Sotish / Ijara tablari, filtrlar: Tuman ▾ · Xona ▾ · Narx ▾.
3. E'lon kartalari: katta rasm + ♡, narx (katta, qalin), sarlavha, qisqa ma'lumot. Namuna: 3 xonali, Yunusobod — 78 m², 5/9 qavat — $89 000; Hovli, Qibray — 6 sotix, 4 xona — $145 000; 2 xonali, yangi uy — 54 m², ipoteka — $58 000.
4. Ipoteka kalkulyatori qatori: "🏦 Oyiga ≈ 4,2 mln" — bosilganda oddiy kalkulyator (narx, boshlang'ich to'lov, muddat).
5. "Ko'rishga yozilish" → Telegram'ga e'lon nomi bilan.
6. Ishonch: sotilgan uylar soni, rieltor kartasi.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 11. Xizmat ko'rsatish / kompaniya (yurist, buxgalter, agentlik)

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Xizmat kompaniyasi — bepul konsultatsiya.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: ProfessionalService.

USHBU SOHA USLUBI:
- Jiddiy, premium uslub: fon #F5F7FA, to'q ko'k #13294B → #24467A gradient, aksent oltin #D4AF37. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: ◆ logo, [BIZNES NOMI], ☰ menyu.
2. Hero-karta: to'q ko'k gradient, tepada oltin rangda "10 YILLIK TAJRIBA", sarlavha "Muammongizni biz hal qilamiz", oltin "Bepul konsultatsiya" tugmasi → Telegram.
3. Raqamlar qatori (3 ta): 500+ mijoz · 10 yil · 24/7 aloqa.
4. Xizmatlar ro'yxati (ikon + nom + →): 📑 Hujjatlar tayyorlash; ⚖ Maslahat va himoya; 📊 Hisobot va soliq. Har biri bosilganda → Telegram'ga xizmat nomi bilan.
5. Mijoz fikri kartasi: iqtibos "Tez, aniq va ishonchli. Rahmat!" — mijoz ismi.
6. Ishonch: litsenziya/guvohnoma, jamoa a'zolari.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```

---

## 12. Ishlab chiqarish / ulgurji (optom)

```text
Vazifa: [BIZNES NOMI] uchun telefon-birinchi, sotuvchi bitta sahifali sayt yasang.
Sayt turi: Ishlab chiqaruvchi — mahsulotlar + ulgurji so'rov.

UMUMIY DIZAYN QOIDALARI (barcha saytlarda bir xil):
- Turi: bitta sahifali sotuvchi sayt (landing). Sof HTML + CSS + JavaScript, bitta `index.html` faylda, hech qanday kutubxonasiz. Vercel'ga build'siz joylanadi.
- Telefon birinchi (mobile-first): 360–430 px ekranda mukammal; kompyuterda kontent markazda, eng ko'pi 1100 px kenglikda, kartalar 2–3 ustunga yoyiladi.
- Til: o'zbekcha (lotin). Matnlar qisqa — har blokda 1–2 qator, ortiqcha gap yo'q.
- Shrift: asosiy matn uchun Google Fonts "Inter" (400/600/800/900). Sarlavha shrifti quyida sohaga qarab berilgan.
- Setka: 8 px qadam; yon chekka 16 px; bloklar orasi 24–32 px.
- Kartalar: burchak 14–16 px; oq (yoki fon rangiga mos) yuza; 1 px yengil chegara yoki yumshoq soya.
- Sarlavhalar 800–900 qalinlikda; hero sarlavhasida bitta urg'u so'z aksent rangida.
- Tugmalar: balandligi kamida 44 px, burchak 10–12 px, matn qalin.
- Sahifa tartibi har doim shu:
  1) Header: chapda kichik logo-belgi, o'rtada biznes nomi, o'ngda bitta ikon (savat / telefon / menyu).
  2) Hero-karta: gradient fon, tepada kichik KATTA HARFLI yozuv (harf oralig'i keng), katta sarlavha, bitta asosiy tugma.
  3) Asosiy amal bloki (sohaga qarab: savat, yozilish, kalkulyator, bron va h.k.).
  4) Ro'yxat kartalari (mahsulot / xizmat / xona / kurs...).
  5) Ishonch belgilari (kafolat, tajriba, sharhlar).
  6) Pastda doim ko'rinib turadigan Telegram tugmasi: fon #2AABEE, oq matn "✈ Telegram orqali yozish", havola t.me/[TELEGRAM]?text=... tayyor xabar bilan.
- Rasmlar: hozircha joy egallovchi (placeholder) bloklar + aniq `alt` matn; keyin WebP rasm qo'yiladi, `loading="lazy"`.
- Harakat: faqat yumshoq paydo bo'lish (opacity + translateY, 0.6 s); og'ir effekt yo'q; telefonda silliq ishlashi shart.
- Tezlik: sekin 3G'da 2 soniya ichida ochilsin; JS minimal.
- SEO: `<title>`, `description`, `og:title`, `og:image`, JSON-LD (sohaga mos schema.org turi).
- O'rniga qo'yiladigan joylar: [BIZNES NOMI], [TELEFON], [TELEGRAM], [MANZIL]. Narx va raqamlar — namuna, keyin almashtiriladi.
- JSON-LD turi: Organization.

USHBU SOHA USLUBI:
- Sanoat uslubi: fon #F4F4F2, to'q grafit #1D2633 → #3B4A5E gradient, aksent sariq-to'q sariq #FFB020. Sarlavha shrifti: Inter 900.

SAHIFA BLOKLARI (shu tartibda):
1. Header: 🏭 logo, [BIZNES NOMI], ☰ menyu.
2. Hero-karta: grafit gradient, tepada sariq "ISHLAB CHIQARUVCHIDAN", sarlavha "Ulgurji narxlarda to'g'ridan-to'g'ri", sariq "Narxlar ro'yxatini olish" tugmasi → Telegram.
3. Ishonch belgilari: ✓ Sertifikat · ✓ O'z ishlab chiqarish · ✓ Eksport.
4. Mahsulotlar to'ri (2 ustun): rasm, nomi, minimal hajm. Namuna: Mahsulot A — 500 kg dan; Mahsulot B — 1000 dona dan; Mahsulot C — 200 quti dan; Mahsulot D — buyurtma asosida.
5. Ulgurji so'rov formasi: Mahsulot · Hajm · Telefon · sariq "Yuborish" → Telegram'ga to'ldirilgan ma'lumot bilan.
6. Ishonch: zavod rasmlari, sertifikatlar, hamkorlar logotiplari.
7. Pastda doim ko'rinadigan Telegram tugmasi (#2AABEE) — "✈ Telegram orqali yozish".

NATIJA: tayyor `index.html` (CSS va JS ichida). Telefon va kompyuterda tekshirilgan, barcha tugmalar Telegram'ga tayyor xabar bilan olib boradi.
```
