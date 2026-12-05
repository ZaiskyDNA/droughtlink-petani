import { Link } from "react-router-dom";
import { tipologiRingkas, type Kecamatan } from "../lib/data";
import { hitung } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { ClassBadge } from "./ClassBadge";

export function komoditasRingkas(k: Kecamatan): string {
  return `${k.komoditas}, ${tipologiRingkas(k.tipologi).toLowerCase()}`;
}

export function teksJwbDaftar(j: number | null): string {
  return j === null ? "– (fase kritis lewat)" : `${j} hari`;
}

/** Daftar prioritas: tabel di layar lebar, kartu di ponsel. */
export function PriorityList({
  kecamatan,
  animasi = false,
}: {
  kecamatan: Kecamatan[];
  /** Munculkan baris berurutan (Mode Demo langkah 2). */
  animasi?: boolean;
}) {
  const baris = kecamatan.map((k) => ({ k, r: hitung(k) }));
  const gaya = (i: number) => (animasi ? { animationDelay: `${i * 350}ms` } : undefined);
  const kls = animasi ? "muncul" : "";

  if (baris.length === 0) {
    return (
      <p className="rounded-kartu border border-dashed border-garis p-6 text-center text-sm text-redup">
        Tidak ada lokasi yang cocok dengan filter.
      </p>
    );
  }

  return (
    <>
      {/* tabel (≥ 640 px) */}
      <table className="hidden w-full text-left text-sm sm:table">
        <caption className="sr-only">Daftar prioritas intervensi, urut dari IPIK tertinggi</caption>
        <thead>
          <tr className="border-b border-garis text-xs uppercase tracking-wide text-redup">
            <th scope="col" className="py-2 pr-2 font-medium">
              #
            </th>
            <th scope="col" className="py-2 pr-2 font-medium">
              Lokasi
            </th>
            <th scope="col" className="py-2 pr-2 font-medium">
              JWB
            </th>
            <th scope="col" className="py-2 pr-2 font-medium">
              IPIK
            </th>
            <th scope="col" className="py-2 pr-2 font-medium">
              Kelas
            </th>
            <th scope="col" className="py-2 font-medium">
              <span className="sr-only">Aksi</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {baris.map(({ k, r }, i) => (
            <tr key={k.id} className={`border-b border-garis align-top ${kls}`} style={gaya(i)}>
              <td className="angka py-3 pr-2 font-semibold text-navy">{i + 1}</td>
              <td className="py-3 pr-2">
                <p className="font-semibold text-navy">{k.nama}</p>
                <p className="text-xs text-redup">{komoditasRingkas(k)}</p>
              </td>
              <td className="angka py-3 pr-2 font-medium">
                {r.JWB === null ? (
                  <>
                    –<span className="block text-xs font-normal text-redup">fase kritis lewat</span>
                  </>
                ) : (
                  `${r.JWB} hari`
                )}
              </td>
              <td className="angka py-3 pr-2 text-base font-bold text-navy">{desimal(r.IPIK)}</td>
              <td className="py-3 pr-2">
                <ClassBadge kelas={r.kelas} />
                <p className="mt-1 text-xs text-redup">Keyakinan {k.keyakinan.toLowerCase()}</p>
              </td>
              <td className="py-3 text-right">
                <Link
                  to={`/kecamatan/${k.id}`}
                  className="whitespace-nowrap rounded-kartu border border-biru px-2.5 py-1 text-xs font-semibold text-biru hover:bg-biru hover:text-putih"
                  aria-label={`Lihat detail ${k.nama}`}
                >
                  Lihat detail
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* kartu (< 640 px) */}
      <ol className="space-y-3 sm:hidden">
        {baris.map(({ k, r }, i) => (
          <li key={k.id} className={`rounded-kartu border border-garis p-4 ${kls}`} style={gaya(i)}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-navy">
                  {i + 1}. {k.nama}
                </p>
                <p className="text-xs text-redup">{komoditasRingkas(k)}</p>
              </div>
              <ClassBadge kelas={r.kelas} />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-xs text-redup">JWB</dt>
                <dd className="angka font-semibold">{r.JWB === null ? "–" : `${r.JWB} hari`}</dd>
              </div>
              <div>
                <dt className="text-xs text-redup">IPIK</dt>
                <dd className="angka font-bold text-navy">{desimal(r.IPIK)}</dd>
              </div>
              <div>
                <dt className="text-xs text-redup">Keyakinan</dt>
                <dd className="font-medium">{k.keyakinan}</dd>
              </div>
            </dl>
            <Link
              to={`/kecamatan/${k.id}`}
              className="mt-3 block rounded-kartu border border-biru py-2.5 text-center text-sm font-semibold text-biru"
            >
              Lihat detail {k.nama}
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
