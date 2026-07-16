import WorkspacePage from "../../components/WorkspacePage";

export default function Sondagens() {
  return (
    <WorkspacePage
      eyebrow="Investigação geotécnica"
      title="Sondagens"
      description="Cadastro e organização dos furos, perfis estratigráficos, níveis d'água e resultados de ensaios SPT."
      icon={<DrillIcon />}
    />
  );
}

function DrillIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><path strokeLinecap="round" d="M12 3v14m0 0-4-4m4 4 4-4M6 21h12M8 7h8" /></svg>;
}
