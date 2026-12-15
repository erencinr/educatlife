# Educat Life ana sayfası

15 Aralık 2026 · Yerel önizleme · Türkçe

## Görsel karşılaştırma

| Görünüm | Referans | Tarayıcıda incelenen uygulama ve karşılaştırma |
| --- | --- | --- |
| İlk ekran | [Gönderilen örnek](tasarim/referans.png) · 2940 × 1418 piksel | [İki görünüm yan yana](http://127.0.0.1:5173/tasarim/kontrol.html) · Her bölüm 1470 × 709 CSS pikseli |
| Bahçeden tanıtıma geçiş | [Önceki düz kesim](tasarim/gecis-once.png) · 2872 × 884 piksel | [Eski ve yeni geçiş](http://127.0.0.1:5173/tasarim/kontrol.html?gecis) · Her kesit 1436 × 442 CSS pikseli |
| Mobil | Katalogdaki üç karakter | [Üç ekran](http://127.0.0.1:5173/tasarim/kontrol.html?mobil) · [Geçişin detayı](http://127.0.0.1:5173/tasarim/kontrol.html?telefon) |
| Masaüstü | Ortalanmış başlık, yüzen menü, karakterlerin ortasında eylem düğmesi | [1280 × 800 ve 1024 × 768](http://127.0.0.1:5173/tasarim/kontrol.html?laptop) · [1920 × 1080](http://127.0.0.1:5173/tasarim/kontrol.html?genis) |

Tarayıcı ekran görüntüleri oturumda incelendi. Kalıcı ekran görüntüsü yolu verilmediği için yukarıdaki bağlantılar aynı kareleri [kontrol sayfasında](tasarim/kontrol.html) canlı olarak yeniden gösterir. Bu sayfa ve referanslar geliştirme klasöründe kalır.

Kaynaklar 2× kabul edilerek yarı boyutta yerleştirildi. Yan yana iki görüntü aynı oranda küçültüldü. [Uygulama](http://127.0.0.1:5173/) ayrıca 1470 × 709 ve 390 × 844 CSS pikselinde 1× yoğunlukta incelendi. Varsayılan pencere 1280 × 720 CSS pikseli ve 2× yoğunlukta. Geçiş karşılaştırmasında bahçenin sonu her iki tarafta kesitin üstünden yaklaşık 197 CSS pikseli aşağıda.

## Görünüm

- **Düzen ve metin** — Örnekte kaydırma nedeniyle başlık menü arkasında kalıyor. Educat Life açılışında menü ile başlık ayrıldı. Türkçe program adı iki satır, 390 piksel genişlikte üç satır. Tanıtımın devamında katalog, sınıflar, öğrenci materyalleri, EducatHub ve aile katılımı var.
- **Tipografi ve renk** — Figtree ile lacivert başlık, turkuaz vurgu ve sarı düğmeler kullanıldı. Markanın İngilizce yazımı korunurken Türkçe başlıklarda noktalı İ kontrol edildi.
- **Görseller ve hareket** — Katalogdan alınan logo, ürünler ve sınıf çizimleri kullanıldı. İki ayrı bahçe çiziminde öğrenciler ve kedi metni çevreliyor. Kâğıt uçağın kesikli izi birlikte hareket ediyor. Ampulün ışığı yavaşça değişiyor. İki ayrı anda alınan yakın planlarda yüzlerin ve yazının konumu aynı kaldı. Giriş ekran dışına çıktığında hareket durdu. Hareket azaltma tercihinde CSS sabit resmi kullanıyor.

## Bulgular ve yeniden kontrol

| Önceki bulgu | Uygulanan değişiklik | Görsel veya işlevsel doğrulama |
| --- | --- | --- |
| P2 · Geniş, basık ekranda kedinin çenesi alt kenara dayanıyordu. | 1,9 ve üzeri en boy oranında başlık, açıklama ve düğmenin çevresindeki boşluklar azaltıldı. | 1470 × 709 görünümde üç yüz ve kedinin yakası görünüyor. Düğme ile kulaklar arasında yaklaşık 28 piksel var. |
| P2 · Bahçe düz bir çizgiyle bitiyordu. | Alt kenar üç karakterin altından geçen bir eğriyle kesildi. Programın üst boşluğu 1436 piksel genişlikte yaklaşık 108 pikselden 67 piksele indi. | İki 1436 × 442 kesitte üst çizgi hizalandı. Yeni sınır çiçeklerin arasında yükseliyor. 390 piksel genişlikte de üç karakter görünür. |
| P2 · Pencere kapatılınca odak sayfa gövdesine dönüyordu. | Pencere DOM'dan kaldırılmadan önce kapatılıyor. | Masaüstünde Katalog, telefonda Escape ile Menüyü aç düğmesi yeniden odaklandı. Menüden açılan katalog kapanınca kaydırma konumu korundu. |

## Etkileşimler ve kapsam

Programı Keşfet, menü bağlantıları, sınıf seçimi, materyal okları ve doğrudan ürün seçimi, EducatHub başlıkları, iletişim penceresi ve mobil menü kontrol edildi. Sekiz katalog resmi yüklendi. Büyütme, ileri, klavyeden geri ve Escape çalıştı. Dağıtım klasöründeki PDF kaynak dosyayla bayt düzeyinde aynı. Derleme ve dört otomatik test geçti.

Ana sayfanın son tarayıcı kontrolünde hata veya uyarı yoktu. Yalnızca yerel karşılaştırma sekmesinde kaynak adresi belirtilmeyen bir MutationObserver bildirimi görüldü. İki karşılaştırma karesi görsel olarak doğrulandı. Hareket azaltma tercihi kodda kontrol edildi. Harici hesaplara giriş, ileti gönderimi ve yayınlama yapılmadı.

Açık P0, P1 veya P2 bulgusu yok.

final result: passed
