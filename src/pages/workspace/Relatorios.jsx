import WorkspacePage from "../../components/WorkspacePage";

export default function Relatorios() {
  return (
    <WorkspacePage
      eyebrow="Documentação técnica"
      title="Relatórios"
      description="Organização e emissão dos documentos técnicos, memoriais de cálculo e relatórios finais da obra."
      icon={<ReportIcon />}
    />
  );
}

function ReportIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><path d="M7 3h7l4 4v14H7V3Z" /><path d="M14 3v5h5M10 12h5m-5 4h5" /></svg>;
}
