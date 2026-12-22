# melongene co.

Statik mağaza sitesi. Derleme yok; `public/` Cloudflare Pages'te doğrudan yayınlanır. Gizli anahtarlar (PayTR) repoya asla yazılmaz, Cloudflare ortam değişkenlerinde durur. Dosya haritası README.md içinde.

- Türkçe, kısa ve net konuş. Sitedeki metinler küçük harfli ve samimi.
- Scriptler klasik script, global değişken paylaşıyor (`IMG`, `P`, `SV`, `$`, `PR`...). `index.html` içindeki sıra korunmalı.
- Ürün verisi yalnızca `public/js/urunler.js` içinde. Fiyat ve ürün uydurma; kaynak Shopier.
- `public/js/basliklar-svg.js` ve `kedi-veri.js` üretilmiş veri, elle düzenleme.
- İstenmeyenler: kepenk, neon tabela, askılık, mor perde. Kedi sağ altta sabit kalır, yürümez.
- Gerçek ödeme Shopier'de; kart bilgisi toplanmaz.
- Değişiklikten sonra 390px ve 1280px genişlikte kontrol et, `docs/04-degisiklik-gecmisi.md` dosyasına satır ekle.
- Bekleyen işler: `docs/05-yapilacaklar-ve-notlar.md`.
