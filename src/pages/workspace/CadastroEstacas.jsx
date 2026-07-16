import WorkspacePage from "../../components/WorkspacePage";

export default function CadastroEstacas() {
  return (
    <WorkspacePage
      eyebrow="Elementos de fundação"
      title="Cadastro de Estacas"
      description="Definição das estacas da obra, tipologias, dimensões, cotas, materiais e parâmetros de execução."
      icon={<PileIcon />}
    />
  );
}

function PileIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><path d="M8 3h8v15l-4 3-4-3V3Z" /><path d="M8 7h8M8 11h8M8 15h8" /></svg>;
}
