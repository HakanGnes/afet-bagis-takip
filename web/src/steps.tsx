import { useEffect, useRef, useState, type ReactNode } from "react";
import { parseEther, type Hash } from "viem";
import { Simge } from "./components/Simge";
import { Eylem, type EylemSonucu } from "./components/Eylem";
import { AG, ROLLER, adres, gezginAdres, type RolId } from "./lib/chain";
import { eth, kisa } from "./lib/bicim";
import {
  ACILIYET,
  ASAMALAR,
  DAGITIM_HEDEFI,
  KATEGORILER,
  TALEP_DURUMLARI,
  dagitimToplami,
  kanitHash,
  kodHash,
  tahminiZincirSaati,
  type AileKarti,
  type Durum,
  type ZincirOlayi,
} from "./lib/kampanya";

/** Talep formunda her kategori için bir satır */
export interface TalepSatiri {
  secili: boolean;
  adet: number;
  aciliyet: number;
}

export type TalepFormu = TalepSatiri[];

export const VARSAYILAN_TALEP_FORMU: TalepFormu = [
  { secili: true, adet: 2, aciliyet: 2 }, // Gıda
  { secili: true, adet: 4, aciliyet: 3 }, // Battaniye
  { secili: true, adet: 1, aciliyet: 1 }, // Hijyen
  { secili: false, adet: 1, aciliyet: 2 }, // Bebek maması
  { secili: true, adet: 1, aciliyet: 3 }, // Isınma
  { secili: false, adet: 3, aciliyet: 1 }, // Giyim
];

export interface Baglam {
  durum: Durum | null;
  olaylar: ZincirOlayi[];
  bakiyeler: Record<RolId, bigint> | null;
  basladi: boolean;
  saltOkunur: boolean;
  hileGoster: boolean;
  mesgul: string | null;
  ilerleme: string | null;
  sonuclar: Record<string, EylemSonucu>;
  calistir: (id: string, rol: RolId, fonksiyon: string, args?: readonly unknown[], deger?: bigint) => void;
  kampanyaBaslat: () => void;
  dagit: () => void;
  bakiyeYenile: () => void;
  zamanSar: (id: string, saniye: number) => void;
  sureDakika: number;
  setSureDakika: (v: number) => void;
  kart: AileKarti;
  kartKayitli: boolean;
  kullanilan: Set<string>;
  miktarlar: Record<"ayse" | "mehmet", string>;
  setMiktar: (kim: "ayse" | "mehmet", v: string) => void;
  talepFormu: TalepFormu;
  setTalepFormu: (f: TalepFormu) => void;
  teslimKodu: string;
  setTeslimKodu: (v: string) => void;
  /** Teslim adımında işareti kaldırılan (bu dağıtımda teslim edilmeyecek) talepler */
  teslimHaric: number[];
  setTeslimHaric: (v: number[]) => void;
}

export interface Adim {
  /** Rayda görünen numara; hazırlık adımı 0 */
  no: number;
  kisaAd: string;
  baslik: string;
  icerik: (b: Baglam) => ReactNode;
}

const UYDURMA_KOD = "XXXX-XXXX-XXXX-XXXX";
const GUN = 24 * 60 * 60;

function E(b: Baglam, p: Omit<Parameters<typeof Eylem>[0], "sonuc" | "mesgul">) {
  if (b.saltOkunur) return null;
  if (p.hile && !b.hileGoster) return null;
  const kampanyaGerekmez = p.id === "kur" || p.id === "dagit";
  return (
    <Eylem
      key={p.id}
      {...p}
      sonuc={b.sonuclar[p.id]}
      mesgul={b.mesgul}
      bekleyenYazi={b.mesgul === p.id && b.ilerleme ? b.ilerleme : p.bekleyenYazi}
      devreDisi={p.devreDisi || (!b.basladi && !kampanyaGerekmez)}
    />
  );
}

function miktarOku(v: string): bigint | null {
  try {
    const temiz = v.replace(",", ".").trim();
    if (!temiz) return null;
    return parseEther(temiz);
  } catch {
    return null;
  }
}

function ailedenTalepler(b: Baglam) {
  if (!b.durum) return [];
  if (b.saltOkunur) return b.durum.talepler; // paylaşılan kampanyada aile kodunu bilmiyoruz
  return b.durum.talepler.filter((t) => t.aileId.toLowerCase() === b.kart.aileId.toLowerCase());
}

function sonTalep(b: Baglam, durum: number) {
  const liste = ailedenTalepler(b).filter((t) => t.durum === durum);
  return liste.length ? liste[liste.length - 1] : undefined;
}

function BaslamadiNotu({ b }: { b: Baglam }) {
  if (b.saltOkunur) {
    return (
      <p className="not">
        Bu adımın işlemlerini kampanyayı başlatan kişi yapar. Sonuçları sağdaki defterde, zincirden okunmuş olarak
        görüyorsun.
      </p>
    );
  }
  if (b.basladi) return null;
  return <p className="not not--uyari">Bu adımı denemek için önce "Kampanyayı kur" adımında kampanyayı başlat.</p>;
}

function Neden({ children }: { children: ReactNode }) {
  return (
    <div className="neden">
      <h3><Simge ad="bilgi" boy={16} /> Neden önemli?</h3>
      {children}
    </div>
  );
}

function Hileler({ b, children, baslik = "Hatalı işlem denemeleri" }: { b: Baglam; children: ReactNode; baslik?: string }) {
  if (!b.hileGoster || b.saltOkunur) return null;
  return (
    <section className="hileler">
      <h3>{baslik}</h3>
      <p className="hileler__giris">
        Her denemenin sonucunu düğmenin altında görebilirsin.
      </p>
      {children}
    </section>
  );
}

function DosyaSec({ etiket, degistir, kilitli, ozet }: {
  etiket: string;
  degistir: (hash: Hash | null) => void;
  kilitli: boolean;
  ozet: Hash | null;
}) {
  const sira = useRef(0);
  const [mesaj, setMesaj] = useState("");
  const [ad, setAd] = useState("");
  const [kopya, setKopya] = useState("");
  async function oku(dosya?: File) {
    const id = ++sira.current;
    setAd(dosya?.name ?? "");
    setKopya("");
    degistir(null);
    if (!dosya) { setMesaj(""); return; }
    if (!dosya.size) { setMesaj("Boş dosya seçilemez."); return; }
    setMesaj("İçerik okunuyor…");
    try {
      const hash = await kanitHash(dosya);
      if (id !== sira.current) return;
      degistir(hash);
      setMesaj("");
    } catch {
      if (id === sira.current) setMesaj("Dosya okunamadı. Yeniden seçin.");
    }
  }
  async function kopyala() {
    if (!ozet) return;
    const id = sira.current;
    try {
      await navigator.clipboard.writeText(ozet);
      if (id === sira.current) setKopya("Kopyalandı");
    } catch {
      if (id === sira.current) setKopya("Tam özeti seçip kopyalayabilirsin.");
    }
  }
  return (
    <div className="dosya">
      <label className="dosya__sec">
        <input type="file" aria-label={etiket} disabled={kilitli} onChange={(e) => void oku(e.target.files?.[0])} />
        <span className="dosya__ikon"><Simge ad={ad ? "belge" : "yukle"} boy={23} /></span>
        <span className="dosya__isim"><span>{etiket}</span><strong>{ad || "Dosya seçilmedi"}</strong></span>
        <span className="dosya__buton">{ad ? "Değiştir" : "Dosya seç"}</span>
      </label>
      {mesaj && <span className="dosya__mesaj" role="status">{mesaj}</span>}
      {ozet && <div className="hash">
        <span>Keccak-256</span>
        <code title={ozet}>{kisa(ozet, 14, 10)}</code>
        <button type="button" onClick={kopyala} aria-label="Tam özeti kopyala" title="Tam özeti kopyala">
          <Simge ad={kopya === "Kopyalandı" ? "dogru" : "kopyala"} boy={16} />
        </button>
        {kopya && <span role="status">{kopya}</span>}
        {kopya && kopya !== "Kopyalandı" && <code className="tam-ozet">{ozet}</code>}
      </div>}
    </div>
  );
}

function KanitAdimi({ b }: { b: Baglam }) {
  const [asil, setAsil] = useState<Hash | null>(null);
  const [farkli, setFarkli] = useState<Hash | null>(null);
  const asama = b.durum?.asamalar[0];
  const tutar = eth(asama?.tutar ?? ASAMALAR[0].tutar);
  const kapali = b.durum?.katilimSayisi !== 3 || b.durum.zincirSaati > b.durum.sonTarih || !!asama?.tamamlandi;
  const kilitli = b.mesgul !== null || kapali;
  const oylar = b.olaylar.filter((e) => e.ad === "AsamaOnaylandi" && Number(e.args.id) === 0);
  const oy = (rol: RolId) => oylar.find((e) => String(e.args.stk).toLowerCase() === adres(rol).toLowerCase());
  const oyA = oy("stkA"), oyB = oy("stkB"), oyC = oy("stkC");
  const onay = (rol: "stkA" | "stkB", id: string, verilmis: typeof oyA) => {
    const onceki = verilmis ? String(verilmis.args.kanitHash) : null;
    const eslesme = !!asil && oylar.some(e => e.args.kanitHash === asil);
    return E(b, {
      id, rol, kayitli: !!verilmis,
      etiket: verilmis ? "Oy verildi" : eslesme ? "Aynı faturayı onayla" : "Faturayı onayla",
      devreDisi: !asil || kapali,
      ipucu: onceki ? `Kaydedilen özet ${kisa(onceki, 10, 6)}` : undefined,
      onClick: () => asil && b.calistir(id, rol, "onayla", [0n, asil]),
    });
  };
  return (
    <>
      <BaslamadiNotu b={b} />
      <p className="giris">
        İlk aşamada <strong>{tutar}</strong> ödeme için iki farklı STK aynı dosya özetini onaylamalı. Dosya tarayıcıda kalır. Sözleşmeye aşama numarası ve özet gönderilir.
      </p>
      {!b.saltOkunur && <>
        <DosyaSec etiket="Fatura dosyası" degistir={setAsil} kilitli={kilitli} ozet={asil} />
        {asil && oylar.length > 0 && !oylar.some(e => e.args.kanitHash === asil) && !asama?.tamamlandi &&
          <p className="not not--uyari">Seçili dosyanın özeti önceki oylarla eşleşmiyor. Bu dosyaya verilen oy ayrı sayılır.</p>}
        <div className="onaylar">
          <h3>Kurum onayları</h3>
          {onay("stkA", "onay-a", oyA)}
          {onay("stkB", "onay-b", oyB)}
        </div>
        {asama?.tamamlandi && <p className="not odendi" role="status">İlk aşama tamamlandı. Tedarikçiye {tutar} ödendi.</p>}
        {b.basladi && !kapali && !asil && <p className="not">Oy vermek için örnek bir fatura dosyası seç.</p>}
        {b.basladi && b.durum && b.durum.katilimSayisi < 3 && <p className="not not--uyari">Oylama için üç STK da plana katılmalı.</p>}
      </>}
      {oyC && <p className="not">Dayanışma Platformu <code>{kisa(String(oyC.args.kanitHash), 10, 6)}</code> özetine oy verdi.
        {asil && oyC.args.kanitHash !== asil && " Bu oy seçili faturanın özetiyle eşleşmiyor."}</p>}
      <Hileler b={b}>
        {E(b, {
          id: "hile-onay-yonetici", rol: "yonetici", etiket: "Ödemeyi kendin onaylamaya çalış",
          hile: true, devreDisi: !asil || kapali,
          onClick: () => asil && b.calistir("hile-onay-yonetici", "yonetici", "onayla", [0n, asil]),
        })}
        <DosyaSec etiket="Karşılaştırma dosyası" degistir={setFarkli} kilitli={kilitli} ozet={farkli} />
        {asil && farkli === asil && <p className="not">İçerikler aynı. İçeriği farklı bir dosya seç.</p>}
        {E(b, {
          id: "hile-onay-sahte", rol: "stkC", hile: true, kayitli: !!oyC,
          etiket: oyC ? "Oy verildi" : "Farklı dosyaya oy ver",
          devreDisi: kapali || !asil || !farkli || asil === farkli,
          ipucu: oyC ? undefined : "Bu işlem üçüncü STK’nın oyunu kullanır. Farklı özetlere verilen iki oy ödeme için yeterli olmaz.",
          onClick: () => farkli && asil && farkli !== asil && b.calistir("hile-onay-sahte", "stkC", "onayla", [0n, farkli]),
        })}
        {E(b, {
          id: "hile-onay-tekrar", rol: "stkA", etiket: "İkinci kez onaylamaya çalış",
          hile: true, devreDisi: !asil || !oyA || kapali,
          onClick: () => asil && b.calistir("hile-onay-tekrar", "stkA", "onayla", [0n, asil]),
        })}
      </Hileler>
      <Neden>
        <p>İlk oy diğer STK’ların hangi özete oy vereceğini belirlemez. Belgenin gerçekliğini STK’lar değerlendirir.
        Sözleşme her özet için oyları ayrı sayar.</p>
      </Neden>
    </>
  );
}

function GeriSayim({ durum }: { durum: Durum }) {
  const [simdi, setSimdi] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setSimdi(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const kalan = Math.max(0, Number(durum.sonTarih) - tahminiZincirSaati(durum, simdi));
  const dk = Math.floor(kalan / 60);
  const sn = kalan % 60;
  return (
    <div className="geri-sayim" role="timer" aria-live="off">
      {kalan > 0 ? (
        <>
          <span className="geri-sayim__sayi">
            {dk}:{String(sn).padStart(2, "0")}
          </span>
          <span>kampanyanın bitmesine kalan süre. İade için zincirde sürenin dolması beklenir.</span>
        </>
      ) : (
        <span>{durum.zincirSaati > durum.sonTarih ? "Kampanya süresi doldu." : "Tahmini süre doldu. İade hakkı işlem sırasındaki blok zamanına bağlıdır."}</span>
      )}
    </div>
  );
}

const HAZIRLIK: Adim = {
  no: 0,
  kisaAd: "Hazırlık",
  baslik: "Hesapları hazırla",
  icerik: (b) => {
    const y = adres("yonetici");
    const yb = b.bakiyeler?.yonetici ?? 0n;
    if (b.saltOkunur) {
      return (
        <p className="giris">
          Bu kampanya Sepolia'da başkası tarafından yürütülüyor. Adımlardaki açıklamaları okuyabilir, sağdaki defterde
          zincirdeki gerçek kayıtları görebilirsin. Kendi kampanyanı denemek için üstteki "Kendi demonu başlat"
          düğmesini kullan.
        </p>
      );
    }
    return (
      <>
        <ol className="duz-liste hazirlik">
          <li>
            Yönetici cüzdanının adresini kopyala:
            <code className="adres-kutu">{y}</code>
          </li>
          <li>
            <a
              href="https://cloud.google.com/application/web3/faucet/ethereum/sepolia"
              target="_blank"
              rel="noreferrer"
            >
              Google Cloud Sepolia faucet
            </a>{" "}
            sayfasında Google hesabınla giriş yap, adresi yapıştır ve test ETH'si iste. Birkaç dakika içinde gelir.
          </li>
          <li>Bakiye göründükten sonra aşağıdaki düğmeyle diğer rollere işlem ücreti için pay dağıt.</li>
        </ol>
        <table className="tablo">
          <caption>Rollerin cüzdanları</caption>
          <thead>
            <tr>
              <th scope="col">Rol</th>
              <th scope="col">Adres</th>
              <th scope="col">Bakiye</th>
              <th scope="col">Hedef</th>
            </tr>
          </thead>
          <tbody>
            {ROLLER.map((r) => {
              const link = gezginAdres(adres(r.id));
              const hedef = DAGITIM_HEDEFI[r.id];
              return (
                <tr key={r.id}>
                  <td>{r.ad}</td>
                  <td>
                    {link ? (
                      <a href={link} target="_blank" rel="noreferrer">
                        <code>{kisa(adres(r.id))}</code>
                      </a>
                    ) : (
                      <code>{kisa(adres(r.id))}</code>
                    )}
                  </td>
                  <td>{b.bakiyeler ? eth(b.bakiyeler[r.id]) : "…"}</td>
                  <td>{hedef ? eth(hedef) : r.id === "yonetici" ? "faucet'ten" : "gerekmez"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="not">
          Dağıtım için yaklaşık {eth(dagitimToplami())}, sözleşmeyi yüklemek için de bir miktar daha gerekiyor.
          Faucet'ten en az 0,05 ETH almak güvenli.
        </p>
        {E(b, {
          id: "dagit",
          rol: "yonetici",
          etiket: "Rollere test ETH dağıt",
          devreDisi: yb === 0n,
          ipucu: yb === 0n ? "Yönetici cüzdanına test ETH'si gelince düğme açılır." : undefined,
          onClick: b.dagit,
        })}
        <button type="button" className="dugme dugme--ikincil" onClick={b.bakiyeYenile} disabled={b.mesgul !== null}>
          Bakiyeleri yenile
        </button>
        <Neden>
          <p>
            Cüzdanların anahtarları sadece bu tarayıcıda saklanıyor; tarayıcı verilerini silersen cüzdanlar da gider.
            Test ağı olduğu için bunun bir maliyeti yok, ama bu anahtarlara asla gerçek ETH gönderme.
          </p>
        </Neden>
      </>
    );
  },
};

export function adimlariGetir(): Adim[] {
  return AG.tur === "sepolia" ? [HAZIRLIK, ...ADIMLAR] : ADIMLAR;
}

const ADIMLAR: Adim[] = [
  // -------------------------------------------------------------------------
  {
    no: 1,
    kisaAd: "Kampanyayı kur",
    baslik: "Kampanyayı kur",
    icerik: (b) => (
      <>
        <div className="hedef">
          <p>Konteyner kentteki aileler için</p>
          <strong>500 battaniye</strong>
          {AG.zamanSarilabilir && <span><Simge ad="takvim" boy={16} /> 90 günlük kampanya</span>}
        </div>
        <h3 className="ara-baslik plan-baslik">Harcama planı</h3>
        <ol className="plan-liste">
          {(b.durum?.asamalar.length ? b.durum.asamalar : ASAMALAR).map((a, i) => (
            <li key={a.aciklama}>
              <span><Simge ad={i ? "kamyon" : "kutu"} boy={21} /></span>
              {a.aciklama}
              <strong>{eth(a.tutar)}</strong>
            </li>
          ))}
        </ol>
        {AG.zamanSarilabilir ? (
          <p className="plan-notu">
            <Simge ad="koruma" boy={19} />
            Her aşamada üç STK’dan ikisi aynı belgeyi onayladığında sözleşme, kasadaki bakiyeden tedarikçiye ödeme yapar.
          </p>
        ) : (
          <>
            <p>
              Her aşamanın parası, üç STK'dan ikisi aynı kanıtı onayladığında tedarikçiye ödeniyor. Gerçek bir ağda
              zamanı ileri saramadığımız için kampanya kısa sürüyor; süre dolunca son adımda iade gösterilebiliyor.
            </p>
            {!b.basladi && !b.saltOkunur && (
              <label className="alan-tek">
                Kampanya süresi (dakika)
                <input
                  type="number"
                  min={2}
                  value={b.sureDakika}
                  onChange={(e) => b.setSureDakika(Math.max(2, Number(e.target.value)))}
                />
              </label>
            )}
          </>
        )}
        {E(b, {
          id: "kur",
          rol: "yonetici",
          etiket: b.basladi ? "Taslak oluşturuldu" : "İki aşamalı taslağı oluştur", kayitli: b.basladi,
          onClick: b.kampanyaBaslat,
          devreDisi: b.basladi || (AG.tur === "sepolia" && (b.bakiyeler?.yonetici ?? 0n) === 0n),
          ipucu:
            AG.tur === "sepolia" && !b.basladi && (b.bakiyeler?.yonetici ?? 0n) === 0n
              ? "Yönetici cüzdanında test ETH'si yok. Önce hazırlık adımını tamamla."
              : AG.tur === "sepolia" && !b.basladi
                ? "Sözleşme ve iki aşama için üç işlem gönderilir."
                : undefined,
        })}
        {b.basladi && b.durum && (
          <>
            <h3 className="ara-baslik">Plan ve katılım</h3>
            <p className="not" role="status">
              {b.durum.zincirSaati > b.durum.sonTarih ? "Kampanya süresi doldu."
               : !b.durum.planKesinlesti ? "Taslak. Aşamaları kontrol edip planı kesinleştir."
               : b.durum.katilimSayisi === 3 ? "Üç STK da kabul etti. Kampanya bağışa açık."
               : `Plan kesinleşti. STK katılımı ${b.durum.katilimSayisi}/3.`}
            </p>
            {E(b, {
              id: "plan", rol: "yonetici", etiket: b.durum.planKesinlesti ? "Plan kesinleşti" : "Planı kesinleştir", kayitli: b.durum.planKesinlesti,
              devreDisi: b.durum.planKesinlesti || b.durum.zincirSaati > b.durum.sonTarih,
              ipucu: "Bu işlemden sonra yeni aşama eklenemez.",
              onClick: () => b.calistir("plan", "yonetici", "planiKesinlestir"),
            })}
            {(["stkA", "stkB", "stkC"] as const).map((rol) => E(b, {
              id: "katil-" + rol, rol, kayitli: b.durum?.katilan[rol],
              etiket: b.durum?.katilan[rol] ? "Katılım kabul edildi" : "Katılımı kabul et",
              devreDisi: !b.durum?.planKesinlesti || b.durum.katilan[rol] || b.durum.zincirSaati > b.durum.sonTarih,
              onClick: () => b.calistir("katil-" + rol, rol, "katilimiKabulEt"),
            }))}
          </>
        )}
        <details className="ekip">
          <summary><Simge ad="aile" boy={20} />Kampanya ekibi ve bağışçılar <span>{ROLLER.length}</span><Simge ad="yukari" boy={17} /></summary>
          <ul className="roller">
            {ROLLER.map((r) => (
              <li key={r.id}>
                <span className={`rol rol--${r.tur === "STK" ? "stk" : r.id}`}><Simge ad={r.tur === "STK" || r.tur === "Tedarikçi" ? "bina" : "kisi"} boy={16} /> {r.ad}</span>
                <span className="roller__tur">{r.tur}</span>
                <span className="roller__aciklama">{r.aciklama}</span>
              </li>
            ))}
          </ul>
        </details>
        <Neden>
          <p>Yönetici kampanyayı kurar ve planı kesinleştirir. Kasadan doğrudan para çekemez.</p>
        </Neden>
      </>
    ),
  },
  // -------------------------------------------------------------------------
  {
    no: 2,
    kisaAd: "Bağış topla",
    baslik: "Bağış topla",
    icerik: (b) => {
      const ayse = miktarOku(b.miktarlar.ayse);
      const mehmet = miktarOku(b.miktarlar.mehmet);
      const kapali = !b.durum || b.durum.katilimSayisi !== 3 || b.durum.zincirSaati > b.durum.sonTarih;
      return (
        <>
          <BaslamadiNotu b={b} />
          <p className="giris">
            Ayşe ve Mehmet kampanyaya bağış yapıyor. Her bağış, bağışçının adresi ve miktarıyla zincire kaydediliyor.
          </p>
          {kapali && b.basladi && <p className="not">Bağış için üç STK’nın kabulü ve devam eden bir kampanya gerekir.</p>}
          <div className="alanlar">
            <label>
              Ayşe'nin bağışı (ETH)
              <input
                inputMode="decimal"
                value={b.miktarlar.ayse}
                onChange={(e) => b.setMiktar("ayse", e.target.value)}
              />
            </label>
            <label>
              Mehmet'in bağışı (ETH)
              <input
                inputMode="decimal"
                value={b.miktarlar.mehmet}
                onChange={(e) => b.setMiktar("mehmet", e.target.value)}
              />
            </label>
          </div>
          {E(b, {
            id: "bagis-ayse",
            rol: "bagisciAyse",
            etiket: "Bağış yap",
            onClick: () => b.calistir("bagis-ayse", "bagisciAyse", "bagisYap", [], ayse ?? 0n),
            devreDisi: kapali || ayse === null,
          })}
          {E(b, {
            id: "bagis-mehmet",
            rol: "bagisciMehmet",
            etiket: "Bağış yap",
            onClick: () => b.calistir("bagis-mehmet", "bagisciMehmet", "bagisYap", [], mehmet ?? 0n),
            devreDisi: kapali || mehmet === null,
          })}
          <Hileler b={b}>
            {E(b, {
              id: "hile-bagis-sifir",
              rol: "bagisciAyse",
              etiket: "0 ETH bağışlamaya çalış",
              hile: true, devreDisi: kapali,
              onClick: () => b.calistir("hile-bagis-sifir", "bagisciAyse", "bagisYap", [], 0n),
            })}
          </Hileler>
          <Neden>
            <p>
              Defterdeki "Kasa" rakamı sözleşmenin kendi bakiyesi. Kimse bu parayı kişisel cüzdanına aktaramaz; para
              sadece sonraki adımlardaki kurallarla hareket edebilir.
            </p>
          </Neden>
        </>
      );
    },
  },
  // -------------------------------------------------------------------------
  {
    no: 3,
    kisaAd: "Aşamayı onayla",
    baslik: "Aşamayı onayla",
    icerik: (b) => <KanitAdimi b={b} />,
  },
  // -------------------------------------------------------------------------
  {
    no: 4,
    kisaAd: "Aileyi kaydet",
    baslik: "Aileyi kaydet",
    icerik: (b) => (
      <>
        <BaslamadiNotu b={b} />
        <p className="giris">
          Umut Derneği aileye rastgele bir kimlik ve sekiz tek kullanımlık kod verir.
          Kayıt sırasında zincire aile kimliği ile kodların özetleri gönderilir.
        </p>
        {!b.saltOkunur && (
          <div className="kod-karti" aria-label="Aileye verilen kart">
            <span className="kod-karti__etiket">Aile {kisa(b.kart.aileId)} · {b.kart.kodlar.length - b.kullanilan.size} kod kaldı</span>
            {b.kart.kodlar.map((kod, i) => (
              <div key={kod} className="kart-satir">
                <span>{i + 1}</span>
                {b.kullanilan.has(kodHash(kod)) ? <del aria-label="Kullanıldı">{kod}</del> : <code>{kod}</code>}
              </div>
            ))}
            <span className="kod-karti__alt">Her ziyarette yalnızca bir kullanılmamış kod gösterin.</span>
          </div>
        )}
        {E(b, {
          id: "aile-kaydet",
          rol: "stkA",
          etiket: b.kartKayitli ? "Aile kaydedildi" : "Aileyi kaydet", kayitli: b.kartKayitli,
          devreDisi: b.kartKayitli,
          onClick: () => b.calistir("aile-kaydet", "stkA", "aileKaydet", [b.kart.aileId, b.kart.kodlar.map(kodHash)]),
        })}
        <Hileler b={b}>
          {E(b, {
            id: "hile-aile-tekrar",
            rol: "stkB",
            etiket: "Aynı aileyi tekrar kaydetmeye çalış",
            hile: true, devreDisi: !b.kartKayitli,
            onClick: () => b.calistir("hile-aile-tekrar", "stkB", "aileKaydet", [b.kart.aileId, b.kart.kodlar.map(kodHash)]),
          })}
        </Hileler>
        <Neden>
          <p>
            Teslimde kullanılan kod işlem girdisinde görünür. Başarıyla kullanılan kod tekrar geçerli olmaz.
            Bu tanıtımda kart tarayıcıda saklanır. Gerçek aile bilgisi girmeyin.
          </p>
        </Neden>
      </>
    ),
  },
  // -------------------------------------------------------------------------
  {
    no: 5,
    kisaAd: "İhtiyaç talebi",
    baslik: "İhtiyaç talebi",
    icerik: (b) => {
      const talepler = ailedenTalepler(b);
      const bekleyenler = talepler.filter((t) => t.durum === 0);
      const acikKategori = talepler.find((t) => t.durum === 0 || t.durum === 1)?.kategori;
      const f = b.talepFormu;
      const secilenler = f.map((r, i) => ({ ...r, kategori: i })).filter((r) => r.secili);
      const aileId = b.kart.aileId;
      const satirGuncelle = (i: number, deger: Partial<TalepSatiri>) =>
        b.setTalepFormu(f.map((r, k) => (k === i ? { ...r, ...deger } : r)));
      const bekleyenIdler = bekleyenler.map((t) => BigInt(t.id));
      return (
        <>
          <BaslamadiNotu b={b} />
          <p className="giris">
            Saha görevlisi ailenin ihtiyaçlarını tek işlemde kaydeder. Başka bir STK talepleri doğrular. Ailenin cüzdan açması gerekmez.
          </p>
          <table className="tablo talep-formu">
            <caption>Ailenin ihtiyaçları</caption>
            <thead>
              <tr>
                <th scope="col">Kategori</th>
                <th scope="col">Adet</th>
                <th scope="col">Aciliyet</th>
              </tr>
            </thead>
            <tbody>
              {KATEGORILER.map((k, i) => (
                <tr key={k} className={f[i].secili ? undefined : "talep-formu--pasif"}>
                  <td>
                    <label className="secim">
                      <input
                        type="checkbox"
                        checked={f[i].secili}
                        onChange={(e) => satirGuncelle(i, { secili: e.target.checked })}
                      />
                      {k}
                    </label>
                  </td>
                  <td>
                    <input
                      type="number"
                      min={1}
                      aria-label={`${k} adedi`}
                      value={f[i].adet}
                      disabled={!f[i].secili}
                      onChange={(e) => satirGuncelle(i, { adet: Math.max(0, Number(e.target.value)) })}
                    />
                  </td>
                  <td>
                    <select
                      aria-label={`${k} aciliyeti`}
                      value={f[i].aciliyet}
                      disabled={!f[i].secili}
                      onChange={(e) => satirGuncelle(i, { aciliyet: Number(e.target.value) })}
                    >
                      {[1, 2, 3].map((a) => (
                        <option key={a} value={a}>
                          {ACILIYET[a]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {E(b, {
            id: "talep-gir",
            rol: "stkA",
            etiket: secilenler.length
              ? `${secilenler.length} talebi tek işlemde gir`
              : "Talep girmek için kategori seç",
            devreDisi: !b.kartKayitli || secilenler.length === 0 || secilenler.some(r => !Number.isSafeInteger(r.adet) || r.adet < 1),
            ipucu: secilenler.some(r => !Number.isSafeInteger(r.adet) || r.adet < 1) ? "Her seçili kategoriye pozitif bir tam sayı gir." : undefined,
            onClick: () =>
              b.calistir("talep-gir", "stkA", "talepleriOlustur", [
                aileId,
                secilenler.map((r) => r.kategori),
                secilenler.map((r) => BigInt(r.adet)),
                secilenler.map((r) => r.aciliyet),
              ]),
          })}
          {E(b, {
            id: "talep-dogrula",
            rol: "stkB",
            etiket: bekleyenler.length ? `Bekleyen ${bekleyenler.length} talebi doğrula` : "Talepleri doğrula",
            devreDisi: bekleyenler.length === 0,
            ipucu: bekleyenler.length ? undefined : "Doğrulanacak bekleyen bir talep yok.",
            onClick: () => b.calistir("talep-dogrula", "stkB", "talepleriDogrula", [bekleyenIdler]),
          })}
          <Hileler b={b}>
            {E(b, {
              id: "hile-talep-kendi",
              rol: "stkA",
              etiket: "Kendi girdiğin talepleri doğrulamaya çalış",
              hile: true,
              devreDisi: bekleyenler.length === 0,
              ipucu: bekleyenler.length ? undefined : "Önce talepleri gir; doğrulanmadan önce dene.",
              onClick: () => b.calistir("hile-talep-kendi", "stkA", "talepleriDogrula", [bekleyenIdler]),
            })}
            {E(b, {
              id: "hile-talep-ikinci",
              rol: "stkA",
              etiket:
                acikKategori !== undefined
                  ? `Açık ${KATEGORILER[acikKategori].toLowerCase()} talebi varken ikincisini açmaya çalış`
                  : "Aynı kategoride ikinci talep açmaya çalış",
              hile: true,
              devreDisi: acikKategori === undefined,
              ipucu: acikKategori === undefined ? "Önce talepleri gir." : undefined,
              onClick: () =>
                acikKategori !== undefined &&
                b.calistir("hile-talep-ikinci", "stkA", "talepOlustur", [aileId, acikKategori, 1n, 1]),
            })}
          </Hileler>
          {talepler.length > 0 && (
            <table className="tablo">
              <caption>Bu ailenin talepleri</caption>
              <thead>
                <tr>
                  <th scope="col">Talep</th>
                  <th scope="col">İhtiyaç</th>
                  <th scope="col">Aciliyet</th>
                  <th scope="col">Durum</th>
                </tr>
              </thead>
              <tbody>
                {talepler.map((t) => (
                  <tr key={t.id}>
                    <td>#{t.id + 1}</td>
                    <td>
                      {String(t.adet)} adet {KATEGORILER[t.kategori].toLowerCase()}
                    </td>
                    <td>{ACILIYET[t.aciliyet]}</td>
                    <td>
                      <span className={`durum durum--${t.durum}`}>{TALEP_DURUMLARI[t.durum]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Neden>
            <p>
              Sabit kategoriler, kişisel bilgilerin yanlışlıkla herkese açık bir işlem kaydına yazılmasını önlemeye yardımcı olur.
            </p>
          </Neden>
        </>
      );
    },
  },
  // -------------------------------------------------------------------------
  {
    no: 6,
    kisaAd: "Teslim et",
    baslik: "Teslim et",
    icerik: (b) => {
      const talepler = ailedenTalepler(b);
      const dogrulananlar = talepler.filter((t) => t.durum === 1);
      const secili = dogrulananlar.filter((t) => !b.teslimHaric.includes(t.id));
      const seciliIdler = secili.map((t) => BigInt(t.id));
      const karsilanan = sonTalep(b, 2);
      const secimDegistir = (id: number, isaretli: boolean) =>
        b.setTeslimHaric(isaretli ? b.teslimHaric.filter((x) => x !== id) : [...b.teslimHaric, id]);
      return (
        <>
          <BaslamadiNotu b={b} />
          <p className="giris">
            Her başarılı ziyaret bir kod tüketir. Aynı anda seçilen talepler tek ziyaret sayılır.
            İşlem geri alınırsa kod da kullanılmamış kalır.
          </p>
          {!b.saltOkunur && (
            <label className="alan-tek">
              Ailenin gösterdiği kod
              <input value={b.teslimKodu} onChange={(e) => b.setTeslimKodu(e.target.value.toUpperCase().trim())} />
              <span>{b.kart.kodlar.length - b.kullanilan.size} kod kaldı. Kullanılmış kodları kartta görebilirsin.</span>
            </label>
          )}
          {dogrulananlar.length > 0 ? (
            <fieldset className="teslim-listesi">
              <legend>Bu dağıtımda verilenler</legend>
              {dogrulananlar.map((t) => (
                <label key={t.id} className="secim">
                  <input
                    type="checkbox"
                    checked={!b.teslimHaric.includes(t.id)}
                    onChange={(e) => secimDegistir(t.id, e.target.checked)}
                  />
                  Talep #{t.id + 1}: {String(t.adet)} adet {KATEGORILER[t.kategori].toLowerCase()}
                </label>
              ))}
            </fieldset>
          ) : (
            <p className="not">Teslim edilecek doğrulanmış bir talep yok. Önce talepleri girip doğrula.</p>
          )}
          {E(b, {
            id: "teslim",
            rol: "stkC",
            etiket: secili.length ? `${secili.length} talebin teslimini kaydet` : "Teslimi kaydet",
            devreDisi: secili.length === 0 || !b.teslimKodu,
            onClick: () => b.calistir("teslim", "stkC", "teslimleriOnayla", [b.teslimKodu, seciliIdler]),
          })}
          <Hileler b={b}>
            {E(b, {
              id: "hile-teslim-kaydeden",
              rol: "stkA",
              etiket: "Kendi kaydettiğin aileye teslim yazmaya çalış",
              hile: true,
              devreDisi: secili.length === 0,
              onClick: () =>
                b.calistir("hile-teslim-kaydeden", "stkA", "teslimleriOnayla", [b.teslimKodu, seciliIdler]),
            })}
            {E(b, {
              id: "hile-teslim-hayalet",
              rol: "stkC",
              etiket: `Uydurma kodla (${UYDURMA_KOD}) teslim yazmaya çalış`,
              hile: true,
              devreDisi: secili.length === 0,
              onClick: () => b.calistir("hile-teslim-hayalet", "stkC", "teslimleriOnayla", [UYDURMA_KOD, seciliIdler]),
            })}
            {E(b, {
              id: "hile-teslim-tekrar",
              rol: "stkC",
              etiket: "Teslim edilmiş bir talebe ikinci kez teslim yazmaya çalış",
              hile: true,
              devreDisi: !karsilanan,
              ipucu: karsilanan ? undefined : "Önce teslimi kaydet.",
              onClick: () =>
                karsilanan &&
                b.calistir("hile-teslim-tekrar", "stkC", "teslimOnayla", [b.teslimKodu, BigInt(karsilanan.id)]),
            })}
          </Hileler>
          <Neden>
            <p>
              Teslimi kaydeden STK hem aileyi kaydeden hem de ilgili talebi oluşturan STK’dan farklı olmalıdır.
              Toplu teslimde bu kural her talep için ayrı denetlenir.
            </p>
          </Neden>
        </>
      );
    },
  },
  // -------------------------------------------------------------------------
  {
    no: 7,
    kisaAd: "30 gün kuralı",
    baslik: "30 gün kuralı",
    icerik: (b) => {
      const karsilanan = ailedenTalepler(b).filter((t) => t.durum === 2);
      const son = karsilanan[karsilanan.length - 1];
      const kategori = son ? son.kategori : 0;
      // Henüz hiç talebi olmayan bir kategori: beklemeden kabul edilmesi gereken örnek
      const kullanilan = new Set(ailedenTalepler(b).map((t) => t.kategori));
      const bos = KATEGORILER.findIndex((_, i) => i !== kategori && !kullanilan.has(i));
      const baska = bos >= 0 ? bos : (kategori + 1) % KATEGORILER.length;
      const aileId = b.kart.aileId;
      return (
        <>
          <BaslamadiNotu b={b} />
          <p className="giris">
            Teslimden sonra aynı aile aynı kategoride yeni bir talep açmak için 30 gün bekler. Başka bir kategorideki ilk talep için bu süre aranmaz.
          </p>
          {b.durum && (
            <p className="not">
              Zincirin saati:{" "}
              <strong>
                {new Date(Number(b.durum.zincirSaati) * 1000).toLocaleDateString("tr-TR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </strong>
              {son
                ? `. Son teslim edilen kategori: ${KATEGORILER[kategori].toLowerCase()}.`
                : ". Henüz teslim yapılmadı."}
            </p>
          )}
          {E(b, {
            id: "kural-ayni",
            rol: "stkA",
            etiket: `Yeni ${KATEGORILER[kategori].toLowerCase()} talebi gir`,
            devreDisi: !son,
            ipucu: !son ? "Önce bir teslim kaydet." : "Yeni talep için son teslimden bu yana 30 gün geçmeli ve aynı kategoride açık talep bulunmamalı.",
            onClick: () => b.calistir("kural-ayni", "stkA", "talepOlustur", [aileId, kategori, 1n, 2]),
          })}
          {E(b, {
            id: "kural-baska",
            rol: "stkA",
            etiket: `${KATEGORILER[baska]} talebi gir`,
            devreDisi: !b.kartKayitli || bos < 0,
            ipucu: bos < 0 ? "Bu aile için kullanılmamış kategori kalmadı." : "Bu kategoride henüz kayıt yok, bekleme süresi uygulanmaz.",
            onClick: () => b.calistir("kural-baska", "stkA", "talepOlustur", [aileId, baska, 1n, 1]),
          })}
          {AG.zamanSarilabilir ? (
            !b.saltOkunur && (
              <div className="zaman">
                <p>
                  Gerçek bir ağda 30 gün beklemek gerekirdi. Yerel test ağında zamanı ileri sarabiliyoruz; sözleşme bunu
                  gerçek bir zaman geçişi olarak görür.
                </p>
                <button
                  type="button"
                  className="dugme dugme--zaman"
                  disabled={b.mesgul !== null || !b.basladi}
                  onClick={() => b.zamanSar("sar-30", 30 * GUN)}
                >
                  {b.mesgul === "sar-30" ? "Zaman ilerliyor…" : "Zamanı 30 gün ileri sar"}
                </button>
              </div>
            )
          ) : (
            <p className="not">
              Sepolia’da zamanı ileri alamayız. Aynı kategoride yeni talep için son teslimden sonra 30 gün geçmesi gerekir.
              Bu sınırın iki tarafını yerel ağda ve otomatik testlerde sınadık.
            </p>
          )}
          <Neden>
            <p>
              Sözleşme, süre kuralını her görevliye uygular. Bekleme süresi yardım
              türüne göre değişebilir; gerçek bir sistemde her kategori için ayrı belirlenebilir.
            </p>
          </Neden>
        </>
      );
    },
  },
  // -------------------------------------------------------------------------
  {
    no: 8,
    kisaAd: "Kapanış ve iade",
    baslik: "Kampanya sonu ve iade",
    icerik: (b) => {
      const d = b.durum;
      const kalanSaniye = d ? Number(d.sonTarih - d.zincirSaati) + 60 : 0;
      const bitti = d ? d.zincirSaati > d.sonTarih : false;
      const tahmin = (rol: RolId) => {
        if (!d || d.toplamBagis === 0n) return null;
        const bagis = d.bagislar[rol] ?? 0n;
        return (bagis * (d.iadeHavuzu || d.kasa)) / d.toplamBagis;
      };
      const ayseTahmin = tahmin("bagisciAyse");
      return (
        <>
          <BaslamadiNotu b={b} />
          <p className="giris">
            Süre dolduğunda tüm aşamalar bitmiş olsa bile kalan bakiye bağış oranlarına göre iade edilir.
            Her bağışçı kendi payını talep eder.
          </p>
          {d && (
            <p className="not">
              {bitti
                ? "Kampanya süresi doldu."
                : AG.zamanSarilabilir
                  ? `Kampanyanın bitmesine ${Math.ceil(Number(d.sonTarih - d.zincirSaati) / GUN)} gün var.`
                  : "Kampanya sürüyor."}{" "}
              Kasada {eth(d.kasa)} var.
              {ayseTahmin !== null && !bitti && ` Şu an iade başlasa Ayşe ${eth(ayseTahmin)} alırdı.`}
            </p>
          )}
          <Hileler b={b} baslik="Süre dolmadan iade denemesi">
            {E(b, {
              id: "hile-iade-erken",
              rol: "bagisciAyse",
              etiket: "Süre dolmadan iade almaya çalış",
              hile: true,
              devreDisi: bitti,
              onClick: () => b.calistir("hile-iade-erken", "bagisciAyse", "iadeAl"),
            })}
          </Hileler>
          {d && !AG.zamanSarilabilir && <GeriSayim durum={d} />}
          {AG.zamanSarilabilir && !b.saltOkunur && (
            <div className="zaman">
              <button
                type="button"
                className="dugme dugme--zaman"
                disabled={b.mesgul !== null || !b.basladi || bitti}
                onClick={() => b.zamanSar("sar-son", kalanSaniye)}
              >
                {b.mesgul === "sar-son" ? "Zaman ilerliyor…" : "Kampanyanın sonuna ileri sar"}
              </button>
            </div>
          )}
          {E(b, {
            id: "iade-ayse",
            rol: "bagisciAyse",
            etiket: "İade al",
            onClick: () => b.calistir("iade-ayse", "bagisciAyse", "iadeAl"),
          })}
          {E(b, {
            id: "iade-mehmet",
            rol: "bagisciMehmet",
            etiket: "İade al",
            onClick: () => b.calistir("iade-mehmet", "bagisciMehmet", "iadeAl"),
          })}
          <Hileler b={b} baslik="Sonra: iki kez almayı dene">
            {E(b, {
              id: "hile-iade-tekrar",
              rol: "bagisciAyse",
              etiket: "İkinci kez iade almaya çalış",
              hile: true,
              onClick: () => b.calistir("hile-iade-tekrar", "bagisciAyse", "iadeAl"),
            })}
          </Hileler>
          <Neden>
            <p>
              İlk geçerli iade talebi havuzu sabitler. Her pay <em>bağış × sabit havuz ÷ toplam bağış</em>
              formülüyle hesaplanır. Tam sayı bölmesinden kalan küsurat sözleşmede kalır.
            </p>
          </Neden>
        </>
      );
    },
  },
];
