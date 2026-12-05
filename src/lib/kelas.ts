import type { Kelas } from "./droughtlink";

export const WARNA_KELAS: Record<Kelas, { isi: string; teks: string }> = {
  "P1 Kritis": { isi: "#1B365D", teks: "#FFFFFF" },
  "P2 Tinggi": { isi: "#005A9C", teks: "#FFFFFF" },
  "P3 Waspada": { isi: "#7FA6CC", teks: "#1B365D" },
  "P4 Rendah": { isi: "#D4E3F0", teks: "#1B365D" },
};

export const PITA_KELAS: { kelas: Kelas; dari: number; sampai: number }[] = [
  { kelas: "P4 Rendah", dari: 0, sampai: 0.25 },
  { kelas: "P3 Waspada", dari: 0.25, sampai: 0.5 },
  { kelas: "P2 Tinggi", dari: 0.5, sampai: 0.75 },
  { kelas: "P1 Kritis", dari: 0.75, sampai: 1 },
];

export const TEKS = {
  jwb: "Jumlah hari tersisa sebelum tekanan air mengenai fase kritis tanaman. Hanya dihitung bila tekanan air benar-benar mengenai fase kritis.",
  ipik: "Indeks Prioritas Intervensi Kekeringan, skala 0–1, gabungan lima komponen berbobot. Bobot bersifat ilustratif dan perlu dikalibrasi bersama pakar.",
  keyakinan:
    "Menunjukkan seberapa yakin model terhadap hasilnya, ditentukan oleh tutupan awan, ketersediaan peta komoditas, kesesuaian indikator, laporan lapangan, dan ketidakpastian estimasi waktu rambat.",
  H: "Intensitas bahaya iklim",
  O: "Tumpang tindih tekanan air dengan fase kritis",
  A: "Keterbatasan akses air",
  U: "Urgensi, naik ketika JWB memendek",
  L: "Luas tanam terancam",
};
