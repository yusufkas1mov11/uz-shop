# Research — uzum.uz / olcha.uz / alif.shop UX tahlili

Grade-up loyihasining 1-bosqichi (research) uchun tayyorlangan qisqa taqqoslash. `uzum.uz` avtomatik so'rovlarni Yandex Smart CAPTCHA bilan bloklagani uchun (bot-himoya), u yerdagi ma'lumotlar ilgari ma'lum bo'lgan umumiy bilim asosida yozildi — **⚠️ belgisi bilan** ko'rsatilgan. `olcha.uz` va `alifshop.tj` (alif.shop shu manzilga redirect qiladi) sahifalari esa real ochib tekshirildi.

## 1. uzum.uz ⚠️ (umumiy ma'lumot, sayt CAPTCHA orqasida)

| Bo'lim | Tavsif |
|---|---|
| Sahifalar | Bosh sahifa, kategoriya (chap tomonda filter sidebar), mahsulot detali, savat, checkout, "Mening buyurtmalarim", profil |
| Header | Logo, katalog tugmasi, qidiruv (avto-taklif bilan), shahar tanlash, savat va profil ikonkalari |
| Banner | Aksiyalar/chegirmalar uchun karusel slider |
| Mahsulot kartochkasi | Rasm, narx, eski narx (chizilgan), chegirma foizi, reyting yulduzchalari, "tez yetkazib berish" belgisi |
| Kategoriya sahifasi | Chap tomonda filter (narx oralig'i, brend, reyting), yuqorida sort (mashhur/arzon/qimmat/yangi) |
| Checkout | Manzil, telefon, to'lov usuli (naqd/karta/Uzum Bank orqali bo'lib to'lash) |

**Xulosa:** loyihamizdagi `Category.jsx` (filter+sort+pagination) va `ProductCard.jsx` (narx/chegirma/reyting) tuzilishi aynan shu patternga mos.

## 2. olcha.uz ✅ (real tekshirildi)

| Bo'lim | Tavsif |
|---|---|
| Header | Logo, til tanlash (Rus/O'zbek), region tanlash, qo'llab-quvvatlash telefon raqami, "Olcha'da sotish" havolasi, qidiruv paneli + katalog tugmasi, savat ikonkasi (miqdor bilan) |
| Banner | To'liq kenglikdagi karusel — konditsioner, smartfon, brendlar (Honor, Bosch, Dyson) reklamasi |
| Kategoriyalar | 16+ kategoriya plitkasi ikonka bilan grid ko'rinishida (elektronika, uy texnikasi, sport, go'zallik, mebel, kitoblar, geyming, qurilish) |
| Footer | Kontakt/manzil, huquqiy havolalar, to'lov hamkorlari logotiplari (Uzumbank, Click, Payme), mobil ilova havolalari, ijtimoiy tarmoqlar |
| Alohida urg'u | Muddatli to'lov (rassrochka), tez yetkazib berish, raqobatbardosh narx — sahifa bo'ylab takrorlanadi |

**Loyihaga qo'shilgan:** olcha.uz'da mahsulot sotuvchisi haqida alohida blok bo'ladi — shu asosda `Product.jsx`ga **"Sotuvchi" bloki** (do'kon nomi, reyting, sharhlar soni) qo'shildi va `db.json`dagi har bir mahsulotga `seller` obyekti biriktirildi.

## 3. alif.shop → alifshop.tj ✅ (real tekshirildi)

| Bo'lim | Tavsif |
|---|---|
| Header | Logo, qidiruv ("Hamma joyda" filtri bilan), savat, sevimlilar, profil |
| Tezkor menyu | "Chegirmalar -70%", "Brendlar", "Naushnik va aksessuarlar", "Go'zallik texnikasi" kabi tezkor kategoriya havolalari |
| Banner | Mavsumiy taklif banneri (masalan konditsionerlar uchun qishki/yozgi kampaniya) |
| **Kredit/rassrochka** | Har bir mahsulot kartochkasida oylik to'lov ko'rsatiladi, masalan **"144,13 s. × 24 oy"** — narx emas, oylik to'lov summasi birinchi o'ringa chiqariladi |
| Mahsulot kartochkasi | Narx, reyting, sharhlar, "Yangi" (Новинка) belgisi |
| Footer | Alif Mobi ilovasi uchun QR-kod, ijtimoiy tarmoqlar, qo'llab-quvvatlash havolalari |

**Loyihaga qo'shilgan:** alif.shop'ning eng xarakterli xususiyati — checkout paytida **filial/do'kon tanlash** (masalan naqd to'lov yoki tovarni tekshirib olish uchun) — shu asosda `Checkout.jsx`ga **"Yetkazib berish turi"** tanlovi (🚚 Uyga yetkazib berish / 🏬 Filialdan olib ketish) qo'shildi. Filial tanlanganda `db.json`dagi 4 ta mock filial (Chilonzor, Yunusobod, Mirzo Ulug'bek, Sergeli) ro'yxatidan tanlanadi. "Muddatli to'lov (rassrochka)" to'lov usuli sifatida `Checkout.jsx`da avvaldan mavjud edi.

## Umumiy xulosa — user flow

Uchala sayt ham bir xil asosiy flow'ga amal qiladi:

```
Bosh sahifa (banner + kategoriyalar + mashhur mahsulotlar)
   → Kategoriya (filter/sort/pagination)
   → Mahsulot detali (rasm, narx, sotuvchi, savatga qo'shish)
   → Savat (miqdor, o'chirish)
   → Checkout (manzil YOKI filial, telefon, to'lov usuli)
   → Buyurtmalar tarixi
```

Loyihamizdagi routing (`App.jsx`) va sahifalar tuzilishi aynan shu flow'ni takrorlaydi, endi olcha.uz'dan sotuvchi bloki va alif.shop'dan filial tanlash/rassrochka xususiyatlari ham qo'shildi.
