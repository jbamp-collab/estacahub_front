import { Route, Routes } from "react-router";

import AppLayout from "./components/AppLayout";

import Dashboard from "./pages/Dashboard";
import NovaSondagem from "./pages/NovaSondagem";
import NotFound from "./pages/NotFound";
import Perfil from "./pages/Perfil";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />

        <Route path="perfil" element={<Perfil />} />
        <Route path="sondagens/nova" element={<NovaSondagem />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}