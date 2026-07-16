import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";

const steps = ["Identificação", "Localização", "Perfil SPT", "Revisão"];

export default function NovaSondagem() {
  return (
    <div>
      <PageHeader
        eyebrow="Base de dados geotécnica"
        title="Cadastrar nova sondagem"
        description="Estruture os dados da investigação de campo em etapas claras, mantendo rastreabilidade desde a obra até cada camada do perfil SPT."
        meta={
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1.5">Rascunho automático</span>
            <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1.5">4 etapas</span>
          </div>
        }
      />

      <div className="mb-5 overflow-x-auto rounded-[1.5rem] border border-white/80 bg-white/80 p-3 shadow-[0_16px_45px_-35px_rgba(15,23,42,.45)] backdrop-blur-xl">
        <div className="flex min-w-[42rem] items-center">
          {steps.map((step, index) => (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex items-center gap-3">
                <span className={`grid h-9 w-9 place-items-center rounded-xl text-xs font-black ${index === 0 ? "bg-[#dcecf1] text-[#245f76] shadow-sm ring-1 ring-[#b5d2dc]" : "bg-slate-100 text-slate-400"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${index === 0 ? "text-[#2f7289]" : "text-slate-400"}`}>Etapa {index + 1}</p>
                  <p className={`text-sm font-bold ${index === 0 ? "text-slate-900" : "text-slate-400"}`}>{step}</p>
                </div>
              </div>
              {index < steps.length - 1 && <span className="mx-5 h-px flex-1 bg-slate-200" />}
            </div>
          ))}
        </div>
      </div>

      <EmptyState
        title="Formulário inteligente em construção"
        description="A próxima etapa será a implementação dos campos da obra, identificação do furo, coordenadas, nível d'água e tabela de golpes do ensaio SPT."
        icon={<SondagemIcon />}
      >
        <FeatureBadge>Salvamento automático</FeatureBadge>
        <FeatureBadge>Validação de dados</FeatureBadge>
        <FeatureBadge>Importação futura</FeatureBadge>
      </EmptyState>
    </div>
  );
}

function FeatureBadge({ children }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm"><span className="h-1.5 w-1.5 rounded-full bg-[#4b8ca2]" />{children}</span>;
}

function SondagemIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-9 w-9" aria-hidden="true"><path strokeLinecap="round" d="M12 2.5v15m0 0-4-4m4 4 4-4M5 21h14M7.5 7h9"/><path d="M8 4h8"/></svg>;
}
