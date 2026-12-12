# Haberim

Kişisel haber ve gündem merkezi. Mobil uyumlu, GitHub Pages üzerinde yayınlanabilir bir PWA arayüzü.

## Özellikler
- Türkiye, dünya, teknoloji, Apple ve ekonomi kategorileri
- RSS kaynaklarından haber akışı, kısa özetleri kartların içinde gösterme ve yinelenen bağlantıları ayıklama
- Kaynak ekleme, etkinleştirme ve silme
- Arama, sıralama ve manuel yenileme
- Uygulama açık ve görünürken 15 dakikada bir yenileme
- Son haberleri tarayıcıda önbelleğe alma
- Telefon ana ekranına eklenebilir PWA

## Önemli notlar
- Kaynak listesi ve haber önbelleği şimdilik kullanılan tarayıcıda saklanır.
- RSS akışları bu ilk sürümde CORS.dev genel proxy'si üzerinden alınır ve tarayıcıda XML olarak ayrıştırılır. Proxy üçüncü taraf bir hizmettir; ücretsiz kullanımda yanıt boyutu ve hız sınırları bulunur.
- Yabancı kaynaklardan gelen ilk 18 haberin başlık ve kısa açıklamaları, herkese açık Google Translate web uç noktası üzerinden tarayıcıda Türkçeye çevrilmeye çalışılır. Bu resmî/garantili bir API değildir; servis erişilemezse içerik orijinal dilinde kalır.
- Piyasa fiyatları alanı şimdilik veri göstermeyen bir taslaktır. Güvenilir ve kaynak/son güncelleme bilgisi sunan fiyat API'si bağlanmadan fiyat gösterilmez.
- Arka planda zamanlanmış haber toplama, push bildirim veya kapalıyken güncelleme yapılmaz. Otomatik yenileme yalnızca sayfa görünürken çalışır.

## GitHub Pages
Repository Settings → Pages → Deploy from a branch → Branch: `main` → Folder: `/ (root)` → Save.
