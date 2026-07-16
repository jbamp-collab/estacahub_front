import WorkspacePage from "../../components/WorkspacePage";

export default function Resultados() {
  return (
    <WorkspacePage
      eyebrow="Análise técnica"
      title="Resultados"
      description="Comparação dos métodos, avaliação das capacidades calculadas e consolidação dos resultados da obra."
      icon={<ChartIcon />}
    />
  );
}

function ChartIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><path strokeLinecap="round" d="M4 20V10m6 10V4m6 16v-7m4 7H2" /></svg>;
}
