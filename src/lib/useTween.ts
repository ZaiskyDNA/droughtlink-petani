import { useEffect, useRef, useState } from "react";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Menganimasikan sekumpulan angka menuju nilai target (ease-out).
 * Dipakai untuk transisi garis waktu, skala, dan angka besar (≤ 300 ms).
 */
export function useTween<T extends Record<string, number>>(target: T, durasi = 300): T {
  const [nilai, setNilai] = useState<T>(target);
  const dari = useRef<T>(target);
  const kini = useRef<T>(target);
  const kunci = JSON.stringify(target);

  useEffect(() => {
    const tujuan = JSON.parse(kunci) as T;
    const dur = reducedMotion() ? 0 : durasi;
    dari.current = kini.current;
    const mulai = performance.now();
    let id = 0;
    const langkah = (now: number) => {
      const p = dur <= 0 ? 1 : Math.min(1, (now - mulai) / dur);
      const e = easeOut(p);
      const baru = {} as Record<string, number>;
      for (const k of Object.keys(tujuan)) {
        const a = dari.current[k] ?? tujuan[k];
        baru[k] = a + (tujuan[k] - a) * e;
      }
      kini.current = baru as T;
      setNilai(baru as T);
      if (p < 1) id = requestAnimationFrame(langkah);
    };
    // Tab di latar belakang tidak menjalankan requestAnimationFrame: langsung ke nilai akhir.
    if (document.hidden) {
      const t = setTimeout(() => langkah(mulai + dur + 1), 0);
      return () => clearTimeout(t);
    }
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, [kunci, durasi]);

  return nilai;
}
