/** Label kecil wajib pada setiap layar yang menampilkan angka model. */
export function Ilustratif({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded border border-dashed border-redup/60 px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-redup ${className}`}
    >
      Nilai ilustratif
    </span>
  );
}
