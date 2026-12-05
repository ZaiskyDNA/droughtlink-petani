import { geoMercator, geoPath } from "d3-geo";
import { useMemo, useState } from "react";
import jabar from "../data/jabar.geojson";
import { KABUPATEN_IPIK, KOORDINAT, type Kecamatan, type KecamatanId } from "../lib/data";
import { hitung, kelas as kelasDari, DAFTAR_KELAS } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { WARNA_KELAS } from "../lib/kelas";
import { useLebar } from "../lib/useLebar";

type Fitur = GeoJSON.Feature<GeoJSON.Geometry, { NAME_2: string; TYPE_2: string }>;

const FITUR = (jabar as GeoJSON.FeatureCollection).features as Fitur[];
const WILAYAH1 = FITUR.filter((f) => f.properties.NAME_2 in KABUPATEN_IPIK);
const NETRAL = "#C9D6E2";

interface Tip {
  x: number;
  y: number;
  judul: string;
  baris: string[];
}

export function IpikMap({
  kecamatan,
  netral = false,
  sorotB = false,
  onPilih,
}: {
  kecamatan: Kecamatan[];
  /** Mode Demo langkah 1: semua tampil satu warna netral. */
  netral?: boolean;
  sorotB?: boolean;
  onPilih: (id: KecamatanId) => void;
}) {
  const [ref, lebar] = useLebar<HTMLDivElement>(720);
  const tinggi = Math.round(Math.max(300, Math.min(560, lebar * 0.66)));
  const [tip, setTip] = useState<Tip | null>(null);

  const { path, proj } = useMemo(() => {
    const proj = geoMercator().fitExtent(
      [
        [16, 16],
        [lebar - 16, tinggi - 16],
      ],
      { type: "FeatureCollection", features: WILAYAH1 },
    );
    return { path: geoPath(proj), proj };
  }, [lebar, tinggi]);

  const tampilTip = (e: React.PointerEvent | React.FocusEvent, judul: string, baris: string[]) => {
    const box = ref.current!.getBoundingClientRect();
    let x: number, y: number;
    if ("clientX" in e) {
      x = e.clientX - box.left;
      y = e.clientY - box.top;
    } else {
      const r = (e.target as Element).getBoundingClientRect();
      x = r.left + r.width / 2 - box.left;
      y = r.top - box.top;
    }
    setTip({ x, y, judul, baris });
  };

  return (
    <div className="w-full min-w-0">
      <div ref={ref} className="relative w-full min-w-0 overflow-hidden rounded-kartu bg-[#F6F9FC]">
        <svg
          width="100%"
          height={tinggi}
          viewBox={`0 0 ${lebar} ${tinggi}`}
          role="group"
          aria-label="Peta IPIK agregat kabupaten Wilayah Hilir DAS Citarum dengan tiga lokasi kecamatan ilustratif"
        >
          {/* kabupaten konteks */}
          {FITUR.filter((f) => !(f.properties.NAME_2 in KABUPATEN_IPIK)).map((f) => (
            <path
              key={f.properties.NAME_2}
              d={path(f) ?? ""}
              fill="#ECEFF3"
              stroke="#FFFFFF"
              strokeWidth={1}
            />
          ))}
          {/* wilayah 1 */}
          {WILAYAH1.map((f) => {
            const nama = f.properties.NAME_2;
            const nilai = KABUPATEN_IPIK[nama];
            const k = kelasDari(nilai);
            return (
              <path
                key={nama}
                d={path(f) ?? ""}
                fill={netral ? NETRAL : WARNA_KELAS[k].isi}
                stroke="#FFFFFF"
                strokeWidth={1.5}
                style={{ transition: "fill 700ms ease-out" }}
                onPointerMove={(e) =>
                  tampilTip(
                    e,
                    `Kabupaten ${nama}`,
                    netral ? ["Defisit hujan serupa"] : [`IPIK ${desimal(nilai)} · ${k}`],
                  )
                }
                onPointerLeave={() => setTip(null)}
              />
            );
          })}
          {WILAYAH1.map((f) => {
            const nama = f.properties.NAME_2;
            const nilai = KABUPATEN_IPIK[nama];
            const [cx, cy] = path.centroid(f);
            const k = kelasDari(nilai);
            const warna = netral ? "#1B365D" : WARNA_KELAS[k].teks;
            return (
              <text
                key={nama}
                x={cx}
                y={cy}
                textAnchor="middle"
                fontSize={lebar < 480 ? 10 : 12}
                fill={warna}
                pointerEvents="none"
              >
                <tspan x={cx} fontWeight={600}>
                  {nama}
                </tspan>
                {!netral && (
                  <tspan x={cx} dy="1.2em" className="angka">
                    {desimal(nilai)}
                  </tspan>
                )}
              </text>
            );
          })}

          {/* penanda kecamatan ilustratif */}
          {kecamatan.map((k) => {
            const [lat, lon] = KOORDINAT[k.id];
            const p = proj([lon, lat]);
            if (!p) return null;
            const r = hitung(k);
            const w = netral ? { isi: "#FFFFFF", teks: "#1B365D" } : WARNA_KELAS[r.kelas];
            const sorot = sorotB && k.id === "B";
            const label = `${k.nama}, lokasi ilustratif. ${netral ? "" : `IPIK ${desimal(r.IPIK)}, ${r.kelas}. `}Buka detail.`;
            return (
              <g
                key={k.id}
                transform={`translate(${p[0]},${p[1]})`}
                role="link"
                tabIndex={0}
                aria-label={label}
                className="cursor-pointer outline-none [&:focus-visible>circle.cincin]:stroke-langit"
                onClick={() => onPilih(k.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onPilih(k.id);
                  }
                }}
                onPointerMove={(e) =>
                  tampilTip(e, `${k.nama} · lokasi ilustratif`, [
                    `${k.komoditas}, ${k.tipologi.toLowerCase()}`,
                    netral ? "Defisit hujan H = 0,60" : `IPIK ${desimal(r.IPIK)} · ${r.kelas}`,
                  ])
                }
                onFocus={(e) =>
                  tampilTip(e, `${k.nama} · lokasi ilustratif`, [
                    netral ? "Defisit hujan H = 0,60" : `IPIK ${desimal(r.IPIK)} · ${r.kelas}`,
                  ])
                }
                onPointerLeave={() => setTip(null)}
                onBlur={() => setTip(null)}
              >
                <circle
                  className="cincin"
                  r={sorot ? 22 : 18}
                  fill="none"
                  stroke={sorot ? "#60C1E5" : "transparent"}
                  strokeWidth={4}
                />
                <circle r={15} fill="#FFFFFF" stroke="#1B365D" strokeWidth={1} />
                <circle
                  r={12}
                  fill={w.isi}
                  stroke={netral ? "#1B365D" : "none"}
                  strokeWidth={1.5}
                  style={{ transition: "fill 700ms ease-out" }}
                />
                <text
                  y={4.5}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={700}
                  fill={w.teks}
                  pointerEvents="none"
                >
                  {k.id}
                </text>
              </g>
            );
          })}
        </svg>

        {tip && (
          <div
            role="tooltip"
            className="pointer-events-none absolute z-10 w-max max-w-[220px] rounded-kartu border border-garis bg-putih px-3 py-2 text-xs"
            style={{ left: Math.min(tip.x + 12, lebar - 200), top: Math.max(4, tip.y - 56) }}
          >
            <p className="font-semibold text-navy">{tip.judul}</p>
            {tip.baris.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        )}
      </div>
      {/* legenda */}
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        {netral ? (
          <span className="text-navy">Peta kekeringan biasa: defisit hujan tampak sama</span>
        ) : (
          DAFTAR_KELAS.map((k) => (
            <span key={k} className="flex items-center gap-1.5">
              <span
                className="inline-block h-3 w-3 rounded-sm border border-garis"
                style={{ background: WARNA_KELAS[k].isi }}
                aria-hidden="true"
              />
              {k}
            </span>
          ))
        )}
        <span className="flex items-center gap-1.5 text-redup">
          <span
            className="inline-block h-3 w-3 rounded-full border-2 border-navy bg-putih"
            aria-hidden="true"
          />{" "}
          Kecamatan (lokasi ilustratif)
        </span>
      </div>
    </div>
  );
}
