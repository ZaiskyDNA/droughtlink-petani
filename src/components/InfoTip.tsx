import { useId, useState } from "react";

/** Tooltip yang bisa dibuka dengan hover, fokus keyboard, atau ketukan. */
export function InfoTip({ teks, label }: { teks: string; label: string }) {
  const [buka, setBuka] = useState(false);
  const id = useId();
  return (
    <span className="relative inline-flex align-middle">
      <button
        type="button"
        aria-label={`Penjelasan ${label}`}
        aria-describedby={buka ? id : undefined}
        className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-redup text-[10px] font-semibold leading-none text-redup hover:border-biru hover:text-biru"
        onMouseEnter={() => setBuka(true)}
        onMouseLeave={() => setBuka(false)}
        onFocus={() => setBuka(true)}
        onBlur={() => setBuka(false)}
        onClick={() => setBuka((b) => !b)}
      >
        ?
      </button>
      {buka && (
        <span
          role="tooltip"
          id={id}
          className="absolute left-1/2 top-6 z-30 w-64 -translate-x-1/2 rounded-kartu border border-garis bg-putih p-3 text-left text-xs font-normal normal-case leading-relaxed tracking-normal text-hitam"
        >
          {teks}
        </span>
      )}
    </span>
  );
}
