import { useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useStore } from "../state/store";

const NAV = [
  { ke: "/", label: "Beranda", akhir: true },
  { ke: "/dasbor", label: "Dasbor" },
  { ke: "/simulator", label: "Simulator" },
  { ke: "/petani", label: "Petani" },
  { ke: "/metode", label: "Cara Kerja" },
];

export function Layout({ children }: { children: ReactNode }) {
  const { setDemo, perbesar, setPerbesar, demo } = useStore();
  const lokasi = useLocation();
  // Menu ponsel otomatis tertutup saat berpindah halaman.
  const [menuDi, setMenuDi] = useState<string | null>(null);
  const menu = menuDi === lokasi.pathname;

  const kelasNav = ({ isActive }: { isActive: boolean }) =>
    `block whitespace-nowrap rounded-kartu px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? "bg-tint text-navy" : "text-navy/80 hover:bg-tint hover:text-navy"
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-putih focus:px-3 focus:py-2"
      >
        Lewati ke konten
      </a>
      <header className="sticky top-0 z-40 border-b border-garis bg-putih">
        <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 lg:px-8">
          <NavLink
            to="/"
            className="mr-2 flex items-center gap-2 text-navy"
            aria-label="DROUGHTLINK, ke beranda"
          >
            <img src="/favicon.svg" alt="" width={28} height={28} />
            <span className="text-base font-bold tracking-tight sm:text-lg">DROUGHTLINK</span>
          </NavLink>
          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.ke}>
                  <NavLink to={n.ke} end={n.akhir} className={kelasNav}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPerbesar(!perbesar)}
              aria-pressed={perbesar}
              className="hidden rounded-kartu border border-garis px-3 py-2 text-sm font-medium text-navy hover:bg-tint sm:block"
              title="Perbesar ukuran huruf untuk proyektor"
            >
              {perbesar ? "Ukuran normal" : "Perbesar"}
            </button>
            <button
              type="button"
              onClick={() => setDemo(1)}
              disabled={demo !== null}
              className="whitespace-nowrap rounded-kartu bg-biru px-3 py-2 text-sm font-semibold text-putih hover:bg-navy disabled:opacity-60 sm:px-4"
            >
              Mode Demo
            </button>
            <button
              type="button"
              className="rounded-kartu border border-garis p-2 text-navy lg:hidden"
              aria-expanded={menu}
              aria-controls="menu-ponsel"
              aria-label={menu ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuDi(menu ? null : lokasi.pathname)}
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                {menu ? (
                  <path
                    d="M5 5l10 10M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 6h14M3 10h14M3 14h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
        {menu && (
          <nav
            id="menu-ponsel"
            aria-label="Navigasi utama"
            className="border-t border-garis px-4 py-2 lg:hidden"
          >
            <ul className="space-y-1">
              {NAV.map((n) => (
                <li key={n.ke}>
                  <NavLink to={n.ke} end={n.akhir} className={kelasNav}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setPerbesar(!perbesar)}
                  aria-pressed={perbesar}
                  className="block w-full rounded-kartu px-3 py-2 text-left text-sm font-medium text-navy/80 hover:bg-tint"
                >
                  {perbesar ? "Ukuran huruf normal" : "Perbesar huruf"}
                </button>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="isi" className={`flex-1 ${demo !== null ? "pb-48 sm:pb-36" : ""}`}>
        {children}
      </main>

      <footer className={`border-t border-garis bg-tint ${demo !== null ? "pb-48 sm:pb-36" : ""}`}>
        <div className="mx-auto max-w-[1440px] px-4 py-6 text-xs leading-relaxed text-redup lg:px-8">
          <p className="font-medium text-navy">
            Prototipe untuk demonstrasi konsep. Seluruh nilai bersifat ilustratif dan belum
            dikalibrasi.
          </p>
          <p className="mt-1">
            Prototipe untuk demonstrasi konsep esai DROUGHTLINK · Universitas Gadjah Mada · 2026.
            DROUGHTLINK adalah lapisan penentu prioritas dan pendukung keputusan; keputusan akhir
            tetap berada pada petugas dan petani.
          </p>
        </div>
      </footer>
    </div>
  );
}

export function Halaman({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-8 lg:py-8 ${className}`}>
      {children}
    </div>
  );
}
