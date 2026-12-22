# 03 · Animasyonlu kedi

Kod: `public/js/kedi.js` (davranış), `public/js/kedi-veri.js` (klip verisi). Dosyalar: `public/img/kedi/cat-*.webp`.

## Kaynak
Kullanıcının yapay zekâ ile ürettiği beyaz, uzun tüylü, anime çizim kedi videoları. Arka planları yapay zekâ ile (rembg, isnet-anime modeli) kare kare temizlendi, 12 fps sprite sheet'e (WebP) çevrildi.

## 7 klip
| Dosya | Video | Hareket |
|---|---|---|
| cat-sit | oturuyor, etrafa bakınıyor | ana duruş |
| cat-groom | oturup patisini yalıyor | çift kuyruk hatası temizlendi (sağdaki kuyruk silindi) |
| cat-yawn | oturuyor → gerinip esniyor | |
| cat-nap | gerinme pozundan önden yatıp uyuyor | |
| cat-lie | oturuyor → yere uzanıyor | |
| cat-doze | yatarken uyuyakalıyor | |
| cat-play | kıvrılmış uyku → uyanıp göbeğini açıyor → yan dönüp patisini yalıyor | |

Çıkarılanlar (kullanıcı isteği): yana dönüp profilden bakma, sırt üstü yuvarlanma. İlk denemelerdeki 3B (Three.js) kedi ve tek videolu kedi de kaldırıldı.

## Nasıl birleştirildi
- Tüm klipler aynı ölçeğe, aynı zemine ve aynı merkeze hizalandı (oturan kedilerde boy, yatanlarda genişlik + baş tarafı eşlendi). Her kare ayrıca zemine oturtuldu (yatarken kadrajda yukarı kayma düzeltildi).
- Aynı pozla biten/başlayan klipler doğrudan bağlanır; kalkma hareketleri videonun tersten oynatılmasıyla yapılır.
- Farklı açıdan iki geçişte kısa yumuşak geçiş (dissolve) var: oturma→uzanma (önden→çapraz) ve esneme→önden yatma (yandan→önden).
- 12 fps kareler arasında karışım yapılıyor; bazı hareketler ağır çekim (0.5–0.9x).

## Davranışlar (rastgele, kısa aralıklı)
- Oturma: 1,5–3,5 sn durup bakma, etrafa bakınma, pati yalama.
- Gerinme: esneyip geri oturur ya da önden yatıp uyur (5–11 sn).
- Uzanma: ağır çekimde yatar, 2,5–6 sn bakar; sonra uyur (5–12 sn) ya da kalkar.
- Önden uyurken: bazen kıvrılır → göbeğini açar → bazen yan dönüp patisini yalar → tekrar kıvrılır → uyanıp oturur.

## Dokunma tepkileri (pozuna göre)
| O an | Dokununca |
|---|---|
| oturuyor | esner, bakınır, yatar ya da pati yalar |
| uzanmış | kalkar ya da uykuya dalar |
| uzanmış uyuyor | uyanıp başını kaldırır |
| önden uyuyor | kıvrılıp göbeğini açar |
| kıvrılmış | göbeğini açar |
| göbeği açık | kıpırdanır (gıdıklanma), sonra tekrar kıvrılır |

Her dokunuşta pozuna uygun samimi bir cümle ("ne oldu yine? :)", "beni okşa, ben de sorunu cevaplayayım.", "hihi! gıdıklanıyorum!"…) + sorular çıkar: nereden alırım? · yeni parçalar · gözde ürünler · beden / kargo?. Aynı cümle arka arkaya gelmez. Balonda × kapatma tuşu var, Esc ile de kapanır, kendiliğinden de kapanır. Sepete ürün eklenince "iyi seçim…" der.

## Yükleme
Önce sadece cat-sit (~540 KB) yüklenir, diğerleri arka planda sırayla; cat-play (1 MB) yalnızca kedi uykuya dalınca yüklenir. Toplam ~4,5 MB. Masaüstünde oturan kedi ~150 px, mobilde ~93 px.

## Yeni hareket eklemek için video önerileri
- Yeşil düz zemin (#00FF00), gölgesiz; kamera sabit; kedi her videoda aynı boy ve konumda; kadraja sığsın.
- Her klip aynı oturma pozuyla başlayıp bitsin.
- Eksik geçişler için ideal: önden bakarak yere uzanan kedi; yandan bakarak yatıp uyuyan kedi.
- Dokunma tepkileri için gerçek videolar: kıvrılmışken dokununca uyanma, sırt üstü gıdıklanma, oturan kedinin okşanma tepkisi.
- Not: arka plan temizleme ve sprite üretim scriptleri (Python: rembg + OpenCV + Pillow) eski çalışma ortamındaydı ve silindi; yeni klip gelirse yeniden yazılır. Akış: kareleri 12 fps çıkar → isnet-anime ile arka planı sil → hizala (boy/genişlik + zemin) → WebP sprite sheet (sütun x satır) → manifeste ekle (fw, fh, cols, n, ax, ay).
