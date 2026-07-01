import { Link } from "react-router";

import PageHeader from "../components/PageHeader";

const stats = [
  {
    label: "Sondagens",
    value: "00",
    change: "Base de dados vazia",
    icon: LayersIcon,
  },
  {
    label: "Projetos ativos",
    value: "00",
    change: "Nenhum projeto iniciado",
    icon: FolderIcon,
  },
  {
    label: "Cálculos emitidos",
    value: "00",
    change: "Módulo em construção",
    icon: CalculatorIcon,
  },
  {
    label: "Relatórios",
    value: "00",
    change: "Disponível em breve",
    icon: ReportIcon,
  },
];

const workflow = [
  { number: "01", title: "Cadastre a sondagem", text: "Insira os dados do SPT e as camadas do terreno.", status: "Disponível" },
  { number: "02", title: "Defina a fundação", text: "Escolha a tipologia, geometria e parâmetros da estaca.", status: "Em breve" },
  { number: "03", title: "Calcule e compare", text: "Aplique métodos e avalie a carga admissível.", status: "Em breve" },
];

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Central de engenharia"
        title="Seu workspace geotécnico"
        description="Organize informações de campo, acompanhe projetos e transforme dados de sondagem em decisões de fundação mais seguras."
        meta={
          <div className="flex flex-wrap gap-2">
            <MetaBadge label="Ambiente" value="Desenvolvimento" />
            <MetaBadge label="Última sincronização" value="Agora" />
          </div>
        }
        action={
          <Link
            to="/sondagens/nova"
            className="group inline-flex h-12 items-center justify-center gap-3 rounded-2xl bg-slate-950 px-5 text-sm font-bold text-white shadow-xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-cyan-700"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-cyan-200 transition group-hover:rotate-90">
              <PlusIcon />
            </span>
            Nova sondagem
          </Link>
        }
      />

      <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_30px_80px_-35px_rgba(15,23,42,0.7)] sm:p-8 xl:p-10">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute bottom-[-10rem] left-[30%] h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:32px_32px]" />
        </div>

        <div className="relative grid items-center gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.9)]" />
              EstacaHub Intelligence
            </div>
            <h2 className="mt-5 max-w-2xl text-3xl font-black tracking-[-0.045em] sm:text-4xl xl:text-5xl">
              Dados do subsolo, organizados para decisões melhores.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Comece cadastrando uma sondagem. A arquitetura já está preparada para receber os módulos de cálculo, comparação e emissão de relatórios.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/sondagens/nova" className="inline-flex h-11 items-center gap-2 rounded-xl bg-cyan-400 px-4 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
                Iniciar cadastro <ArrowIcon />
              </Link>
              <button type="button" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white transition hover:bg-white/10">
                Ver documentação
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full border border-cyan-300/20" />
            <div className="absolute inset-16 rounded-full border border-cyan-300/10" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Perfil geotécnico</p>
                  <p className="mt-1 text-sm font-semibold">Visualização conceitual</p>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[9px] font-bold text-cyan-200">SPT</span>
              </div>

              <div className="mt-5 grid h-[calc(100%-4rem)] grid-cols-[4rem_1fr] gap-3">
                <div className="flex flex-col justify-between py-1 text-[9px] font-semibold text-slate-500">
                  <span>0 m</span><span>5 m</span><span>10 m</span><span>15 m</span><span>20 m</span>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <div className="h-[22%] bg-amber-200/80" />
                  <div className="h-[28%] bg-orange-300/70" />
                  <div className="h-[24%] bg-cyan-300/55" />
                  <div className="h-[26%] bg-blue-400/55" />
                  <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-white/80" />
                  <div className="absolute left-1/2 top-[69%] h-4 w-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-cyan-100" />
                  <div className="absolute inset-x-0 top-[22%] h-px bg-white/25" />
                  <div className="absolute inset-x-0 top-[50%] h-px bg-white/25" />
                  <div className="absolute inset-x-0 top-[74%] h-px bg-white/25" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="group rounded-[1.5rem] border border-white/80 bg-white/85 p-5 shadow-[0_18px_50px_-35px_rgba(15,23,42,.5)] backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_25px_60px_-35px_rgba(8,145,178,.35)]">
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 text-slate-600 transition group-hover:bg-cyan-50 group-hover:text-cyan-700">
                  <Icon />
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">Inicial</span>
              </div>
              <p className="mt-5 text-4xl font-black tracking-[-0.05em] text-slate-950">{item.value}</p>
              <p className="mt-1 text-sm font-bold text-slate-700">{item.label}</p>
              <p className="mt-2 text-xs text-slate-400">{item.change}</p>
            </article>
          );
        })}
      </section>

      <section className="mt-5 grid gap-5 2xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[1.75rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,.45)] backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-700">Fluxo sugerido</p>
              <h3 className="mt-1 text-xl font-black tracking-[-0.03em] text-slate-950">Da sondagem ao relatório</h3>
            </div>
            <span className="hidden rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500 sm:inline-flex">3 etapas</span>
          </div>

          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {workflow.map((step, index) => (
              <div key={step.number} className="relative rounded-2xl border border-slate-200/80 bg-white p-4">
                {index < workflow.length - 1 && <span className="absolute -right-2.5 top-8 z-10 hidden h-px w-5 bg-cyan-300 lg:block" />}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-slate-200">{step.number}</span>
                  <span className={`rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${step.status === "Disponível" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>{step.status}</span>
                </div>
                <h4 className="mt-4 text-sm font-bold text-slate-900">{step.title}</h4>
                <p className="mt-2 text-xs leading-5 text-slate-500">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,.45)] backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-700">Atividade</p>
              <h3 className="mt-1 text-xl font-black tracking-[-0.03em] text-slate-950">Histórico recente</h3>
            </div>
            <ClockIcon />
          </div>

          <div className="mt-6 flex min-h-[13rem] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
              <PulseIcon />
            </span>
            <p className="mt-4 text-sm font-bold text-slate-700">Nenhuma atividade registrada</p>
            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">As alterações do projeto aparecerão aqui assim que você iniciar.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function MetaBadge({ label, value }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs text-slate-500"><strong className="font-semibold text-slate-700">{label}:</strong>{value}</span>;
}

const iconClass = "h-5 w-5";
function PlusIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path strokeLinecap="round" d="M12 5v14M5 12h14"/></svg>}
function ArrowIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path strokeLinecap="round" d="M5 12h14m-5-5 5 5-5 5"/></svg>}
function LayersIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass}><path strokeLinejoin="round" d="m12 3 9 5-9 5-9-5 9-5Z"/><path strokeLinecap="round" d="m3 12 9 5 9-5m-18 4 9 5 9-5"/></svg>}
function FolderIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass}><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/></svg>}
function CalculatorIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass}><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2"/></svg>}
function ReportIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass}><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 12h5m-5 4h5"/></svg>}
function ClockIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-slate-400"><circle cx="12" cy="12" r="9"/><path strokeLinecap="round" d="M12 7v5l3 2"/></svg>}
function PulseIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l2-5 4 10 2-5h6"/></svg>}
