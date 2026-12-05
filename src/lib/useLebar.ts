import { useLayoutEffect, useRef, useState } from "react";

/** Mengukur lebar elemen agar SVG digambar pada ukuran piksel sebenarnya (teks tetap terbaca). */
export function useLebar<T extends HTMLElement>(awal = 640) {
  const ref = useRef<T>(null);
  const [lebar, setLebar] = useState(awal);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ukur = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0) setLebar(w);
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, lebar] as const;
}
