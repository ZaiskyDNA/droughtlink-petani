import { BOBOT, kontribusi, type Input, type Komponen } from "../lib/droughtlink";
import { desimal, desimalBebas } from "../lib/format";
import { TEKS } from "../lib/kelas";
import { InfoTip } from "./InfoTip";

const URUT: Komponen[] = ["H", "O", "A", "U", "L"];
const SKALA = 0.3; // kontribusi maksimum = bobot O

/** Batang horizontal kontribusi tiap komponen IPIK (bobot × nilai). */
export function ContributionBars({ input }: { input: Input }) {
  const c = kontribusi(input);
  return (
    <div>
      <ul className="space-y-2.5">
        {URUT.map((k) => {
          const nilai = c[k];
          const lebar = Math.max(0, Math.min(1, nilai / SKALA)) * 100;
          const bobotLebar = (BOBOT[k] / SKALA) * 100;
          return (
            <li key={k} className="grid grid-cols-[2.25rem_1fr_3.25rem] items-center gap-2 text-sm">
              <span className="flex items-center font-semibold text-navy">
                {k}
                <InfoTip label={k} teks={`${TEKS[k]}. Bobot ${desimal(BOBOT[k])}.`} />
              </span>
              <span className="relative h-5 rounded-sm bg-tint" aria-hidden="true">
                <span
                  className="absolute inset-y-0 left-0 rounded-sm border-r border-dashed border-garis"
                  style={{ width: `${bobotLebar}%` }}
                />
                <span
                  className={`absolute inset-y-0 left-0 rounded-sm transition-[width] duration-300 ease-out ${
                    k === "O" ? "bg-langit" : "bg-biru"
                  }`}
                  style={{ width: `${lebar}%` }}
                />
              </span>
              <span className="angka text-right font-semibold">{desimalBebas(nilai)}</span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex items-baseline justify-between border-t border-garis pt-2 text-sm">
        <span className="text-redup">
          Jumlah (IPIK){" "}
          {Math.abs(c.total - Math.round(c.total * 100) / 100) > 1e-9 && (
            <span className="text-xs">
              dibulatkan {desimal(Math.round((c.total + 1e-9) * 100) / 100)}
            </span>
          )}
        </span>
        <span className="angka text-lg font-bold text-navy">{desimalBebas(c.total)}</span>
      </div>
      <p className="mt-1 text-xs text-redup">
        Batang = bobot × nilai komponen. Garis putus-putus menandai bobot maksimum tiap komponen. O
        (tumpang tindih) berbobot terbesar, 0,30.
      </p>
    </div>
  );
}
