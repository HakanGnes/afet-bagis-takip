// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {YardimKampanyasi} from "./YardimKampanyasi.sol";

contract YardimKampanyasiTest is Test {
    YardimKampanyasi kampanya;

    // Roller (Remix'teki hesapların karşılığı)
    address stk1 = address(0x1001);
    address stk2 = address(0x1002);
    address stk3 = address(0x1003);
    address tedarikci = address(0x2001);
    address bagisci1 = address(0x3001);
    address bagisci2 = address(0x3002);

    bytes32 constant KANIT = keccak256("Ornek icerik A");
    bytes32 constant SAHTE_KANIT = keccak256("Ornek icerik B");

    bytes32 constant AILE_ID = keccak256("aile-1");
    bytes32 constant DIGER_ID = keccak256("aile-2");
    string constant AILE_KODU = "K7X2-92QM-4TB3-X8MP";
    string constant IKINCI_KOD = "J4VB-9N2P-L7DX-ZXKA";
    string constant DIGER_KOD = "M3P4-22ZK-8QW5-57SE";

    // Her testten önce otomatik çalışır: temiz bir kampanya kurar
    function setUp() public {
        kampanya = new YardimKampanyasi([stk1, stk2, stk3], payable(tedarikci), 60);
        kampanya.asamaEkle("Battaniye satin alma", 1 ether);
        kampanya.asamaEkle("Bolgeye sevkiyat", 0.5 ether);
        _ac(kampanya);
        vm.deal(bagisci1, 10 ether);
        vm.deal(bagisci2, 10 ether);
    }

    // ---------- Yardımcı fonksiyonlar ----------
    function _bagisYap(address kim, uint256 miktar) internal {
        vm.prank(kim);
        kampanya.bagisYap{value: miktar}();
    }

    function _onayla(address stk, uint256 id, bytes32 kanit) internal {
        vm.prank(stk);
        kampanya.onayla(id, kanit);
    }

    function _sureyiBitir() internal {
        vm.warp(block.timestamp + 61 minutes);
    }

    function _ac(YardimKampanyasi k) internal {
        k.planiKesinlestir();
        vm.prank(stk1);
        k.katilimiKabulEt();
        vm.prank(stk2);
        k.katilimiKabulEt();
        vm.prank(stk3);
        k.katilimiKabulEt();
    }

    function _kart(bytes32 aileId) private pure returns (bytes32[8] memory oz) {
        for (uint256 i = 0; i < 8; i++) oz[i] = keccak256(abi.encode(aileId, i));
        if (aileId == AILE_ID) {
            oz[0] = keccak256(bytes(AILE_KODU));
            oz[1] = keccak256(bytes(IKINCI_KOD));
        } else {
            oz[0] = keccak256(bytes(DIGER_KOD));
        }
    }

    function _aileKaydet(address stk, bytes32 aileId) internal {
        bytes32[8] memory kodlar = _kart(aileId);
        vm.prank(stk);
        kampanya.aileKaydet(aileId, kodlar);
    }

    function _teslimEt(address stk, string memory kod, uint256 talepId) internal {
        vm.prank(stk);
        kampanya.teslimOnayla(kod, talepId);
    }

    function _talepOlustur(address stk, bytes32 aileId, YardimKampanyasi.Kategori kategori)
        internal
        returns (uint256 id)
    {
        vm.prank(stk);
        id = kampanya.talepOlustur(aileId, kategori, 2, 2);
    }

    /// @dev stk1 aileyi kaydeder ve talebi girer, stk2 doğrular
    function _dogrulanmisTalep(YardimKampanyasi.Kategori kategori) internal returns (uint256 id) {
        (address kaydeden, , ) = kampanya.aileler(AILE_ID);
        if (kaydeden == address(0)) {
            _aileKaydet(stk1, AILE_ID);
        }
        id = _talepOlustur(stk1, AILE_ID, kategori);
        vm.prank(stk2);
        kampanya.talepDogrula(id);
    }

    function _durum(uint256 id) internal view returns (YardimKampanyasi.TalepDurumu) {
        return kampanya.talepGetir(id).durum;
    }

    // =================================================================
    // 1. BAĞIŞ VE AŞAMA ONAYI
    // =================================================================
    function test_BagisKaydedilir() public {
        _bagisYap(bagisci1, 1 ether);
        assertEq(kampanya.bagislar(bagisci1), 1 ether);
        assertEq(kampanya.toplamBagis(), 1 ether);
        assertEq(address(kampanya).balance, 1 ether);
    }

    function test_TekOnayYetmez_IkinciOnaydaOdemeYapilir() public {
        _bagisYap(bagisci1, 2 ether);

        _onayla(stk1, 0, KANIT);
        assertEq(tedarikci.balance, 0);            // tek onay: para gitmedi

        _onayla(stk2, 0, KANIT);
        assertEq(tedarikci.balance, 1 ether);      // eşik doldu: ödendi
        assertEq(kampanya.siradakiAsama(), 1);
    }

    function test_RevertWhen_YoneticiOnaylamayaCalisir() public {
        _bagisYap(bagisci1, 2 ether);
        vm.expectRevert(bytes("STK degil"));
        kampanya.onayla(0, KANIT);                 // yönetici = bu test sözleşmesi
    }

    function test_RevertWhen_AyniSTKIkiKezOnaylar() public {
        _onayla(stk1, 0, KANIT);
        vm.expectRevert(bytes("Zaten onayladin"));
        _onayla(stk1, 0, KANIT);
    }

    function test_KanitlarUyusmazsaOdemeYapilmaz() public {
        _bagisYap(bagisci1, 2 ether);
        _onayla(stk1, 0, KANIT);
        _onayla(stk2, 0, SAHTE_KANIT);
        assertEq(kampanya.kanitOylari(0, KANIT), 1);
        assertEq(kampanya.kanitOylari(0, SAHTE_KANIT), 1);
        assertEq(tedarikci.balance, 0);
        assertEq(kampanya.siradakiAsama(), 0);
        vm.expectRevert(bytes("Zaten onayladin"));
        _onayla(stk2, 0, KANIT);
        bytes32 ucuncu = keccak256("Ornek icerik C");
        _onayla(stk3, 0, ucuncu);
        (, , uint256 sayi, bool bitti, bytes32 kazanan) = kampanya.asamalar(0);
        assertEq(kampanya.kanitOylari(0, ucuncu), 1);
        assertEq(sayi, 1);
        assertFalse(bitti);
        assertEq(kazanan, bytes32(0));
        assertEq(tedarikci.balance, 0);
        assertEq(kampanya.siradakiAsama(), 0);
    }

    function test_IlkYanlisOydanSonraIkiOrtakOyOdemeYapar() public {
        _bagisYap(bagisci1, 2 ether);
        _onayla(stk1, 0, SAHTE_KANIT);
        _onayla(stk2, 0, KANIT);
        assertEq(tedarikci.balance, 0);
        _onayla(stk3, 0, KANIT);
        (, , uint256 sayi, bool bitti, bytes32 kazanan) = kampanya.asamalar(0);
        assertTrue(bitti);
        assertEq(sayi, 2);
        assertEq(kazanan, KANIT);
        assertEq(tedarikci.balance, 1 ether);
        assertEq(kampanya.siradakiAsama(), 1);
    }

    function test_RevertWhen_AsamaAtlanir() public {
        vm.expectRevert(bytes("Sira bu asamada degil"));
        _onayla(stk1, 1, KANIT);                   // 0 bitmeden 1 onaylanamaz
    }

    // =================================================================
    // 2. SÜRE VE İADE
    // =================================================================
    function test_RevertWhen_SureDolmadanIade() public {
        _bagisYap(bagisci1, 1 ether);
        vm.expectRevert(bytes("Sure dolmadi"));
        vm.prank(bagisci1);
        kampanya.iadeAl();
    }

    function test_RevertWhen_SureDolduktanSonraBagis() public {
        _sureyiBitir();
        vm.expectRevert(bytes("Kampanya sona erdi"));
        _bagisYap(bagisci1, 1 ether);
    }

    function test_RevertWhen_IkiKezIade() public {
        _bagisYap(bagisci1, 1 ether);
        _sureyiBitir();
        vm.prank(bagisci1);
        kampanya.iadeAl();
        vm.expectRevert(bytes("Iade edilecek bagis yok"));
        vm.prank(bagisci1);
        kampanya.iadeAl();
    }

    function _orantiliIade(uint256 ikinciBagis, bool ters) private {
        _bagisYap(bagisci1, 1 ether);
        _bagisYap(bagisci2, ikinciBagis);
        _onayla(stk1, 0, KANIT);
        _onayla(stk2, 0, KANIT);
        _sureyiBitir();
        vm.prank(ters ? bagisci2 : bagisci1);
        kampanya.iadeAl();
        assertEq(kampanya.iadeHavuzu(), ikinciBagis);
        vm.prank(ters ? bagisci1 : bagisci2);
        kampanya.iadeAl();
        assertEq(kampanya.iadeHavuzu(), ikinciBagis);
        assertEq(bagisci1.balance, ikinciBagis == 1 ether ? 9.5 ether : 9.75 ether);
        assertEq(bagisci2.balance, ikinciBagis == 1 ether ? 9.5 ether : 9.25 ether);
        assertEq(address(kampanya).balance, 0);
    }

    function test_OrantiliIade_SiraFarketmez() public { _orantiliIade(1 ether, false); }
    function test_OrantiliIade_TersSira() public { _orantiliIade(1 ether, true); }
    function test_OrantiliIade_EsitOlmayanBagislar() public { _orantiliIade(3 ether, false); }
    function test_OrantiliIade_EsitOlmayanBagislarTersSira() public { _orantiliIade(3 ether, true); }

    function test_AsamasizKampanyadaParaKilitlenmez() public {
        YardimKampanyasi bos = new YardimKampanyasi([stk1, stk2, stk3], payable(tedarikci), 60);
        _ac(bos);
        vm.prank(bagisci1);
        bos.bagisYap{value: 1 ether}();
        _sureyiBitir();
        vm.prank(bagisci1);
        bos.iadeAl();

        assertEq(bagisci1.balance, 10 ether);      // parasının tamamı geri geldi
    }

    // =================================================================
    // 3. SON KİLOMETRE: AİLE KAYDI VE TESLİM
    // =================================================================
    function test_AileKaydedilir() public {
        _aileKaydet(stk1, AILE_ID);
        (address kaydeden, uint256 sonTeslim, uint256 teslimSayisi) = kampanya.aileler(AILE_ID);
        assertEq(kaydeden, stk1);
        assertEq(sonTeslim, 0);
        assertEq(teslimSayisi, 0);
    }

    function test_KodHashHesapla_TestteHesaplananlaAyni() public view {
        assertEq(kampanya.kodHashHesapla(AILE_KODU), keccak256(bytes(AILE_KODU)));
    }

    function test_RevertWhen_AyniAileIkiKezKaydedilir() public {
        _aileKaydet(stk1, AILE_ID);
        vm.expectRevert(bytes("Aile zaten kayitli"));
        _aileKaydet(stk2, AILE_ID);
    }

    function test_RevertWhen_STKOlmayanAileKaydeder() public {
        vm.expectRevert(bytes("STK degil"));
        _aileKaydet(bagisci1, AILE_ID);
    }

    // =================================================================
    // 4. İHTİYAÇ TALEPLERİ
    // =================================================================
    function test_TalepOlusturulur() public {
        _aileKaydet(stk1, AILE_ID);
        vm.prank(stk1);
        uint256 id = kampanya.talepOlustur(AILE_ID, YardimKampanyasi.Kategori.Battaniye, 4, 3);

        YardimKampanyasi.Talep memory t = kampanya.talepGetir(id);
        assertEq(t.aileId, AILE_ID);
        assertEq(uint8(t.kategori), uint8(YardimKampanyasi.Kategori.Battaniye));
        assertEq(t.adet, 4);
        assertEq(t.aciliyet, 3);
        assertEq(t.olusturan, stk1);
        assertEq(uint8(t.durum), uint8(YardimKampanyasi.TalepDurumu.Beklemede));
        assertEq(kampanya.bekleyenTalepSayisi(YardimKampanyasi.Kategori.Battaniye), 1);
    }

    function test_RevertWhen_KayitsizAileTalepEder() public {
        vm.expectRevert(bytes("Kayitsiz aile"));
        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
    }

    function test_RevertWhen_STKOlmayanTalepGirer() public {
        _aileKaydet(stk1, AILE_ID);
        vm.expectRevert(bytes("STK degil"));
        _talepOlustur(bagisci1, AILE_ID, YardimKampanyasi.Kategori.Gida);
    }

    function test_RevertWhen_AdetSifir() public {
        _aileKaydet(stk1, AILE_ID);
        vm.expectRevert(bytes("Adet 0 olamaz"));
        vm.prank(stk1);
        kampanya.talepOlustur(AILE_ID, YardimKampanyasi.Kategori.Gida, 0, 1);
    }

    function test_RevertWhen_AciliyetAralikDisinda() public {
        _aileKaydet(stk1, AILE_ID);
        vm.expectRevert(bytes("Aciliyet 1-3 olmali"));
        vm.prank(stk1);
        kampanya.talepOlustur(AILE_ID, YardimKampanyasi.Kategori.Gida, 1, 4);
    }

    function test_RevertWhen_AyniKategorideIkinciAcikTalep() public {
        _aileKaydet(stk1, AILE_ID);
        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("Bu kategoride acik talep var"));
        _talepOlustur(stk2, AILE_ID, YardimKampanyasi.Kategori.Gida);
    }

    function test_FarkliKategorilerdeAyniAndaTalepAcilabilir() public {
        _aileKaydet(stk1, AILE_ID);
        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Battaniye);
        assertEq(kampanya.talepSayisi(), 2);
    }

    function test_TalepDogrulanir() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        assertEq(uint8(_durum(id)), uint8(YardimKampanyasi.TalepDurumu.Dogrulandi));
        assertEq(kampanya.talepGetir(id).dogrulayan, stk2);
    }

    function test_RevertWhen_OlusturanSTKKendiTalebiniDogrular() public {
        _aileKaydet(stk1, AILE_ID);
        uint256 id = _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("Olusturan STK dogrulayamaz"));
        vm.prank(stk1);
        kampanya.talepDogrula(id);
    }

    function test_RevertWhen_TalepIkiKezDogrulanir() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("Talep beklemede degil"));
        vm.prank(stk3);
        kampanya.talepDogrula(id);
    }

    function test_ReddedilenTalepSonrasiYeniTalepAcilabilir() public {
        _aileKaydet(stk1, AILE_ID);
        uint256 id = _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);

        vm.prank(stk2);
        kampanya.talepReddet(id);
        assertEq(uint8(_durum(id)), uint8(YardimKampanyasi.TalepDurumu.Reddedildi));
        assertEq(kampanya.bekleyenTalepSayisi(YardimKampanyasi.Kategori.Gida), 0);

        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);   // tekrar açılabildi
        assertEq(kampanya.talepSayisi(), 2);
    }

    function test_IhtiyacTablosu() public {
        bytes32 ikinciAile = DIGER_ID;
        _aileKaydet(stk1, AILE_ID);
        _aileKaydet(stk1, ikinciAile);
        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Battaniye);
        _talepOlustur(stk1, ikinciAile, YardimKampanyasi.Kategori.Battaniye);
        _talepOlustur(stk1, ikinciAile, YardimKampanyasi.Kategori.BebekMamasi);

        uint256[6] memory tablo = kampanya.ihtiyacTablosu();
        assertEq(tablo[uint8(YardimKampanyasi.Kategori.Gida)], 0);
        assertEq(tablo[uint8(YardimKampanyasi.Kategori.Battaniye)], 2);
        assertEq(tablo[uint8(YardimKampanyasi.Kategori.BebekMamasi)], 1);
    }

    // =================================================================
    // 5. TESLİM (TALEBE BAĞLI)
    // =================================================================
    function test_TeslimYapilir_TalepKarsilanir() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _teslimEt(stk3, AILE_KODU, id);

        assertEq(uint8(_durum(id)), uint8(YardimKampanyasi.TalepDurumu.Karsilandi));
        assertEq(kampanya.bekleyenTalepSayisi(YardimKampanyasi.Kategori.Gida), 0);
        assertFalse(kampanya.acikTalepVar(AILE_ID, YardimKampanyasi.Kategori.Gida));
        assertEq(kampanya.toplamTeslim(), 1);

        (, uint256 sonTeslim, uint256 teslimSayisi) = kampanya.aileler(AILE_ID);
        assertEq(sonTeslim, block.timestamp);
        assertEq(teslimSayisi, 1);
    }

    function test_RevertWhen_KayitsizKod() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("Kayitsiz kod"));
        _teslimEt(stk2, "Z9AB-CD23-EF45-GH67", id);
    }

    function test_RevertWhen_KaydedenSTKTeslimEder() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("Kaydeden STK teslim edemez"));
        _teslimEt(stk1, AILE_KODU, id);
    }

    function test_RevertWhen_STKOlmayanTeslimEder() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("STK degil"));
        _teslimEt(bagisci1, AILE_KODU, id);
    }

    function test_RevertWhen_DogrulanmamisTalepTeslimEdilir() public {
        _aileKaydet(stk1, AILE_ID);
        uint256 id = _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
        vm.expectRevert(bytes("Talep dogrulanmamis"));
        _teslimEt(stk2, AILE_KODU, id);
    }

    function test_RevertWhen_BaskaAileninTalebiIleTeslim() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _aileKaydet(stk1, DIGER_ID);
        vm.expectRevert(bytes("Talep bu aileye ait degil"));
        _teslimEt(stk2, DIGER_KOD, id);
    }

    function test_RevertWhen_AyniTalepIkiKezTeslimEdilir() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _teslimEt(stk2, AILE_KODU, id);
        vm.expectRevert(bytes("Talep dogrulanmamis"));
        _teslimEt(stk3, IKINCI_KOD, id);
    }

    // =================================================================
    // 6. KATEGORİ BAZLI 30 GÜN KURALI
    // =================================================================
    function test_RevertWhen_29GunSonraAyniKategoridenTalep() public {
        uint256 id = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _teslimEt(stk2, AILE_KODU, id);

        vm.warp(block.timestamp + 29 days);
        vm.expectRevert(bytes("30 gun dolmadi"));
        _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
    }

    function test_30GunSonraAyniKategoridenTalepVeTeslim() public {
        uint256 id1 = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _teslimEt(stk2, AILE_KODU, id1);

        vm.warp(block.timestamp + 30 days);
        uint256 id2 = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _teslimEt(stk3, IKINCI_KOD, id2);

        (, , uint256 teslimSayisi) = kampanya.aileler(AILE_ID);
        assertEq(teslimSayisi, 2);
    }

    function test_GidaAldiktanHemenSonraBattaniyeIstenebilir() public {
        uint256 id1 = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        _teslimEt(stk2, AILE_KODU, id1);

        vm.warp(block.timestamp + 1 days);          // sadece 1 gün sonra
        uint256 id2 = _dogrulanmisTalep(YardimKampanyasi.Kategori.Battaniye);
        _teslimEt(stk2, IKINCI_KOD, id2);

        assertEq(kampanya.toplamTeslim(), 2);
    }

    // =================================================================
    // 7. TOPLU İŞLEMLER: BİR AİLENİN BİRDEN FAZLA İHTİYACI
    // =================================================================
    function _altiKategori()
        internal
        pure
        returns (YardimKampanyasi.Kategori[] memory k, uint256[] memory adet, uint8[] memory aciliyet)
    {
        k = new YardimKampanyasi.Kategori[](6);
        adet = new uint256[](6);
        aciliyet = new uint8[](6);
        for (uint256 i = 0; i < 6; i++) {
            k[i] = YardimKampanyasi.Kategori(i);
            adet[i] = i + 1;
            aciliyet[i] = uint8((i % 3) + 1);
        }
    }

    function test_AileAltiKategoridenAyniAndaTalepEdebilir() public {
        _aileKaydet(stk1, AILE_ID);
        (YardimKampanyasi.Kategori[] memory k, uint256[] memory adet, uint8[] memory aciliyet) = _altiKategori();

        vm.prank(stk1);
        uint256[] memory idler = kampanya.talepleriOlustur(AILE_ID, k, adet, aciliyet);

        assertEq(idler.length, 6);
        assertEq(kampanya.talepSayisi(), 6);
        uint256[6] memory tablo = kampanya.ihtiyacTablosu();
        for (uint256 i = 0; i < 6; i++) {
            assertEq(tablo[i], 1);
            assertEq(kampanya.talepGetir(idler[i]).adet, i + 1);
        }
    }

    function test_RevertWhen_TopluTalepteAyniKategoriIkiKez() public {
        _aileKaydet(stk1, AILE_ID);
        YardimKampanyasi.Kategori[] memory k = new YardimKampanyasi.Kategori[](2);
        k[0] = YardimKampanyasi.Kategori.Gida;
        k[1] = YardimKampanyasi.Kategori.Gida;
        uint256[] memory adet = new uint256[](2);
        adet[0] = 1;
        adet[1] = 1;
        uint8[] memory aciliyet = new uint8[](2);
        aciliyet[0] = 1;
        aciliyet[1] = 1;

        vm.expectRevert(bytes("Bu kategoride acik talep var"));
        vm.prank(stk1);
        kampanya.talepleriOlustur(AILE_ID, k, adet, aciliyet);
        assertEq(kampanya.talepSayisi(), 0); // hiçbiri kaydedilmedi
    }

    function test_RevertWhen_TopluTalepListeUzunluklariFarkli() public {
        _aileKaydet(stk1, AILE_ID);
        YardimKampanyasi.Kategori[] memory k = new YardimKampanyasi.Kategori[](2);
        uint256[] memory adet = new uint256[](1);
        uint8[] memory aciliyet = new uint8[](2);
        vm.expectRevert(bytes("Liste uzunluklari farkli"));
        vm.prank(stk1);
        kampanya.talepleriOlustur(AILE_ID, k, adet, aciliyet);
    }

    function test_RevertWhen_TopluTalepListesiBos() public {
        _aileKaydet(stk1, AILE_ID);
        vm.expectRevert(bytes("Talep listesi bos"));
        vm.prank(stk1);
        kampanya.talepleriOlustur(
            AILE_ID, new YardimKampanyasi.Kategori[](0), new uint256[](0), new uint8[](0)
        );
    }

    function test_TopluDogrulamaVeTopluTeslim() public {
        _aileKaydet(stk1, AILE_ID);
        (YardimKampanyasi.Kategori[] memory k, uint256[] memory adet, uint8[] memory aciliyet) = _altiKategori();
        vm.prank(stk1);
        uint256[] memory idler = kampanya.talepleriOlustur(AILE_ID, k, adet, aciliyet);

        vm.prank(stk2);
        kampanya.talepleriDogrula(idler);

        // Aynı dağıtımda ilk üç kategori teslim ediliyor
        uint256[] memory ilkUc = new uint256[](3);
        ilkUc[0] = idler[0];
        ilkUc[1] = idler[1];
        ilkUc[2] = idler[2];
        vm.prank(stk3);
        kampanya.teslimleriOnayla(AILE_KODU, ilkUc);

        assertEq(kampanya.toplamTeslim(), 1);
        (, , uint256 ziyaret) = kampanya.aileler(AILE_ID);
        assertEq(ziyaret, 1);
        assertTrue(kampanya.kodKullanildi(keccak256(bytes(AILE_KODU))));
        assertFalse(kampanya.kodKullanildi(keccak256(bytes(IKINCI_KOD))));
        assertEq(uint8(_durum(idler[0])), uint8(YardimKampanyasi.TalepDurumu.Karsilandi));
        assertEq(uint8(_durum(idler[3])), uint8(YardimKampanyasi.TalepDurumu.Dogrulandi));
        uint256[6] memory tablo = kampanya.ihtiyacTablosu();
        assertEq(tablo[0] + tablo[1] + tablo[2], 0);
        assertEq(tablo[3] + tablo[4] + tablo[5], 3);
    }

    function test_RevertWhen_TopluDogrulamayiTalebiGirenYapar() public {
        _aileKaydet(stk1, AILE_ID);
        (YardimKampanyasi.Kategori[] memory k, uint256[] memory adet, uint8[] memory aciliyet) = _altiKategori();
        vm.prank(stk1);
        uint256[] memory idler = kampanya.talepleriOlustur(AILE_ID, k, adet, aciliyet);

        vm.expectRevert(bytes("Olusturan STK dogrulayamaz"));
        vm.prank(stk1);
        kampanya.talepleriDogrula(idler);
    }

    function test_RevertWhen_TopluTeslimdeBaskaAileninTalebiVar() public {
        bytes32 ikinciAile = DIGER_ID;
        _aileKaydet(stk1, AILE_ID);
        _aileKaydet(stk1, ikinciAile);
        uint256 benim = _talepOlustur(stk1, AILE_ID, YardimKampanyasi.Kategori.Gida);
        uint256 baskasi = _talepOlustur(stk1, ikinciAile, YardimKampanyasi.Kategori.Gida);
        vm.startPrank(stk2);
        kampanya.talepDogrula(benim);
        kampanya.talepDogrula(baskasi);
        vm.stopPrank();

        uint256[] memory liste = new uint256[](2);
        liste[0] = benim;
        liste[1] = baskasi;
        vm.expectRevert(bytes("Talep bu aileye ait degil"));
        vm.prank(stk3);
        kampanya.teslimleriOnayla(AILE_KODU, liste);
        assertEq(kampanya.toplamTeslim(), 0);
        assertFalse(kampanya.kodKullanildi(keccak256(bytes(AILE_KODU))));
        _teslimEt(stk3, AILE_KODU, benim);
        assertEq(kampanya.toplamTeslim(), 1);
    }

    // Kampanya planı ve rol ayrılığı
    function _taslak() private returns (YardimKampanyasi) {
        return new YardimKampanyasi([stk1, stk2, stk3], payable(tedarikci), 60);
    }

    function test_KatilimSirasiVeBagisKapisi() public {
        kampanya = _taslak();
        vm.expectRevert(bytes("Plan kesinlesmedi"));
        vm.prank(stk1);
        kampanya.katilimiKabulEt();
        vm.expectRevert(bytes("Katilim eksik"));
        _bagisYap(bagisci1, 1 ether);
        kampanya.asamaEkle("Gida", 1 ether);
        kampanya.planiKesinlestir();
        vm.prank(stk1);
        kampanya.katilimiKabulEt();
        vm.prank(stk2);
        kampanya.katilimiKabulEt();
        vm.expectRevert(bytes("Katilim eksik"));
        _bagisYap(bagisci1, 1 ether);
        vm.expectRevert(bytes("Katilim eksik"));
        _onayla(stk1, 0, KANIT);
        vm.prank(stk3);
        kampanya.katilimiKabulEt();
        _bagisYap(bagisci1, 1 ether);
        assertEq(kampanya.katilimSayisi(), 3);
        assertEq(kampanya.toplamBagis(), 1 ether);
    }

    function test_RevertWhen_YetkisizPlanVeyaKatilim() public {
        kampanya = _taslak();
        vm.expectRevert(bytes("Yetkisiz"));
        vm.prank(stk1);
        kampanya.planiKesinlestir();
        kampanya.planiKesinlestir();
        vm.expectRevert(bytes("STK degil"));
        kampanya.katilimiKabulEt();
        vm.prank(stk2);
        kampanya.katilimiKabulEt();
        vm.expectRevert(bytes("Katilim zaten kabul edildi"));
        vm.prank(stk2);
        kampanya.katilimiKabulEt();
        assertEq(kampanya.katilimSayisi(), 1);
    }

    function test_RevertWhen_KesinlesenPlanaAsamaEklenir() public {
        vm.expectRevert(bytes("Plan kesinlesti"));
        kampanya.asamaEkle("Ek", 1 ether);
        _bagisYap(bagisci1, 1 ether);
        vm.expectRevert(bytes("Plan kesinlesti"));
        kampanya.asamaEkle("Ek", 1 ether);
        assertEq(kampanya.asamaSayisi(), 2);
    }

    function test_RevertWhen_SureSonrasiTaslakDegisir() public {
        kampanya = _taslak();
        _sureyiBitir();
        vm.expectRevert(bytes("Kampanya sona erdi"));
        kampanya.asamaEkle("Ek", 1 ether);
        vm.expectRevert(bytes("Kampanya sona erdi"));
        kampanya.planiKesinlestir();
    }

    function test_RevertWhen_GecersizRolAdresleri() public {
        vm.expectRevert(bytes("Gecersiz STK"));
        new YardimKampanyasi([stk1, stk2, stk1], payable(tedarikci), 60);
        vm.expectRevert(bytes("Gecersiz STK"));
        new YardimKampanyasi([address(this), stk2, stk3], payable(tedarikci), 60);
        vm.expectRevert(bytes("Gecersiz STK"));
        new YardimKampanyasi([stk1, tedarikci, stk3], payable(tedarikci), 60);
        vm.expectRevert(bytes("Gecersiz STK"));
        new YardimKampanyasi([stk1, stk2, address(0)], payable(tedarikci), 60);
        vm.expectRevert(bytes("Gecersiz tedarikci"));
        new YardimKampanyasi([stk1, stk2, stk3], payable(address(0)), 60);
        vm.expectRevert(bytes("Gecersiz tedarikci"));
        new YardimKampanyasi([stk1, stk2, stk3], payable(address(this)), 60);
    }

    function test_TamamlananKampanyadaFazlaBakiyeIadeEdilir() public {
        _bagisYap(bagisci1, 2 ether);
        for (uint256 i = 0; i < 2; i++) {
            _onayla(stk1, i, KANIT);
            _onayla(stk2, i, KANIT);
        }
        assertEq(kampanya.siradakiAsama(), 2);
        vm.warp(kampanya.sonTarih());
        vm.expectRevert(bytes("Sure dolmadi"));
        vm.prank(bagisci1);
        kampanya.iadeAl();
        vm.warp(block.timestamp + 1);
        vm.prank(bagisci1);
        kampanya.iadeAl();
        assertEq(bagisci1.balance, 8.5 ether);
        assertEq(kampanya.iadeHavuzu(), 0.5 ether);
        assertEq(address(kampanya).balance, 0);
    }

    function test_RevertWhen_BosKasaIadesi() public {
        _bagisYap(bagisci1, 1 ether);
        _onayla(stk1, 0, KANIT);
        _onayla(stk2, 0, KANIT);
        _sureyiBitir();
        vm.expectRevert(bytes("Kasa bos"));
        vm.prank(bagisci1);
        kampanya.iadeAl();
        assertFalse(kampanya.iadeBasladi());
    }

    function test_IadeKusuratiSozlesmedeKalir() public {
        _bagisYap(bagisci1, 1 ether);
        _bagisYap(bagisci2, 2 ether);
        _onayla(stk1, 0, KANIT);
        _onayla(stk2, 0, KANIT);
        _sureyiBitir();
        vm.prank(bagisci1);
        kampanya.iadeAl();
        vm.prank(bagisci2);
        kampanya.iadeAl();
        assertEq(kampanya.iadeHavuzu(), 2 ether);
        assertEq(address(kampanya).balance, 1 wei);
    }

    function test_IadeReceiveIcindeYenidenGirisEngellenir() public {
        IadeAlicisi alici = new IadeAlicisi(kampanya);
        vm.deal(address(alici), 1 ether);
        alici.bagisYap();
        _bagisYap(bagisci2, 1 ether); // İkinci ödeme için de bakiye var.
        _sureyiBitir();
        alici.iadeIste();
        assertTrue(alici.denendi());
        assertTrue(alici.beklenenRet());
        assertEq(address(alici).balance, 1 ether);
        assertEq(address(kampanya).balance, 1 ether);
        assertEq(kampanya.bagislar(address(alici)), 0);
        vm.prank(bagisci2);
        kampanya.iadeAl();
        assertEq(bagisci2.balance, 10 ether);
    }

    function test_RevertWhen_TalebiOlusturanSTKTeslimEder() public {
        _aileKaydet(stk1, AILE_ID);
        uint256 id = _talepOlustur(stk2, AILE_ID, YardimKampanyasi.Kategori.Gida);
        vm.prank(stk3);
        kampanya.talepDogrula(id);
        vm.expectRevert(bytes("Olusturan STK teslim edemez"));
        _teslimEt(stk2, AILE_KODU, id);
        assertFalse(kampanya.kodKullanildi(keccak256(bytes(AILE_KODU))));
        _teslimEt(stk3, AILE_KODU, id);
        assertEq(kampanya.toplamTeslim(), 1);
    }

    function test_RevertWhen_KullanilmisKodYeniTalepteTekrarlanir() public {
        uint256 ilk = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        uint256 ikinci = _dogrulanmisTalep(YardimKampanyasi.Kategori.Giyim);
        _teslimEt(stk3, AILE_KODU, ilk);
        vm.expectRevert(bytes("Kod kullanildi"));
        _teslimEt(stk3, AILE_KODU, ikinci);
        _teslimEt(stk3, IKINCI_KOD, ikinci);
        assertEq(kampanya.toplamTeslim(), 2);
    }

    function test_RevertWhen_KodIkiKartaVeyaAyniKartaTekrarYazilir() public {
        bytes32[8] memory kodlar = _kart(AILE_ID);
        kodlar[7] = kodlar[0];
        vm.expectRevert(bytes("Kod zaten kayitli"));
        vm.prank(stk1);
        kampanya.aileKaydet(AILE_ID, kodlar);
        _aileKaydet(stk1, AILE_ID);
        vm.expectRevert(bytes("Kod zaten kayitli"));
        vm.prank(stk1);
        kampanya.aileKaydet(DIGER_ID, _kart(AILE_ID));
    }

    function test_TopluTeslimdeOlusturanKontroluVeGeriAlma() public {
        uint256[] memory liste = new uint256[](2);
        liste[0] = _dogrulanmisTalep(YardimKampanyasi.Kategori.Gida);
        liste[1] = _talepOlustur(stk2, AILE_ID, YardimKampanyasi.Kategori.Giyim);
        vm.prank(stk3);
        kampanya.talepDogrula(liste[1]);
        vm.expectRevert(bytes("Olusturan STK teslim edemez"));
        vm.prank(stk2);
        kampanya.teslimleriOnayla(AILE_KODU, liste);
        assertEq(uint8(_durum(liste[0])), uint8(YardimKampanyasi.TalepDurumu.Dogrulandi));
        assertEq(kampanya.toplamTeslim(), 0);
        assertFalse(kampanya.kodKullanildi(keccak256(bytes(AILE_KODU))));
        vm.prank(stk3);
        kampanya.teslimleriOnayla(AILE_KODU, liste);
        assertEq(kampanya.toplamTeslim(), 1);
    }
}

// Yalnızca yerel testte kullanılan alıcı. Tek bir geri çağrının sonucunu kaydeder.
contract IadeAlicisi {
    YardimKampanyasi private immutable kampanya;
    bool public denendi;
    bool public beklenenRet;

    constructor(YardimKampanyasi k) { kampanya = k; }
    function bagisYap() external { kampanya.bagisYap{value: 1 ether}(); }
    function iadeIste() external { kampanya.iadeAl(); }

    receive() external payable {
        require(msg.sender == address(kampanya));
        if (denendi) return;
        denendi = true;
        try kampanya.iadeAl() {
            revert("Ikinci iade kabul edildi");
        } catch Error(string memory sebep) {
            beklenenRet = keccak256(bytes(sebep)) == keccak256("Iade edilecek bagis yok");
        }
    }
}
