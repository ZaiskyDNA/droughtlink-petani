import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { DemoTour } from "./components/DemoTour";
import { Layout } from "./components/Layout";
import { StoreProvider } from "./state/store";
import Beranda from "./pages/Beranda";
import TidakDitemukan from "./pages/TidakDitemukan";

// Halaman selain Beranda dimuat terpisah agar muatan awal ringan.
const Dasbor = lazy(() => import("./pages/Dasbor"));
const DetailKecamatan = lazy(() => import("./pages/DetailKecamatan"));
const Simulator = lazy(() => import("./pages/Simulator"));
const Petani = lazy(() => import("./pages/Petani"));
const Metode = lazy(() => import("./pages/Metode"));

function GulirKeAtas() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Badan blok: di Chrome terbaru scrollTo() mengembalikan Promise, yang tidak boleh
    // dikembalikan dari efek karena React akan menganggapnya sebagai fungsi cleanup.
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <GulirKeAtas />
        <Layout>
          <Suspense fallback={<p className="p-8 text-redup">Memuat…</p>}>
            <Routes>
              <Route path="/" element={<Beranda />} />
              <Route path="/dasbor" element={<Dasbor />} />
              <Route path="/kecamatan/:id" element={<DetailKecamatan />} />
              <Route path="/simulator" element={<Simulator />} />
              <Route path="/petani" element={<Petani />} />
              <Route path="/metode" element={<Metode />} />
              <Route path="*" element={<TidakDitemukan />} />
            </Routes>
          </Suspense>
        </Layout>
        <DemoTour />
      </BrowserRouter>
    </StoreProvider>
  );
}
