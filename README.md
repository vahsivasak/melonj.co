# melongene co.

Online mağaza sitesi (v9). Düz HTML, CSS ve JavaScript; derleme adımı yok.

## Neyi nerede değiştiririm?

| İstek | Dosya |
|---|---|
| Ürün adı, fiyat, yeni ürün, ürün fotoğrafı eşlemesi | `public/js/urunler.js` |
| Sayfadaki yazılar ve bölümler | `public/index.html` |
| Renkler ve görünüm | `public/css/stil.css` (en üstteki değişkenler), `public/css/duzeltmeler.css` |
| Menü, ürün listeleri, kaydırma | `public/js/ana-sayfa.js` |
| Ürün sayfası, sepet, hesap, arama, kombin | `public/js/uygulama.js` |
| Yeni sezon, kabin perdesi, plakalar | `public/js/efektler.js` |
| Kedinin davranışı ve sözleri | `public/js/kedi.js` |
| Fotoğraflar, kedi, video, fontlar | `public/img/`, `public/video/`, `public/fonts/` |

Script sırası önemli: `index.html` sonundaki sırayı bozma.

## Bilgisayarda açma

`npm start` yaz, çıkan adresi tarayıcıda aç. (Python varsa: `python3 -m http.server -d public`)

## Yayına alma

Cloudflare Pages bu repoya bağlı. Ayarlar: Framework preset **None**, build komutu **boş**, build output directory **public**. `main` dalına gelen her değişiklik siteyi kendiliğinden yeniler.

Notlar ve kararlar `docs/` içinde.
