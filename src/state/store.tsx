import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Input } from "../lib/droughtlink";
import { KPI, SKENARIO } from "../lib/data";

export const JUMLAH_LANGKAH_DEMO = 5;

interface Store {
  laporan: number;
  tambahLaporan: () => void;

  perbesar: boolean;
  setPerbesar: (b: boolean) => void;

  /** Langkah Mode Demo: null = tidak aktif; 1–5 = langkah; 6 = kartu penutup. */
  demo: number | null;
  setDemo: (n: number | null) => void;
  putarOtomatis: boolean;
  setPutarOtomatis: (b: boolean) => void;

  simInput: Input;
  simSkenario: string | null;
  setSimInput: (i: Input, skenarioId?: string | null) => void;
  pilihSkenario: (id: string) => void;
}

const Ctx = createContext<Store | null>(null);

/** Skenario awal simulator; /simulator?skenario=elnino membuka skenario tertentu. */
function skenarioAwal(): string {
  if (typeof window === "undefined") return "dasar";
  const id = new URLSearchParams(window.location.search).get("skenario");
  return SKENARIO.some((s) => s.id === id) ? (id as string) : "dasar";
}

const masukan = (id: string): Input => {
  const { H, A, L, Tr, D, Tk1, Tk2, keyakinan } = SKENARIO.find((s) => s.id === id) ?? SKENARIO[0];
  return { H, A, L, Tr, D, Tk1, Tk2, keyakinan };
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [laporan, setLaporan] = useState(KPI.laporanAwal);
  const [perbesar, setPerbesarState] = useState(false);
  const [demo, setDemo] = useState<number | null>(null);
  const [putarOtomatis, setPutarOtomatis] = useState(false);
  const [simInput, setSimInputState] = useState<Input>(() => masukan(skenarioAwal()));
  const [simSkenario, setSimSkenario] = useState<string | null>(skenarioAwal);

  const setPerbesar = useCallback((b: boolean) => {
    document.documentElement.classList.toggle("perbesar", b);
    setPerbesarState(b);
  }, []);

  const setSimInput = useCallback((i: Input, id: string | null = null) => {
    setSimInputState(i);
    setSimSkenario(id);
  }, []);

  const pilihSkenario = useCallback((id: string) => {
    if (!SKENARIO.some((x) => x.id === id)) return;
    setSimInputState(masukan(id));
    setSimSkenario(id);
  }, []);

  const tambahLaporan = useCallback(() => setLaporan((n) => n + 1), []);

  const nilai = useMemo(
    () => ({
      laporan,
      tambahLaporan,
      perbesar,
      setPerbesar,
      demo,
      setDemo,
      putarOtomatis,
      setPutarOtomatis,
      simInput,
      simSkenario,
      setSimInput,
      pilihSkenario,
    }),
    [
      laporan,
      tambahLaporan,
      perbesar,
      setPerbesar,
      demo,
      putarOtomatis,
      simInput,
      simSkenario,
      setSimInput,
      pilihSkenario,
    ],
  );

  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore harus dipakai di dalam StoreProvider");
  return s;
}
