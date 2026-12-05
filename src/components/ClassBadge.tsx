import type { Kelas, Keyakinan } from "../lib/droughtlink";
import { WARNA_KELAS } from "../lib/kelas";

export function ClassBadge({ kelas, besar = false }: { kelas: Kelas; besar?: boolean }) {
  const w = WARNA_KELAS[kelas];
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full font-semibold ${
        besar ? "px-3 py-1 text-sm" : "px-2.5 py-0.5 text-xs"
      }`}
      style={{ background: w.isi, color: w.teks }}
    >
      {kelas.startsWith("P1") && <IkonPeringatan />}
      {kelas}
    </span>
  );
}

export function KeyakinanBadge({ keyakinan }: { keyakinan: Keyakinan }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-garis bg-putih px-2.5 py-0.5 text-xs font-medium text-navy">
      Keyakinan {keyakinan.toLowerCase()}
    </span>
  );
}

export function IkonPeringatan({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        d="M8 1.5 15 14H1L8 1.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8 6v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="12" r="0.9" fill="currentColor" />
    </svg>
  );
}
