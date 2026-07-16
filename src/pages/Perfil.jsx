import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";

export default function Perfil() {
  return (
    <div>
      <PageHeader
        eyebrow="Conta e preferências"
        title="Perfil de usuário"
        description="Centralize suas informações profissionais, credenciais e preferências de uso da plataforma."
      />

      <section className="mb-5 overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 shadow-[0_20px_60px_-40px_rgba(15,23,42,.45)] backdrop-blur-xl">
        <div className="relative h-28 overflow-hidden border-b border-[#b9d5df] bg-gradient-to-r from-[#dcecf1] via-[#edf5f7] to-[#d5e8ee]">
          <div className="absolute inset-0 opacity-[0.45] [background-image:linear-gradient(rgba(75,140,162,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(75,140,162,.18)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#a9d2df]/55 blur-3xl" />
        </div>

        <div className="relative px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="-mt-10 grid h-24 w-24 shrink-0 place-items-center rounded-[1.6rem] border-4 border-white bg-[#dbeaf0] text-2xl font-black text-[#245f76] shadow-lg ring-1 ring-[#b9d5df]">
                JP
              </div>
              <div className="sm:pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-black tracking-[-0.03em] text-slate-950">João Pieri</h2>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-700">Conta ativa</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">Engenheiro • Administrador do workspace</p>
              </div>
            </div>
            <button type="button" disabled className="h-11 cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-400">Editar perfil em breve</button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <InfoCard label="E-mail" value="usuario@estacahub.com" />
            <InfoCard label="Registro profissional" value="Não informado" />
            <InfoCard label="Organização" value="Workspace pessoal" />
          </div>
        </div>
      </section>

      <EmptyState
        title="Preferências e segurança em preparação"
        description="Aqui serão disponibilizados os dados pessoais, informações profissionais, alteração de senha, autenticação e configurações da conta."
        icon={<UserSettingsIcon />}
      >
        <StatusBadge>Dados profissionais</StatusBadge>
        <StatusBadge>Segurança</StatusBadge>
        <StatusBadge>Preferências</StatusBadge>
      </EmptyState>
    </div>
  );
}

function InfoCard({ label, value }) {
  return <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3"><p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">{label}</p><p className="mt-1 truncate text-sm font-semibold text-slate-700">{value}</p></div>;
}

function StatusBadge({ children }) {
  return <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm">{children}</span>;
}

function UserSettingsIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-9 w-9" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path strokeLinecap="round" d="M3 20a6 6 0 0 1 10.5-4M18 14v6m-3-3h6"/></svg>;
}
