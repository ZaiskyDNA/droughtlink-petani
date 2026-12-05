import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Halaman } from "../components/Layout";
import { PhoneFrame } from "../components/PhoneFrame";
import { KECAMATAN } from "../lib/data";
import { hitung } from "../lib/droughtlink";
import { useStore } from "../state/store";

type Layar = "beranda" | "pesan" | "laporan" | "lahan" | "bantuan";
const SEMUA: Layar[] = ["beranda", "pesan", "laporan", "lahan", "bantuan"];

const B = KECAMATAN.B;
const JWB_B = hitung(B).JWB ?? 0;

const TAHAP = [
  { nama: "Tanam", selesai: true },
  { nama: "Vegetatif", selesai: true },
  { nama: "Keluar malai", selesai: false, kritis: true },
  { nama: "Penyerbukan", selesai: false, kritis: true },
  { nama: "Pengisian biji", selesai: false },
];

function Kepala({ judul, sub }: { judul: string; sub?: string }) {
  return (
    <div className="bg-navy px-4 pb-3 pt-3 text-putih">
      <p className="text-sm font-semibold">{judul}</p>
      {sub && <p className="text-xs text-putih/80">{sub}</p>}
    </div>
  );
}

function NavBawah({ layar, ke }: { layar: Layar; ke: (l: Layar) => void }) {
  const item: { id: Layar; label: string; ikon: ReactNode }[] = [
    { id: "beranda", label: "Beranda", ikon: <path d="M3 10 10 4l7 6v7h-5v-4H8v4H3z" /> },
    { id: "lahan", label: "Lahan Saya", ikon: <path d="M3 15h14M5 15V9l5-4 5 4v6" /> },
    { id: "laporan", label: "Laporan", ikon: <path d="M6 3h8v14H6zM8 7h4M8 10h4M8 13h2" /> },
    {
      id: "bantuan",
      label: "Bantuan",
      ikon: (
        <path d="M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM8 8a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.5M10 14h0" />
      ),
    },
  ];
  return (
    <nav aria-label="Navigasi aplikasi petani" className="mt-auto border-t border-garis bg-putih">
      <ul className="grid grid-cols-4">
        {item.map((i) => {
          const aktif = layar === i.id || (i.id === "beranda" && layar === "pesan");
          return (
            <li key={i.id}>
              <button
                type="button"
                onClick={() => ke(i.id)}
                aria-current={aktif ? "page" : undefined}
                className={`flex w-full flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${aktif ? "text-biru" : "text-redup"}`}
              >
                <svg
                  viewBox="0 0 20 20"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {i.ikon}
                </svg>
                {i.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function LayarBeranda({ ke }: { ke: (l: Layar) => void }) {
  return (
    <>
      <Kepala judul="DROUGHTLINK Petani · Beranda" />
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-garis px-2.5 py-1 text-xs font-medium text-navy">
            Desa Sukamaju, Kec. B
          </span>
          <span className="text-[11px] text-redup">lokasi ilustratif</span>
        </div>
        <div>
          <p className="text-lg font-bold text-navy">Halo, Poktan Sumber Rejeki</p>
          <p className="text-xs text-redup">Kamis, 1 Agustus · Dasarian ke-1</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-navy px-2.5 py-1 text-xs font-bold text-putih">
            ⚠ PRIORITAS KRITIS
          </span>
          <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-navy">
            Jagung
          </span>
        </div>
        <div className="rounded-kartu bg-navy p-4 text-putih">
          <p className="text-sm">Perkiraan tanah mulai kekurangan air dalam</p>
          <p className="angka mt-1 text-[2.75rem] font-bold leading-none">
            {JWB_B} <span className="text-xl">Hari Lagi</span>
          </p>
          <p className="mt-2 text-xs text-putih/85">
            Segera lakukan tindakan sebelum air tanah menyusut pada fase pembungaan tanaman.
          </p>
        </div>
        <button
          type="button"
          onClick={() => ke("pesan")}
          className="flex w-full items-center justify-between rounded-kartu border border-biru px-3 py-2.5 text-left text-sm font-medium text-biru"
        >
          1 pesan baru dari penyuluh muda
          <span aria-hidden="true">→</span>
        </button>
        <div>
          <p className="text-sm font-semibold text-navy">Tahap Tumbuh Jagung</p>
          <ol className="mt-2 space-y-0">
            {TAHAP.map((t, i) => (
              <li key={t.nama}>
                {i === 2 && (
                  <p className="my-1 ml-1 inline-block rounded-full bg-langit px-2 py-0.5 text-[11px] font-bold text-navy">
                    Anda di sini · ±2 minggu lagi
                  </p>
                )}
                <div className="flex items-center gap-2 py-1 text-sm">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      t.selesai ? "bg-biru text-putih" : "border-2 border-garis text-redup"
                    }`}
                    aria-hidden="true"
                  >
                    {t.selesai ? "✓" : ""}
                  </span>
                  <span className={t.selesai ? "text-hitam" : "text-redup"}>{t.nama}</span>
                  {t.selesai && <span className="sr-only">(selesai)</span>}
                  {t.kritis && (
                    <span className="ml-auto text-[11px] font-semibold text-navy">fase kritis</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

function LayarPesan({ ke, denyut }: { ke: (l: Layar) => void; denyut: boolean }) {
  return (
    <>
      <Kepala judul="Kelompok Tani Sumber Rejeki" sub="Penyuluh muda · DROUGHTLINK" />
      <div className="flex-1 space-y-3 overflow-y-auto bg-[#F1F4F7] px-3 py-4">
        <p className="mx-auto w-fit rounded-full bg-putih px-3 py-0.5 text-[11px] text-redup">
          Kamis, 1 Agustus
        </p>
        <div className="max-w-[88%] rounded-kartu rounded-tl-none bg-putih p-3 text-sm leading-relaxed">
          <p className="text-[11px] font-semibold text-biru">Penyuluh muda Desa Sukamaju</p>
          <p className="mt-1 whitespace-pre-line">
            {`[Kelompok Tani Sumber Rejeki]
Status: PRIORITAS KRITIS (keyakinan sedang)
Jagung ±2 minggu lagi keluar malai.
Perkiraan: tanah mulai kekurangan air dalam ±${JWB_B} hari.
Saran: cek kelembapan tanah minggu ini; siapkan jadwal air saat keluar malai.
Mohon kirim foto lahan.`}
          </p>
          <p className="angka mt-1 text-right text-[10px] text-redup">07.15</p>
        </div>
        <p className="px-1 text-[11px] italic text-redup">
          Informasi ini adalah saran, bukan perintah.
        </p>
      </div>
      <div className="border-t border-garis bg-putih p-3">
        <button
          type="button"
          onClick={() => ke("laporan")}
          className={`w-full rounded-kartu bg-biru py-2.5 text-sm font-semibold text-putih ${denyut ? "denyut-sekali" : ""}`}
        >
          Kirim laporan
        </button>
      </div>
    </>
  );
}

function LayarLaporan() {
  const { tambahLaporan, laporan } = useStore();
  const [terkirim, setTerkirim] = useState(false);
  const [foto, setFoto] = useState<string | null>(null);
  const [air, setAir] = useState("berkurang");

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    tambahLaporan();
    setTerkirim(true);
  };

  if (terkirim) {
    return (
      <>
        <Kepala judul="Kirim laporan lapangan" />
        <div
          className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center"
          role="status"
        >
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full bg-biru text-2xl text-putih"
            aria-hidden="true"
          >
            ✓
          </span>
          <p className="font-semibold text-navy">Laporan terkirim.</p>
          <p className="text-sm">Terima kasih, laporan Anda membantu memperbaiki perkiraan.</p>
          <p className="text-xs text-redup">Laporan lapangan di dasbor kini: {laporan}</p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setTerkirim(false);
                setFoto(null);
              }}
              className="rounded-kartu border border-garis px-3 py-2 text-sm font-medium text-navy"
            >
              Laporan lain
            </button>
            <Link
              to="/dasbor"
              className="rounded-kartu bg-biru px-3 py-2 text-sm font-semibold text-putih"
            >
              Lihat dasbor
            </Link>
          </div>
        </div>
      </>
    );
  }

  const kolom = "mt-1 w-full rounded-kartu border border-garis bg-putih px-2.5 py-2 text-sm";
  return (
    <>
      <Kepala judul="Kirim laporan lapangan" sub="Format minimum (Tabel L9)" />
      <form onSubmit={kirim} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
        <label className="block font-medium text-navy">
          Tanggal tanam
          <input type="date" defaultValue="2026-05-20" className={kolom} required />
        </label>
        <label className="block font-medium text-navy">
          Komoditas
          <input type="text" defaultValue="Jagung" className={kolom} required />
        </label>
        <div>
          <label className="block font-medium text-navy" htmlFor="foto-lahan">
            Foto tanaman
          </label>
          <input
            id="foto-lahan"
            type="file"
            accept="image/*"
            className="mt-1 block w-full text-xs file:mr-2 file:rounded-kartu file:border file:border-garis file:bg-tint file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-navy"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setFoto(f ? URL.createObjectURL(f) : null);
            }}
          />
          {foto && (
            <img
              src={foto}
              alt="Pratinjau foto tanaman yang dipilih"
              className="mt-2 h-28 w-full rounded-kartu object-cover"
            />
          )}
          <p className="mt-1 text-[11px] text-redup">
            Pratinjau saja; foto tidak dikirim ke mana pun.
          </p>
        </div>
        <fieldset>
          <legend className="font-medium text-navy">Kondisi air lahan</legend>
          <div className="mt-1 grid grid-cols-3 gap-2">
            {["cukup", "berkurang", "kering"].map((v) => (
              <label
                key={v}
                className={`cursor-pointer rounded-kartu border px-2 py-2 text-center text-sm font-medium capitalize has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-langit ${
                  air === v ? "border-biru bg-biru text-putih" : "border-garis text-navy"
                }`}
              >
                <input
                  type="radio"
                  name="air"
                  value={v}
                  checked={air === v}
                  onChange={() => setAir(v)}
                  className="sr-only"
                />
                {v}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block font-medium text-navy">
          Tindakan yang dilakukan
          <input type="text" placeholder="mis. menyiapkan pompa bersama" className={kolom} />
        </label>
        <button
          type="submit"
          className="w-full rounded-kartu bg-biru py-2.5 font-semibold text-putih hover:bg-navy"
        >
          Kirim laporan
        </button>
      </form>
    </>
  );
}

function LayarLahan() {
  return (
    <>
      <Kepala judul="Lahan Saya" />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
        <dl className="divide-y divide-garis rounded-kartu border border-garis">
          {[
            ["Komoditas", B.komoditas],
            ["Tipologi", B.tipologi],
            ["Fase saat ini", B.fase],
            ["Fase kritis", B.faseKritisLabel],
          ].map(([a, b]) => (
            <div key={a} className="flex justify-between gap-3 px-3 py-2">
              <dt className="text-redup">{a}</dt>
              <dd className="text-right font-medium">{b}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs text-redup">Data lahan ilustratif.</p>
      </div>
    </>
  );
}

function LayarBantuan() {
  return (
    <>
      <Kepala judul="Bantuan" />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm leading-relaxed">
        <p>
          <strong>Apa arti "18 Hari Lagi"?</strong> Perkiraan jumlah hari sebelum tanah mulai
          kekurangan air pada saat jagung memasuki fase paling rentan.
        </p>
        <p>
          <strong>Siapa yang mengirim pesan?</strong> Penyuluh muda di desa Anda, yang menerjemahkan
          hasil DROUGHTLINK menjadi saran sederhana.
        </p>
        <p className="text-xs italic text-redup">Informasi ini adalah saran, bukan perintah.</p>
      </div>
    </>
  );
}

export default function Petani() {
  const { demo } = useStore();
  const [param, setParam] = useSearchParams();
  const p = param.get("layar") as Layar | null;
  const layar: Layar = p && SEMUA.includes(p) ? p : "beranda";
  const ke = (l: Layar) => setParam(l === "beranda" ? {} : { layar: l }, { replace: true });

  const TAB: { id: Layar; label: string }[] = [
    { id: "beranda", label: "1. Beranda petani" },
    { id: "pesan", label: "2. Pesan penyuluh" },
    { id: "laporan", label: "3. Kirim laporan" },
  ];

  return (
    <Halaman>
      <h1 className="text-[2rem] font-bold leading-tight lg:text-[2.25rem]">Tampilan petani</h1>
      <p className="mt-1 text-lg font-medium italic text-biru">
        Kelompok Tani Sumber Rejeki · Kecamatan B
      </p>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_auto_1fr]">
        <aside className="order-2 space-y-4 text-sm leading-relaxed lg:order-1">
          <h2 className="text-lg font-semibold">Dari dasbor ke petani</h2>
          <ol className="space-y-3">
            <li className="rounded-kartu border border-garis p-3">
              <p className="font-semibold text-navy">Mahasiswa · pengembang</p>
              <p className="text-redup">Membangun dan mengalibrasi model DROUGHTLINK.</p>
            </li>
            <li className="rounded-kartu border border-garis p-3">
              <p className="font-semibold text-navy">
                Penyuluh muda dan petani milenial · penerjemah
              </p>
              <p className="text-redup">
                Mengubah hasil model menjadi pesan sederhana lewat aplikasi percakapan.
              </p>
            </li>
            <li className="rounded-kartu border border-garis p-3">
              <p className="font-semibold text-navy">Pemuda desa · validator</p>
              <p className="text-redup">
                Mengirim foto lahan, tanggal tanam, dan kondisi air untuk memperbaiki model.
              </p>
            </li>
          </ol>
        </aside>

        <div className="order-1 w-full lg:order-2">
          <div
            className="mb-3 flex flex-wrap justify-center gap-1"
            role="group"
            aria-label="Pilih layar"
          >
            {TAB.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={layar === t.id}
                onClick={() => ke(t.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${layar === t.id ? "bg-navy text-putih" : "border border-garis text-navy hover:bg-tint"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <PhoneFrame demoId="ponsel">
            {layar === "beranda" && <LayarBeranda ke={ke} />}
            {layar === "pesan" && <LayarPesan ke={ke} denyut={demo === 5} />}
            {layar === "laporan" && <LayarLaporan />}
            {layar === "lahan" && <LayarLahan />}
            {layar === "bantuan" && <LayarBantuan />}
            <NavBawah layar={layar} ke={ke} />
          </PhoneFrame>
        </div>

        <aside className="order-3 space-y-3 text-sm leading-relaxed">
          <h2 className="text-lg font-semibold">Format minimum laporan lapangan</h2>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-garis text-redup">
                <th scope="col" className="py-1.5 pr-2 font-medium">
                  Data
                </th>
                <th scope="col" className="py-1.5 font-medium">
                  Kegunaan
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Tanggal tanam dan komoditas", "Kalibrasi fase tumbuh"],
                ["Foto tanaman berlokasi", "Validasi tekanan vegetasi"],
                ["Kondisi air lahan", "Validasi waktu rambat"],
                ["Tindakan yang dilakukan", "Evaluasi rekomendasi"],
              ].map(([a, b]) => (
                <tr key={a} className="border-b border-garis">
                  <td className="py-2 pr-2 font-medium">{a}</td>
                  <td className="py-2 text-redup">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-redup">
            Data lapangan dianonimkan dan dikelola pada tingkat kelompok tani. Di prototipe ini
            laporan hanya disimpan selama sesi berjalan.
          </p>
        </aside>
      </div>
    </Halaman>
  );
}
