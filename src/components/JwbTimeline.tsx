import { tumpangTindih, jwb as hitungJwb } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { useLebar } from "../lib/useLebar";
import { useTween } from "../lib/useTween";

export interface JwbTimelineProps {
  Tr: number;
  D: number;
  Tk1: number;
  Tk2: number;
  t0?: number;
  komoditas?: string;
  faseKritisLabel?: string;
  domain?: [number, number];
  /** Picu animasi panah JWB (misalnya di Mode Demo) dengan mengganti nilainya. */
  animasiKey?: string | number;
}

const TINGGI = 200;
const KIRI = 14;
const KANAN = 14;
const Y = {
  hariIni: 12,
  jwbLabel: 30,
  panah: 38,
  bar1: 50,
  bar2: 100,
  barT: 26,
  labelBawah: 145,
  sumbu: 156,
  tick: 172,
  judul: 192,
};

export function JwbTimeline({
  Tr,
  D,
  Tk1,
  Tk2,
  t0 = 0,
  komoditas = "tanaman",
  faseKritisLabel,
  domain,
  animasiKey,
}: JwbTimelineProps) {
  const [ref, lebar] = useLebar<HTMLDivElement>();
  const O = tumpangTindih(Tr - t0, D, Tk1 - t0, Tk2 - t0);
  const J = hitungJwb(Tr, O, t0);
  // Domain otomatis (brief 7.1): min(−5, Tk1 − 5) sampai max(Tr + D, Tk2) + 5
  const d0 = domain ? domain[0] : Math.min(-5, Tk1 - 5);
  const d1 = domain ? domain[1] : Math.max(Tr + D, Tk2) + 5;

  const v = useTween({ Tr, D, Tk1, Tk2, d0, d1 });
  const x = (h: number) => KIRI + ((h - v.d0) / (v.d1 - v.d0)) * (lebar - KIRI - KANAN);

  const ticks: number[] = [];
  for (let t = Math.ceil(v.d0 / 10) * 10; t <= v.d1; t += 10) ticks.push(t);

  const ir0 = Math.max(v.Tr, v.Tk1);
  const ir1 = Math.min(v.Tr + v.D, v.Tk2);
  const adaIrisan = O > 0 && ir1 > ir0;
  const boxW = adaIrisan ? x(ir1) - x(ir0) : 0;
  const labelO = boxW > 170 ? `Tumpang tindih O = ${desimal(O)}` : `O = ${desimal(O)}`;

  // Label garis putus-putus di bawah, digeser agar tidak bertumpuk.
  const lbl = [
    { t: v.Tr, teks: `Tr ${Math.round(v.Tr)}` },
    { t: v.Tk1, teks: `Tk1 ${Math.round(v.Tk1)}` },
    { t: v.Tk2, teks: `Tk2 ${Math.round(v.Tk2)}` },
  ]
    .map((l) => ({ ...l, x: x(l.t), w: l.teks.length * 6.2 }))
    .sort((a, b) => a.x - b.x);
  for (let i = 1; i < lbl.length; i++) {
    const p = lbl[i - 1];
    const min = p.x + p.w / 2 + 6 + lbl[i].w / 2;
    if (lbl[i].x < min) lbl[i].x = min;
  }

  const x0 = x(t0);
  const xTr = x(v.Tr);
  const ringkas =
    J === null
      ? `Tekanan air hari ${Tr}–${Tr + D}, fase kritis hari ${Tk1}–${Tk2}. Tidak ada tumpang tindih; JWB tidak relevan.`
      : `Tekanan air hari ${Tr}–${Tr + D}, fase kritis hari ${Tk1}–${Tk2}. Tumpang tindih O = ${desimal(O)}, JWB = ${J} hari.`;

  const teksBar = (a: number, b: number) => {
    const w = x(b) - x(a);
    return w > 90 ? `hari ${Math.round(a)}–${Math.round(b)}` : "";
  };

  return (
    <figure className="w-full min-w-0">
      <ul className="mb-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-hitam">
        <li className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-5 rounded-sm bg-tekanan" aria-hidden="true" />
          Perkiraan tekanan air di lahan
        </li>
        <li className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-5 rounded-sm bg-navy" aria-hidden="true" />
          Fase kritis {komoditas.toLowerCase()}
          {faseKritisLabel ? ` (${faseKritisLabel})` : ""}
        </li>
        <li className="flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-5 rounded-sm border-[3px] border-langit"
            aria-hidden="true"
          />
          Tumpang tindih
        </li>
      </ul>
      <div ref={ref} className="w-full min-w-0">
        <svg
          width="100%"
          height={TINGGI}
          viewBox={`0 0 ${lebar} ${TINGGI}`}
          role="img"
          aria-label={ringkas}
          className="block overflow-visible"
        >
          {/* garis putus-putus Tr, Tk1, Tk2 */}
          {[v.Tr, v.Tk1, v.Tk2].map((t, i) => (
            <line
              key={i}
              x1={x(t)}
              x2={x(t)}
              y1={i === 0 ? Y.panah : Y.bar2 - 4}
              y2={Y.labelBawah - 12}
              stroke="#5A6573"
              strokeDasharray="3 3"
              strokeWidth={1}
            />
          ))}

          {/* batang tekanan air */}
          <rect
            x={xTr}
            y={Y.bar1}
            width={Math.max(0, x(v.Tr + v.D) - xTr)}
            height={Y.barT}
            rx={3}
            fill="#B9D3EA"
          />
          <text
            x={(xTr + x(v.Tr + v.D)) / 2}
            y={Y.bar1 + 17}
            textAnchor="middle"
            fontSize={11}
            fill="#1B365D"
            fontWeight={500}
          >
            {teksBar(v.Tr, v.Tr + v.D)}
          </text>

          {/* batang fase kritis */}
          <rect
            x={x(v.Tk1)}
            y={Y.bar2}
            width={Math.max(0, x(v.Tk2) - x(v.Tk1))}
            height={Y.barT}
            rx={3}
            fill="#1B365D"
          />
          <text
            x={(x(v.Tk1) + x(v.Tk2)) / 2}
            y={Y.bar2 + 17}
            textAnchor="middle"
            fontSize={11}
            fill="#FFFFFF"
            fontWeight={500}
          >
            {teksBar(v.Tk1, v.Tk2)}
          </text>

          {/* tumpang tindih */}
          {adaIrisan && (
            <g>
              <rect
                x={x(ir0)}
                y={Y.bar1 - 4}
                width={boxW}
                height={Y.bar2 + Y.barT + 4 - (Y.bar1 - 4)}
                rx={4}
                fill="rgba(96,193,229,0.12)"
                stroke="#60C1E5"
                strokeWidth={3}
              />
              <text
                x={x(ir0) + boxW / 2}
                y={(Y.bar1 + Y.barT + Y.bar2) / 2 + 4}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="#1B365D"
              >
                {labelO}
              </text>
            </g>
          )}

          {/* garis t0 */}
          <line x1={x0} x2={x0} y1={Y.hariIni + 4} y2={Y.sumbu} stroke="#000" strokeWidth={3} />
          <text x={x0 + 6} y={Y.hariIni + 2} fontSize={11} fontWeight={600} fill="#000">
            hari ini
          </text>

          {/* panah JWB */}
          {J !== null && xTr - x0 > 4 && (
            <g
              key={animasiKey}
              className={animasiKey !== undefined ? "panah-tumbuh" : undefined}
              style={{ transformOrigin: `${x0}px ${Y.panah}px` }}
            >
              <line
                x1={x0 + 2}
                x2={xTr - 2}
                y1={Y.panah}
                y2={Y.panah}
                stroke="#60C1E5"
                strokeWidth={3}
              />
              <path d={`M${x0 + 2} ${Y.panah} l8 -5 v10 Z`} fill="#60C1E5" />
              <path d={`M${xTr - 2} ${Y.panah} l-8 -5 v10 Z`} fill="#60C1E5" />
              <text
                x={Math.max(x0 + 40, (x0 + xTr) / 2)}
                y={Y.jwbLabel}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="#1B365D"
              >
                JWB = {J} hari
              </text>
            </g>
          )}

          {/* label garis putus-putus */}
          {lbl.map((l) => (
            <text
              key={l.teks.split(" ")[0]}
              x={l.x}
              y={Y.labelBawah}
              textAnchor="middle"
              fontSize={10.5}
              fill="#5A6573"
            >
              {l.teks}
            </text>
          ))}

          {/* sumbu */}
          <line
            x1={KIRI}
            x2={lebar - KANAN}
            y1={Y.sumbu}
            y2={Y.sumbu}
            stroke="#C9D6E2"
            strokeWidth={1.5}
          />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={Y.sumbu} y2={Y.sumbu + 5} stroke="#C9D6E2" />
              <text
                x={x(t)}
                y={Y.tick}
                textAnchor="middle"
                fontSize={11}
                fill="#5A6573"
                className="angka"
              >
                {t}
              </text>
            </g>
          ))}
          <text x={lebar / 2} y={Y.judul} textAnchor="middle" fontSize={11} fill="#5A6573">
            hari sejak analisis (t0 = 0)
          </text>
        </svg>
      </div>
      {J === null && (
        <figcaption className="mt-2 rounded-kartu bg-tint px-3 py-2 text-sm text-navy">
          Fase kritis sudah lewat atau tidak terkena tekanan air (JWB tidak relevan).
        </figcaption>
      )}
    </figure>
  );
}
