# Zaryadboy: loyiha xaritasi

Bu fayl loyiha egasi va unga yordam beradigan istalgan AI uchun. Yangi AI'ga avval shu faylni bering.

Windows uchun Electron dasturi (oddiy JavaScript, framework yo'q). Miyasi: Gemini tekin API. Claude'ga bog'liq emas.

## Papkalar
| Joy | Vazifasi |
|---|---|
| `src/main.js` | Dasturning boshi: oyna, menyu, xabarlar |
| `src/brain.js` | Zaryadboyning fe'l-atvori va qoidalari (tizim matni), Gemini so'rovlari |
| `src/tools.js` | Bajara oladigan ishlari. Yangi ish shu yerga qo'shiladi |
| `src/xarita.js`, `xarita.ps1`, `chiz.js`, `ui/chiz.*` | Butun ekran: tugmalar (UI Automation), yozuvlar (Windows OCR), nomsiz belgilar (AI, qayta tasdiq bilan); qizil ramka va raqamlar |
| `src/telegram.js` | Telegram bot buyruqlari (/screen, /live, /telefon ...) |
| `src/post.js`, `navbat.js`, `uslub.js` | Kanal postlari, navbat, post va rasm uslubi |
| `src/qongiroq.js`, `qongiroq-kod/` | Zapas akkaunt orqali qo'ng'iroq (Python qismi alohida) |
| `src/ovozlar.js`, `ozovoz.js`, `ovoz-kod/` | Ovozlar |
| `ui/` | Ko'rinishi: `ui.js` suhbat, `live.js` jonli ovoz, `robot.js` robot rasmi, `jon.js` harakatlari, `shablon.js` post rasmi |
| `bulut-manba/` | Bulut kodining ASLI: `ishchi.js` bot, `kotib.js` kotib, `tel*.js` telefon sahifasi |
| `bulut/worker.js` | Bulutning yig'ilgan fayli. Qo'lda tahrirlanmaydi |
| `*.json`, `.env` | Shaxsiy ma'lumot va kalitlar |

## Tahrirlash
1. Avval butun papkadan nusxa oling (`node_modules` siz ham bo'ladi).
2. `src/` yoki `ui/` dagi faylni VS Code'da o'zgartirib saqlang. Zaryadboy bo'sh turganda o'zi qayta yonadi.
3. Bulut uchun: `bulut-manba/` ni o'zgartiring, terminalda `node bulut-manba/qur.js`, keyin `Bulut.bat`.
4. Tekshirish: `node --check src/fayl.js`. Xatolar `xato.log` da, ish tartibi `tezlik.log` da.
5. Yonmay qolsa: nusxadagi faylni qaytaring, keyin `Tuzatish.bat`.

## Tayyor postni navbatga qo'yish
Rasmni `rasmlar/` ga soling, `navbatga.json` ga yozing, 15 soniyada bulut navbatiga o'tadi:
`[{"kun":"2026-12-31","soat":"10:00","rasm":"rasm.png","matn":"..."}]`

## Hech kimga, hech qaysi AI'ga bermang
`.env`, `telegram.json`, `qongiroq.json`, `spotify-token.json`, `kuzat.json`, `xotira.json`, `suhbat/`
Kod so'rasa, faqat `src/`, `ui/`, `bulut-manba/` dagi kerakli faylni bering.

## AI uchun qoidalar
- Uslub: ixcham JavaScript, o'zbekcha nomlar, izohlar o'zbekcha. Ortiqcha kutubxona qo'shmang.
- Faqat egasi (`telegram.json` dagi id) buyruq bera oladi. Bu tekshiruvlarni olib tashlamang.
- Kalit, parol va PIN logga ham, ekranga ham chiqmasin.
- Kotib egasining xotirasi, rejasi va xatlariga ulanmasin.
- Kanalga chiqarish, o'chirish va yuborish doim egasining tasdig'i bilan.

## Kalitlar qancha yashaydi

Tekshirish: botga `/salomatlik` yozing yoki "O'zingni tekshir" deng. Robot har kuni bir marta o'zi ham tekshiradi va muammo yoki yaqin muddat bo'lsa, Telegramga yozadi.

| Ulanish | Muddati | Tugasa |
|---|---|---|
| Gemini | Belgilangan muddati yo'q. Internetga chiqib ketsa, Google o'chiradi | aistudio.google.com/apikey, keyin menyu → Gemini kalitini qo'yish |
| Telegram bot, Kotib boti | Muddati yo'q, o'zingiz almashtirmasangiz | @BotFather → /mybots → API Token |
| Spotify | Ulangan kundan 6 oy | Menyu → Ulanishlar → Spotify'ni qayta ulash |
| GitHub | Kalit ochilganda tanlangan sana. 1 yil ishlatilmasa ham o'chadi | GitHub'dan yangi kalit, keyin menyu → GitHub'ni ulash |
| Zapas akkaunt | Muddati yo'q, lekin uzoq vaqt umuman kirilmasa, Telegram akkauntni o'chiradi | Menyu → Telefon qo'ng'irog'i |

Kalit almashsa va u bulutda ham ishlatilsa (Gemini, Telegram, Kotib), oxirida `Bulut.bat` ni bosing.

## Boshqa noutbukka o'tkazish

1. Eski noutbukda `Fleshkaga.bat` ni bosing, keyin eskisida Zaryadboyni yoping. Ikki noutbukda birdan yoqmang: bitta botni talashadi.
2. Yangisida fleshkadagi `Zaryadboy-zaxira` ichidan `Qaytarish.bat` ni bosing.
3. Kalitlar fayl bilan birga ko'chadi, qayta kiritilmaydi. Faqat zapas akkauntga qayta kiriladi, chunki u eski Windowsga shifrlangan.

## Yangi qismlar

- `src/salomat.js` kalit va ulanishlarni tekshiradi.
- `src/vada.js` funksiya chaqirmay "bajardim" deyilgan gapni ushlaydi.
- `src/reja.js` ichida `telqil`: belgilangan vaqtda qo'ng'iroq. `postqong.json`: postdan necha daqiqa oldin qo'ng'iroq qilish.
- `src/spotapi.js` ichida `eng`: xato eshitilgan qo'shiq nomini topish; `pasay` va `tikla`: gaplashganda musiqani pasaytirish.
- `src/hujjat.js`: Word, Excel, PowerPoint va PDF yaratish, o'qish, tahrirlash. Fayllar `Hujjatlar/Zaryadboy hujjatlari` ga tushadi.
- `src/youtube.js`: YouTube'dan topish va eng ko'p ko'rilganini qo'yish.
- `src/ruxsat.js`: tasdiqsiz bajariladigan mahalliy ishlar ro'yxati. Menyudan o'chirsa bo'ladi.
- `src/tools.js` ichida `do_steps` (bir gapdagi bir necha qadam), `korsat` (faylni oldinga chiqarish), `UZUN` (har ishning vaqt chegarasi).
- `ovoz-kod/ishchi.mjs` ichida `Zich`: gaplar orasidagi ortiqcha jimlikni kesadi. Pauza uzunligi shu yerda (`ich`, `oxir`, 1 birlik = 10 ms).

### O'quv trackeri
- `src/trek.js`. Jadval `tracker.json` da (shaxsiy, GitHub'ga chiqmaydi): `{"nom":"...","yetarli":3,"bandlar":["Kanji","Grammatika","IT","Sport"],"limit":3,"kunlar":{"2027-02-01":{"kanji":"会 同 事 自","gram":"..."},"2027-02-27":{"kanji":"Takror: 1–7","gram":"...","takror":[1,7]}},"belgi":{}}`. Yangi oyda `kunlar` ga qo'shiladi, `belgi` ga tegilmaydi.

### Yillik reja
- `src/yil.js` (yil.json), `src/preload-yil.js`, `ui/yil.html`, `ui/yil.js`. Asbob nomi: `year_plan`.

### Telegram odamlari
- `src/kontakt.js`: kontaktlar.json (vcf, ulashilgan kontakt, saqlangan nomlar), ism bo'yicha qidiruv. `src/odam.js`: bulutdagi yozganlar ro'yxati (`POST /odamlar`, KALIT bilan). `src/xabar.js`: Telegram ilovasi orqali yuborib, ketganini tekshirish.
- Bulutda `bulut-manba/kotib.js` dagi `eslab` va `odam`. Yuborish har doim tasdiq bilan.
