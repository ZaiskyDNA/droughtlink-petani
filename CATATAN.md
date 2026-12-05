# Catatan keputusan dan asumsi

Angka, bobot, ambang kelas, dan rumus tidak diubah dari brief, esai, dan `kalkulator_jwb_ipik.py`.
Semua uji di bagian 11.1 brief ada di `src/lib/droughtlink.test.ts` dan lolos (24 uji).

## Penyimpangan teknis dari saran brief

- **Peta memakai SVG + `d3-geo`, bukan Leaflet.** Brief meminta peta tanpa tile; Leaflet tanpa tile praktis hanya
  menggambar poligon, sedangkan SVG lebih ringan, tidak butuh CSS tambahan, dan memudahkan animasi warna di Mode Demo.
  Zoom/geser peta tidak disediakan karena tidak dibutuhkan untuk demo.
- **Grafik IPIK terhadap waktu dibuat dengan SVG sendiri**, bukan Recharts, agar konsisten dengan komponen lain dan
  bundel tetap kecil.
- **Font Poppins di-host sendiri** (`@fontsource/poppins`), sehingga situs tidak membuat permintaan jaringan ke luar sama sekali.
- **State memakai React Context**, tanpa Zustand.
- **GeoJSON tidak perlu disederhanakan dengan mapshaper**: hasil penyaringan Jawa Barat dari `kab.json` sudah 100 KB,
  dan setelah koordinat dibulatkan 4 desimal menjadi 74 KB (Dompu 6 KB), jauh di bawah batas 300 KB.
- Halaman sementara `/dev` dipakai selama pengembangan lalu dihapus.

## Tafsiran dan tambahan

- **Rekomendasi dua tingkat P4.** Tabel L7b di esai memakai baris "Pra-tanam" alih-alih P4; mengikuti brief, P4 memakai "Pantau rutin".
- **Status faktor keyakinan per kecamatan** (Tabel L5b hanya memberi kriteria tinggi/rendah) adalah asumsi ilustratif di
  `src/data/keyakinan.json`. Kecamatan B diberi keyakinan sedang karena peta jagung lahan kering belum rinci, sejalan
  dengan risiko "peta jagung dan kedelai belum tersedia secara rinci" pada Lampiran 12.
- **Rincian kontribusi** dihitung dari O dan U yang belum dibulatkan, sehingga Kecamatan C menampilkan O 0,225 dan total 0,645
  (dibulatkan 0,65), sesuai Lampiran 5.
- **Urutan daftar prioritas** memakai IPIK mentah (tanpa pembulatan) agar urutan stabil bila ada nilai yang sama setelah dibulatkan.
- **Grafik IPIK terhadap waktu di simulator** menambahkan garis putus-putus "Simulasi" bila kondisi berbeda dari kondisi dasar,
  agar terlihat pengaruh skenario terhadap perkembangan IPIK.
- **Mode Demo langkah 1** juga menetralkan warna poligon kabupaten (bukan hanya penanda), agar pesan "di peta kekeringan
  biasa ketiganya tampak sama" konsisten. KPI kritis dan JWB terpendek tampil "?" pada langkah ini.
- **`?demo=2` … `?demo=5`** ditambahkan untuk melompat ke langkah tertentu; `?demo=1` tetap sesuai brief.
- **`/simulator?skenario=<id>`** (dasar, normal, elnino, pompa, awan) dan **`/petani?layar=<pesan|laporan>`** ditambahkan
  agar layar tertentu bisa dibuka langsung, misalnya untuk tangkapan layar.
- **Pilihan wilayah Dompu** ditampilkan nonaktif dengan teks "uji transfer, Fase 6"; `dompu.geojson` dipakai pada peta
  wilayah percontohan di halaman Cara Kerja.
- **CSV** memakai pemisah titik koma dan desimal koma agar langsung terbaca di Excel berbahasa Indonesia.
- **Formulir laporan** tidak mengirim apa pun; foto hanya dipratinjau di browser. Setiap pengiriman menambah satu laporan di
  dasbor selama sesi berjalan (hilang saat halaman dimuat ulang).
- **Persona penyuluh** ditulis generik ("Penyuluh muda Desa Sukamaju"); Desa Sukamaju dan Kecamatan B tetap ilustratif.

## Perbaikan yang ditemukan saat pengujian

- Di Chrome terbaru `window.scrollTo()` mengembalikan Promise. Efek yang menuliskannya sebagai ekspresi
  (`useEffect(() => window.scrollTo(0, 0))`) membuat React menganggap Promise itu sebagai fungsi cleanup dan aplikasi crash
  saat berpindah halaman. Efek ditulis ulang dengan badan blok.

## Belum dikerjakan / perlu dicek pengguna

- **Lighthouse** belum dijalankan di lingkungan pengembangan. Jalankan dari Chrome DevTools pada URL Vercel
  (target: Performance ≥ 90, Accessibility ≥ 90). Bundel awal ±92 KB gzip; halaman lain dimuat terpisah.
- **Kode QR** dibuat untuk `droughtlink-petani.vercel.app`. Buat ulang dengan `npm run qr -- <url>` bila domain berbeda.
- Uji fungsional sudah dicek manual di Chrome (urutan B → C → A, filter Jagung, angka setiap skenario, Tr = 70, Mode Demo
  dengan tombol dan keyboard, `?demo=1`, laporan 37 → 38, lebar 375/768/1280/1920 px tanpa geser horizontal).
