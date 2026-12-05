import { geoMercator, geoPath } from "d3-geo";

type Fitur = GeoJSON.Feature<GeoJSON.Geometry, { NAME_2: string }>;

/** Peta kecil statis untuk ilustrasi lokasi wilayah percontohan. */
export function MiniPeta({
  fitur,
  sorot,
  label,
  lebar = 320,
  tinggi = 200,
}: {
  fitur: Fitur[];
  sorot: string[];
  label: string;
  lebar?: number;
  tinggi?: number;
}) {
  const fokus = fitur.filter((f) => sorot.includes(f.properties.NAME_2));
  const proj = geoMercator().fitExtent(
    [
      [12, 12],
      [lebar - 12, tinggi - 12],
    ],
    { type: "FeatureCollection", features: fokus.length ? fokus : fitur },
  );
  const path = geoPath(proj);
  return (
    <svg
      viewBox={`0 0 ${lebar} ${tinggi}`}
      width="100%"
      role="img"
      aria-label={label}
      className="block rounded-kartu bg-[#F6F9FC]"
    >
      {fitur.map((f) => (
        <path
          key={f.properties.NAME_2}
          d={path(f) ?? ""}
          fill={sorot.includes(f.properties.NAME_2) ? "#005A9C" : "#E3E8EE"}
          stroke="#FFFFFF"
          strokeWidth={1}
        />
      ))}
    </svg>
  );
}
