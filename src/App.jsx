import { Navigate, Route, Routes } from "react-router";

import AppLayout from "./components/AppLayout";

import Dashboard from "./pages/Dashboard";
import NovaSondagem from "./pages/NovaSondagem";
import NotFound from "./pages/NotFound";
import Perfil from "./pages/Perfil";
import CadastroEstacas from "./pages/workspace/CadastroEstacas";
import CargaAdmissivel from "./pages/workspace/CargaAdmissivel";
import DadosObra from "./pages/workspace/DadosObra";
import LocacaoMapa from "./pages/workspace/LocacaoMapa";
import Relatorios from "./pages/workspace/Relatorios";
import Resultados from "./pages/workspace/Resultados";
import WorkspaceSondagens from "./pages/workspace/Sondagens";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="perfil" element={<Perfil />} />
        <Route path="sondagens/nova" element={<NovaSondagem />} />

        <Route path="workspace/:obraId">
          <Route index element={<Navigate to="dados-da-obra" replace />} />
          <Route path="dados-da-obra" element={<DadosObra />} />
          <Route path="sondagens" element={<WorkspaceSondagens />} />
          <Route path="locacao-mapa" element={<LocacaoMapa />} />
          <Route path="cadastro-estacas" element={<CadastroEstacas />} />
          <Route path="carga-admissivel" element={<CargaAdmissivel />} />
          <Route path="resultados" element={<Resultados />} />
          <Route path="relatorios" element={<Relatorios />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
