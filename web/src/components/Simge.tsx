const izler = {
  bayrak: "M5 22V4m0 0C9-1 15 9 21 4v10c-6 5-12-5-16 0",
  bagis: "M2 13h4v8H2z M6 14h6l3 2h4c3 0 3 3 1 3l-8 2-6-1m5-3h4M12 11 7.7 6.6C4.5 3 9.8-.2 12 3.7 14.2-.2 19.5 3 16.3 6.6Z",
  aile: "M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21a7 6 0 0 1 14 0M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6",
  kamyon: "M2 17V5h12v12H8m6-9h4l4 5v4h-2m-6 0h1M8 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
  takvim: "M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM7 3v4m10-4v4M3 10h18M8 15h.1m4 0h.1m4 0h.1",
  iade: "M8 6H3l5-5M3 6l5 5M3 6h11a7 7 0 0 1 0 14H6",
  yukari: "M6 15l6-6 6 6",
  kod: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  isaret: "M12 20.8 3.4 12.4C-2 6.6 5.5-.2 11 5.1L12 6l1-.9c5.5-5.3 13 1.5 7.6 7.3Z M7 11.4h3l1.55-3.1 2 6.1 1.5-3H17",
  defter: "M5 4a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0 0 4h12V2M5 4v16M9 7h6M9 11h4",
  yukle: "M12 16V3m-5 5 5-5 5 5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4",
  belge: "M6 2h8l5 5v15H5V2z M14 2v6h5M9 12h6M9 16h4",
  dogru: "M4 12l5 5L20 6",
  ileri: "M4 12h16m-7-7 7 7-7 7",
  geri: "M20 12H4m7 7-7-7 7-7",
  sifirla: "M3 11a9 9 0 1 1 2 7M3 4v7h7",
  bilgi: "M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20M12 11v5m0-9v.2",
  cüzdan: "M20 8H5a2 2 0 0 1 0-4h12v4M3 6v12a2 2 0 0 0 2 2h15V8m0 4h-5v4h5",
  saat: "M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20M12 6v6l4 2",
  bina: "M3 21h18M5 21V4l9-2v19m0-13h5v13M9 7v1m0 3v1m0 3v1",
  kisi: "M12 12a4.5 4.5 0 1 1 0-9 4.5 4.5 0 1 1 0 9M4 21a8 6 0 0 1 16 0",
  kopyala: "M9 9h12v12H9z M5 15H3V3h12v2",
  kutu: "M12 2 2 7v10l10 5 10-5V7L12 2Zm0 20V12L2 7m10 5 10-5M7 4.5l10 5",
  koruma: "M12 2 3 5v6c0 5 6 10 9 11 3-1 9-6 9-11V5l-9-3ZM8 12l3 3 5-6",
  uyari: "M12 3 2 21h20L12 3Zm0 6v5m0 3.5v.2",
  liste: "M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",
};

export function Simge({ ad, boy = 18 }: { ad: keyof typeof izler; boy?: number }) {
  return <svg aria-hidden="true" width={boy} height={boy} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className="simge"><path d={izler[ad]} /></svg>;
}
