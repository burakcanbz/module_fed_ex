## Vite Hot reload mekanizması nasıl çalışır ? 

- **Başlangıç:** Vite sunucusu index.html'e /@vite/client'ı ekler. Browser bu clientı kullanarak sunucuya bir WebSocket bağlantısı açar.

- **Dosya yükleme:** Tarayıcı her dosyayı HTTP ile ister. Sunucu dosyayı derlerken:
import satırlarını okuyup module graph'a kaydeder (kim kimi import ediyor, serverda bulunan bir veri yapısı),
dosyanın başına, onun URL'ini (örneğin /src/Button.tsx) kimlik olarak veren bir satır ekler.

- **Değişiklik:** Module'de bir dosya değiştirilip kaydedildiğinde işletim sistemi(HMR'daki değişikliği algılayan aslında işletim sistemi, fileWatch yapıyor) vite sunucusuna haber verir.

- **Karar:** Sunucu module graph'tan değişen dosyayı ve güncellemeyi kabul edecek dosyayı bulur (main.tsx, config.ts, *.ts filelar değilde, component filelar değişikliğin kabul edileceği dosyalar olarak tanımlıdır. Component based render). Kabul eden bir dosya yoksa sayfa komple yenilenir. (main.tsx, yada kullanılan başka bir file main.tsx'de importluysa tüm safya refresh edilir.)

- **Bildirim:** Sunucu WebSocket'ten sadece dosyanın URL'ini gönderir (tam url'i); içerik gönderilmez.

- **Güncelleme:** Tarayıcı aynı URL ile kayıtlı dosyayı bulur ve yeni halini HTTP ile indirir. vite serverın sunduğu diğer bir runtime olan React Refresh de bileşeni state'i koruyarak günceller.

## Module federation nasıl çalışıyor temel mantığı nedir ? 

# Module Federation (Vite) – Nasıl Çalışır?

## Temel Mantık

- **Ayrı uygulamalar:** Host ve remote ayrı projelerdir. Her birinin kendi sunucusu ve build'i vardır; ayrı ayrı geliştirilip yayınlanabilirler.
- **Expose:** Remote'un dışarıya açtığı modüller `exposes` ile belirtilir. Bu projede `./Mfe1` → `src/index.ts` olarak tanımlanmıştır ve `index.ts` dışarıya `App` bileşenini verir. Expose edilen modül yalnızca giriş noktasıdır; `App`'in import ettiği dosyalar (`Button.tsx` gibi) de onunla birlikte yüklenir.
- **remoteEntry.js:** Remote'un hangi modülleri sunduğunu ve bunların nasıl yükleneceğini tanımlayan bu dosya, federation eklentisi tarafından otomatik üretilir.
- **Remotes:** Host'ta `remotes` ayarı ile `remote` adlı uygulamanın `remoteEntry.js` adresi tanımlanır (`http://localhost:5174/remoteEntry.js`).
- **Çalışma anında yükleme:** Host'ta `import("remote/Mfe1")` satırı çalıştığında tarayıcı `remoteEntry.js`'i indirir ve `Mfe1` modülünü remote'un sunucusundan yükler. Remote'un kodu host'un build'ine dahil edilmez.
  - **Dev'de:** Dosyalar birleştirilmez. `index.ts`, `App.tsx`, `Button.tsx` ve CSS dosyaları import zincirine göre **tek tek**, her biri ayrı bir HTTP isteğiyle `5174`'ten indirilir.
  - **Build'de:** Remote'un dosyaları birkaç **chunk** içinde birleştirilir (örneğin `Mfe1-a1b2c3.js`). Tarayıcı önce `remoteEntry.js`'i, ardından gereken chunk'ları remote'un sunucusundan indirir. `remoteEntry.js`'in adı sabittir, chunk'ların adları ise hash içerir.
- **Shared:** React gibi ortak kütüphaneler paylaşılır. Kütüphaneyi ilk yükleyen uygulama onu ortak alana koyar, diğer uygulamalar oradan kullanır. `singleton: true` ayarı sayfada tek bir kopya bulunmasını garanti eder. React host'ta zaten yüklü olduğundan remote'un React kopyası indirilmez.
- **Sonuç:** Farklı sunuculardan gelen kod tek bir sayfada birlikte çalışır. Remote yeniden yayınlandığında host aynı adresteki yeni `remoteEntry.js`'i indirir; bu sayede host yeniden build edilmeden remote'un yeni sürümü kullanılır.

## HMR (yalnızca dev modda)

1. Remote'un dosyaları host sayfasına tek tek yüklenirken remote'un `/@vite/client` dosyası da yüklenir.
2. Bu client, tarayıcıdan remote'un sunucusuna (`5174`) bir WebSocket bağlantısı açar. Böylece host sayfasında iki WebSocket bulunur: biri host'un sunucusuna (`5173`), diğeri remote'un sunucusuna (`5174`).
3. `Button.tsx` değiştiğinde remote sunucusu değişikliği bu WebSocket üzerinden bildirir. Host'un sunucusu bu sürece dahil olmaz.
4. Host sayfasındaki remote client'ı bildirimi alır ve yalnızca değişen dosyayı `5174`'ten yeniden indirir. Dev modda dosyalar tek tek yüklendiği için bundle'ın tamamı yerine yalnızca ilgili dosyanın değiştirilmesi yeterlidir.
5. `remoteHmr: true` ayarı sayesinde host ve remote tek bir React Refresh runtime'ı kullanır. Bu sayede React, bileşeni state'i koruyarak günceller.

```
Tarayıcı (host sayfası, localhost:5173)
 ├── host'un /@vite/client'ı   ── WebSocket ──▶  host sunucusu (5173)
 └── remote'un /@vite/client'ı ── WebSocket ──▶  remote sunucusu (5174)
```