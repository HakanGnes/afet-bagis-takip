import { Simge } from "./Simge";
import type { Address } from "viem";
import { AG, ROLLER, gezginIslem } from "../lib/chain";
import { eth, gas, kisa, rolAdi, zaman } from "../lib/bicim";
import { ACILIYET, ASAMALAR, KATEGORILER, type Durum, type OlayOzeti } from "../lib/kampanya";

export interface RetKaydi {
  tur: "ret";
  anahtar: string;
  blok: bigint;
  sira: number;
  rol: string;
  fonksiyon: string;
  sebep: string;
}

export type DefterKaydi = import("../lib/kampanya").ZincirOlayi | RetKaydi;

interface Props {
  sozlesme: Address | null;
  durum: Durum | null;
  kayitlar: DefterKaydi[];
  /** Paylaşılan kampanyada rollerin cüzdanları bu tarayıcınınkiler değil; hesaplar gösterilmez */
  saltOkunur?: boolean;
}

function Kurulum({ durum }: { durum: Durum | null }) {
  const sira = [
    { ad: "Taslak oluşturma", hazir: !!durum },
    { ad: "Planı kesinleştirme", hazir: !!durum?.planKesinlesti },
    { ad: "STK katılımı", hazir: durum?.katilimSayisi === 3 },
  ];
  const etkin = sira.findIndex(a => !a.hazir);
  return (
    <section className="defter__blok kurulum">
      <h3>Kurulum durumu</h3>
      <ol>
        {sira.map(({ ad, hazir }, i) => (
          <li key={ad} aria-current={etkin === i ? "step" : undefined} className={hazir ? "hazir" : ""}>
            <span aria-hidden="true">{hazir ? <Simge ad="dogru" boy={14} /> : i + 1}</span>
            {hazir && <span className="ekran-okuyucu">Tamamlandı. </span>}{ad}
            {i === 2 && <b>{durum?.katilimSayisi ?? 0} / 3</b>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Defter({ sozlesme, durum, kayitlar, saltOkunur }: Props) {
  if (!sozlesme || !durum) {
    return (
      <aside className="defter" aria-label="Zincir defteri">
        <h2 className="defter__baslik"><Simge ad="defter" boy={21} /> Zincir defteri</h2>
        <section className="bakiye bakiye--plan">
          <h3><Simge ad="cüzdan" /> Planlanan bütçe</h3>
          <p className="kasa">{eth(ASAMALAR.reduce((toplam, a) => toplam + a.tutar, 0n))}</p>
          <p className="toplam">Ödeme aşaması <strong>{ASAMALAR.length}</strong></p>
        </section>
        <Kurulum durum={null} />
        <section className="defter__blok defter__bos">
          <h3>Olay kaydı</h3>
          <div><Simge ad="defter" boy={28} />
            <strong>Henüz kayıt yok</strong>
            <p>İlk işlemden sonra zincirdeki kayıtlar burada görünecek.</p>
          </div>
        </section>
      </aside>
    );
  }

  const acikSayisi = durum.ihtiyac.reduce((a, b) => a + b, 0n);
  const enCok = Math.max(1, ...durum.ihtiyac.map(Number));
  const sirali = [...kayitlar].sort((a, b) => (a.blok === b.blok ? b.sira - a.sira : a.blok < b.blok ? 1 : -1));

  return (
    <aside className="defter" aria-label="Zincir defteri">
      <h2 className="defter__baslik"><Simge ad="defter" boy={21} /> Zincir defteri</h2>

      <section className="bakiye">
        <h3><Simge ad="cüzdan" /> Kasa bakiyesi</h3>
        <p className="kasa">{eth(durum.kasa)}</p>
        <p className="toplam">Toplam bağış <strong>{eth(durum.toplamBagis)}</strong></p>
      </section>

      {durum.katilimSayisi < 3 && <Kurulum durum={durum} />}
      <section className="defter__blok">
        <h3>Ödeme aşamaları</h3>
        <ol className="asamalar">
          {durum.asamalar.map((a, i) => {
            const onay = Number(a.onaySayisi);
            return (
              <li key={i} className={a.tamamlandi ? "asama asama--tamam" : "asama"}>
                <span className="asama__ad">{a.aciklama}</span>
                <span className="asama__tutar">{eth(a.tutar)}</span>
                <span className="asama__onay" role="img" aria-label={`${onay} / 2 eşleşen oy`}>
                  <i className={onay >= 1 ? "dolu" : ""} />
                  <i className={onay >= 2 ? "dolu" : ""} />
                </span>
                <span className="asama__durum">
                  {a.tamamlandi ? "Ödendi" : onay === 1 ? "1 / 2 onay" : BigInt(i) === durum.siradakiAsama ? "Oy bekliyor" : "Sırada"}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="defter__blok">
        <h3>Açık talepler <span className="adet">{String(acikSayisi)}</span></h3>
        {acikSayisi === 0n ? <p className="defter__alt">Bekleyen veya doğrulanmış talep yok.</p> : (
        <ul className="ihtiyac">
          {KATEGORILER.map((k, i) => (
            <li key={k}>
              <span>{k}</span>
              <span className="ihtiyac__cubuk">
                <span style={{ width: `${(Number(durum.ihtiyac[i]) / enCok) * 100}%` }} />
              </span>
              <span className="ihtiyac__sayi">{String(durum.ihtiyac[i])}</span>
            </li>
          ))}
        </ul>)}
        <dl className="teslim-ozeti">
          <div><dt>Ziyaret</dt><dd>{String(durum.toplamTeslim)}</dd></div>
          <div><dt>Karşılanan talep</dt><dd>{durum.talepler.filter((t) => t.durum === 2).length}</dd></div>
        </dl>
      </section>

      {!saltOkunur && (
        <section className="defter__blok">
          <h3>Test hesapları</h3>
          <ul className="hesaplar">
            {ROLLER.map((r) => (
              <li key={r.id}>
                <span>{r.ad}</span>
                <span>{eth(durum.bakiyeler[r.id])}</span>
              </li>
            ))}
          </ul>
          <p className="defter__alt">
            {AG.tur === "yerel"
              ? "Test bakiyeleri işlemler ve ağ ücretleriyle değişir."
              : "Sepolia test ETH'si. STK'ların bakiyesi her işlemde ödedikleri ücret kadar azalır."}
          </p>
        </section>
      )}

      <section className="defter__blok defter__blok--akis">
        <h3>Olay kaydı</h3>
        <p className="defter__alt">
          Zincirdeki olaylar, en yenisi üstte. “Reddedildi” işareti bu tarayıcıdaki başarısız denemeleri gösterir. Simülasyonda reddedilenler zincire gönderilmez.
        </p>
        <ol className="akis">
          {sirali.map((k, i) => (
            <li
              key={k.anahtar}
              className={`${k.tur === "ret" ? "akis__satir akis__satir--ret" : "akis__satir"}${i === 0 ? " akis__satir--yeni" : ""}`}
            >
              {k.tur === "ret" ? (
                <>
                  <p>
                    <strong>Reddedildi</strong> · {k.rol} · <em>{k.fonksiyon}</em>
                  </p>
                  <p className="akis__meta">"{k.sebep}". Kayıt oluşmadı, para hareket etmedi.</p>
                </>
              ) : (
                <>
                  <p>{olayCumlesi(k)}</p>
                  <p className="akis__meta">
                    Blok {String(k.blok)}, {gas(k.gas)}, {zaman(k.zaman)}
                    <br />
                    {gezginIslem(k.hash) ? (
                      <a href={gezginIslem(k.hash)!} target="_blank" rel="noreferrer">
                        <code>{kisa(k.hash, 10, 6)}</code>
                      </a>
                    ) : (
                      <code title={k.hash}>{kisa(k.hash, 10, 6)}</code>
                    )}
                  </p>
                </>
              )}
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}

export function olayCumlesi(o: OlayOzeti): string {
  const a = o.args;
  switch (o.ad) {
    case "PlanKesinlesti":
      return "Yönetici harcama planını kesinleştirdi";
    case "KatilimKabulEdildi":
      return `${rolAdi(a.stk)} katılımı kabul etti (${String(a.katilimSayisi)}/3)`;
    case "ZiyaretKaydedildi":
      return `Aile ${kisa(String(a.aileId))} için ${String(a.talepAdedi)} talepli bir ziyaret kaydedildi`;
    case "AsamaEklendi":
      return `Aşama eklendi: ${a.aciklama} (${eth(a.tutar as bigint)})`;
    case "BagisYapildi":
      return `${rolAdi(a.bagisci)} ${eth(a.miktar as bigint)} bağışladı`;
    case "AsamaOnaylandi":
      return `${rolAdi(a.stk)}, ${Number(a.id) + 1}. aşamada ${kisa(String(a.kanitHash))} özetine oy verdi`;
    case "OdemeYapildi":
      return `${rolAdi(a.tedarikci)} firmasına ${eth(a.tutar as bigint)} ödendi`;
    case "IadeYapildi":
      return `${rolAdi(a.bagisci)} ${eth(a.miktar as bigint)} iade aldı`;
    case "AileKaydedildi":
      return `${rolAdi(a.stk)} aile kaydı açtı (${kisa(String(a.aileId))})`;
    case "TalepOlusturuldu":
      return `Talep #${Number(a.id) + 1}: ${String(a.adet)} adet ${KATEGORILER[Number(a.kategori)].toLowerCase()}, ${ACILIYET[Number(a.aciliyet)].toLowerCase()} (${rolAdi(a.stk)})`;
    case "TalepDogrulandi":
      return `${rolAdi(a.stk)}, ${Number(a.id) + 1} numaralı talebi doğruladı`;
    case "TalepReddedildi":
      return `${rolAdi(a.stk)}, ${Number(a.id) + 1} numaralı talebi reddetti`;
    case "TeslimYapildi":
      return `${rolAdi(a.stk)}, ${Number(a.talepId) + 1} numaralı talebin teslimini kaydetti (${KATEGORILER[Number(a.kategori)]})`;
    default:
      return o.ad;
  }
}
