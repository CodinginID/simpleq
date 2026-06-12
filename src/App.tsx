/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import SantriList from "./pages/SantriList";
import Keuangan from "./pages/Keuangan";
import Hafalan from "./pages/Hafalan";
import Profil from "./pages/Profil";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="santri" element={<SantriList />} />
          <Route path="keuangan" element={<Keuangan />} />
          <Route path="hafalan" element={<Hafalan />} />
          <Route path="profil" element={<Profil />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
