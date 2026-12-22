# 05 · Yapılacaklar ve açık notlar

## Bekleyen
1. **Shopier ürünleri:** Kullanıcı https://www.shopier.com/melongeneCo'daki ürünlerin eklenmesini istedi. Shopier ve melongeneco.art otomatik erişime kapalı, Claude in Chrome o an bağlı değildi → eklenemedi. Sitede 22 ürün var (Shopier ID'li; büyük ihtimalle aynı mağazadan). Yapılacak: bilgisayardan Chrome (Claude uzantısı) açıkken mağazayı gezip yeni/farklı ürünleri al, ya da kullanıcı mağaza + ürün sayfası ekran görüntülerini göndersin. Ürün verisi formatı: `["ad","fiyat",shopierID,"Kategori"]` (`public/js/urunler.js`).
2. **Gerçek ürün fotoğrafları:** Ürünler 12 kampanya fotoğrafını paylaşıyor. Asıl ürün çekimleri gelirse katalog ve yeni sezon bölümü çok daha gerçek görünür. Arka planı temizlenmiş PNG'ler olursa kabindeki SVG kıyafet çizimleri yerine gerçek kıyafetler konabilir.
3. **Kedi için ek videolar** (bkz. 03): iki geçişi kusursuz yapacak videolar + gerçek dokunma tepkisi videoları.

## Teknik notlar
- Ödeme sayfası bir taslak; gerçek ödeme Shopier'de. Kart bilgisi toplanmıyor.
- Kargo/beden soruları için e-posta: melongenecommunity@gmail.com.
- emergenceprojects.com hiç açılamadı; "minimal" yorum genel tarzdan yapıldı. İstenirse site açılınca birebir uyarlanabilir.
- Kedi sprite'ları ~4,5 MB; mobilde veri dostu olsun diye kademeli yükleniyor.
- Geliştirme sırasında kullanılan Python build scriptleri ve video kareleri eski ortamla birlikte silindi; çalışan son hal `public/` klasöründe.
