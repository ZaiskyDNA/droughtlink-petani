# DROUGHTLINK · Jendela Waktu Bertindak (prototipe web)

Prototipe demo untuk esai **DROUGHTLINK: kecerdasan geospasial berbasis Jendela Waktu Bertindak**.
Situs statis tanpa backend: semua data ada di `src/data/` dan semua perhitungan berjalan di browser.

> Seluruh nilai bersifat ilustratif dan belum dikalibrasi. Kecamatan A, B, dan C adalah contoh, bukan kecamatan sungguhan.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan, http://localhost:5173
npm test         # 24 unit test Vitest untuk rumus (bagian 11.1 brief)
npm run build    # hasil statis di dist/
npm run preview  # pratinjau hasil build
npm run lint     # ESLint
```

Butuh Node.js 20 atau lebih baru.

## Halaman

| Rute                       | Isi                                                                            |
| -------------------------- | ------------------------------------------------------------------------------ |
| `/`                        | Beranda                                                                        |
| `/dasbor`                  | Dasbor Prioritas: KPI, peta IPIK, daftar prioritas, filter, ekspor CSV         |
| `/kecamatan/A`, `/B`, `/C` | Detail kecamatan: garis waktu JWB, rincian IPIK, aksi, rekomendasi, keyakinan  |
| `/simulator`               | Simulator skenario (Kecamatan C); `?skenario=elnino` membuka skenario tertentu |
| `/petani`                  | Tampilan petani di bingkai ponsel; `?layar=pesan` atau `?layar=laporan`        |
| `/metode`                  | Cara kerja: Trace–Time–Act, rumus (KaTeX), data                                |

**Mode Demo** bisa dipicu dari tombol di header, tombol di beranda, atau `?demo=1` di URL mana pun
(`?demo=2` … `?demo=5` langsung ke langkah tertentu). Pintasan: → atau spasi untuk maju, ← untuk mundur, Esc untuk keluar.
Tombol **Perbesar** di header menaikkan ukuran huruf untuk proyektor.

## Deploy ke Vercel

1. Masuk ke [vercel.com](https://vercel.com), pilih **Add New → Project**, lalu impor repositori ini.
2. Vercel mendeteksi Vite secara otomatis (build `npm run build`, output `dist`). Tidak perlu variabel lingkungan.
3. `vercel.json` sudah berisi rewrite SPA, jadi rute seperti `/dasbor` tetap terbuka saat dimuat ulang.

## Kode QR untuk slide

`qr-demo.png` sudah dibuat untuk `https://droughtlink-petani.vercel.app/?demo=1`.
Jika domain Vercel Anda berbeda, buat ulang:

```bash
npm run qr -- https://domain-anda.vercel.app
```

## Aset lain

- `docs/tangkapan-layar/`: tangkapan layar 1920×1080 untuk slide (Dasbor, Detail Kecamatan B, Simulator El Niño kuat).
- `public/og-image.png`: gambar pratinjau tautan (sumber: `scripts/og-image.html`).
- `CATATAN.md`: asumsi dan penyimpangan dari brief.

## Struktur

```
src/
├─ data/        kecamatan, skenario, IPIK kabupaten, faktor keyakinan, GeoJSON (GADM)
├─ lib/         droughtlink.ts (rumus), format.ts, csv.ts, hook animasi dan ukuran
├─ components/  JwbTimeline, IpikScale, IpikOverTime, ContributionBars, IpikMap, DemoTour, …
├─ pages/       Beranda, Dasbor, DetailKecamatan, Simulator, Petani, Metode
└─ state/       state global (laporan, Mode Demo, simulator, Perbesar)
```

Batas administrasi: GADM versi lama (melalui github.com/rifani/geojson-political-indonesia), hanya untuk ilustrasi lokasi.
