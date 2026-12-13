# Afet Bağış Takip

[Canlı demo](https://afet-bagis-takip.vercel.app) · [Demoyu çalıştırma](web/README.md)

Örnek kampanyada iki bağışçı, bir konteyner kent için 500 battaniyenin satın alınmasına ve bölgeye gönderilmesine katkıda bulunuyor. Satın alma ve sevkiyat için ayrı ayrı ödeme yapılıyor.

Yönetici harcama planını kesinleştiriyor. Üç STK da plana katılınca kampanya bağışa açılıyor. Her aşamada iki STK aynı dosya özetini onaylarsa sözleşme tedarikçiye ödeme yapıyor. Fatura dosyası tarayıcıda kalıyor.

Teslim sırasında aileden cüzdan istenmiyor. Görevli, ailenin kartındaki tek bir kodla aynı ziyarette birden fazla talebi karşılayabiliyor. Aileyi kaydeden veya talebi açan STK o talebin teslimini bildiremiyor. Süre sonunda bağışçılar kalan bakiyeden bağışları oranında iade alabiliyor.

## Kurulum

Node.js 24 ile proje kökünde çalıştırın.

```sh
npm ci
npm --prefix web ci
```

## Sözleşme ve testler

Sözleşme ve Solidity testleri [contracts](contracts) klasöründe. Hardhat ile testleri çalıştırmak ve arayüzün kullandığı sözleşmeyi güncellemek için aşağıdaki komutları kullanın.

```sh
npx hardhat test solidity
npx hardhat build --build-profile production --force
npm --prefix web run sync-abi
```

Arayüz, derleme çıktısı yoksa depodaki [ABI ve oluşturma kodunu](web/src/contract/YardimKampanyasi.ts) kullanır. Sözleşmeyi değiştirdiyseniz yeni bir kampanya başlatın.

## İşlem maliyetlerini karşılaştırma

Rapordaki ölçümlerde başlangıç sürümü olarak [5ee5e92](https://github.com/HakanGnes/afet-bagis-takip/tree/5ee5e92dd51a60234eb6e94a666c9f230b695e35) kullanıldı. Sonuçları yeniden almak için bu sürümü ayrı bir klasöre çıkarın. Windows'ta PowerShell 7 ile proje kökünden çalıştırın.

```powershell
.\scripts\olcum.ps1 -AKaynak 'C:\proje\ilk-surum' -AracDizini 'C:\proje\araclar'
```

Örnekteki yolları kendi klasörlerinize göre değiştirin. İlk klasörde `contracts`, araç klasöründe Foundry 1.10.1 (`forge.exe`, `anvil.exe`, `cast.exe`), Solidity 0.8.34 (`solc.exe`) ve `forge-std-1.17.0/src` olmalı. Ölçüm için web bağımlılıklarını kurmak yeterli.

Betik iki sürümü de iyileştirici kapalı ve açıkken sınar. Her işlemi yerel Anvil ağında üç kez ölçer. Sonuçlar `olcum-AB-*` klasöründeki `ozet.json` ve `karsilastirma.json` dosyalarına yazılır.
