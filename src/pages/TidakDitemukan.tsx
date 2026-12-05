import { Link } from "react-router-dom";
import { Halaman } from "../components/Layout";

export default function TidakDitemukan() {
  return (
    <Halaman>
      <h1 className="text-3xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-redup">Alamat yang Anda buka tidak tersedia di prototipe ini.</p>
      <Link
        to="/"
        className="mt-4 inline-block rounded-kartu bg-biru px-4 py-2 font-semibold text-putih"
      >
        Kembali ke beranda
      </Link>
    </Halaman>
  );
}
