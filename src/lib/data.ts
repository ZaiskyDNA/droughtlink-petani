import type { Input } from "./droughtlink";
import kecamatanRaw from "../data/kecamatan.json";
import skenarioRaw from "../data/skenario.json";
import kabupatenRaw from "../data/kabupaten_ipik.json";

export type KecamatanId = "A" | "B" | "C";

export interface Kecamatan extends Input {
  id: KecamatanId;
  nama: string;
  komoditas: "Padi" | "Jagung" | "Kedelai";
  tipologi: string;
  fase: string;
  faseKritisLabel: string;
}

export interface Skenario extends Input {
  id: string;
  nama: string;
}

export const KECAMATAN: Record<KecamatanId, Kecamatan> = Object.fromEntries(
  Object.entries(kecamatanRaw).map(([id, v]) => [id, { ...v, id } as Kecamatan]),
) as Record<KecamatanId, Kecamatan>;

export const DAFTAR_KECAMATAN: Kecamatan[] = Object.values(KECAMATAN);

export const SKENARIO = skenarioRaw as Skenario[];

export const KABUPATEN_IPIK = kabupatenRaw as Record<string, number>;

/** Tipologi ringkas untuk filter dan tabel. */
export function tipologiRingkas(t: string): "Irigasi teknis" | "Tadah hujan" | "Lahan kering" {
  if (/irigasi/i.test(t)) return "Irigasi teknis";
  if (/lahan kering/i.test(t)) return "Lahan kering";
  return "Tadah hujan";
}

/** Koordinat penanda ilustratif (lat, lon). */
export const KOORDINAT: Record<KecamatanId, [number, number]> = {
  A: [-6.45, 107.38],
  B: [-6.52, 108.1],
  C: [-6.4, 107.78],
};

export const KPI = { luasTerancam: 1240, laporanAwal: 37 };
