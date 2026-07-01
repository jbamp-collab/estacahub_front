import { NavLink } from "react-router";

const mainNavigation = [
  { label: "Visão geral", to: "/", end: true, icon: DashboardIcon },
  { label: "Nova sondagem", to: "/sondagens/nova", icon: DrillIcon },
  { label: "Perfil", to: "/perfil", icon: UserIcon },
];

const upcomingNavigation = [
  { label: "Projetos", icon: FolderIcon },
  { label: "Cálculos", icon: CalculatorIcon },
  { label: "Relatórios", icon: ReportIcon },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <button
        type="button"
        aria-label="Fechar navegação"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm transition-opacity lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[17.5rem] flex-col border-r border-slate-200/70 bg-white/95 shadow-[20px_0_60px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[4.75rem] items-center border-b border-slate-100 px-5">
          <NavLink to="/" onClick={onClose} className="flex min-w-0 items-center gap-3">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-slate-950 shadow-lg shadow-slate-950/20">
              <span className="absolute inset-x-2 top-2 h-px bg-cyan-300/80" />
              <span className="absolute bottom-2 left-2 top-2 w-px bg-cyan-300/50" />
              <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
                <path d="M16 4v21" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                <path d="m11 19 5 6 5-6" stroke="#67e8f9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 9h16" stroke="#67e8f9" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-black tracking-[-0.035em] text-slate-950">
                Estaca<span className="text-cyan-600">Hub</span>
              </span>
              <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Geotechnical Suite
              </span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="ml-auto grid h-9 w-9 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            aria-label="Fechar menu"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <div className="mb-5 rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700">
                Workspace atual
              </span>
              <span className="rounded-full bg-white px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-500 shadow-sm ring-1 ring-slate-200/70">
                Beta
              </span>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">Projeto geotécnico</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Ambiente central para sondagens e dimensionamento.
            </p>
          </div>

          <NavigationLabel>Menu principal</NavigationLabel>
          <nav className="space-y-1.5">
            {mainNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all duration-200",
                      isActive
                        ? "bg-slate-950 text-white shadow-lg shadow-slate-950/15"
                        : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-900",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition ${
                          isActive
                            ? "bg-white/10 text-cyan-300 ring-1 ring-white/10"
                            : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-cyan-700"
                        }`}
                      >
                        <Icon />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <NavigationLabel className="mt-7">Em desenvolvimento</NavigationLabel>
          <div className="space-y-1">
            {upcomingNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex cursor-not-allowed items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-slate-400"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100/80">
                    <Icon />
                  </span>
                  <span className="flex-1">{item.label}</span>
                  <span className="rounded-full border border-slate-200 bg-white px-2 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Breve
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100 p-4">
          <div className="relative overflow-hidden rounded-2xl bg-slate-950 p-4 text-white">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold">Configuração inicial</p>
                <span className="text-xs font-semibold text-cyan-300">35%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-400" />
              </div>
              <p className="mt-3 text-[11px] leading-4 text-slate-400">
                Complete seu perfil e cadastre a primeira sondagem.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function NavigationLabel({ children, className = "" }) {
  return (
    <p className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 ${className}`}>
      {children}
    </p>
  );
}

const iconClass = "h-[1.15rem] w-[1.15rem]";

function DashboardIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="2"/><rect x="14" y="4" width="6" height="6" rx="2"/><rect x="4" y="14" width="6" height="6" rx="2"/><rect x="14" y="14" width="6" height="6" rx="2"/></svg>;
}
function DrillIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path strokeLinecap="round" d="M12 3v14m0 0-4-4m4 4 4-4M6 21h12M8 7h8"/></svg>;
}
function UserIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><circle cx="12" cy="8" r="4"/><path strokeLinecap="round" d="M5 21a7 7 0 0 1 14 0"/></svg>;
}
function FolderIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/></svg>;
}
function CalculatorIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2"/></svg>;
}
function ReportIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 12h5m-5 4h5"/></svg>;
}
function CloseIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18"/></svg>;
}
