import { useEffect, useRef, useState } from "react";

/** Mengukur lebar elemen agar SVG digambar pada ukuran piksel sebenarnya (teks tetap terbaca). */
export function useLebar<T extends HTMLElement>(awal = 640) {
  const ref = useRef<T>(null);
  const [lebar, setLebar] = useState(awal);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((e) => {
      const w = Math.round(e[0].contentRect.width);
      if (w > 0) setLebar(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, lebar] as const;
}
