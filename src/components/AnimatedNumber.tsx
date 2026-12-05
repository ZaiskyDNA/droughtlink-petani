import { useTween } from "../lib/useTween";
import { desimal } from "../lib/format";

/** Angka yang beranimasi singkat (±300 ms) saat berubah. */
export function AnimatedNumber({
  nilai,
  format = desimal,
}: {
  nilai: number;
  format?: (x: number) => string;
}) {
  const { v } = useTween({ v: nilai });
  return <span className="angka">{format(v)}</span>;
}
