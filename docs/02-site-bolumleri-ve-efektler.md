# 02 · Site bölümleri ve efektler

Kod yeri: `public/js/efektler.js` (efektler), `public/js/uygulama.js` (mağaza mantığı), `public/css/stil.css` (stil).

## Genel
- **Yumuşak kaydırma:** Lenis. Üst katman açıkken durur; katmanlar `data-lenis-prevent` ile kendi içinde kayar.
- **İlerleme çubuğu:** en üstte 3px, lila→pembe→sarı→mint.
- **Film greni:** tüm sayfada hafif, hareketli SVG gürültü.
- **İmleç etiketi:** masaüstünde ürün kartlarının ve yeni sezon penceresinin üstünde "incele" yazan siyah hap imleci takip eder.
- **Başlık açılışları:** başlıklar alttan maske içinde yükselir; lookbook fotoğrafları perde gibi aşağıdan açılır (IntersectionObserver).
- **Kayan bantlar:** kaydırma hızına göre eğilir (skew).
- **Mıknatıs butonlar:** CTA ve kabin butonu imlece doğru çekilir.
- Hareket azaltma tercihi (prefers-reduced-motion) açıksa animasyonlar kapanır.

## Hero
Logo glifleri sayfa açılınca aşağıdan yükselir, fotoğraf bulanıktan netleşir. (Kepenk açılışı ve neon "açık" tabelası kullanıcı isteğiyle KALDIRILDI.)

## Plaka pop-up'lar (referans: kullanıcının gönderdiği Readymag reklam videosu)
Perçinli renkli plakalar fizikli düşer, sallanıp oturur.
- **Karşılama:** ilk girişte (oturum başına 1 kez) sol altta 3 plaka: "yeni sezon ✦ aut26 / win27", "flört club · loverboy · be chick", "mağazaya gir →". Siyah vida (×) ile ya da sayfa aşağı kayınca dökülür; 11 sn sonra kendisi kapanır.
- **Bildirimler:** ürün sayfasında "önce bir beden seç", "sepete eklendi ✓", "favorilere eklendi ♥", "kombin sepette ✓" plaka olarak üstten düşer.

## Yeni sezon (askılık bölümünün yerine)
Referans: emergenceprojects.com minimalliği (site o sırada açılamadı, tarz yorumlandı) + Readymag videosundaki "plakalar arasından içerik kayar" efekti.
- Açık zemin, ortada pencere; üstte sarı, altta pembe ve lila plakalar.
- Kaydırdıkça ilk 8 ürün pencere içinde sırayla değişir; görsel maske içinde parallax yapar, her üründe kısa duraklama var.
- Bölüme girerken plakalar eğik düşer, kaydırdıkça düzleşir.
- Masaüstünde solda 01–08 ürün listesi (tıklayınca o ürüne kayar), sağda büyük sayaç + ad + fiyat. Mobilde liste gizli, sayaç küçük.
- Pencereye tıklayınca ürün sayfası açılır.

## Lookbook
2 sütun fotoğraf. 7 Kasım'da iki fotoğraf değişti: şahin (okla vurulmuş kuş) yerine kırmızı-sarı saten ceketli kadın, lansman afişi yerine siyah kombinli kadın (görsel anahtarları hâlâ `hawk` ve `poster`).

## Kabin
- 250vh yüksekliğinde, ekrana sabitlenen bölüm. Kaydırdıkça **siyah kadife perde** iki yana açılır.
- Perde her biri 13 kıvrım şeridinden oluşur; açılırken kıvrımlar kenarda toplanır, açılma hızına göre sallanır, kapalıyken hafif kıpırdar. Mobilde salınım şerit genişliğine göre sınırlı.
- Pirinç korniş ve halkalar, üstte tabela: "kabin 01 · dolu" → açılınca "boş".
- Aynada manken; perde açılınca sırayla rastgele kombinler (SVG kıyafet çizimleri) giydirilir, altında "deneniyor: …".
- "kabine gir" butonu kombin stüdyosunu açar.

## Let love destroy you
Kaydırdıkça ortadan büyüyen daire içinde **ok/yay videosu** (kız + erkek, ok ve yay — `public/video/rev.mp4`, 455 KB, sessiz döngü). Tam açılınca ekranı tamamen kaplar (object-fit: cover, kadraj yukarıda: yüzler, yay ve ok görünür; yatay ekranda bacakların bir kısmı kırpılır). Video sadece görünürken oynar.

## Sepet ve ürün sayfası
- **Sepet = fiş:** termal fiş görünümü, zikzak alt kenar, fiş no + tarih/saat, barkod, "teşekkürler ✦ let love destroy you". İlk açılışta yazıcıdan basılıyormuş gibi açılır.
- **Sepete uçuş:** eklenen ürünün görseli üst başlıktaki "sepet" butonuna uçar, sayaç zıplar.
- **Ürün görseli:** fareyle 3B eğilir; köşede sallanan fiyat etiketi.
- Üst katman başlığında "← geri · sepet (n) · kapat ✕".

## Arkadaşın kodunda düzeltilenler
- Görsellerdeki Instagram arayüz ikonları temizlendi (inpaint).
- Mağaza menüsündeki satırlar ekranı iki kez açıyordu (geri tuşuna iki kez basmak gerekiyordu) — düzeltildi.
- Üst katmanlar açıkken sepete ulaşılamıyordu — başlığa sepet butonu eklendi.
