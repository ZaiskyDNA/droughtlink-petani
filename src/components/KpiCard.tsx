import type { ReactNode } from "react";

export function KpiCard({
  judul,
  nilai,
  satuan,
  keterangan,
  sorot = false,
  demoId,
}: {
  judul: string;
  nilai: ReactNode;
  satuan: string;
  keterangan: ReactNode;
  sorot?: boolean;
  demoId?: string;
}) {
  return (
    <div
      data-demo={demoId}
      className={`rounded-kartu border bg-putih p-4 transition-colors ${
        sorot ? "border-langit ring-2 ring-langit" : "border-garis"
      }`}
    >
      <p className="text-sm font-medium text-redup">{judul}</p>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="angka text-[2.5rem] font-bold leading-none text-navy">{nilai}</span>
        <span className="text-sm font-medium text-navy">{satuan}</span>
      </p>
      <p className="mt-2 text-xs text-redup">{keterangan}</p>
    </div>
  );
}
