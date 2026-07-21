# 🛍️ UzShop — React E-commerce (Uzum uslubida)

Grade-up loyihasi. To'liq ishlaydigan onlayn-magazin: mahsulotlar, savat, wishlist, checkout, buyurtmalar va mock autentifikatsiya.

## 🧩 Texnologiyalar

| Qatlam | Texnologiya |
|--------|-------------|
| Build | **Vite + React 18** |
| Routing | **React Router v6** |
| State | **Zustand** (savat, wishlist, auth — localStorage'da) |
| Styling | **Tailwind CSS** |
| Formalar | **React Hook Form + Zod** |
| HTTP | **Axios** |
| Mock backend | **json-server** |
| Bildirishnomalar | **react-hot-toast** |

## 🚀 Ishga tushirish

```bash
# 1. Paketlarni o'rnatish
npm install

# 2. json-server + frontend'ni birga ishga tushirish
npm start
```

Yoki alohida:

```bash
npm run server   # json-server → http://localhost:3001
npm run dev      # Vite → http://localhost:5173
```

> `npm start` `concurrently` orqali ikkalasini birga ishga tushiradi.

## 📄 Sahifalar

| Yo'l | Tavsif |
|------|--------|
| `/` | Bosh sahifa — banner, kategoriyalar, mashhur mahsulotlar |
| `/category/:slug` | Filter (brend, narx, reyting), sort, pagination |
| `/product/:id` | Mahsulot detali, galereya, savatga qo'shish |
| `/cart` | Savat — miqdor +/−, o'chirish |
| `/checkout` | Manzil, telefon, to'lov usuli (forma validatsiya bilan) |
| `/orders` | Mening buyurtmalarim |
| `/profile` | Login / Register (mock) |
| `/wishlist` | Sevimlilar |
| `/search?q=` | Debounce bilan qidiruv |

## ✅ Funksiyalar

- ✅ Filter (narx, brend, reyting) + sort (arzon→qimmat, reyting, mashhur)
- ✅ Savatga qo'shish/o'chirish, miqdor boshqaruvi
- ✅ Savat va wishlist **localStorage**'da saqlanadi
- ✅ Login/Register (json-server `users`)
- ✅ Buyurtma berish + validatsiya (Zod)
- ✅ Yetkazib berish turi: uyga yetkazib berish **yoki filialdan olib ketish** (alif.shop uslubida, filial tanlash bilan)
- ✅ Mahsulot sahifasida **sotuvchi bloki** (nom, reyting, sharhlar soni — olcha.uz uslubida)
- ✅ Debounce bilan qidiruv
- ✅ To'liq responsive (mobile / tablet / desktop)
- ✅ Loader, skeleton, error, empty state
- ✅ Toast bildirishnomalar

Raqobatchilar (uzum.uz, olcha.uz, alif.shop) UX tahlili — [`RESEARCH.md`](./RESEARCH.md)

## 📁 Struktura

```
src/
  api/         axios instance + endpointlar
  components/  Header, Footer, ProductCard, Skeleton, Loader...
  hooks/       useFetch
  pages/       Home, Category, Product, Cart, Checkout...
  store/       cartStore, wishlistStore, authStore (Zustand)
  utils/       formatPrice, debounce
  App.jsx      routing
  main.jsx     entry
db.json        mock backend ma'lumotlari
```

## 🌐 Deploy

**Frontend (Vercel):**
```bash
npm run build
# Vercel'ga push qiling — vercel.json SPA rewrite'ni hal qiladi
```

**Mock API:** json-server deploy uchun cheklangan, shuning uchun:
1. [MockAPI.io](https://mockapi.io) da `products`, `categories`, `orders`, `users` resurslarini yarating
2. `db.json`dagi ma'lumotlarni import qiling
3. Vercel'da `VITE_API_URL` env o'zgaruvchisiga MockAPI URL'ini bering

## 📝 Eslatma

`db.json`da 16 ta mahsulot, 9 ta kategoriya bor. Mahsulot rasmlari Unsplash'dan (internet kerak).

---
MARS SPACE • Frontend grade-up loyihasi
