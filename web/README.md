# Afet Bağış Takip arayüzü

React arayüzü yedi test hesabı adına işlem gönderir. [Ana README](../README.md) kurulum, derleme ve yerel ağ komutlarını içerir.

## Çalıştırma

Yerel ağ için zincir kimliği 31337 ve bağlantı adresi `http://127.0.0.1:8545` olmalıdır. Yerel Hardhat düğümü veya aynı test hesaplarını kullanan Anvil çalışırken proje kökünde `npm.cmd --prefix web run dev` komutunu kullanın. Tarayıcıda Vite'ın gösterdiği yerel adresi açın. Zaman ilerletme yalnızca yerel ağda kullanılabilir.

`npm.cmd --prefix web run sync-abi` derlenmiş sözleşmenin ABI ve oluşturma kodunu günceller. Derleme dosyası yoksa mevcut TypeScript kopyası korunur. Yeni bir sözleşme sürümüne geçerken bu kopyanın güncel `production` çıktısıyla eşleştiğini kontrol edin.

`npm.cmd --prefix web run build:sepolia` yalnızca yerel bir derlemedir. Sepolia profili test cüzdanlarını ve kampanya süresini yöneten ek bir hazırlık ekranı içerir. Eski bir sözleşme adresi güncel arayüzle uyumlu olmayabilir.

## Sekiz adım

| Adım | İşlev |
|---|---|
| 1. Kampanyayı kur | Yönetici taslağı oluşturur ve planı kesinleştirir. Üç STK katılımını ayrı ayrı kabul eder. |
| 2. Bağış topla | Katılım tamamlandıktan sonra iki örnek bağışçı işlem gönderebilir. |
| 3. Aşamayı onayla | Faturanın ham baytlarından Keccak-256 özeti hesaplanır. Aynı içerikli farklı adlar aynı özeti verir. Farklı özete verilen oy kaydedilir. Ödeme için aynı özette iki oy gerekir. |
| 4. Aileyi kaydet | Sabit aile kimliği ve sekiz kodun özetleri kaydedilir. Kullanılmış kodlar kartta işaretlenir. |
| 5. İhtiyaç talebi | Talebi oluşturan STK kendi talebini doğrulayamaz. Tablo kategori başına açık talep sayısını gösterir. Aciliyet bilgi amaçlıdır. |
| 6. Teslim et | Teslimi kaydeden STK hem aileyi kaydedenden hem talebi oluşturandan farklı olmalıdır. Bir toplu teslim bir kod tüketir. |
| 7. 30 gün kuralı | Bekleme süresi aile ve kategoriye bağlıdır. Yeni kod bu süreyi sıfırlamaz. |
| 8. Kampanya sonu ve iade | Süre dolduktan sonra ilk geçerli talep kalan havuzu sabitler. Her bağışçı kendi payını alır. |

**Hatalı işlemleri göster** seçeneği ek kontrolleri açar. Simülasyonda reddedilen denemeler yerel ekranda görünür. Zincire gönderilen bir işlem geri alınırsa ücret doğabilir. Sadece örnek dosyalar ve test hesapları kullanın.
