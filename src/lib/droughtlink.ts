/**
 * Logika perhitungan DROUGHTLINK.
 * Terjemahan langsung dari `kalkulator_jwb_ipik.py` (folder pendukung esai).
 * Seluruh bobot, ambang, dan horizon bersifat ILUSTRATIF dan belum dikalibrasi.
 */

export const BOBOT = { H: 0.2, O: 0.3, A: 0.2, U: 0.2, L: 0.1 } as const; // jumlah = 1
export const HORIZON = 60; // hari

export type Komponen = keyof typeof BOBOT;
export type Keyakinan = "Tinggi" | "Sedang" | "Rendah";
export type Kelas = "P1 Kritis" | "P2 Tinggi" | "P3 Waspada" | "P4 Rendah";

export const DAFTAR_KELAS: Kelas[] = ["P1 Kritis", "P2 Tinggi", "P3 Waspada", "P4 Rendah"];
export const DAFTAR_KEYAKINAN: Keyakinan[] = ["Tinggi", "Sedang", "Rendah"];

export interface Input {
  H: number;
  A: number;
  L: number; // 0–1
  Tr: number;
  D: number; // hari
  Tk1: number;
  Tk2: number; // hari relatif t0; negatif = sudah lewat
  keyakinan: Keyakinan;
}

export interface Hasil {
  O: number;
  JWB: number | null;
  U: number;
  IPIK: number;
  kelas: Kelas;
  /** IPIK sebelum dibulatkan */
  mentah: number;
  /** O dan U sebelum dibulatkan (dipakai untuk rincian kontribusi) */
  Omentah: number;
  Umentah: number;
}

/** O = panjang irisan [Tr, Tr+D] dan [Tk1, Tk2] dibagi (Tk2 − Tk1). */
export function tumpangTindih(Tr: number, D: number, Tk1: number, Tk2: number): number {
  const irisan = Math.max(0, Math.min(Tr + D, Tk2) - Math.max(Tr, Tk1));
  return irisan / (Tk2 - Tk1);
}

/** JWB = Tr − t0, hanya jika O > 0; selain itu null ("tidak relevan"). */
export function jwb(Tr: number, O: number, t0 = 0): number | null {
  return O > 0 ? Tr - t0 : null;
}

/** U = 1 − (Tr − t0)/HORIZON, dibatasi 0–1. */
export function urgensi(Tr: number, t0 = 0): number {
  return Math.max(0, Math.min(1, 1 - (Tr - t0) / HORIZON));
}

export function ipik(H: number, O: number, A: number, U: number, L: number): number {
  return BOBOT.H * H + BOBOT.O * O + BOBOT.A * A + BOBOT.U * U + BOBOT.L * L;
}

/** Pembulatan 2 desimal, setengah ke atas, aman dari galat float (0,645 → 0,65). */
export function bulat2(x: number): number {
  return Math.round((x + 1e-9) * 100) / 100;
}

/** Kelas ditentukan dari nilai IPIK yang SUDAH dibulatkan 2 desimal. */
export function kelas(nilai: number): Kelas {
  if (nilai >= 0.75) return "P1 Kritis";
  if (nilai >= 0.5) return "P2 Tinggi";
  if (nilai >= 0.25) return "P3 Waspada";
  return "P4 Rendah";
}

export function hitung(k: Input, t0 = 0): Hasil {
  const O = tumpangTindih(k.Tr - t0, k.D, k.Tk1 - t0, k.Tk2 - t0);
  const U = urgensi(k.Tr, t0);
  const nilai = ipik(k.H, O, k.A, U, k.L);
  const IPIK = bulat2(nilai);
  return {
    O: bulat2(O),
    JWB: jwb(k.Tr, O, t0),
    U: bulat2(U),
    IPIK,
    kelas: kelas(IPIK),
    mentah: nilai,
    Omentah: O,
    Umentah: U,
  };
}

/** Kontribusi tiap komponen (bobot × nilai) untuk rincian IPIK. */
export function kontribusi(k: Input, t0 = 0): Record<Komponen, number> & { total: number } {
  const r = hitung(k, t0);
  const nilai: Record<Komponen, number> = { H: k.H, O: r.Omentah, A: k.A, U: r.Umentah, L: k.L };
  const c = {
    H: BOBOT.H * nilai.H,
    O: BOBOT.O * nilai.O,
    A: BOBOT.A * nilai.A,
    U: BOBOT.U * nilai.U,
    L: BOBOT.L * nilai.L,
  };
  return { ...c, total: c.H + c.O + c.A + c.U + c.L };
}

/** IPIK pada hari ke-t tanpa intervensi (tidak dibulatkan; untuk grafik). */
export function ipikPadaHari(k: Input, t: number): number {
  const H_t = Math.min(1, k.H + 0.004 * t); // tekanan iklim memburuk perlahan tanpa intervensi
  const O_t = tumpangTindih(k.Tr - t, k.D, k.Tk1 - t, k.Tk2 - t);
  const U_t = urgensi(k.Tr, t);
  return ipik(H_t, O_t, k.A, U_t, k.L);
}

export function deretIpik(k: Input, hariMaks = 42): { t: number; nilai: number }[] {
  return Array.from({ length: hariMaks + 1 }, (_, t) => ({ t, nilai: ipikPadaHari(k, t) }));
}

/** Matriks aksi prioritas × keyakinan (Tabel L7a). */
export const AKSI: Record<Kelas, Record<Keyakinan, string>> = {
  "P1 Kritis": {
    Tinggi: "Intervensi segera",
    Sedang: "Intervensi dan verifikasi paralel",
    Rendah: "Verifikasi lapangan dalam 2–3 hari; siapkan intervensi",
  },
  "P2 Tinggi": {
    Tinggi: "Siapkan intervensi",
    Sedang: "Verifikasi lapangan",
    Rendah: "Verifikasi lapangan prioritas",
  },
  "P3 Waspada": {
    Tinggi: "Pantau intensif",
    Sedang: "Pantau intensif",
    Rendah: "Kumpulkan data tambahan",
  },
  "P4 Rendah": { Tinggi: "Pantau rutin", Sedang: "Pantau rutin", Rendah: "Pantau rutin" },
};

/** Rekomendasi dua tingkat (Tabel L7b). */
export const REKOMENDASI: Record<Kelas, { pemerintah: string; petani: string }> = {
  "P1 Kritis": {
    pemerintah: "Penempatan pompa dan alokasi air pada wilayah dengan JWB terpendek",
    petani: "Dahulukan air bagi petak yang memasuki fase kritis; periksa lahan setiap hari",
  },
  "P2 Tinggi": {
    pemerintah:
      "Distribusi bantuan sarana (benih berumur genjah, alat irigasi); koordinasi lintas instansi",
    petani: "Periksa kelembapan tanah dan tanaman; siapkan sumber air alternatif",
  },
  "P3 Waspada": {
    pemerintah: "Penyesuaian rekomendasi pola tanam musim berikutnya",
    petani: "Pantau mingguan dan perhatikan pembaruan informasi",
  },
  "P4 Rendah": { pemerintah: "Pantau rutin", petani: "Pantau rutin" },
};

/** Arti kelas (Tabel L5a). */
export const ARTI_KELAS: Record<Kelas, string> = {
  "P1 Kritis": "Intervensi segera dalam JWB",
  "P2 Tinggi": "Persiapan intervensi dan pemeriksaan lapangan",
  "P3 Waspada": "Pemantauan intensif",
  "P4 Rendah": "Pemantauan rutin",
};
