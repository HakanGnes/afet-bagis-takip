// Bu dosya scripts/sync-abi.mjs tarafından otomatik üretilir. Elle düzenleme.
export const abi = [
  {
    "type": "constructor",
    "inputs": [
      {
        "name": "_stkler",
        "type": "address[3]",
        "internalType": "address[3]"
      },
      {
        "name": "_tedarikci",
        "type": "address",
        "internalType": "address payable"
      },
      {
        "name": "_sureDakika",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "BEKLEME_SURESI",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "ESIK",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "KATEGORI_SAYISI",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "KOD_SAYISI",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "acikTalepVar",
    "inputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "",
        "type": "uint8",
        "internalType": "enum YardimKampanyasi.Kategori"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "aileKaydet",
    "inputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "kodlar",
        "type": "bytes32[8]",
        "internalType": "bytes32[8]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "aileler",
    "inputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "outputs": [
      {
        "name": "kaydeden",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "sonTeslim",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "teslimSayisi",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "asamaEkle",
    "inputs": [
      {
        "name": "aciklama",
        "type": "string",
        "internalType": "string"
      },
      {
        "name": "tutar",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "asamaSayisi",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "asamalar",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "aciklama",
        "type": "string",
        "internalType": "string"
      },
      {
        "name": "tutar",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "onaySayisi",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "tamamlandi",
        "type": "bool",
        "internalType": "bool"
      },
      {
        "name": "kanitHash",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "bagisYap",
    "inputs": [],
    "outputs": [],
    "stateMutability": "payable"
  },
  {
    "type": "function",
    "name": "bagislar",
    "inputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "bakiye",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "bekleyenTalepSayisi",
    "inputs": [
      {
        "name": "",
        "type": "uint8",
        "internalType": "enum YardimKampanyasi.Kategori"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "iadeAl",
    "inputs": [],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "iadeBasladi",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "iadeHavuzu",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "ihtiyacTablosu",
    "inputs": [],
    "outputs": [
      {
        "name": "sayilar",
        "type": "uint256[6]",
        "internalType": "uint256[6]"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "kanitOylari",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "katildi",
    "inputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "katilimSayisi",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "katilimiKabulEt",
    "inputs": [],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "kodAilesi",
    "inputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "kodHashHesapla",
    "inputs": [
      {
        "name": "kod",
        "type": "string",
        "internalType": "string"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "stateMutability": "pure"
  },
  {
    "type": "function",
    "name": "kodKullanildi",
    "inputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "onayla",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "kanitHash",
        "type": "bytes32",
        "internalType": "bytes32"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "onayladiMi",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "planKesinlesti",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "planiKesinlestir",
    "inputs": [],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "siradakiAsama",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "sonKategoriTeslimi",
    "inputs": [
      {
        "name": "",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "",
        "type": "uint8",
        "internalType": "enum YardimKampanyasi.Kategori"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "sonTarih",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "stkMi",
    "inputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "talepDogrula",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "talepGetir",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "tuple",
        "internalType": "struct YardimKampanyasi.Talep",
        "components": [
          {
            "name": "aileId",
            "type": "bytes32",
            "internalType": "bytes32"
          },
          {
            "name": "kategori",
            "type": "uint8",
            "internalType": "enum YardimKampanyasi.Kategori"
          },
          {
            "name": "adet",
            "type": "uint256",
            "internalType": "uint256"
          },
          {
            "name": "aciliyet",
            "type": "uint8",
            "internalType": "uint8"
          },
          {
            "name": "olusturan",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "dogrulayan",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "durum",
            "type": "uint8",
            "internalType": "enum YardimKampanyasi.TalepDurumu"
          },
          {
            "name": "olusturmaZamani",
            "type": "uint256",
            "internalType": "uint256"
          }
        ]
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "talepOlustur",
    "inputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "kategori",
        "type": "uint8",
        "internalType": "enum YardimKampanyasi.Kategori"
      },
      {
        "name": "adet",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "aciliyet",
        "type": "uint8",
        "internalType": "uint8"
      }
    ],
    "outputs": [
      {
        "name": "id",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "talepReddet",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "talepSayisi",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "talepler",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "kategori",
        "type": "uint8",
        "internalType": "enum YardimKampanyasi.Kategori"
      },
      {
        "name": "adet",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "aciliyet",
        "type": "uint8",
        "internalType": "uint8"
      },
      {
        "name": "olusturan",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "dogrulayan",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "durum",
        "type": "uint8",
        "internalType": "enum YardimKampanyasi.TalepDurumu"
      },
      {
        "name": "olusturmaZamani",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "talepleriDogrula",
    "inputs": [
      {
        "name": "idler",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "talepleriOlustur",
    "inputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "kategoriler",
        "type": "uint8[]",
        "internalType": "enum YardimKampanyasi.Kategori[]"
      },
      {
        "name": "adetler",
        "type": "uint256[]",
        "internalType": "uint256[]"
      },
      {
        "name": "aciliyetler",
        "type": "uint8[]",
        "internalType": "uint8[]"
      }
    ],
    "outputs": [
      {
        "name": "idler",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "tedarikci",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address payable"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "teslimOnayla",
    "inputs": [
      {
        "name": "kod",
        "type": "string",
        "internalType": "string"
      },
      {
        "name": "talepId",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "teslimleriOnayla",
    "inputs": [
      {
        "name": "kod",
        "type": "string",
        "internalType": "string"
      },
      {
        "name": "talepIdler",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "toplamBagis",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "toplamTeslim",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "yonetici",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "event",
    "name": "AileKaydedildi",
    "inputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "AsamaEklendi",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "aciklama",
        "type": "string",
        "indexed": false,
        "internalType": "string"
      },
      {
        "name": "tutar",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "AsamaOnaylandi",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "kanitHash",
        "type": "bytes32",
        "indexed": false,
        "internalType": "bytes32"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "BagisYapildi",
    "inputs": [
      {
        "name": "bagisci",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "miktar",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "IadeYapildi",
    "inputs": [
      {
        "name": "bagisci",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "miktar",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "KatilimKabulEdildi",
    "inputs": [
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "katilimSayisi",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "OdemeYapildi",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "tedarikci",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "tutar",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "PlanKesinlesti",
    "inputs": [],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "TalepDogrulandi",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "TalepOlusturuldu",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "aileId",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      },
      {
        "name": "kategori",
        "type": "uint8",
        "indexed": false,
        "internalType": "enum YardimKampanyasi.Kategori"
      },
      {
        "name": "adet",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      },
      {
        "name": "aciliyet",
        "type": "uint8",
        "indexed": false,
        "internalType": "uint8"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "TalepReddedildi",
    "inputs": [
      {
        "name": "id",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "TeslimYapildi",
    "inputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "talepId",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      },
      {
        "name": "kategori",
        "type": "uint8",
        "indexed": false,
        "internalType": "enum YardimKampanyasi.Kategori"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "ZiyaretKaydedildi",
    "inputs": [
      {
        "name": "aileId",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      },
      {
        "name": "kodHash",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      },
      {
        "name": "stk",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "talepAdedi",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  }
] as const;

export const bytecode = "0x608060405234801561000f575f5ffd5b5060405161326138038061326183398101604081905261002e916101f9565b6001600160a01b0382161580159061004f57506001600160a01b0382163314155b6100955760405162461bcd60e51b8152602060048201526012602482015271476563657273697a207465646172696b636960701b60448201526064015b60405180910390fd5b5f8054336001600160a01b0319918216178255600180549091166001600160a01b0385161790555b60038110156101a8575f8482600381106100d9576100d9610293565b602002015190506001600160a01b0381161580159061010157506001600160a01b0381163314155b801561011f5750836001600160a01b0316816001600160a01b031614155b801561014357506001600160a01b0381165f9081526002602052604090205460ff16155b61017e5760405162461bcd60e51b815260206004820152600c60248201526b476563657273697a2053544b60a01b604482015260640161008c565b6001600160a01b03165f908152600260205260409020805460ff19166001908117909155016100bd565b506101b481603c6102bb565b6101be90426102d8565b600b55506102eb915050565b634e487b7160e01b5f52604160045260245ffd5b80516001600160a01b03811681146101f4575f5ffd5b919050565b5f5f5f60a0848603121561020b575f5ffd5b84601f850112610219575f5ffd5b604051606081016001600160401b038111828210171561023b5761023b6101ca565b60405280606086018781111561024f575f5ffd5b865b8181101561027057610262816101de565b835260209283019201610251565b5082955061027d816101de565b6080979097015195989697509495945050505050565b634e487b7160e01b5f52603260045260245ffd5b634e487b7160e01b5f52601160045260245ffd5b80820281158282048414176102d2576102d26102a7565b92915050565b808201808211156102d2576102d26102a7565b612f69806102f85f395ff3fe608060405260043610610280575f3560e01c806383c1594011610155578063bde6b666116100be578063e1c1076b11610078578063e1c1076b14610811578063e913035c14610830578063f0ae74731461084f578063f9cb4e5b14610885578063fb846959146108b3578063fe3fad04146108d2575f5ffd5b8063bde6b6661461072d578063c61d2d2e1461074c578063c7634903146107b5578063c9552860146107e0578063c9fec900146107f4578063d5f81bd514610809575f5ffd5b8063ab9744ea1161010f578063ab9744ea1461067c578063b0113a2514610690578063b509f64c146106a4578063b94db9f6146106c3578063b9560106146106ee578063bd8c353a14610702575f5ffd5b806383c15940146105aa578063987530bf146105c95780639d5aa5be146105e8578063a4bafddf146105fd578063aa0e30721461062b578063aa73bdf91461064c575f5ffd5b80633b585df6116101f7578063671d3f26116101b1578063671d3f26146104dd5780636b483718146105165780636b63ee751461052b5780637497eeff146105405780637a256e5c1461055f5780637e456e221461058b575f5ffd5b80633b585df6146104035780633ee809521461043157806347591f53146104465780634ddce1561461045f57806358bccc36146104955780635f7f35c5146104c8575f5ffd5b8063139630be11610248578063139630be1461035b5780631489248b1461036f5780631dafb7e4146103835780631f9bb36b14610395578063244d385f146103b457806326b9bd44146103ea575f5ffd5b806301e33ee31461028457806302f4a599146102a55780630e04a0d8146102da578063104bab05146103235780631357188d14610347575b5f5ffd5b34801561028f575f5ffd5b506102a361029e36600461268e565b6108e6565b005b3480156102b0575f5ffd5b506102c46102bf3660046126c0565b610a93565b6040516102d1919061270f565b60405180910390f35b3480156102e5575f5ffd5b506103136102f436600461279e565b600760209081525f928352604080842090915290825290205460ff1681565b60405190151581526020016102d1565b34801561032e575f5ffd5b5061033962278d0081565b6040519081526020016102d1565b348015610352575f5ffd5b506102a3610bdf565b348015610366575f5ffd5b506102a3610dbe565b34801561037a575f5ffd5b50601354610339565b34801561038e575f5ffd5b5047610339565b3480156103a0575f5ffd5b506102a36103af3660046127c8565b610e86565b3480156103bf575f5ffd5b506103396103ce3660046127c8565b600860209081525f928352604080842090915290825290205481565b3480156103f5575f5ffd5b50600e546103139060ff1681565b34801561040e575f5ffd5b5061031361041d3660046126c0565b60116020525f908152604090205460ff1681565b34801561043c575f5ffd5b5061033960095481565b348015610451575f5ffd5b506003546103139060ff1681565b34801561046a575f5ffd5b505f5461047d906001600160a01b031681565b6040516001600160a01b0390911681526020016102d1565b3480156104a0575f5ffd5b506104b46104af3660046126c0565b6111bb565b6040516102d19897969594939291906127e8565b3480156104d3575f5ffd5b50610339600b5481565b3480156104e8575f5ffd5b506103136104f7366004612852565b601460209081525f928352604080842090915290825290205460ff1681565b348015610521575f5ffd5b50610339600c5481565b348015610536575f5ffd5b5061033960055481565b34801561054b575f5ffd5b506102a361055a3660046126c0565b611225565b34801561056a575f5ffd5b5061057e6105793660046128bb565b61135a565b6040516102d19190612963565b348015610596575f5ffd5b506102a36105a53660046129a5565b6114f2565b3480156105b5575f5ffd5b506102a36105c4366004612a22565b611575565b3480156105d4575f5ffd5b506103396105e3366004612a6a565b6115bc565b3480156105f3575f5ffd5b50610339600d5481565b348015610608575f5ffd5b50610313610617366004612a9d565b60046020525f908152604090205460ff1681565b348015610636575f5ffd5b5061063f6115ef565b6040516102d19190612abd565b348015610657575f5ffd5b5061066b6106663660046126c0565b61166a565b6040516102d1959493929190612aed565b348015610687575f5ffd5b506102a3611738565b34801561069b575f5ffd5b50610339600281565b3480156106af575f5ffd5b5060015461047d906001600160a01b031681565b3480156106ce575f5ffd5b506103396106dd366004612a9d565b600a6020525f908152604090205481565b3480156106f9575f5ffd5b50610339600681565b34801561070d575f5ffd5b5061033961071c366004612b3e565b60166020525f908152604090205481565b348015610738575f5ffd5b50610339610747366004612b67565b61187a565b348015610757575f5ffd5b506107906107663660046126c0565b600f6020525f90815260409020805460018201546002909201546001600160a01b03909116919083565b604080516001600160a01b0390941684526020840192909252908201526060016102d1565b3480156107c0575f5ffd5b506103396107cf3660046126c0565b60106020525f908152604090205481565b3480156107eb575f5ffd5b50600654610339565b3480156107ff575f5ffd5b5061033960125481565b6102a36118bd565b34801561081c575f5ffd5b506102a361082b3660046126c0565b611972565b34801561083b575f5ffd5b506102a361084a366004612baa565b6119ac565b34801561085a575f5ffd5b50610339610869366004612852565b601560209081525f928352604080842090915290825290205481565b348015610890575f5ffd5b5061031361089f366004612a9d565b60026020525f908152604090205460ff1681565b3480156108be575f5ffd5b506102a36108cd366004612a22565b611a41565b3480156108dd575f5ffd5b50610339600881565b335f9081526002602052604090205460ff1661091d5760405162461bcd60e51b815260040161091490612c16565b60405180910390fd5b8161095a5760405162461bcd60e51b815260206004820152600d60248201526c476563657273697a2061696c6560981b6044820152606401610914565b5f828152600f60205260409020546001600160a01b0316156109b35760405162461bcd60e51b815260206004820152601260248201527141696c65207a6174656e206b617969746c6960701b6044820152606401610914565b5f828152600f6020526040812080546001600160a01b031916331790555b6008811015610a62575f8282600881106109ed576109ed612c39565b602002013590505f5f1b60105f8381526020019081526020015f205414610a4a5760405162461bcd60e51b81526020600482015260116024820152704b6f64207a6174656e206b617969746c6960781b6044820152606401610914565b5f9081526010602052604090208390556001016109d1565b50604051339083907fe778955d383179ef3953cbc13d6c17a8bb8723fbe68ff4c4bb2a95c88484784a905f90a35050565b60408051610100810182525f80825260208201819052918101829052606081018290526080810182905260a0810182905260c0810182905260e08101919091526013548210610af45760405162461bcd60e51b815260040161091490612c4d565b60138281548110610b0757610b07612c39565b905f5260205f209060060201604051806101000160405290815f8201548152602001600182015f9054906101000a900460ff166005811115610b4b57610b4b6126d7565b6005811115610b5c57610b5c6126d7565b81526002820154602082015260038083015460ff80821660408501526001600160a01b03610100909204821660608501526004850154918216608085015260a090930192600160a01b9091041690811115610bb957610bb96126d7565b6003811115610bca57610bca6126d7565b81526020016005820154815250509050919050565b600b544211610c1f5760405162461bcd60e51b815260206004820152600c60248201526b5375726520646f6c6d61646960a01b6044820152606401610914565b335f908152600a602052604090205480610c7b5760405162461bcd60e51b815260206004820152601760248201527f49616465206564696c6563656b20626167697320796f6b0000000000000000006044820152606401610914565b600e5460ff16610cd1575f4711610cbf5760405162461bcd60e51b81526020600482015260086024820152674b61736120626f7360c01b6044820152606401610914565b600e805460ff1916600117905547600d555b5f600c54600d5483610ce39190612c84565b610ced9190612c9b565b335f818152600a6020526040808220829055519293509183908381818185875af1925050503d805f8114610d3c576040519150601f19603f3d011682016040523d82523d5f602084013e610d41565b606091505b5050905080610d835760405162461bcd60e51b815260206004820152600e60248201526d24b0b232903130b9b0b934b9b4bd60911b6044820152606401610914565b60405182815233907f5bca7cda16f717a01b5c40c06713497fa48211c7f5161e2836e3c079fdcacba2906020015b60405180910390a2505050565b5f546001600160a01b03163314610e025760405162461bcd60e51b81526020600482015260086024820152672cb2ba35b4b9b4bd60c11b6044820152606401610914565b610e0a611bcd565b60035460ff1615610e4f5760405162461bcd60e51b815260206004820152600f60248201526e506c616e206b6573696e6c6573746960881b6044820152606401610914565b6003805460ff191660011790556040517fb854d259f535c7418e8a05817c249f83bd0fef1521d8d55ca50379ca2d9de1a7905f90a1565b335f9081526002602052604090205460ff16610eb45760405162461bcd60e51b815260040161091490612c16565b610ebc611c16565b6006548210610ef95760405162461bcd60e51b81526020600482015260096024820152684173616d6120796f6b60b81b6044820152606401610914565b6009548214610f425760405162461bcd60e51b815260206004820152601560248201527414da5c9848189d48185cd85b58591848191959da5b605a1b6044820152606401610914565b5f82815260076020908152604080832033845290915290205460ff1615610f9d5760405162461bcd60e51b815260206004820152600f60248201526e2d30ba32b71037b730bcb630b234b760891b6044820152606401610914565b5f60068381548110610fb157610fb1612c39565b5f91825260208083208684526007825260408085203386528352808520805460ff191660011790558785526008835280852087865290925290832080546005909302909101935090829061100490612cba565b9190508190559050816002015481111561102057600282018190555b604051838152339085907fb69e927426ebd7ec9ecaed592ca933895c66354204a4c20783ec9cc6f74e5cfc9060200160405180910390a3600281036111b5576004820183905560018201544710156110ac5760405162461bcd60e51b815260206004820152600f60248201526e596574657273697a2062616b69796560881b6044820152606401610914565b60038201805460ff1916600117905560098054905f6110ca83612cba565b909155505060018054908301546040515f926001600160a01b031691908381818185875af1925050503d805f811461111d576040519150601f19603f3d011682016040523d82523d5f602084013e611122565b606091505b50509050806111655760405162461bcd60e51b815260206004820152600f60248201526e27b232b6b2903130b9b0b934b9b4bd60891b6044820152606401610914565b6001805490840154604080516001600160a01b039093168352602083019190915286917f8dc8ba5d1e4c8df8024d0c7359cf8755b1311a81f1f497651dabd4ed7b48af34910160405180910390a2505b50505050565b601381815481106111ca575f80fd5b5f91825260209091206006909102018054600182015460028301546003840154600485015460059095015493955060ff928316949193818416936001600160a01b0361010090930483169392831692600160a01b9004169088565b335f9081526002602052604090205460ff166112535760405162461bcd60e51b815260040161091490612c16565b5f61125d82611c60565b600481018054336001600160a81b031990911617600360a01b17905580545f90815260146020526040812060018301549293509091829060ff1660058111156112a8576112a86126d7565b60058111156112b9576112b96126d7565b815260208101919091526040015f908120805460ff19169215159290921790915560018201546016919060ff1660058111156112f7576112f76126d7565b6005811115611308576113086126d7565b81526020019081526020015f205f81548092919061132590612cd2565b9091555050604051339083907f4bc710008bfe01606014e9787fbdd14115e4c490df63629166bc783fa379c8db905f90a35050565b335f9081526002602052604090205460609060ff1661138b5760405162461bcd60e51b815260040161091490612c16565b856113a85760405162461bcd60e51b815260040161091490612ce7565b85841480156113b657508382145b6114025760405162461bcd60e51b815260206004820152601860248201527f4c6973746520757a756e6c756b6c617269206661726b6c6900000000000000006044820152606401610914565b8567ffffffffffffffff81111561141b5761141b612d12565b604051908082528060200260200182016040528015611444578160200160208202803683370190505b5090505f5b868110156114e6576114c18989898481811061146757611467612c39565b905060200201602081019061147c9190612b3e565b88888581811061148e5761148e612c39565b905060200201358787868181106114a7576114a7612c39565b90506020020160208101906114bc9190612d26565b611d72565b8282815181106114d3576114d3612c39565b6020908102919091010152600101611449565b50979650505050505050565b335f9081526002602052604090205460ff166115205760405162461bcd60e51b815260040161091490612c16565b8061153d5760405162461bcd60e51b815260040161091490612ce7565b5f5b818110156115705761156883838381811061155c5761155c612c39565b905060200201356121aa565b60010161153f565b505050565b335f9081526002602052604090205460ff166115a35760405162461bcd60e51b815260040161091490612c16565b5f6115b084846001612204565b90506111b581836123bd565b5f82826040516020016115d0929190612d3f565b6040516020818303038152906040528051906020012090505b92915050565b6115f7612670565b5f5b60068110156116665760165f826005811115611617576116176126d7565b6005811115611628576116286126d7565b6005811115611639576116396126d7565b81526020019081526020015f205482826006811061165957611659612c39565b60200201526001016115f9565b5090565b60068181548110611679575f80fd5b905f5260205f2090600502015f91509050805f01805461169890612d4e565b80601f01602080910402602001604051908101604052809291908181526020018280546116c490612d4e565b801561170f5780601f106116e65761010080835404028352916020019161170f565b820191905f5260205f20905b8154815290600101906020018083116116f257829003601f168201915b5050506001840154600285015460038601546004909601549495919490935060ff909116915085565b335f9081526002602052604090205460ff166117665760405162461bcd60e51b815260040161091490612c16565b61176e611bcd565b60035460ff166117b45760405162461bcd60e51b8152602060048201526011602482015270506c616e206b6573696e6c65736d65646960781b6044820152606401610914565b335f9081526004602052604090205460ff16156118135760405162461bcd60e51b815260206004820152601a60248201527f4b6174696c696d207a6174656e206b6162756c206564696c64690000000000006044820152606401610914565b335f908152600460205260408120805460ff19166001179055600580549161183a83612cba565b909155505060055460405190815233907fa8975a0374c5aa1a60f42a5f9bc6cb7572e8f9c607d124756e56f25fa65f9aa3906020015b60405180910390a2565b335f9081526002602052604081205460ff166118a85760405162461bcd60e51b815260040161091490612c16565b6118b485858585611d72565b95945050505050565b6118c5611c16565b5f34116119055760405162461bcd60e51b815260206004820152600e60248201526d2130b3b4b990181037b630b6b0bd60911b6044820152606401610914565b335f908152600a602052604081208054349290611923908490612d86565b9250508190555034600c5f82825461193b9190612d86565b909155505060405134815233907f429284e4275fa12a116e0dd659352e85110e05eb4c751806b6014f1238dc858c90602001611870565b335f9081526002602052604090205460ff166119a05760405162461bcd60e51b815260040161091490612c16565b6119a9816121aa565b50565b335f9081526002602052604090205460ff166119da5760405162461bcd60e51b815260040161091490612c16565b806119f75760405162461bcd60e51b815260040161091490612ce7565b5f611a03858584612204565b90505f5b82811015611a3957611a3182858584818110611a2557611a25612c39565b905060200201356123bd565b600101611a07565b505050505050565b5f546001600160a01b03163314611a855760405162461bcd60e51b81526020600482015260086024820152672cb2ba35b4b9b4bd60c11b6044820152606401610914565b611a8d611bcd565b60035460ff1615611ad25760405162461bcd60e51b815260206004820152600f60248201526e506c616e206b6573696e6c6573746960881b6044820152606401610914565b6040805160c06020601f8601819004028201810190925260a0810184815260069282919087908790819085018382808284375f9201829052509385525050506020808301869052604083018290526060830182905260809092018190528354600181018555938152208151919260050201908190611b509082612de7565b50602082015160018281019190915560408301516002830155606083015160038301805460ff1916911515919091179055608090920151600490910155600654611b9a9190612ea6565b7f9501359d02babcc3270c9d3c4902701e17fdc89c12f294a5f0774d217e730a69848484604051610db193929190612eb9565b600b54421115611c145760405162461bcd60e51b81526020600482015260126024820152714b616d70616e796120736f6e61206572646960701b6044820152606401610914565b565b611c1e611bcd565b600554600314611c145760405162461bcd60e51b815260206004820152600d60248201526c4b6174696c696d20656b73696b60981b6044820152606401610914565b6013545f908210611c835760405162461bcd60e51b815260040161091490612c4d565b60138281548110611c9657611c96612c39565b5f9182526020822060069091020191506004820154600160a01b900460ff166003811115611cc657611cc66126d7565b14611d0b5760405162461bcd60e51b815260206004820152601560248201527415185b195c0818995adb195b59591948191959da5b605a1b6044820152606401610914565b6003810154336101009091046001600160a01b031603611d6d5760405162461bcd60e51b815260206004820152601a60248201527f4f6c7573747572616e2053544b20646f6772756c6179616d617a0000000000006044820152606401610914565b919050565b5f848152600f60205260408120546001600160a01b0316611dc55760405162461bcd60e51b815260206004820152600d60248201526c4b6179697473697a2061696c6560981b6044820152606401610914565b5f8311611e045760405162461bcd60e51b815260206004820152600d60248201526c20b232ba10181037b630b6b0bd60991b6044820152606401610914565b60018260ff1610158015611e1c575060038260ff1611155b611e5e5760405162461bcd60e51b81526020600482015260136024820152724163696c6979657420312d33206f6c6d616c6960681b6044820152606401610914565b5f85815260146020526040812090856005811115611e7e57611e7e6126d7565b6005811115611e8f57611e8f6126d7565b815260208101919091526040015f205460ff1615611eef5760405162461bcd60e51b815260206004820152601c60248201527f4275206b617465676f72696465206163696b2074616c657020766172000000006044820152606401610914565b5f85815260156020526040812081866005811115611f0f57611f0f6126d7565b6005811115611f2057611f206126d7565b81526020019081526020015f20549050805f1480611f4a5750611f4662278d0082612d86565b4210155b611f875760405162461bcd60e51b815260206004820152600e60248201526d33302067756e20646f6c6d61646960901b6044820152606401610914565b60138054905091506013604051806101000160405280888152602001876005811115611fb557611fb56126d7565b81526020810187905260ff861660408201523360608201525f6080820181905260a0909101908152426020918201528254600181810185555f948552938290208351600690920201908155908201518184018054939492939192909160ff191690836005811115612028576120286126d7565b021790555060408201516002820155606082015160038083018054608086015160ff9094166001600160a81b0319918216176101006001600160a01b03958616021790915560a08501516004850180546001600160a01b0319811692909516918217815560c087015194909392161790600160a01b9084908111156120af576120af6126d7565b021790555060e082015181600501555050600160145f8881526020019081526020015f205f8760058111156120e6576120e66126d7565b60058111156120f7576120f76126d7565b81526020019081526020015f205f6101000a81548160ff02191690831515021790555060165f86600581111561212f5761212f6126d7565b6005811115612140576121406126d7565b81526020019081526020015f205f81548092919061215d90612cba565b919050555085827fff0d5e562b60abc66156696b97b76bbbc4b6446595cce7b0170fb246211bc59a878787336040516121999493929190612ef0565b60405180910390a350949350505050565b5f6121b482611c60565b600481018054336001600160a81b03199091168117600160a01b179091556040519192509083907f607ceb39bafbf33b879a4120d3a1e625b70b96990821034e49760c1a76952437905f90a35050565b5f5f8484604051612216929190612d3f565b60408051918290039091205f81815260106020529190912054925090508161226f5760405162461bcd60e51b815260206004820152600c60248201526b12d85e5a5d1cda5e881adbd960a21b6044820152606401610914565b5f8181526011602052604090205460ff16156122be5760405162461bcd60e51b815260206004820152600e60248201526d4b6f64206b756c6c616e696c646960901b6044820152606401610914565b5f828152600f602052604090208054336001600160a01b03909116036123265760405162461bcd60e51b815260206004820152601a60248201527f4b6179646564656e2053544b207465736c696d206564656d657a0000000000006044820152606401610914565b5f828152601160205260408120805460ff1916600190811790915542908301556002820180549161235683612cba565b909155505060128054905f61236a83612cba565b9190505550336001600160a01b031682847f44fdda087385bf18f1e5f7e0f797dc09f73d60d5982fe64c4f0c040cedee88ec876040516123ac91815260200190565b60405180910390a450509392505050565b60135481106123de5760405162461bcd60e51b815260040161091490612c4d565b5f601382815481106123f2576123f2612c39565b905f5260205f209060060201905082815f0154146124525760405162461bcd60e51b815260206004820152601960248201527f54616c65702062752061696c6579652061697420646567696c000000000000006044820152606401610914565b60016004820154600160a01b900460ff166003811115612474576124746126d7565b146124b75760405162461bcd60e51b815260206004820152601360248201527254616c657020646f6772756c616e6d616d697360681b6044820152606401610914565b6003810154336101009091046001600160a01b0316036125195760405162461bcd60e51b815260206004820152601b60248201527f4f6c7573747572616e2053544b207465736c696d206564656d657a00000000006044820152606401610914565b60048101805460ff60a01b1916600160a11b1790555f8381526014602052604081206001830154829060ff166005811115612556576125566126d7565b6005811115612567576125676126d7565b815260208101919091526040015f908120805460ff19169215159290921790915560018201546016919060ff1660058111156125a5576125a56126d7565b60058111156125b6576125b66126d7565b81526020019081526020015f205f8154809291906125d390612cd2565b90915550505f838152601560205260408120600183015442929060ff166005811115612601576126016126d7565b6005811115612612576126126126d7565b8152602081019190915260409081015f2091909155600182015490518391339186917f184eb5af6ba33295a3bc023a17521c177d466593b5123b8ee00144637dff0917916126639160ff1690612f25565b60405180910390a4505050565b6040518060c001604052806006906020820280368337509192915050565b5f5f61012083850312156126a0575f5ffd5b8235915061012083018410156126b4575f5ffd5b50926020919091019150565b5f602082840312156126d0575f5ffd5b5035919050565b634e487b7160e01b5f52602160045260245ffd5b600681106126fb576126fb6126d7565b9052565b600481106126fb576126fb6126d7565b8151815260208083015161010083019161272b908401826126eb565b506040830151604083015260ff606084015116606083015260018060a01b03608084015116608083015260018060a01b0360a08401511660a083015260c083015161277960c08401826126ff565b5060e092830151919092015290565b80356001600160a01b0381168114611d6d575f5ffd5b5f5f604083850312156127af575f5ffd5b823591506127bf60208401612788565b90509250929050565b5f5f604083850312156127d9575f5ffd5b50508035926020909101359150565b88815261010081016127fd602083018a6126eb565b6040820188905260ff871660608301526001600160a01b038681166080840152851660a083015261283160c08301856126ff565b8260e08301529998505050505050505050565b803560068110611d6d575f5ffd5b5f5f60408385031215612863575f5ffd5b823591506127bf60208401612844565b5f5f83601f840112612883575f5ffd5b50813567ffffffffffffffff81111561289a575f5ffd5b6020830191508360208260051b85010111156128b4575f5ffd5b9250929050565b5f5f5f5f5f5f5f6080888a0312156128d1575f5ffd5b87359650602088013567ffffffffffffffff8111156128ee575f5ffd5b6128fa8a828b01612873565b909750955050604088013567ffffffffffffffff811115612919575f5ffd5b6129258a828b01612873565b909550935050606088013567ffffffffffffffff811115612944575f5ffd5b6129508a828b01612873565b989b979a50959850939692959293505050565b602080825282518282018190525f918401906040840190835b8181101561299a57835183526020938401939092019160010161297c565b509095945050505050565b5f5f602083850312156129b6575f5ffd5b823567ffffffffffffffff8111156129cc575f5ffd5b6129d885828601612873565b90969095509350505050565b5f5f83601f8401126129f4575f5ffd5b50813567ffffffffffffffff811115612a0b575f5ffd5b6020830191508360208285010111156128b4575f5ffd5b5f5f5f60408486031215612a34575f5ffd5b833567ffffffffffffffff811115612a4a575f5ffd5b612a56868287016129e4565b909790965060209590950135949350505050565b5f5f60208385031215612a7b575f5ffd5b823567ffffffffffffffff811115612a91575f5ffd5b6129d8858286016129e4565b5f60208284031215612aad575f5ffd5b612ab682612788565b9392505050565b60c0810181835f5b6006811015612ae4578151835260209283019290910190600101612ac5565b50505092915050565b60a081525f86518060a0840152806020890160c085015e5f60c0828501810191909152602084019790975260408301959095525091151560608301526080820152601f909101601f19160101919050565b5f60208284031215612b4e575f5ffd5b612ab682612844565b803560ff81168114611d6d575f5ffd5b5f5f5f5f60808587031215612b7a575f5ffd5b84359350612b8a60208601612844565b925060408501359150612b9f60608601612b57565b905092959194509250565b5f5f5f5f60408587031215612bbd575f5ffd5b843567ffffffffffffffff811115612bd3575f5ffd5b612bdf878288016129e4565b909550935050602085013567ffffffffffffffff811115612bfe575f5ffd5b612c0a87828801612873565b95989497509550505050565b60208082526009908201526814d512c8191959da5b60ba1b604082015260600190565b634e487b7160e01b5f52603260045260245ffd5b60208082526009908201526854616c657020796f6b60b81b604082015260600190565b634e487b7160e01b5f52601160045260245ffd5b80820281158282048414176115e9576115e9612c70565b5f82612cb557634e487b7160e01b5f52601260045260245ffd5b500490565b5f60018201612ccb57612ccb612c70565b5060010190565b5f81612ce057612ce0612c70565b505f190190565b60208082526011908201527054616c6570206c69737465736920626f7360781b604082015260600190565b634e487b7160e01b5f52604160045260245ffd5b5f60208284031215612d36575f5ffd5b612ab682612b57565b818382375f9101908152919050565b600181811c90821680612d6257607f821691505b602082108103612d8057634e487b7160e01b5f52602260045260245ffd5b50919050565b808201808211156115e9576115e9612c70565b601f821115611570578282111561157057805f5260205f20601f840160051c6020851015612dc457505f5b90810190601f840160051c035f5b81811015611a39575f83820155600101612dd2565b815167ffffffffffffffff811115612e0157612e01612d12565b612e1581612e0f8454612d4e565b84612d99565b6020601f821160018114612e47575f8315612e305750848201515b5f19600385901b1c1916600184901b178455612e9f565b5f84815260208120601f198516915b82811015612e765787850151825560209485019460019092019101612e56565b5084821015612e9357868401515f19600387901b60f8161c191681555b505060018360011b0184555b5050505050565b818103818111156115e9576115e9612c70565b60408152826040820152828460608301375f606084830101525f6060601f19601f8601168301019050826020830152949350505050565b60808101612efe82876126eb565b602082019490945260ff9290921660408301526001600160a01b0316606090910152919050565b602081016115e982846126eb56fea26469706673582212209da68bcb91f2594b73440efcdb99e3cde302ee6d61d26da1cd8e4607a311906264736f6c63430008220033" as const;
