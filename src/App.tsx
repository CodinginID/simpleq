/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import SantriList from "./pages/SantriList";
import SantriDetail from "./pages/SantriDetail";
import Keuangan from "./pages/Keuangan";
import Hafalan from "./pages/Hafalan";
import Profil from "./pages/Profil";
import Pengaturan from "./pages/Pengaturan";
import NotifikasiPreferensi from "./pages/NotifikasiPreferensi";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import { useStore } from "./store/useStore";

function RequireAuth({ children }: { children: ReactNode }) {
  const isLoggedIn = useStore((s) => s.isLoggedIn);
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  const hydrate = useStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="santri" element={<SantriList />} />
          <Route path="santri/:id" element={<SantriDetail />} />
          <Route path="keuangan" element={<Keuangan />} />
          <Route path="hafalan" element={<Hafalan />} />
          <Route path="profil" element={<Profil />} />
          <Route path="pengaturan" element={<Pengaturan />} />
          <Route path="notifikasi" element={<NotifikasiPreferensi />} />
          <Route path="faq" element={<FAQ />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
