import { tipologiRingkas, type Kecamatan } from "./data";
import { hitung } from "./droughtlink";
import { desimal } from "./format";

/** CSV ber-pemisah titik koma (cocok untuk Excel berbahasa Indonesia). */
export function buatCsv(daftar: Kecamatan[]): string {
  const kepala = [
    "Urutan",
    "Lokasi",
    "Komoditas",
    "Tipologi air",
    "JWB (hari)",
    "IPIK",
    "Kelas",
    "Keyakinan",
    "Catatan",
  ];
  const baris = daftar.map((k, i) => {
    const r = hitung(k);
    return [
      String(i + 1),
      k.nama,
      k.komoditas,
      tipologiRingkas(k.tipologi),
      r.JWB === null ? "– (tidak relevan)" : String(r.JWB),
      desimal(r.IPIK),
      r.kelas,
      k.keyakinan,
      "Nilai ilustratif",
    ];
  });
  const esc = (s: string) => (/[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  return [kepala, ...baris].map((b) => b.map(esc).join(";")).join("\r\n");
}

export function unduhCsv(isi: string, nama: string) {
  const blob = new Blob(["﻿" + isi], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nama;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
