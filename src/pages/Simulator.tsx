import { useId } from "react";
import { AnimatedNumber } from "../components/AnimatedNumber";
import { ClassBadge } from "../components/ClassBadge";
import { Ilustratif } from "../components/Ilustratif";
import { InfoTip } from "../components/InfoTip";
import { IpikOverTime, type SeriIpik } from "../components/IpikOverTime";
import { IpikScale } from "../components/IpikScale";
import { JwbTimeline } from "../components/JwbTimeline";
import { Halaman } from "../components/Layout";
import { KECAMATAN, SKENARIO } from "../lib/data";
import { AKSI, DAFTAR_KEYAKINAN, hitung, type Input, type Keyakinan } from "../lib/droughtlink";
import { desimal } from "../lib/format";
import { TEKS } from "../lib/kelas";
import { useStore } from "../state/store";

const sama = (a: Input, b: Input) =>
  a.H === b.H &&
  a.A === b.A &&
  a.L === b.L &&
  a.Tr === b.Tr &&
  a.D === b.D &&
  a.Tk1 === b.Tk1 &&
  a.Tk2 === b.Tk2 &&
  a.keyakinan === b.keyakinan;

function Slider({
  label,
  tip,
  nilai,
  min,
  max,
  step,
  satuan,
  onUbah,
}: {
  label: string;
  tip?: string;
  nilai: number;
  min: number;
  max: number;
  step: number;
  satuan?: string;
  onUbah: (v: number) => void;
}) {
  const id = useId();
  const tampil = step < 1 ? desimal(nilai) : `${nilai}${satuan ? ` ${satuan}` : ""}`;
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <label htmlFor={id} className="flex items-center font-medium text-navy">
          {label}
          {tip && <InfoTip label={label} teks={tip} />}
        </label>
        <output htmlFor={id} className="angka font-semibold">
          {tampil}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={nilai}
        onChange={(e) => onUbah(Number(e.target.value))}
        className="mt-1 w-full accent-biru"
      />
    </div>
  );
}

export default function Simulator() {
  const { simInput: k, setSimInput, pilihSkenario } = useStore();
  const r = hitung(k);
  const aksi = AKSI[r.kelas][k.keyakinan];
  const dasar = SKENARIO[0];
  const aktif = SKENARIO.find((s) => sama(s, k))?.id ?? null;

  const ubah = (patch: Partial<Input>) => {
    const baru = { ...k, ...patch };
    if (baru.Tk2 <= baru.Tk1) baru.Tk2 = Math.min(120, baru.Tk1 + 1);
    setSimInput(baru, null);
  };

  const seri: SeriIpik[] = [
    { id: "A", label: "Kec. A", input: KECAMATAN.A, warna: "#5A6573" },
    { id: "B", label: "Kec. B", input: KECAMATAN.B, warna: "#1B365D", tebal: 3 },
    { id: "C", label: "Kec. C", input: KECAMATAN.C, warna: "#005A9C" },
  ];
  if (!sama(k, dasar))
    seri.push({ id: "S", label: "Simulasi", input: k, warna: "#000000", tebal: 2, putus: true });

  return (
    <Halaman>
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-[2rem] font-bold leading-tight lg:text-[2.25rem]">
          Simulator skenario
        </h1>
        <Ilustratif />
      </div>
      <p className="mt-1 text-lg font-medium italic text-biru">
        Basis: Kecamatan C · padi sawah tadah hujan · vegetatif akhir
      </p>
      <p className="mt-2 max-w-3xl text-sm text-redup">
        Ubah kondisi dan lihat bagaimana IPIK, kelas prioritas, dan Jendela Waktu Bertindak
        merespons. Hasil diperbarui langsung.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* panel input */}
        <section
          aria-labelledby="judul-input"
          className="min-w-0 rounded-kartu border border-garis p-4 lg:col-span-2"
        >
          <h2 id="judul-input" className="text-lg font-semibold">
            Skenario cepat
          </h2>
          <div
            className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
            role="group"
            aria-label="Skenario cepat"
          >
            {SKENARIO.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={aktif === s.id}
                onClick={() => pilihSkenario(s.id)}
                className={`rounded-kartu border px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  aktif === s.id
                    ? "border-biru bg-biru text-putih"
                    : "border-garis text-navy hover:bg-tint"
                }`}
              >
                {s.nama}
              </button>
            ))}
          </div>

          <h2 className="mt-6 text-lg font-semibold">Atur manual</h2>
          <div className="mt-3 space-y-4">
            <Slider
              label="H · bahaya iklim"
              tip={TEKS.H}
              nilai={k.H}
              min={0}
              max={1}
              step={0.05}
              onUbah={(v) => ubah({ H: v })}
            />
            <Slider
              label="A · keterbatasan akses air"
              tip={TEKS.A}
              nilai={k.A}
              min={0}
              max={1}
              step={0.05}
              onUbah={(v) => ubah({ A: v })}
            />
            <Slider
              label="L · luas tanam terancam"
              tip={TEKS.L}
              nilai={k.L}
              min={0}
              max={1}
              step={0.05}
              onUbah={(v) => ubah({ L: v })}
            />
            <Slider
              label="Tr · waktu rambat"
              tip="Perkiraan jumlah hari hingga kelembapan tanah melewati ambang tekanan bagi komoditas."
              nilai={k.Tr}
              min={0}
              max={90}
              step={1}
              satuan="hari"
              onUbah={(v) => ubah({ Tr: v })}
            />
            <Slider
              label="D · durasi tekanan air"
              nilai={k.D}
              min={5}
              max={90}
              step={1}
              satuan="hari"
              onUbah={(v) => ubah({ D: v })}
            />
            <Slider
              label="Tk1 · awal fase kritis"
              tip="Hari relatif terhadap analisis; nilai negatif berarti sudah lewat."
              nilai={k.Tk1}
              min={-30}
              max={90}
              step={1}
              satuan="hari"
              onUbah={(v) => ubah({ Tk1: v })}
            />
            <Slider
              label="Tk2 · akhir fase kritis"
              nilai={k.Tk2}
              min={k.Tk1 + 1}
              max={120}
              step={1}
              satuan="hari"
              onUbah={(v) => ubah({ Tk2: v })}
            />
            <label className="block text-sm font-medium text-navy">
              <span className="flex items-center">
                Keyakinan <InfoTip label="keyakinan" teks={TEKS.keyakinan} />
              </span>
              <select
                value={k.keyakinan}
                onChange={(e) => ubah({ keyakinan: e.target.value as Keyakinan })}
                className="mt-1 w-full rounded-kartu border border-garis bg-putih px-2 py-2 text-sm text-hitam"
              >
                {DAFTAR_KEYAKINAN.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="button"
            onClick={() => pilihSkenario("dasar")}
            className="mt-5 w-full rounded-kartu border border-biru px-3 py-2.5 text-sm font-semibold text-biru hover:bg-tint"
          >
            Kembalikan ke kondisi dasar
          </button>
        </section>

        {/* hasil */}
        <div className="min-w-0 space-y-6 lg:col-span-3">
          <section
            data-demo="sim-hasil"
            aria-labelledby="judul-hasil"
            aria-live="polite"
            className="rounded-kartu border border-garis p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="judul-hasil" className="text-lg font-semibold">
                Hasil{" "}
                {aktif
                  ? `· ${SKENARIO.find((s) => s.id === aktif)?.nama}`
                  : "· kondisi buatan sendiri"}
              </h2>
              <Ilustratif />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div className="rounded-kartu bg-tint p-3">
                <dt className="text-xs font-medium text-redup">O</dt>
                <dd className="text-2xl font-bold text-navy">
                  <AnimatedNumber nilai={r.O} />
                </dd>
              </div>
              <div className="rounded-kartu bg-tint p-3">
                <dt className="flex items-center text-xs font-medium text-redup">
                  JWB <InfoTip label="JWB" teks={TEKS.jwb} />
                </dt>
                <dd className="text-2xl font-bold text-navy">
                  {r.JWB === null ? (
                    <span title="tidak relevan">
                      –<span className="block text-xs font-normal text-redup">tidak relevan</span>
                    </span>
                  ) : (
                    <>
                      <AnimatedNumber nilai={r.JWB} format={(x) => String(Math.round(x))} />
                      <span className="ml-1 text-sm font-medium">hari</span>
                    </>
                  )}
                </dd>
              </div>
              <div className="rounded-kartu bg-tint p-3">
                <dt className="text-xs font-medium text-redup">U</dt>
                <dd className="text-2xl font-bold text-navy">
                  <AnimatedNumber nilai={r.U} />
                </dd>
              </div>
              <div className="rounded-kartu bg-tint p-3">
                <dt className="flex items-center text-xs font-medium text-redup">
                  IPIK <InfoTip label="IPIK" teks={TEKS.ipik} />
                </dt>
                <dd className="text-2xl font-bold text-navy">
                  <AnimatedNumber nilai={r.IPIK} />
                </dd>
              </div>
              <div className="col-span-2 rounded-kartu bg-tint p-3 sm:col-span-1">
                <dt className="text-xs font-medium text-redup">Kelas</dt>
                <dd className="mt-1.5">
                  <ClassBadge kelas={r.kelas} />
                </dd>
              </div>
            </dl>
            <div className="mt-5">
              <IpikScale
                penanda={[
                  { nilai: hitung(dasar).IPIK, label: "kondisi dasar", tipis: true },
                  { nilai: r.IPIK, label: "Saat ini", sorot: true },
                ]}
              />
            </div>
            <p className="mt-3 rounded-kartu bg-navy px-4 py-3 text-lg font-bold text-putih">
              Aksi: {aksi}
              <span className="block text-xs font-normal text-putih/80">
                {r.kelas} dengan keyakinan {k.keyakinan.toLowerCase()}
              </span>
            </p>
          </section>

          <section
            aria-labelledby="judul-garis-sim"
            className="rounded-kartu border border-garis p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 id="judul-garis-sim" className="text-lg font-semibold">
                Garis waktu JWB
              </h2>
              <Ilustratif />
            </div>
            <JwbTimeline
              Tr={k.Tr}
              D={k.D}
              Tk1={k.Tk1}
              Tk2={k.Tk2}
              komoditas="padi"
              faseKritisLabel="bunting hingga berbunga"
            />
          </section>

          <section aria-labelledby="judul-waktu" className="rounded-kartu border border-garis p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 id="judul-waktu" className="text-lg font-semibold">
                IPIK terhadap waktu tanpa intervensi
              </h2>
              <Ilustratif />
            </div>
            <IpikOverTime seri={seri} />
            <p className="mt-2 text-xs text-redup">
              Peningkatan pada Kecamatan A mencerminkan risiko bagi rencana tanam musim berikutnya,
              bukan bagi tanaman yang telah melewati fase kritis. Tanpa intervensi, tekanan iklim
              diasumsikan memburuk 0,004 per hari.
            </p>
          </section>
        </div>
      </div>
    </Halaman>
  );
}
