import { ContributionBars } from "../components/ContributionBars";
import { IpikOverTime } from "../components/IpikOverTime";
import { IpikScale } from "../components/IpikScale";
import { JwbTimeline } from "../components/JwbTimeline";
import { Halaman } from "../components/Layout";
import { DAFTAR_KECAMATAN, KECAMATAN } from "../lib/data";
import { hitung } from "../lib/droughtlink";

/** Halaman pengembangan: semua komponen visual dengan data A, B, dan C. */
export default function Dev() {
  return (
    <Halaman className="space-y-10">
      <h1 className="text-3xl font-bold">/dev · komponen visual</h1>
      {DAFTAR_KECAMATAN.map((k) => (
        <section key={k.id} className="grid gap-6 rounded-kartu border border-garis p-4 lg:grid-cols-2">
          <div>
            <h2 className="mb-2 font-semibold">{k.nama}</h2>
            <JwbTimeline {...k} komoditas={k.komoditas} faseKritisLabel={k.faseKritisLabel} />
          </div>
          <ContributionBars input={k} />
        </section>
      ))}
      <IpikScale
        penanda={DAFTAR_KECAMATAN.map((k) => ({ nilai: hitung(k).IPIK, label: k.id }))}
      />
      <IpikOverTime
        seri={[
          { id: "A", label: "Kec. A", input: KECAMATAN.A, warna: "#5A6573" },
          { id: "B", label: "Kec. B", input: KECAMATAN.B, warna: "#1B365D", tebal: 3 },
          { id: "C", label: "Kec. C", input: KECAMATAN.C, warna: "#005A9C" },
        ]}
      />
    </Halaman>
  );
}
