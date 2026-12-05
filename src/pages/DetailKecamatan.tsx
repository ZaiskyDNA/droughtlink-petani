import { Link, NavLink, useParams } from "react-router-dom";
import { ClassBadge, KeyakinanBadge } from "../components/ClassBadge";
import { ContributionBars } from "../components/ContributionBars";
import { Ilustratif } from "../components/Ilustratif";
import { InfoTip } from "../components/InfoTip";
import { JwbTimeline } from "../components/JwbTimeline";
import { Halaman } from "../components/Layout";
import keyakinanData from "../data/keyakinan.json";
import { DAFTAR_KECAMATAN, KECAMATAN, type KecamatanId } from "../lib/data";
import { AKSI, DAFTAR_KELAS, DAFTAR_KEYAKINAN, REKOMENDASI, hitung } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { TEKS } from "../lib/kelas";
import { useStore } from "../state/store";
import TidakDitemukan from "./TidakDitemukan";

type Status = "baik" | "sebagian" | "kurang";
const LABEL_STATUS: Record<Status, string> = {
  baik: "Mendukung",
  sebagian: "Sebagian",
  kurang: "Melemahkan",
};

function TandaStatus({ s }: { s: Status }) {
  const warna =
    s === "baik" ? "bg-biru" : s === "sebagian" ? "bg-p3" : "bg-putih border-2 border-navy";
  return (
    <span
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${warna}`}
      aria-hidden="true"
    />
  );
}

export default function DetailKecamatan() {
  const { id } = useParams();
  const { demo } = useStore();
  const k = id && id.toUpperCase() in KECAMATAN ? KECAMATAN[id.toUpperCase() as KecamatanId] : null;
  if (!k) return <TidakDitemukan />;

  const r = hitung(k);
  const aksi = AKSI[r.kelas][k.keyakinan];
  const rek = REKOMENDASI[r.kelas];
  const status = keyakinanData.status[k.id] as Record<string, Status>;

  return (
    <Halaman>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/dasbor" className="text-sm font-medium text-biru hover:underline">
          ← Kembali ke dasbor
        </Link>
        <nav
          aria-label="Pilih kecamatan"
          className="flex gap-1 rounded-kartu border border-garis p-1"
        >
          {DAFTAR_KECAMATAN.map((x) => (
            <NavLink
              key={x.id}
              to={`/kecamatan/${x.id}`}
              className={({ isActive }) =>
                `rounded-md px-3 py-1 text-sm font-medium ${isActive ? "bg-navy text-putih" : "text-navy hover:bg-tint"}`
              }
            >
              Kec. {x.id}
            </NavLink>
          ))}
        </nav>
      </div>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[2rem] font-bold leading-tight lg:text-[2.25rem]">{k.nama}</h1>
          <ClassBadge kelas={r.kelas} besar />
          <KeyakinanBadge keyakinan={k.keyakinan} />
          <InfoTip label="keyakinan" teks={TEKS.keyakinan} />
          <Ilustratif />
        </div>
        <p className="mt-1 text-lg font-medium italic text-biru">
          {k.komoditas} · {k.tipologi} · {k.fase}
        </p>
        <p className="mt-1 text-xs text-redup">Lokasi ilustratif, bukan kecamatan sungguhan.</p>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-kartu border border-garis p-4">
          <p className="flex items-center text-sm font-medium text-redup">
            Jendela Waktu Bertindak <InfoTip label="JWB" teks={TEKS.jwb} />
          </p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="angka text-[3rem] font-bold leading-none text-navy">
              {r.JWB ?? "–"}
            </span>
            <span className="text-sm font-medium text-navy">
              {r.JWB === null ? "tidak relevan" : "hari"}
            </span>
          </p>
        </div>
        <div className="rounded-kartu border border-garis p-4">
          <p className="flex items-center text-sm font-medium text-redup">
            IPIK <InfoTip label="IPIK" teks={TEKS.ipik} />
          </p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="angka text-[3rem] font-bold leading-none text-navy">
              {desimal(r.IPIK)}
            </span>
            <span className="text-sm font-medium text-navy">{r.kelas}</span>
          </p>
        </div>
        <div className="rounded-kartu border border-garis p-4">
          <p className="flex items-center text-sm font-medium text-redup">
            Tumpang tindih O <InfoTip label="O" teks={TEKS.O} />
          </p>
          <p className="angka mt-1 text-[2rem] font-bold leading-none text-navy">{desimal(r.O)}</p>
          <p className="mt-1 text-xs text-redup">fase kritis {k.faseKritisLabel}</p>
        </div>
        <div className="rounded-kartu border border-garis p-4">
          <p className="flex items-center text-sm font-medium text-redup">
            Urgensi U <InfoTip label="U" teks={TEKS.U} />
          </p>
          <p className="angka mt-1 text-[2rem] font-bold leading-none text-navy">{desimal(r.U)}</p>
          <p className="mt-1 text-xs text-redup">tekanan air tiba hari ke-{k.Tr}</p>
        </div>
      </div>

      <div data-demo="alasan" className="mt-6 grid gap-6 lg:grid-cols-5">
        <section
          aria-labelledby="judul-garis"
          className="min-w-0 rounded-kartu border border-garis p-4 lg:col-span-3"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-garis" className="text-lg font-semibold">
              Garis waktu Jendela Waktu Bertindak
            </h2>
            <Ilustratif />
          </div>
          <JwbTimeline
            Tr={k.Tr}
            D={k.D}
            Tk1={k.Tk1}
            Tk2={k.Tk2}
            komoditas={k.komoditas}
            faseKritisLabel={k.faseKritisLabel}
            animasiKey={demo === 3 ? "demo-3" : undefined}
          />
          <p className="mt-3 text-sm leading-relaxed">
            {r.JWB !== null ? (
              <>
                Tekanan air diperkirakan berlangsung pada hari ke-{k.Tr} hingga ke-{k.Tr + k.D},
                sedangkan fase kritis {k.komoditas.toLowerCase()} berlangsung pada hari ke-{k.Tk1}{" "}
                hingga ke-{k.Tk2}. Tumpang tindihnya <strong>O = {desimal(r.O)}</strong>, sehingga
                tersisa <strong>{r.JWB} hari</strong> untuk bertindak.
              </>
            ) : (
              <>
                Fase kritis telah berakhir sebelum tekanan air tiba pada hari ke-{k.Tr}, sehingga O
                = 0 dan JWB tidak relevan untuk musim berjalan.
              </>
            )}
          </p>
        </section>

        <section
          aria-labelledby="judul-alasan"
          className="min-w-0 rounded-kartu border border-garis p-4 lg:col-span-2"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-alasan" className="text-lg font-semibold">
              Mengapa wilayah ini {r.kelas === "P4 Rendah" ? "tidak " : ""}diprioritaskan?
            </h2>
            <Ilustratif />
          </div>
          <ContributionBars input={k} />
        </section>
      </div>

      <section aria-labelledby="judul-aksi" className="mt-6 rounded-kartu bg-navy p-5 text-putih">
        <h2 id="judul-aksi" className="text-sm font-medium uppercase tracking-wide text-putih/80">
          Aksi menurut matriks prioritas × keyakinan
        </h2>
        <p className="mt-1 text-2xl font-bold">Aksi: {aksi}</p>
        <p className="mt-1 text-sm text-putih/80">
          {r.kelas} dengan keyakinan {k.keyakinan.toLowerCase()}
        </p>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="judul-rek" className="rounded-kartu border border-garis p-4">
          <h2 id="judul-rek" className="text-lg font-semibold">
            Rekomendasi dua tingkat
          </h2>
          <dl className="mt-3 space-y-3">
            <div className="rounded-kartu bg-tint p-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-biru">
                Pemerintah dan pengelola pertanian
              </dt>
              <dd className="mt-1">{rek.pemerintah}</dd>
            </div>
            <div className="rounded-kartu bg-tint p-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-biru">
                Petani dan kelompok tani
              </dt>
              <dd className="mt-1">{rek.petani}</dd>
            </div>
          </dl>
        </section>

        <section
          aria-labelledby="judul-matriks"
          className="min-w-0 rounded-kartu border border-garis p-4"
        >
          <h2 id="judul-matriks" className="text-lg font-semibold">
            Matriks prioritas × keyakinan
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-xs">
              <thead>
                <tr>
                  <th scope="col" className="border-b border-garis p-2 font-medium text-redup">
                    Kelas
                  </th>
                  {DAFTAR_KEYAKINAN.map((y) => (
                    <th
                      key={y}
                      scope="col"
                      className="border-b border-garis p-2 font-medium text-redup"
                    >
                      Keyakinan {y.toLowerCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAFTAR_KELAS.map((kl) => (
                  <tr key={kl}>
                    <th
                      scope="row"
                      className="whitespace-nowrap border-b border-garis p-2 font-semibold text-navy"
                    >
                      {kl}
                    </th>
                    {DAFTAR_KEYAKINAN.map((y) => {
                      const aktif = kl === r.kelas && y === k.keyakinan;
                      return (
                        <td
                          key={y}
                          className={`border-b border-garis p-2 ${aktif ? "bg-navy font-semibold text-putih outline outline-[3px] -outline-offset-[3px] outline-langit" : ""}`}
                          aria-current={aktif ? "true" : undefined}
                        >
                          {AKSI[kl][y]}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section
        aria-labelledby="judul-keyakinan"
        className="mt-6 rounded-kartu border border-garis p-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="judul-keyakinan" className="text-lg font-semibold">
            Label keyakinan: {k.keyakinan.toLowerCase()}
          </h2>
          <InfoTip label="keyakinan" teks={TEKS.keyakinan} />
        </div>
        <p className="mt-1 text-sm text-redup">{keyakinanData.catatan[k.id]}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {keyakinanData.faktor.map((f) => {
            const s = status[f.id];
            return (
              <li key={f.id} className="rounded-kartu bg-tint p-3 text-sm">
                <p className="font-semibold text-navy">{f.nama}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium">
                  <TandaStatus s={s} /> {LABEL_STATUS[s]}
                </p>
                <p className="mt-1 text-xs text-redup">
                  {s === "kurang" ? f.rendah : s === "sebagian" ? f.sebagian : f.tinggi}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-6 text-sm italic text-redup">
        Rekomendasi bersifat saran. Keputusan akhir tetap berada pada petugas dan petani.
      </p>
    </Halaman>
  );
}
