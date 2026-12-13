# Afet Bağış Takip

Afet yardımlarında bağışları, tedarikçi ödemelerini ve ailelere yapılan teslimleri bir Ethereum akıllı sözleşmesinde izleyen ders projesi.

[Canlı demo · Sepolia](https://afet-bagis-takip.vercel.app) · [Kaynak kod](https://github.com/HakanGnes/afet-bagis-takip)

Yönetici harcama planını kesinleştirir. Üç STK kendi adresinden katılımı kabul edince bağışlar açılır. Aynı aşamada aynı dosya özeti iki farklı STK’dan oy aldığında ödeme yapılır. Belgenin doğruluğunu STK’lar değerlendirir. Süre sonunda kalan bakiye, tamamlanan kampanyalar dahil, ilk geçerli iade talebinde sabitlenen havuzdan bağış oranına göre geri alınabilir. Tam sayı bölmesinden kalan küsurat sözleşmede kalır.

Aile kimliği teslim kodlarından bağımsızdır. Kartta sekiz tek kullanımlık kod vardır. Bir ziyarette birden çok talep tek kodla karşılanabilir. Talebi oluşturan veya aileyi kaydeden STK o talebin teslimini kaydedemez. Otuz gün kuralı aile ve kategori bazında izlenir.

## Klasörler

| Yol | İçerik |
|---|---|
| `contracts/YardimKampanyasi.sol` | Kampanya sözleşmesi |
| `contracts/YardimKampanyasi.t.sol` | Solidity testleri ve yerel geri çağrı testi |
| `hardhat.config.ts` | Solidity 0.8.34, ağlar ve derleme profilleri |
| `scripts/olcum.ps1` | İki profil için testler, boyutlar ve işlem makbuzları |
| `web/src/` | React, viem, sekiz adım ve kayıt paneli |
| `web/scripts/sync-abi.mjs` | Derlenen ABI ve oluşturma kodunu web uygulamasına aktarır |

## Teknoloji ve kurulum

Sözleşme Solidity 0.8.34 ile derlenir. Projede Hardhat 3 ve viem araç takımı bulunur. Web arayüzü React 18, TypeScript 5, viem 2 ve Vite 6 kullanır. Windows üzerinde Node.js 24 ve PowerShell 7 ile proje kökünden çalışın. Tam paket sürümleri ilgili `package-lock.json` dosyalarındadır.

İlk web kurulumu için boş bir çalışma kopyasında şu komutu çalıştırın. `npm ci` varsa ilgili `node_modules` içeriğini temizler.

```powershell
npm.cmd --prefix web ci --ignore-scripts --no-audit --no-fund --allow-git=none
```

Kök kilit dosyasında `forge-std` 1.17.0 bir GitHub bağımlılığıdır. Git erişimi kapalı bir ortamda kök kurulumu yapmayın. Aşağıdaki Foundry yolu için kök `node_modules` klasörü gerekmez.

## Yerel test ve A/B ölçümü

A sürümü için `5ee5e92` kaynak kopyasını, B sürümü için bu proje kökünü kullanın. A kopyasında `contracts` dizini bulunmalıdır. Araç dizininde `forge.exe`, `anvil.exe`, `cast.exe`, `solc.exe` ve `forge-std-1.17.0/src/Test.sol` mevcut olmalıdır. Kullanılan sürümler Foundry 1.10.1 ve solc 0.8.34'tür. Aşağıdaki örnek, her iki yolun da PowerShell değişkenlerinde tanımlandığını varsayar.

```powershell
.\scripts\olcum.ps1 -AKaynak $AKaynak -AracDizini $AracDizini
```

Betik kaynakları `olcum-AB-YYYYMMDD-HHMMSS` altında A ve B klasörlerine kopyalar. İki sürümü de Osaka EVM için derler. `default` profilinde iyileştirici kapalıdır. `production` profilinde açıktır ve `runs = 200` kullanılır. Forge testlerinin adları ve sayıları kaynakla karşılaştırılır. Her profilde ayrı bir Anvil süreci açılır ve test işlemleri yerel zincirde yürütülür.

- `test.log` testleri ve fonksiyon istatistiklerini içerir.
- `makbuzlar.json` ham işlemleri ve makbuzları içerir. Etiketsiz işlemler senaryoyu hazırlar.
- `gas.json` her işlem için yeni kampanyalarda alınmış üç başarılı makbuzun `gasUsed` değerlerini ve medyanını verir. İlk ve ikinci onaylar ile iadeler ayrı ölçülür. ETH karşılığı 1 gwei varsayımına dayanır. 500 aile değeri doğrusal tahmindir.
- `derleme.json` oluşturma ve çalışma zamanı boyutlarını verir. EIP-170 karşılaştırmasında çalışma zamanı boyutu kullanılır.
- `karsilastirma.json` ve `ozet.json` iki sürümün sonuçlarını bir araya getirir.

## Arayüzü yerelde çalıştırma

Arayüzün ABI ve oluşturma kodu `web/src/contract/YardimKampanyasi.ts` dosyasındadır. Sözleşme değiştiğinde B'nin güncel `production` çıktısını kullanın. Foundry ölçümünden sonra aşağıdaki komutlarda `$olcum` değişkenine üretilen klasörün yolunu verin. Bu örnek mevcut bir derleme dosyasının üzerine yazmadan önce durur.

```powershell
$hedef = 'artifacts/contracts/YardimKampanyasi.sol/YardimKampanyasi.json'
if (Test-Path -LiteralPath $hedef) { throw 'Önce mevcut derleme çıktısını kontrol edin.' }
New-Item -ItemType Directory -Path (Split-Path $hedef) -Force | Out-Null
Copy-Item -LiteralPath "$olcum/B/production/YardimKampanyasi.json" -Destination $hedef
npm.cmd --prefix web run sync-abi
```

Bir terminalde yerel ağı, diğerinde arayüzü başlatın. İki ağ sürecini aynı bağlantı noktasında birlikte çalıştırmayın.

```powershell
& "$AracDizini\anvil.exe" --host 127.0.0.1 --port 8545 --chain-id 31337 --hardfork osaka --quiet
```

```powershell
npm.cmd --prefix web run dev
```

Ağ profili arayüzde “Yerel Hardhat ağı” olarak görünür. Anvil aynı yerel bağlantı adresi, zincir kimliği ve test hesaplarıyla çalışır. Arayüzün sekiz adımı için [web açıklamalarına](web/README.md) bakın.

## Hardhat ile çalışma

Kök bağımlılıklarının erişilebilir olduğu yeni bir çalışma kopyasında kurulum komutu `npm.cmd ci` şeklindedir. Hardhat zaten kuruluysa aşağıdaki komutlar yerel yürütülebilir dosyayı kullanır. Web eşitlemesinden önce en son `production` profili derlenmelidir.

```powershell
foreach ($profil in 'default','production') {
    .\node_modules\.bin\hardhat.cmd build --build-profile $profil --force
    .\node_modules\.bin\hardhat.cmd test solidity --build-profile $profil
}
npm.cmd --prefix web run sync-abi
```

## Web derlemesi ve test sınırları

`npm.cmd --prefix web run build:sepolia` yerelde TypeScript kontrolü yapar ve `web/dist` üretir. Bu komut yayın veya sözleşme dağıtımı yapmaz. Canlı bağlantı farklı bir sürümü gösterebilir. Yeni bir kampanya yeni bir sözleşme kullanır.

**Yalnızca test amaçlıdır.** Gerçek para, yararlanıcı bilgisi veya hassas belge kullanmayın. Yerel hesaplar herkese açık test anahtarları kullanır. Sepolia modundaki yedi test cüzdanının anahtarları ve örnek aile kartı tarayıcıda saklanır. Teslim kodu işlem girdisinde görünür. Tek kullanımlık kodlar fiziksel teslimi, farklı adresler de kurumların bağımsızlığını kanıtlamaz. Simülasyon ile işlemin gerçekleştiği an arasında durum değişebilir.
