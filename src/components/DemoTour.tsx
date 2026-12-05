import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { JUMLAH_LANGKAH_DEMO, useStore } from "../state/store";

interface Langkah {
  rute: string;
  target: string;
  judul: string;
  teks: string;
}

export const LANGKAH: Langkah[] = [
  {
    rute: "/dasbor",
    target: "peta",
    judul: "Defisit hujan sama",
    teks: "Ketiga kecamatan menghadapi defisit hujan yang sama (H = 0,60). Di peta kekeringan biasa, ketiganya tampak sama.",
  },
  {
    rute: "/dasbor",
    target: "kpi-jwb",
    judul: "DROUGHTLINK mengurutkan prioritas",
    teks: "Setelah fase tanaman dan waktu rambat dihitung, Kecamatan B menjadi prioritas tertinggi.",
  },
  {
    rute: "/kecamatan/B",
    target: "alasan",
    judul: "Mengapa Kecamatan B?",
    teks: "Tekanan air tiba pada hari ke-18, tepat sebelum jagung keluar malai. Tumpang tindihnya penuh (O = 1,00).",
  },
  {
    rute: "/simulator",
    target: "sim-hasil",
    judul: "El Niño kuat",
    teks: "Jika El Niño menguat, Kecamatan C naik dari P2 menjadi P1 dan jendela waktunya menyempit dari 30 menjadi 20 hari.",
  },
  {
    rute: "/petani?layar=pesan",
    target: "ponsel",
    judul: "Pesan sampai ke petani",
    teks: "Penyuluh muda menerjemahkan hasilnya menjadi pesan sederhana, dan pemuda desa mengirim laporan untuk memperbaiki model.",
  },
];

const JEDA_OTOMATIS = 8000;

interface Kotak {
  top: number;
  left: number;
  width: number;
  height: number;
}

function abaikanKeyboard(t: EventTarget | null): boolean {
  if (!(t instanceof HTMLElement)) return false;
  const tag = t.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable;
}

export function DemoTour() {
  const { demo, setDemo, putarOtomatis, setPutarOtomatis, pilihSkenario } = useStore();
  const navigate = useNavigate();
  const lokasi = useLocation();
  const [param, setParam] = useSearchParams();
  const [kotak, setKotak] = useState<Kotak | null>(null);
  const bilahRef = useRef<HTMLDivElement>(null);
  const penutupRef = useRef<HTMLButtonElement>(null);

  const aktif = demo !== null && demo >= 1 && demo <= JUMLAH_LANGKAH_DEMO;
  const langkah = aktif ? LANGKAH[demo - 1] : null;

  // ?demo=1 memulai demo dari URL mana pun (untuk kode QR); ?demo=2…5 langsung ke langkah tertentu.
  useEffect(() => {
    const n = Number(param.get("demo"));
    if (Number.isInteger(n) && n >= 1 && n <= JUMLAH_LANGKAH_DEMO) {
      const p = new URLSearchParams(param);
      p.delete("demo");
      setParam(p, { replace: true });
      setDemo(n);
    }
  }, [param, setParam, setDemo]);

  const maju = useCallback(() => {
    if (demo === null) return;
    setDemo(Math.min(JUMLAH_LANGKAH_DEMO + 1, demo + 1));
  }, [demo, setDemo]);
  const mundur = useCallback(() => {
    if (demo === null) return;
    setDemo(Math.max(1, Math.min(JUMLAH_LANGKAH_DEMO, demo - 1)));
  }, [demo, setDemo]);
  const keluar = useCallback(() => {
    setDemo(null);
    setPutarOtomatis(false);
  }, [setDemo, setPutarOtomatis]);

  // Pindah halaman sesuai langkah.
  useEffect(() => {
    if (!langkah) return;
    const kini = lokasi.pathname + lokasi.search;
    if (kini !== langkah.rute) navigate(langkah.rute);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo]);

  // Langkah 4: simulator berpindah dari kondisi dasar ke El Niño kuat.
  useEffect(() => {
    if (demo !== 4) return;
    pilihSkenario("dasar");
    const t = setTimeout(() => pilihSkenario("elnino"), 1500);
    return () => clearTimeout(t);
  }, [demo, pilihSkenario]);

  // Putar otomatis.
  useEffect(() => {
    if (!aktif || !putarOtomatis) return;
    const t = setTimeout(maju, JEDA_OTOMATIS);
    return () => clearTimeout(t);
  }, [aktif, putarOtomatis, maju, demo]);

  // Pintasan keyboard.
  useEffect(() => {
    if (demo === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (abaikanKeyboard(e.target)) return;
      if (e.key === "Escape") {
        e.preventDefault();
        keluar();
      } else if (!aktif) {
        return;
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        maju();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        mundur();
      } else if (e.key === " " && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        maju();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [demo, aktif, maju, mundur, keluar]);

  // Sorotan: cari elemen target, gulir ke tengah area terlihat, lacak posisinya.
  useEffect(() => {
    if (!langkah) return;
    let id = 0;
    let sudahGulir = false;
    let terakhir = "";
    const loop = () => {
      const el = document.querySelector<HTMLElement>(`[data-demo="${langkah.target}"]`);
      if (el) {
        const tinggiBilah = bilahRef.current?.offsetHeight ?? 140;
        const tinggiHeader = document.querySelector("header")?.getBoundingClientRect().height ?? 64;
        if (!sudahGulir) {
          sudahGulir = true;
          const r = el.getBoundingClientRect();
          const tersedia = window.innerHeight - tinggiHeader - tinggiBilah - 24;
          const atas =
            r.top + window.scrollY - tinggiHeader - 12 - Math.max(0, (tersedia - r.height) / 2);
          window.scrollTo({ top: Math.max(0, atas), behavior: "smooth" });
        }
        const r = el.getBoundingClientRect();
        const k = { top: r.top - 6, left: r.left - 6, width: r.width + 12, height: r.height + 12 };
        const kunci = `${Math.round(k.top)}|${Math.round(k.left)}|${Math.round(k.width)}|${Math.round(k.height)}`;
        if (kunci !== terakhir) {
          terakhir = kunci;
          setKotak(k);
        }
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      setKotak(null);
    };
  }, [langkah]);

  useEffect(() => {
    if (demo === JUMLAH_LANGKAH_DEMO + 1) penutupRef.current?.focus();
  }, [demo]);

  if (demo === null) return null;

  if (demo > JUMLAH_LANGKAH_DEMO) {
    return (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-hitam/60 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="penutup-judul"
      >
        <div className="muncul w-full max-w-2xl rounded-kartu bg-navy p-8 text-putih sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-langit">Demo selesai</p>
          <p id="penutup-judul" className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">
            DROUGHTLINK: bukan lagi di mana kekeringan terjadi, melainkan berapa lama waktu yang
            masih tersedia untuk bertindak.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              ref={penutupRef}
              type="button"
              onClick={() => setDemo(1)}
              className="rounded-kartu bg-putih px-5 py-3 font-semibold text-navy hover:bg-tint"
            >
              Ulangi demo
            </button>
            <button
              type="button"
              onClick={() => {
                keluar();
                navigate("/dasbor");
              }}
              className="rounded-kartu border border-putih px-5 py-3 font-semibold text-putih hover:bg-putih/10"
            >
              Jelajahi sendiri
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {kotak && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[45] rounded-[10px] border-[3px] border-langit transition-all duration-300 ease-out"
          style={{ ...kotak, boxShadow: "0 0 0 200vmax rgba(0,0,0,0.4)" }}
        />
      )}
      <div
        ref={bilahRef}
        role="region"
        aria-label="Mode Demo"
        className="fixed inset-x-0 bottom-0 z-50 bg-navy text-putih"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-6 lg:px-8 lg:py-4">
          <div className="min-w-0 flex-1" aria-live="polite">
            <div className="flex items-center gap-3">
              <span className="angka rounded-full bg-langit px-2.5 py-0.5 text-sm font-bold text-navy">
                {demo}/{JUMLAH_LANGKAH_DEMO}
              </span>
              <p className="text-base font-bold sm:text-lg">{langkah?.judul}</p>
            </div>
            <p className="mt-1 text-sm leading-snug text-putih/90 sm:text-base">{langkah?.teks}</p>
            <ol className="mt-2 flex gap-1.5" aria-label="Kemajuan demo">
              {LANGKAH.map((l, i) => (
                <li key={l.judul}>
                  <button
                    type="button"
                    onClick={() => setDemo(i + 1)}
                    aria-label={`Langkah ${i + 1}: ${l.judul}`}
                    aria-current={demo === i + 1 ? "step" : undefined}
                    className={`block h-1.5 w-8 rounded-full ${i + 1 <= demo ? "bg-langit" : "bg-putih/30"}`}
                  />
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="mr-1 flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={putarOtomatis}
                onChange={(e) => setPutarOtomatis(e.target.checked)}
                className="h-4 w-4 accent-langit"
              />
              Putar otomatis
            </label>
            <button
              type="button"
              onClick={mundur}
              disabled={demo === 1}
              className="flex-1 rounded-kartu border border-putih/60 px-4 py-2.5 text-sm font-semibold hover:bg-putih/10 disabled:opacity-40 sm:flex-none"
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              onClick={maju}
              className="flex-1 rounded-kartu bg-putih px-4 py-2.5 text-sm font-semibold text-navy hover:bg-tint sm:flex-none"
            >
              {demo === JUMLAH_LANGKAH_DEMO ? "Selesai" : "Berikutnya →"}
            </button>
            <button
              type="button"
              onClick={keluar}
              className="rounded-kartu px-3 py-2.5 text-sm font-semibold text-putih/90 underline-offset-2 hover:underline"
            >
              Keluar
            </button>
          </div>
        </div>
        <p className="hidden pb-2 text-center text-[11px] text-putih/60 lg:block">
          Pintasan: → atau spasi untuk maju, ← untuk mundur, Esc untuk keluar
        </p>
      </div>
    </>
  );
}
