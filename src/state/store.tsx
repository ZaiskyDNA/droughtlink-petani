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

const dasar = (): Input => {
  const { H, A, L, Tr, D, Tk1, Tk2, keyakinan } = SKENARIO[0];
  return { H, A, L, Tr, D, Tk1, Tk2, keyakinan };
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [laporan, setLaporan] = useState(KPI.laporanAwal);
  const [perbesar, setPerbesarState] = useState(false);
  const [demo, setDemo] = useState<number | null>(null);
  const [putarOtomatis, setPutarOtomatis] = useState(false);
  const [simInput, setSimInputState] = useState<Input>(dasar);
  const [simSkenario, setSimSkenario] = useState<string | null>("dasar");

  const setPerbesar = useCallback((b: boolean) => {
    document.documentElement.classList.toggle("perbesar", b);
    setPerbesarState(b);
  }, []);

  const setSimInput = useCallback((i: Input, id: string | null = null) => {
    setSimInputState(i);
    setSimSkenario(id);
  }, []);

  const pilihSkenario = useCallback((id: string) => {
    const s = SKENARIO.find((x) => x.id === id);
    if (!s) return;
    const { H, A, L, Tr, D, Tk1, Tk2, keyakinan } = s;
    setSimInputState({ H, A, L, Tr, D, Tk1, Tk2, keyakinan });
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
    [laporan, tambahLaporan, perbesar, setPerbesar, demo, putarOtomatis, simInput, simSkenario, setSimInput, pilihSkenario],
  );

  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore harus dipakai di dalam StoreProvider");
  return s;
}
