## Vite Hot reload mekanizması nasıl çalışır ? 

1- Başlangıç: Vite sunucusu index.html'e /@vite/client'ı ekler. Bu client sunucuya bir WebSocket bağlantısı açar.

2- Dosya yükleme: Tarayıcı her dosyayı HTTP ile ister. Sunucu dosyayı derlerken:
import satırlarını okuyup module graph'a kaydeder (kim kimi import ediyor),
dosyanın başına, onun URL'ini (örneğin /src/Button.tsx) kimlik olarak veren bir satır ekler.

3- Değişiklik: Bir dosyayı kaydettiğinde işletim sistemi sunucuya haber verir.

4- Karar: Sunucu module graph'tan değişen dosyayı ve güncellemeyi kabul edecek dosyayı bulur. Kabul eden bir dosya yoksa sayfa komple yenilenir.

5- Bildirim: Sunucu WebSocket'ten sadece dosyanın URL'ini gönderir; içerik gönderilmez.

6- Güncelleme: Tarayıcı aynı URL ile kayıtlı dosyayı bulur ve yeni halini HTTP ile indirir. React Refresh de bileşeni state'i koruyarak günceller.