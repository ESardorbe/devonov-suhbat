# Xudoybergan Devonov bilan suhbat

Muzey ekrani uchun interaktiv 3D sahifa. Birinchi o'zbek fotografi va kinooperatori Xudoybergan Devonovning qomati sakkizta tayyor savolga ovoz bilan javob beradi, javob paytida tarixiy rasmlar chiqadi.

**[Ochib ko'rish](https://esardorbe.github.io/devonov-suhbat/)**

## Imkoniyatlar

- Savolga bosilsa, ovoz yangraydi, matn va rasmlar unga mos almashadi.
- Qomatni barmoq yoki sichqoncha bilan aylantirish mumkin.
- Ovoz sun'iy intellektda yaratilgan, bu sahifaning o'zida ham yozilgan.
- Kompyuterda savollarni `1`–`8` tugmalari bilan ham tanlasa bo'ladi.

## Lokal ishga tushirish

O'rnatish kerak emas, lekin fayllar HTTP orqali ochilishi kerak:

```bash
npx serve .
```

## Tuzilishi

| Fayl | Vazifasi |
|---|---|
| `index.html` | Sahifa va uslublar |
| `js/app.js` | Savollar, ovoz, rasmlar |
| `js/scene.js` | 3D sahna (three.js) |
| `js/data.js` | Matnlar, rasm izohlari, manbalar |
| `model.json` | 3D qomat |
| `ovoz/`, `rasm/` | Ovoz va rasm fayllari |

## Manbalar

Devonov nomidan aytiladigan javoblar uning tarjimai holidan olingan, hikoyachi matni ochiq manbalar asosida yozilgan. Tarixiy rasmlar Wikimedia Commons'dan. 3D qomat uning ikki surati asosida yasalgan, kiyim ranglari va suratda ko'rinmagan joylari taxminiy. To'liq ro'yxat sahifaning o'zida, "manbalar" bo'limida.
