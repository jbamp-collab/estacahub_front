import WorkspacePage from "../../components/WorkspacePage";

export default function DadosObra() {
  return (
    <WorkspacePage
      eyebrow="Identificação do projeto"
      title="Dados da Obra"
      description="Informações gerais, localização, cliente, responsáveis técnicos e parâmetros básicos da obra."
      icon={<BuildingIcon />}
    />
  );
}

function BuildingIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><path d="M4 21V7l8-4v18M12 9h8v12M7 8h2m-2 4h2m-2 4h2m8-4h1m-1 4h1M2 21h20" /></svg>;
}
