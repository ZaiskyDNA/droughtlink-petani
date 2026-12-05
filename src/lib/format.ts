const fmt2 = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt3 = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 0, maximumFractionDigits: 3 });
const fmtInt = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

/** 0.8 → "0,80" */
export function desimal(x: number): string {
  return fmt2.format(x);
}

/** 0.225 → "0,225", 0.12 → "0,12" (maks. 3 desimal, untuk rincian kontribusi) */
export function desimalBebas(x: number): string {
  return fmt3.format(x);
}

/** 1240 → "1.240" */
export function ribuan(x: number): string {
  return fmtInt.format(x);
}

/** JWB null → "–" */
export function teksJwb(j: number | null): string {
  return j === null ? "–" : `${j} hari`;
}
