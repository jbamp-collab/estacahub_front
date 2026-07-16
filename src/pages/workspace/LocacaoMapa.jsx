import WorkspacePage from "../../components/WorkspacePage";

export default function LocacaoMapa() {
  return (
    <WorkspacePage
      eyebrow="Implantação"
      title="Locação / Mapa"
      description="Visualização da implantação da obra, coordenadas, pontos de sondagem e posição dos elementos de fundação."
      icon={<MapIcon />}
    />
  );
}

function MapIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Z" /><path d="M9 4v14m6-12v14" /></svg>;
}
