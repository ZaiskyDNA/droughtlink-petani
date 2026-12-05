import { Link } from "react-router-dom";
import { ClassBadge } from "../components/ClassBadge";
import { Ilustratif } from "../components/Ilustratif";
import { IpikScale } from "../components/IpikScale";
import { Halaman } from "../components/Layout";
import { DAFTAR_KECAMATAN } from "../lib/data";
import { hitung } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { useStore } from "../state/store";

const ANGKA = [
  {
    nilai: "56,18%",
    teks: "luas daratan Indonesia diprakirakan mengalami kemarau 2026 di bawah normal",
    sumber: "BMKG, 2026a",
  },
  {
    nilai: "164.622 ha",
    teks: "lahan padi terlanda kekeringan pada 2023",
    sumber: "Kementerian Pertanian, 2025",
  },
  { nilai: "6.964 ha", teks: "sawah puso pada Agustus 2023 saja", sumber: "BMKG, 2024" },
];

export default function Beranda() {
  const { setDemo } = useStore();
  const urut = [...DAFTAR_KECAMATAN]
    .map((k) => ({ k, r: hitung(k) }))
    .sort((a, b) => b.r.mentah - a.r.mentah);

  return (
    <>
      <Halaman className="lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-[2.75rem] font-bold leading-none tracking-tight sm:text-[4rem]">
              DROUGHTLINK
            </h1>
            <p className="mt-3 text-xl font-medium italic text-biru">
              Jendela Waktu Bertindak untuk kekeringan pertanian
            </p>
            <p className="mt-6 max-w-xl text-2xl font-semibold leading-snug text-navy">
              Kekeringan tidak datang sekaligus, tetapi merambat.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed">
              DROUGHTLINK menghitung berapa hari yang tersisa sebelum kekeringan mengenai fase
              kritis tanaman, lalu mengurutkan prioritas tindakan bagi dinas pertanian dan petani.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setDemo(1)}
                className="rounded-kartu bg-biru px-6 py-3.5 text-base font-semibold text-putih hover:bg-navy"
              >
                Mulai Mode Demo
              </button>
              <Link
                to="/dasbor"
                className="rounded-kartu border border-biru px-6 py-3.5 text-center text-base font-semibold text-biru hover:bg-tint"
              >
                Jelajahi Dasbor
              </Link>
            </div>
            <p className="mt-3 text-xs text-redup">
              Mode Demo: tur terpandu 5 langkah, sekitar 60–90 detik.
            </p>
          </div>

          <section
            aria-labelledby="judul-sama"
            className="min-w-0 rounded-kartu border border-garis p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="judul-sama" className="text-lg font-semibold">
                Defisit hujan sama, urgensi berbeda
              </h2>
              <Ilustratif />
            </div>
            <p className="mt-1 text-sm text-redup">
              Tiga kecamatan dengan intensitas bahaya iklim yang sama (H = 0,60).
            </p>
            <ul className="mt-4 divide-y divide-garis">
              {urut.map(({ k, r }) => (
                <li key={k.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tint text-sm font-bold text-navy">
                    {k.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-navy">
                      {k.komoditas}, {k.tipologi.toLowerCase()}
                    </span>
                    <span className="block text-xs text-redup">
                      {r.JWB === null
                        ? "Fase kritis sudah lewat"
                        : `${r.JWB} hari sebelum tekanan air mengenai fase kritis`}
                    </span>
                  </span>
                  <span className="angka text-lg font-bold text-navy">{desimal(r.IPIK)}</span>
                  <ClassBadge kelas={r.kelas} />
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <IpikScale
                penanda={urut.map(({ k, r }) => ({
                  nilai: r.IPIK,
                  label: k.id,
                  sorot: k.id === "B",
                }))}
              />
            </div>
          </section>
        </div>
      </Halaman>

      <section aria-labelledby="judul-alur" className="border-y border-garis bg-tint">
        <div className="mx-auto max-w-[1440px] px-4 py-10 lg:px-8">
          <h2 id="judul-alur" className="sr-only">
            Alur Trace, Time, Act
          </h2>
          <ol className="grid gap-3 md:grid-cols-3">
            {[
              ["Trace", "Lacak perambatan kekeringan"],
              ["Time", "Hitung Jendela Waktu Bertindak"],
              ["Act", "Tentukan prioritas tindakan (IPIK)"],
            ].map(([j, t], i) => (
              <li
                key={j}
                className="relative flex items-center gap-4 rounded-kartu border border-garis bg-putih p-5"
              >
                <span className="angka text-3xl font-bold text-biru">{i + 1}</span>
                <span>
                  <span className="block text-xl font-bold text-navy">{j}</span>
                  <span className="block">{t}</span>
                </span>
                {i < 2 && (
                  <span
                    className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-xl font-bold text-biru md:block"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm">
            <Link to="/metode" className="font-semibold text-biru underline">
              Pelajari cara kerjanya
            </Link>{" "}
            atau{" "}
            <Link to="/simulator" className="font-semibold text-biru underline">
              coba simulator skenario
            </Link>
            .
          </p>
        </div>
      </section>

      <Halaman className="lg:py-12">
        <h2 className="text-2xl font-bold">Mengapa ini mendesak</h2>
        <dl className="mt-6 grid gap-6 md:grid-cols-3">
          {ANGKA.map((a) => (
            <div key={a.nilai} className="border-l-4 border-navy pl-4">
              <dt className="angka text-[2.5rem] font-bold leading-none text-navy">{a.nilai}</dt>
              <dd className="mt-2">{a.teks}</dd>
              <dd className="mt-1 text-xs text-redup">Sumber: {a.sumber}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-redup">
          Informasi kekeringan yang ada umumnya menjawab di mana dan seberapa parah kekeringan
          terjadi. DROUGHTLINK menambahkan dimensi waktu: kapan dampaknya tiba di lahan dan tanaman
          mana yang saat itu berada pada fase paling rentan.
        </p>
      </Halaman>
    </>
  );
}
