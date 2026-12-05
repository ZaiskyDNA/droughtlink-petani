import { desimal } from "../lib/format";
import { PITA_KELAS, WARNA_KELAS } from "../lib/kelas";
import { useLebar } from "../lib/useLebar";
import { useTween } from "../lib/useTween";

export interface PenandaSkala {
  nilai: number;
  label: string;
  /** penanda tipis sebagai pembanding */
  tipis?: boolean;
  sorot?: boolean;
}

const KIRI = 10;
const KANAN = 10;

function Penanda({ p, x }: { p: PenandaSkala; x: (n: number) => number }) {
  const { v } = useTween({ v: p.nilai }, 300);
  const px = x(v);
  if (p.tipis) {
    return (
      <g>
        <path d={`M${px} 56 l5 7 h-10 Z`} fill="#5A6573" />
        <text x={px} y={78} textAnchor="middle" fontSize={10.5} fill="#5A6573">
          {p.label} {desimal(p.nilai)}
        </text>
      </g>
    );
  }
  return (
    <g>
      <text x={px} y={10} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1B365D">
        {p.label} {desimal(v)}
      </text>
      <path
        d={`M${px - 7} 15 h14 l-7 9 Z`}
        fill={p.sorot ? "#60C1E5" : "#1B365D"}
        stroke={p.sorot ? "#1B365D" : "none"}
        strokeWidth={1}
      />
    </g>
  );
}

/** Batang 0–1 dengan empat pita kelas dan penanda segitiga. */
export function IpikScale({ penanda }: { penanda: PenandaSkala[] }) {
  const [ref, lebar] = useLebar<HTMLDivElement>(480);
  const x = (n: number) => KIRI + n * (lebar - KIRI - KANAN);
  const ringkas = penanda.map((p) => `${p.label} ${desimal(p.nilai)}`).join(", ");
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg
        width="100%"
        height={86}
        viewBox={`0 0 ${lebar} 86`}
        role="img"
        aria-label={`Skala IPIK 0 sampai 1: ${ringkas}`}
        className="block overflow-visible"
      >
        {PITA_KELAS.map((p) => (
          <g key={p.kelas}>
            <rect
              x={x(p.dari)}
              y={28}
              width={x(p.sampai) - x(p.dari)}
              height={26}
              fill={WARNA_KELAS[p.kelas].isi}
            />
            <text
              x={(x(p.dari) + x(p.sampai)) / 2}
              y={45}
              textAnchor="middle"
              fontSize={lebar < 420 ? 9.5 : 11}
              fontWeight={600}
              fill={WARNA_KELAS[p.kelas].teks}
            >
              {lebar < 420 ? p.kelas.split(" ")[0] : p.kelas}
            </text>
          </g>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <text
            key={t}
            x={x(t)}
            y={66}
            textAnchor="middle"
            fontSize={10.5}
            fill="#5A6573"
            className="angka"
          >
            {t === 0 ? "0" : t === 1 ? "1" : desimal(t)}
          </text>
        ))}
        {penanda.map((p) => (
          <Penanda key={p.label} p={p} x={x} />
        ))}
      </svg>
    </div>
  );
}
