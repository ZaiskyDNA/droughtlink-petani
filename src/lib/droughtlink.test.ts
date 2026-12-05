import { describe, expect, it } from "vitest";
import {
  AKSI,
  BOBOT,
  bulat2,
  deretIpik,
  hitung,
  ipikPadaHari,
  kelas,
  kontribusi,
  type Input,
} from "./droughtlink";
import { KECAMATAN, SKENARIO } from "./data";
import { desimal, desimalBebas, ribuan, teksJwb } from "./format";

const sk = (id: string): Input => SKENARIO.find((s) => s.id === id)!;

describe("hitung(): tabel 11.1", () => {
  const kasus: [string, Input, number, number | null, number, number, string][] = [
    ["Kecamatan A", KECAMATAN.A, 0.0, null, 0.15, 0.22, "P4 Rendah"],
    ["Kecamatan B", KECAMATAN.B, 1.0, 18, 0.7, 0.8, "P1 Kritis"],
    ["Kecamatan C", KECAMATAN.C, 0.75, 30, 0.5, 0.65, "P2 Tinggi"],
    ["Musim normal", sk("normal"), 0.5, 55, 0.08, 0.43, "P3 Waspada"],
    ["El Niño kuat", sk("elnino"), 1.0, 20, 0.67, 0.8, "P1 Kritis"],
    ["Pompa/irigasi terganggu", sk("pompa"), 0.75, 30, 0.5, 0.7, "P2 Tinggi"],
    ["Tutupan awan tinggi", sk("awan"), 0.75, 30, 0.5, 0.65, "P2 Tinggi"],
  ];
  it.each(kasus)("%s", (_n, input, O, JWB, U, IPIK, k) => {
    const r = hitung(input);
    expect(r.O).toBe(O);
    expect(r.JWB).toBe(JWB);
    expect(r.U).toBe(U);
    expect(r.IPIK).toBe(IPIK);
    expect(r.kelas).toBe(k);
  });

  it("kondisi dasar skenario sama dengan Kecamatan C", () => {
    expect(hitung(sk("dasar"))).toEqual(hitung(KECAMATAN.C));
  });
});

describe("pembulatan dan kelas", () => {
  it("IPIK mentah C = 0,645 tampil 0,65", () => {
    expect(hitung(KECAMATAN.C).mentah).toBeCloseTo(0.645, 10);
    expect(bulat2(0.645)).toBe(0.65);
    expect(desimal(hitung(KECAMATAN.C).IPIK)).toBe("0,65");
  });
  it("ambang kelas", () => {
    expect(kelas(0.75)).toBe("P1 Kritis");
    expect(kelas(0.74)).toBe("P2 Tinggi");
    expect(kelas(0.5)).toBe("P2 Tinggi");
    expect(kelas(0.49)).toBe("P3 Waspada");
    expect(kelas(0.25)).toBe("P3 Waspada");
    expect(kelas(0.24)).toBe("P4 Rendah");
  });
  it("bobot berjumlah 1", () => {
    expect(Object.values(BOBOT).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
  });
  it("Tr = 70 pada kondisi dasar C → O = 0, JWB null", () => {
    const r = hitung({ ...KECAMATAN.C, Tr: 70 });
    expect(r.O).toBe(0);
    expect(r.JWB).toBeNull();
    expect(teksJwb(r.JWB)).toBe("–");
  });
});

describe("rincian kontribusi", () => {
  const cek = (input: Input, exp: Record<string, number>) => {
    const c = kontribusi(input);
    for (const [k, v] of Object.entries(exp)) expect(c[k as keyof typeof c]).toBeCloseTo(v, 10);
  };
  it("Kecamatan B", () =>
    cek(KECAMATAN.B, { H: 0.12, O: 0.3, A: 0.18, U: 0.14, L: 0.06, total: 0.8 }));
  it("Kecamatan C", () =>
    cek(KECAMATAN.C, { H: 0.12, O: 0.225, A: 0.12, U: 0.1, L: 0.08, total: 0.645 }));
  it("Kecamatan A", () =>
    cek(KECAMATAN.A, { H: 0.12, O: 0, A: 0.02, U: 0.03, L: 0.05, total: 0.22 }));
});

describe("matriks aksi", () => {
  it("P1 × Sedang", () => {
    expect(AKSI["P1 Kritis"]["Sedang"]).toBe("Intervensi dan verifikasi paralel");
  });
  it("tutupan awan tinggi → Verifikasi lapangan prioritas", () => {
    const r = hitung(sk("awan"));
    expect(AKSI[r.kelas][sk("awan").keyakinan]).toBe("Verifikasi lapangan prioritas");
  });
});

describe("IPIK terhadap waktu (8.3)", () => {
  const tabel: [number, number, number, number][] = [
    [0, 0.22, 0.8, 0.645],
    [10, 0.2613, 0.8413, 0.6863],
    [20, 0.3027, 0.876, 0.7277],
    [30, 0.344, 0.884, 0.769],
    [42, 0.3936, 0.8936, 0.7786],
  ];
  it.each(tabel)("hari %i", (t, a, b, c) => {
    const r4 = (x: number) => Math.round(x * 1e4) / 1e4;
    expect(r4(ipikPadaHari(KECAMATAN.A, t))).toBe(a);
    expect(r4(ipikPadaHari(KECAMATAN.B, t))).toBe(b);
    expect(r4(ipikPadaHari(KECAMATAN.C, t))).toBe(c);
  });
  it("deret 0–42 berisi 43 titik", () => {
    expect(deretIpik(KECAMATAN.B)).toHaveLength(43);
  });
});

describe("format Indonesia", () => {
  it("desimal koma dan ribuan titik", () => {
    expect(desimal(0.8)).toBe("0,80");
    expect(ribuan(1240)).toBe("1.240");
    expect(teksJwb(18)).toBe("18 hari");
    expect(desimalBebas(0.3)).toBe("0,30");
    expect(desimalBebas(0.225)).toBe("0,225");
  });
});
