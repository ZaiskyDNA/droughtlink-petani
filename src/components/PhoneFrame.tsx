import type { ReactNode } from "react";

/** Bingkai ponsel di layar lebar; di ponsel asli tampil penuh tanpa bingkai. */
export function PhoneFrame({ children, demoId }: { children: ReactNode; demoId?: string }) {
  return (
    <div
      data-demo={demoId}
      className="mx-auto w-full sm:w-[380px] sm:rounded-[44px] sm:border-[12px] sm:border-[#15202E] sm:bg-[#15202E]"
    >
      <div className="relative flex flex-col overflow-hidden border border-garis bg-putih sm:h-[740px] sm:rounded-[32px] sm:border-0">
        <div
          className="hidden items-center justify-between bg-navy px-6 pb-1 pt-2 text-[11px] font-medium text-putih sm:flex"
          aria-hidden="true"
        >
          <span className="angka">07.15</span>
          <span className="h-4 w-20 rounded-full bg-[#15202E]" />
          <span>4G</span>
        </div>
        {children}
      </div>
    </div>
  );
}
