# MB Web — Muhammadbobur

Do'kon va bizneslar uchun **sotadigan sayt** (3–4 kunda, to'lov oxirida) va **Instagram target reklama** xizmati sayti.
Domen: https://targetbot.uz

## Sahifalar
| Yo'l | Fayl | Vazifasi |
|---|---|---|
| `/` | `index.html` + `script.js` | Asosiy sahifa: sayt yasash xizmati, interaktiv namuna, portfolio |
| `/targetolog` | `targetolog.html` + `targetolog.js` | Instagram target reklama xizmati, ariza formasi |
| `/tools/sanatoriya-hisob` | `tools/sanatoriya-hisob.html` | AI namuna: sanatoriya uchun to'lov hisoblagich (`noindex`) |
| `404` | `404.html` | Topilmagan sahifa |

Barcha arizalar Telegram'ga (@pila2837) tayyor xabar bo'lib ochiladi — server kerak emas.

## Analitika (Meta Pixel)
`analytics.js` ichida `META_PIXEL_ID` ga Pixel ID yozilsa ishga tushadi.
Kuzatiladi: `PageView`, Telegram havolasi bosilishi (`Contact`), forma yuborilishi (`Lead`).
ID bo'sh bo'lsa hech qanday tashqi skript yuklanmaydi.

## Reklama havolasi (soha bo'yicha moslash)
Havolaga soha qo'shilsa, sarlavha, namuna va Telegram xabari o'sha sohaga moslanadi:
`https://targetbot.uz/?utm_source=instagram&utm_campaign=klinika`
Sohalar: `dokon`, `klinika`, `talim`, `salon`, `kafe`, `avto`, `qurilish`, `mehmonxona`, `fitnes`, `uyjoy`, `xizmat`, `ishlab`
(yoki `?soha=klinika`). Ro'yxat — `script.js` ichidagi `NICHES`.

## O'zgartirishdan keyin
- `script.js` / `targetolog.js` o'zgarsa, HTML'dagi `?v=` raqamini oshiring (kesh yangilanadi).
- Rasmlar `img/` da WebP formatida.
- Ijtimoiy tarmoq kartochkasi: `og-image.png` (1200×630).

## Stack va deploy
Sof HTML / CSS / JavaScript, build yo'q. Vercel: repo'ni import qiling, sozlama kerak emas (`vercel.json`).
Lokal: `index.html` ni brauzerda oching.
