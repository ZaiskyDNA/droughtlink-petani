import { useState } from "react";
import { deretIpik, type Input } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { PITA_KELAS, WARNA_KELAS } from "../lib/kelas";
import { useLebar } from "../lib/useLebar";

export interface SeriIpik {
  id: string;
  label: string;
  input: Input;
  warna: string;
  tebal?: number;
  putus?: boolean;
}

const HARI = 42;
const ATAS = 14;
const BAWAH = 42;
const KIRI = 38;
const KANAN = 108;
const TINGGI = 290;

/** Grafik IPIK terhadap waktu tanpa intervensi (nilai tidak dibulatkan). */
export function IpikOverTime({ seri }: { seri: SeriIpik[] }) {
  const [ref, lebar] = useLebar<HTMLDivElement>(560);
  const [hover, setHover] = useState<number | null>(null);
  const w = lebar - KIRI - KANAN;
  const h = TINGGI - ATAS - BAWAH;
  const x = (t: number) => KIRI + (t / HARI) * w;
  const y = (v: number) => ATAS + (1 - v) * h;

  const data = seri.map((s) => ({ ...s, titik: deretIpik(s.input, HARI) }));

  // Label di ujung garis, digeser agar tidak bertumpuk.
  const label = data
    .map((d) => ({
      id: d.id,
      teks: d.label,
      warna: d.warna,
      y: y(d.titik[HARI].nilai),
      nilai: d.titik[HARI].nilai,
    }))
    .sort((a, b) => a.y - b.y);
  for (let i = 1; i < label.length; i++) {
    if (label[i].y < label[i - 1].y + 15) label[i].y = label[i - 1].y + 15;
  }

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const t = Math.round(((e.clientX - r.left) / r.width) * HARI);
    setHover(Math.max(0, Math.min(HARI, t)));
  };

  const ringkas = data
    .map(
      (d) =>
        `${d.label}: ${desimal(d.titik[0].nilai)} pada hari 0 menjadi ${desimal(d.titik[HARI].nilai)} pada hari 42`,
    )
    .join("; ");

  return (
    <div ref={ref} className="relative w-full min-w-0">
      <svg
        width="100%"
        height={TINGGI}
        viewBox={`0 0 ${lebar} ${TINGGI}`}
        role="img"
        aria-label={`IPIK terhadap waktu tanpa intervensi. ${ringkas}`}
        className="block"
      >
        {PITA_KELAS.map((p) => (
          <g key={p.kelas}>
            <rect
              x={KIRI}
              y={y(p.sampai)}
              width={w}
              height={y(p.dari) - y(p.sampai)}
              fill={WARNA_KELAS[p.kelas].isi}
              opacity={0.14}
            />
            <text
              x={KIRI + w - 6}
              y={y(p.sampai) + 13}
              textAnchor="end"
              fontSize={10}
              fill="#5A6573"
            >
              {p.kelas}
            </text>
          </g>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line
              x1={KIRI}
              x2={KIRI + w}
              y1={y(v)}
              y2={y(v)}
              stroke="#C9D6E2"
              strokeWidth={v === 0 ? 1.5 : 0.8}
            />
            <text
              x={KIRI - 6}
              y={y(v) + 4}
              textAnchor="end"
              fontSize={10.5}
              fill="#5A6573"
              className="angka"
            >
              {v === 0 ? "0" : v === 1 ? "1" : desimal(v)}
            </text>
          </g>
        ))}
        {[0, 7, 14, 21, 28, 35, 42].map((t) => (
          <text
            key={t}
            x={x(t)}
            y={ATAS + h + 16}
            textAnchor="middle"
            fontSize={10.5}
            fill="#5A6573"
            className="angka"
          >
            {t}
          </text>
        ))}
        <text x={KIRI + w / 2} y={TINGGI - 6} textAnchor="middle" fontSize={11} fill="#5A6573">
          hari sejak analisis, tanpa intervensi
        </text>

        {data.map((d) => (
          <polyline
            key={d.id}
            fill="none"
            stroke={d.warna}
            strokeWidth={d.tebal ?? 2.5}
            strokeDasharray={d.putus ? "6 4" : undefined}
            strokeLinejoin="round"
            points={d.titik.map((p) => `${x(p.t)},${y(p.nilai)}`).join(" ")}
          />
        ))}
        {label.map((l) => (
          <text
            key={l.id}
            x={KIRI + w + 8}
            y={l.y + 4}
            fontSize={11.5}
            fontWeight={600}
            fill={l.warna}
          >
            {l.teks} {desimal(l.nilai)}
          </text>
        ))}

        {hover !== null && (
          <g pointerEvents="none">
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={ATAS}
              y2={ATAS + h}
              stroke="#1B365D"
              strokeWidth={1}
            />
            {data.map((d) => (
              <circle
                key={d.id}
                cx={x(hover)}
                cy={y(d.titik[hover].nilai)}
                r={4}
                fill="#fff"
                stroke={d.warna}
                strokeWidth={2}
              />
            ))}
          </g>
        )}
        <rect
          x={KIRI}
          y={ATAS}
          width={w}
          height={h}
          fill="transparent"
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        />
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 z-10 rounded-kartu border border-garis bg-putih px-3 py-2 text-xs"
          style={{ left: Math.min(x(hover) + 10, lebar - 150) }}
        >
          <p className="font-semibold text-navy">Hari ke-{hover}</p>
          {data.map((d) => (
            <p key={d.id} className="angka" style={{ color: d.warna }}>
              {d.label}: {desimal(d.titik[hover].nilai)}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
