import WorkspacePage from "../../components/WorkspacePage";

export default function CargaAdmissivel() {
  return (
    <WorkspacePage
      eyebrow="Dimensionamento"
      title="Carga Admissível"
      description="Configuração dos métodos de cálculo e determinação das parcelas de resistência lateral, ponta e carga admissível."
      icon={<CalculatorIcon />}
    />
  );
}

function CalculatorIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2" /></svg>;
}
