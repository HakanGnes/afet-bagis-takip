# Afet bağışı takip demo sitesi

Yerel ağı sunum sırasında kullanabilirsin. Sepolia'da ise kampanya bağlantısını paylaşabilir ve işlemleri Etherscan'de görebilirsin.

## 1. Yerel ağda çalıştırma

[Kurulumu](../README.md#kurulum) tamamladıktan sonra proje kökünde iki terminal aç.

İlk terminalde yerel ağı başlat ve açık bırak.

```sh
npx hardhat node
```

İstersen aynı adreste Anvil de kullanabilirsin. Bu durumda ilk terminalde yalnızca şu komutu çalıştır.

```sh
anvil --host 127.0.0.1 --port 8545 --chain-id 31337 --hardfork osaka
```

İkinci terminalde siteyi başlat.

```sh
cd web
npm run dev
```

Terminalde çıkan adresi tarayıcıda aç. Sol menüdeki adımları sırayla izleyebilirsin.

- **Aşamayı onayla** adımında aynı dosyayı farklı bir adla seçsen de özet değişmez. İki farklı içeriğe verilen oylar bir araya gelmez.
- **Teslim et** adımında birden fazla talep seçsen de karttan tek kod kullanılır.
- **30 gün kuralı** adımında zamanı ileri sarıp aynı kategoride yeniden talep açabilirsin.
- **Kapanış ve iade** adımında kampanya süresini bitirip iki bağışçının paylarını kontrol edebilirsin.

**Hatalı işlemleri göster** seçeneğiyle aynı STK'nın ikinci kez oy vermesi gibi durumları deneyebilirsin. **Demoyu sıfırla** kampanyayı ekrandan kaldırır. Yerel ağın saatini ve hesap bakiyelerini sıfırlamak için ağ sürecini yeniden başlat.

## 2. Sepolia'da çalıştırma

Proje kökünden çalıştır.

```sh
cd web
npm run dev:sepolia
```

1. **Hazırlık** ekranında yönetici adresini kopyala. Ekrandaki bağlantıdan bu adrese Sepolia test ETH'si iste.
2. **Bakiyeleri yenile** düğmesine bas. Bakiye geldiğinde **Rollere test ETH dağıt** seçeneğini kullan.
3. **Kampanyayı kur** adımında süreyi seç. Varsayılan süre 20 dakika. Kurulumdan sonra **Linki kopyala** ile kampanyayı salt okunur olarak paylaşabilirsin.

Sepolia'da zamanı ileri alamazsın. İade için kampanya süresinin, aynı kategoride yeni talep için teslimden sonra 30 günün geçmesi gerekir.

Site yedi deneme cüzdanının anahtarlarını bu tarayıcıda saklar. Yalnızca test ETH'si ve örnek veriler kullan. Teslim kodu işlem verisinde görülebilir.

## 3. Siteyi derleme

`web` klasöründe `npm run build:sepolia` komutu siteyi `dist` klasörüne derler. Bu komut sözleşme dağıtmaz. GitHub Pages kullanıyorsan `npm run yayinla` derleme sonucunu `gh-pages` dalına gönderir.
