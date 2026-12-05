import katex from "katex";
import "katex/dist/katex.min.css";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Halaman } from "../components/Layout";
import { MiniPeta } from "../components/MiniPeta";
import dompu from "../data/dompu.geojson";
import jabar from "../data/jabar.geojson";
import { ARTI_KELAS, DAFTAR_KELAS } from "../lib/droughtlink";
import { WARNA_KELAS } from "../lib/kelas";

type Fitur = GeoJSON.Feature<GeoJSON.Geometry, { NAME_2: string }>;

function Rumus({ tex, label }: { tex: string; label: string }) {
  const html = katex.renderToString(tex, { displayMode: true, throwOnError: false });
  return (
    <figure className="overflow-x-auto rounded-kartu bg-tint px-4 py-1" aria-label={label}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}

function Bagian({
  id,
  no,
  judul,
  children,
}: {
  id: string;
  no: number;
  judul: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-judul`}
      className="scroll-mt-24 border-t border-garis py-8"
    >
      <p className="text-sm font-semibold text-biru">{String(no).padStart(2, "0")}</p>
      <h2 id={`${id}-judul`} className="mt-1 text-2xl font-bold">
        {judul}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const ISI = [
  ["alur", "Trace–Time–Act"],
  ["lapisan", "Empat lapisan"],
  ["rumus", "Rumus"],
  ["kelas", "Kelas IPIK"],
  ["jwb", "Lead time vs JWB"],
  ["fase", "Fase kritis"],
  ["data", "Data terbuka"],
  ["wilayah", "Wilayah percontohan"],
  ["muda", "Peran generasi muda"],
];

export default function Metode() {
  return (
    <Halaman>
      <h1 className="text-[2rem] font-bold leading-tight lg:text-[2.5rem]">
        Cara kerja DROUGHTLINK
      </h1>
      <p className="mt-1 text-lg font-medium italic text-biru">
        Dari defisit hujan menjadi prioritas tindakan yang spesifik komoditas
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Daftar isi" className="hidden lg:block">
          <ol className="sticky top-24 space-y-1 text-sm">
            {ISI.map(([id, t], i) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-md px-2 py-1 text-navy hover:bg-tint">
                  <span className="angka mr-2 text-redup">{i + 1}</span>
                  {t}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-4xl">
          <Bagian id="alur" no={1} judul="Trace–Time–Act">
            <ol className="grid gap-3 md:grid-cols-3">
              {[
                [
                  "Trace",
                  "Lacak perambatan kekeringan",
                  "Memperkirakan waktu rambat (Tr): jumlah hari hingga kelembapan tanah melewati ambang tekanan bagi komoditas tertentu.",
                ],
                [
                  "Time",
                  "Hitung Jendela Waktu Bertindak",
                  "Mempertemukan Tr dengan fase kritis tanaman untuk menghitung tumpang tindih (O) dan JWB.",
                ],
                [
                  "Act",
                  "Tentukan prioritas tindakan (IPIK)",
                  "Menggabungkan lima komponen menjadi IPIK 0–1, kelas P1–P4, label keyakinan, dan rekomendasi dua tingkat.",
                ],
              ].map(([j, s, d], i) => (
                <li key={j} className="relative rounded-kartu border border-garis p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-biru">
                    Langkah {i + 1}
                  </p>
                  <p className="mt-1 text-xl font-bold text-navy">{j}</p>
                  <p className="font-medium">{s}</p>
                  <p className="mt-2 text-sm text-redup">{d}</p>
                  {i < 2 && (
                    <span
                      className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-xl text-biru md:block"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Bagian>

          <Bagian id="lapisan" no={2} judul="Empat lapisan">
            <ol className="space-y-2">
              {[
                [
                  "Lapisan 1",
                  "Pemicu iklim",
                  "SPI dan SPEI dari CHIRPS, ERA5-Land, serta prakiraan musim BMKG (mode skenario ENSO/IOD).",
                ],
                [
                  "Lapisan 2",
                  "Perambatan dan ketersediaan air",
                  "Waktu rambat diestimasi dengan XGBoost dari kelembapan tanah awal, tipologi akses air, dan intensitas anomali iklim; kontribusi faktor dijelaskan dengan SHAP.",
                ],
                [
                  "Lapisan 3",
                  "Respons spesifik komoditas",
                  "Fase tumbuh dari deret waktu Sentinel-1 (menembus awan) dan Sentinel-2, data historis MODIS, dan kalender tanam.",
                ],
                [
                  "Lapisan 4",
                  "Keputusan adaptif",
                  "IPIK berlabel keyakinan diterjemahkan menjadi rekomendasi bagi pemerintah dan petani.",
                ],
              ].map(([l, j, d]) => (
                <li
                  key={l}
                  className="grid gap-1 rounded-kartu bg-tint p-4 sm:grid-cols-[110px_1fr]"
                >
                  <p className="text-sm font-semibold text-biru">{l}</p>
                  <div>
                    <p className="font-semibold text-navy">{j}</p>
                    <p className="text-sm">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Bagian>

          <Bagian id="rumus" no={3} judul="Rumus">
            <div className="space-y-4">
              <div>
                <p className="font-medium">Tumpang tindih tekanan air dengan fase kritis</p>
                <Rumus
                  label="O sama dengan panjang irisan rentang tekanan air dan rentang fase kritis dibagi panjang fase kritis"
                  tex="O = \frac{\left|\,[T_r,\ T_r + D] \cap [T_{k1},\ T_{k2}]\,\right|}{T_{k2} - T_{k1}}"
                />
              </div>
              <div>
                <p className="font-medium">Jendela Waktu Bertindak</p>
                <Rumus
                  label="JWB sama dengan Tr dikurangi t0, hanya jika O lebih dari nol"
                  tex="\text{JWB} = T_r - t_0, \qquad \text{hanya jika } O > 0"
                />
              </div>
              <div>
                <p className="font-medium">Urgensi (horizon prakiraan 60 hari)</p>
                <Rumus
                  label="U sama dengan 1 dikurangi Tr dikurangi t0 per 60, dibatasi 0 sampai 1"
                  tex="U = 1 - \frac{T_r - t_0}{60}, \qquad 0 \le U \le 1"
                />
              </div>
              <div>
                <p className="font-medium">Indeks Prioritas Intervensi Kekeringan</p>
                <Rumus
                  label="IPIK sama dengan 0,20 H tambah 0,30 O tambah 0,20 A tambah 0,20 U tambah 0,10 L"
                  tex="\text{IPIK} = 0{,}20\,H + 0{,}30\,O + 0{,}20\,A + 0{,}20\,U + 0{,}10\,L"
                />
              </div>
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                {[
                  ["H", "intensitas bahaya iklim"],
                  ["O", "tumpang tindih tekanan air dengan fase kritis"],
                  ["A", "keterbatasan akses air"],
                  ["U", "urgensi, naik ketika JWB memendek"],
                  ["L", "luas tanam terancam"],
                  [
                    "t₀, D, Tk1, Tk2",
                    "waktu analisis, durasi tekanan air, awal dan akhir fase kritis",
                  ],
                ].map(([a, b]) => (
                  <div key={a} className="flex gap-2">
                    <dt className="w-28 shrink-0 font-semibold text-navy">{a}</dt>
                    <dd>{b}</dd>
                  </div>
                ))}
              </dl>
              <div className="rounded-kartu border border-garis p-4 text-sm">
                <p className="font-semibold text-navy">
                  Contoh: Kecamatan B (jagung, lahan kering)
                </p>
                <p className="mt-1">
                  Tekanan air hari ke-18 hingga ke-58, fase kritis hari ke-25 hingga ke-45. Irisan
                  20 hari, sehingga O = 20/20 = 1,00 dan JWB = 18 hari. IPIK = 0,12 + 0,30 + 0,18 +
                  0,14 + 0,06 = <strong>0,80 (P1 Kritis)</strong>.
                </p>
                <p className="mt-2 text-xs text-redup">
                  Bobot bersifat ilustratif dan perlu dikalibrasi melalui proses hierarki analitik
                  bersama pakar.{" "}
                  <Link to="/simulator" className="font-medium text-biru underline">
                    Coba di simulator
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Bagian>

          <Bagian id="kelas" no={4} judul="Kelas IPIK">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-garis text-redup">
                  <th scope="col" className="py-2 pr-3 font-medium">
                    Kelas
                  </th>
                  <th scope="col" className="py-2 pr-3 font-medium">
                    Rentang IPIK
                  </th>
                  <th scope="col" className="py-2 font-medium">
                    Arti
                  </th>
                </tr>
              </thead>
              <tbody>
                {DAFTAR_KELAS.map((k, i) => (
                  <tr key={k} className="border-b border-garis">
                    <td className="py-2.5 pr-3">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                        style={{ background: WARNA_KELAS[k].isi, color: WARNA_KELAS[k].teks }}
                      >
                        {k}
                      </span>
                    </td>
                    <td className="angka py-2.5 pr-3">
                      {["≥ 0,75", "0,50–0,74", "0,25–0,49", "< 0,25"][i]}
                    </td>
                    <td className="py-2.5">{ARTI_KELAS[k]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-redup">
              Kelas ditentukan dari IPIK yang sudah dibulatkan dua desimal (0,645 → 0,65 → P2
              Tinggi).
            </p>
          </Bagian>

          <Bagian id="jwb" no={5} judul="Perbedaan lead time dan JWB">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-kartu border border-garis p-4">
                <p className="font-semibold text-navy">Lead time</p>
                <p className="mt-1">Mengukur waktu hingga bahaya tiba.</p>
              </div>
              <div className="rounded-kartu border-2 border-langit p-4">
                <p className="font-semibold text-navy">Jendela Waktu Bertindak</p>
                <p className="mt-1">
                  Mengukur waktu hingga bahaya mengenai fase kritis tanaman tertentu.
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-redup">
              Dua wilayah dengan lead time sama bisa memiliki JWB berbeda, bahkan JWB tidak relevan
              bila fase kritis sudah lewat (Kecamatan A).
            </p>
          </Bagian>

          <Bagian id="fase" no={6} judul="Fase kritis tanaman">
            <ul className="grid gap-3 sm:grid-cols-3">
              {[
                ["Padi", "bunting hingga berbunga"],
                ["Jagung", "keluar malai hingga penyerbukan"],
                ["Kedelai", "pembentukan hingga pengisian polong"],
              ].map(([k, f]) => (
                <li key={k} className="rounded-kartu bg-tint p-4">
                  <p className="font-semibold text-navy">{k}</p>
                  <p className="text-sm">{f}</p>
                </li>
              ))}
            </ul>
          </Bagian>

          <Bagian id="data" no={7} judul="Data terbuka">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-garis text-redup">
                    <th scope="col" className="py-2 pr-3 font-medium">
                      Data
                    </th>
                    <th scope="col" className="py-2 pr-3 font-medium">
                      Variabel
                    </th>
                    <th scope="col" className="py-2 font-medium">
                      Fungsi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["CHIRPS", "Curah hujan (±5,5 km; harian)", "Lapisan 1: pemicu iklim"],
                    ["ERA5-Land", "Suhu, evapotranspirasi, kelembapan tanah", "Lapisan 1–2"],
                    [
                      "Sentinel-1",
                      "Hamburan balik radar (VV, VH)",
                      "Lapisan 3: pemantauan saat berawan",
                    ],
                    ["Sentinel-2", "NDVI, EVI, NDWI (10–20 m)", "Lapisan 3: kondisi vegetasi"],
                    ["MODIS", "NDVI, EVI, suhu permukaan", "Lapisan 3: acuan historis"],
                    ["SMAP", "Kelembapan tanah", "Lapisan 2: pembanding"],
                    ["Prakiraan BMKG", "Sifat musim, ENSO/IOD", "Lapisan 1: mode skenario"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-b border-garis">
                      <td className="py-2 pr-3 font-semibold text-navy">{a}</td>
                      <td className="py-2 pr-3">{b}</td>
                      <td className="py-2">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm">
              Seluruh data inti tersedia terbuka dan diolah di Google Earth Engine.
            </p>
            <p className="mt-1 text-xs text-redup">
              Prototipe web ini tidak memanggil data satelit sungguhan; seluruh angka di dalamnya
              ilustratif.
            </p>
          </Bagian>

          <Bagian id="wilayah" no={8} judul="Wilayah percontohan">
            <div className="grid gap-4 sm:grid-cols-2">
              <figure>
                <MiniPeta
                  fitur={(jabar as GeoJSON.FeatureCollection).features as Fitur[]}
                  sorot={["Karawang", "Subang", "Indramayu", "Purwakarta"]}
                  label="Wilayah 1: hilir DAS Citarum di Jawa Barat"
                />
                <figcaption className="mt-2 text-sm">
                  <strong className="text-navy">Wilayah 1 · Hilir DAS Citarum.</strong> Karawang,
                  Subang, Indramayu, dan Purwakarta; pola tanam padi–palawija dan gradien jarak
                  terhadap Waduk Jatiluhur.
                </figcaption>
              </figure>
              <figure>
                <MiniPeta
                  fitur={(dompu as GeoJSON.FeatureCollection).features as Fitur[]}
                  sorot={["Dompu"]}
                  label="Wilayah 2: Kabupaten Dompu, Nusa Tenggara Barat"
                />
                <figcaption className="mt-2 text-sm">
                  <strong className="text-navy">Wilayah 2 · Kabupaten Dompu.</strong> Sentra jagung
                  lahan kering untuk uji transfer model (Fase 6 peta jalan).
                </figcaption>
              </figure>
            </div>
            <p className="mt-2 text-xs text-redup">
              Batas administrasi: GADM versi lama, hanya untuk ilustrasi lokasi.
            </p>
          </Bagian>

          <Bagian id="muda" no={9} judul="Peran generasi muda">
            <ol className="grid gap-3 md:grid-cols-3">
              {[
                [
                  "Pengembang",
                  "Mahasiswa",
                  "Membangun, mengalibrasi, dan mempublikasikan model secara terbuka.",
                ],
                [
                  "Penerjemah",
                  "Penyuluh muda dan petani milenial",
                  "Menerjemahkan keluaran model menjadi pesan sederhana.",
                ],
                [
                  "Validator",
                  "Pemuda desa",
                  "Mengirim foto lahan, tanggal tanam, dan kondisi air untuk memperbaiki model setiap musim.",
                ],
              ].map(([p, s, d]) => (
                <li key={p} className="rounded-kartu border border-garis p-4">
                  <p className="text-lg font-bold text-navy">{p}</p>
                  <p className="text-sm font-medium text-biru">{s}</p>
                  <p className="mt-2 text-sm">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-kartu bg-tint p-4 text-sm">
              DROUGHTLINK diposisikan sebagai <strong>lapisan penentu prioritas</strong> dan{" "}
              <strong>pendukung keputusan</strong> yang melengkapi program pemerintah yang sudah
              berjalan. Keputusan akhir tetap berada pada petugas dan petani.
            </p>
          </Bagian>
        </div>
      </div>
    </Halaman>
  );
}
