import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { DemoTour } from "./components/DemoTour";
import { Layout } from "./components/Layout";
import { StoreProvider } from "./state/store";
import Beranda from "./pages/Beranda";
import Dasbor from "./pages/Dasbor";
import DetailKecamatan from "./pages/DetailKecamatan";
import Simulator from "./pages/Simulator";
import Petani from "./pages/Petani";
import TidakDitemukan from "./pages/TidakDitemukan";

const Metode = lazy(() => import("./pages/Metode"));
const Dev = lazy(() => import("./pages/Dev"));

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
              <Route path="/dev" element={<Dev />} />
              <Route path="*" element={<TidakDitemukan />} />
            </Routes>
          </Suspense>
        </Layout>
        <DemoTour />
      </BrowserRouter>
    </StoreProvider>
  );
}
