import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Ilustratif } from "../components/Ilustratif";
import { IpikMap } from "../components/IpikMap";
import { KpiCard } from "../components/KpiCard";
import { Halaman } from "../components/Layout";
import { PriorityList } from "../components/PriorityList";
import { buatCsv, unduhCsv } from "../lib/csv";
import { DAFTAR_KECAMATAN, KPI, tipologiRingkas } from "../lib/data";
import { hitung, type Keyakinan } from "../lib/droughtlink";
import { ribuan } from "../lib/format";
import { useStore } from "../state/store";

type Opsi<T extends string> = { nilai: T | "Semua"; label: string }[];

const KOMODITAS: Opsi<string> = ["Semua", "Padi", "Jagung", "Kedelai"].map((n) => ({
  nilai: n,
  label: n,
}));
const TIPOLOGI: Opsi<string> = ["Semua", "Irigasi teknis", "Tadah hujan", "Lahan kering"].map(
  (n) => ({ nilai: n, label: n }),
);
const KEYAKINAN: Opsi<Keyakinan> = (["Semua", "Tinggi", "Sedang", "Rendah"] as const).map((n) => ({
  nilai: n,
  label: n,
}));

function Pilih({
  label,
  nilai,
  opsi,
  onUbah,
}: {
  label: string;
  nilai: string;
  opsi: { nilai: string; label: string }[];
  onUbah: (v: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col text-xs font-medium text-redup">
      {label}
      <select
        value={nilai}
        onChange={(e) => onUbah(e.target.value)}
        className="mt-1 rounded-kartu border border-garis bg-putih px-2 py-2 text-sm text-hitam"
      >
        {opsi.map((o) => (
          <option key={o.nilai} value={o.nilai}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Dasbor() {
  const { laporan, demo } = useStore();
  const navigate = useNavigate();
  const [komoditas, setKomoditas] = useState("Semua");
  const [tipologi, setTipologi] = useState("Semua");
  const [keyakinan, setKeyakinan] = useState("Semua");

  const urut = useMemo(
    () => [...DAFTAR_KECAMATAN].sort((a, b) => hitung(b).mentah - hitung(a).mentah),
    [],
  );
  const tersaring = urut.filter(
    (k) =>
      (komoditas === "Semua" || k.komoditas === komoditas) &&
      (tipologi === "Semua" || tipologiRingkas(k.tipologi) === tipologi) &&
      (keyakinan === "Semua" || k.keyakinan === keyakinan),
  );

  const hasil = urut.map((k) => ({ k, r: hitung(k) }));
  const kritis = hasil.filter((h) => h.r.kelas === "P1 Kritis");
  const terpendek = hasil
    .filter((h) => h.r.JWB !== null)
    .sort((a, b) => (a.r.JWB ?? 0) - (b.r.JWB ?? 0))[0];

  const langkah1 = demo === 1;
  const langkah2 = demo === 2;

  return (
    <Halaman>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[2rem] font-bold leading-tight lg:text-[2.25rem]">
              Ringkasan Prioritas
            </h1>
            <Ilustratif />
          </div>
          <p className="mt-1 text-lg font-medium italic text-biru">
            Pembaruan dasarian ke-1 Agustus · Wilayah Hilir DAS Citarum
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-garis px-3 py-1.5 text-xs font-medium text-navy">
            <span className="h-2 w-2 rounded-full bg-biru" aria-hidden="true" />
            Sumber BMKG aktif
          </span>
          <label className="flex flex-col text-xs font-medium text-redup">
            Wilayah
            <select
              className="mt-1 rounded-kartu border border-garis bg-putih px-2 py-2 text-sm text-hitam"
              defaultValue="citarum"
            >
              <option value="citarum">Wilayah Hilir DAS Citarum</option>
              <option value="dompu" disabled title="Uji transfer pada Fase 6 peta jalan">
                Kabupaten Dompu (uji transfer, Fase 6)
              </option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          judul="Wilayah prioritas kritis"
          nilai={langkah1 ? "?" : kritis.length}
          satuan="kecamatan"
          keterangan={
            langkah1
              ? "menunggu analisis fase tanaman"
              : `P1 Kritis: ${kritis.map((h) => h.k.nama.replace("Kecamatan", "Kec.")).join(", ")}`
          }
        />
        <KpiCard
          demoId="kpi-jwb"
          judul="Jendela waktu terpendek"
          nilai={langkah1 ? "?" : (terpendek?.r.JWB ?? "–")}
          satuan="hari tersisa"
          keterangan={
            langkah1
              ? "menunggu analisis fase tanaman"
              : `${terpendek?.k.nama} (${terpendek?.k.komoditas.toLowerCase()})`
          }
          sorot={langkah2}
        />
        <KpiCard
          judul="Luas tanam terancam"
          nilai={ribuan(KPI.luasTerancam)}
          satuan="hektare"
          keterangan="nilai ilustratif"
        />
        <KpiCard
          judul="Laporan lapangan minggu ini"
          nilai={laporan}
          satuan="laporan"
          keterangan="dari pemuda desa"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <section
          data-demo="peta"
          aria-labelledby="judul-peta"
          className="min-w-0 rounded-kartu border border-garis p-4 lg:col-span-3"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-peta" className="text-lg font-semibold">
              Peta IPIK <span className="font-normal text-redup">(agregat kabupaten)</span>
            </h2>
            <Ilustratif />
          </div>
          <IpikMap
            kecamatan={tersaring}
            netral={langkah1}
            sorotB={langkah2}
            onPilih={(id) => navigate(`/kecamatan/${id}`)}
          />
          <p className="mt-2 text-xs text-redup">
            Batas administrasi: GADM versi lama, hanya untuk ilustrasi lokasi. Penanda A, B, dan C
            adalah lokasi ilustratif, bukan kecamatan sungguhan. Klik penanda untuk membuka detail.
          </p>
        </section>

        <section
          data-demo="daftar"
          aria-labelledby="judul-daftar"
          className="min-w-0 rounded-kartu border border-garis p-4 lg:col-span-2"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-daftar" className="text-lg font-semibold">
              Daftar prioritas
            </h2>
            <button
              type="button"
              onClick={() => unduhCsv(buatCsv(tersaring), "droughtlink-daftar-prioritas.csv")}
              disabled={langkah1 || tersaring.length === 0}
              className="rounded-kartu border border-garis px-3 py-1.5 text-sm font-medium text-navy hover:bg-tint disabled:opacity-50"
            >
              Ekspor CSV
            </button>
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            <Pilih label="Komoditas" nilai={komoditas} opsi={KOMODITAS} onUbah={setKomoditas} />
            <Pilih label="Tipologi air" nilai={tipologi} opsi={TIPOLOGI} onUbah={setTipologi} />
            <Pilih label="Keyakinan" nilai={keyakinan} opsi={KEYAKINAN} onUbah={setKeyakinan} />
          </div>
          {langkah1 ? (
            <div className="rounded-kartu border border-dashed border-garis p-6 text-center text-sm text-redup">
              <p className="font-medium text-navy">Ketiga kecamatan: defisit hujan H = 0,60</p>
              <p className="mt-1">
                Daftar prioritas muncul setelah fase tanaman dan waktu rambat dihitung.
              </p>
            </div>
          ) : (
            <PriorityList
              key={langkah2 ? "demo" : "biasa"}
              kecamatan={tersaring}
              animasi={langkah2}
            />
          )}
          <p className="mt-3 text-xs text-redup">
            Urutan dari IPIK tertinggi. Filter hanya menyaring daftar dan penanda, tanpa mengubah
            nilai.
          </p>
        </section>
      </div>
    </Halaman>
  );
}
