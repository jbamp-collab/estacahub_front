import { Link, NavLink, useLocation } from "react-router";

import { getWorkById } from "../data/works";

const globalNavigation = [
  { label: "Obras", to: "/", end: true, icon: BuildingIcon },
  { label: "Perfil", to: "/perfil", icon: UserIcon },
];

const workspaceNavigation = [
  { label: "Dados da Obra", path: "dados-da-obra", icon: BuildingIcon },
  { label: "Sondagens", path: "sondagens", icon: DrillIcon },
  { label: "Locação / Mapa", path: "locacao-mapa", icon: MapIcon },
  { label: "Cadastro de Estacas", path: "cadastro-estacas", icon: PileIcon },
  { label: "Carga Admissível", path: "carga-admissivel", icon: CalculatorIcon },
  { label: "Resultados", path: "resultados", icon: ChartIcon },
  { label: "Relatórios", path: "relatorios", icon: ReportIcon },
];

export default function Sidebar({ isOpen, onClose }) {
  const { pathname } = useLocation();
  const workspaceMatch = pathname.match(/^\/workspace\/([^/]+)/);
  const obraId = workspaceMatch?.[1];
  const currentWork = getWorkById(obraId);
  const isWorkspace = Boolean(workspaceMatch);

  return (
    <>
      <button
        type="button"
        aria-label="Fechar navegação"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-[#315b6b]/20 backdrop-blur-sm transition-opacity lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[16.75rem] flex-col border-r border-[#dce6ea] bg-white shadow-[18px_0_55px_-42px_rgba(34,82,101,.38)] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarBrand onClose={onClose} />

        {isWorkspace ? (
          <WorkspaceNavigation
            obraId={obraId}
            currentWork={currentWork}
            onClose={onClose}
          />
        ) : (
          <GlobalNavigation onClose={onClose} />
        )}
      </aside>
    </>
  );
}

function SidebarBrand({ onClose }) {
  return (
    <div className="flex h-[4.5rem] items-center border-b border-[#e5ecef] px-4">
      <NavLink to="/" onClick={onClose} className="flex min-w-0 items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1f6f8b] text-white shadow-[0_10px_20px_-12px_rgba(31,111,139,.8)]">
          <LogoIcon />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-base font-black tracking-[-0.03em] text-[#173b4c]">
            Estaca<span className="text-[#1595b4]">Hub</span>
          </span>
          <span className="block truncate text-[9px] font-bold uppercase tracking-[0.18em] text-[#8299a6]">
            Geotechnical Suite
          </span>
        </span>
      </NavLink>

      <button
        type="button"
        onClick={onClose}
        className="ml-auto grid h-9 w-9 place-items-center rounded-xl text-[#76909c] hover:bg-[#edf6f8] hover:text-[#1f6f8b] lg:hidden"
        aria-label="Fechar menu"
      >
        <CloseIcon />
      </button>
    </div>
  );
}

function GlobalNavigation({ onClose }) {
  return (
    <>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-5 rounded-2xl border border-[#bfe5ed] bg-gradient-to-br from-[#f3fbfc] to-[#eaf6fa] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#16718b]">
              Contexto atual
            </p>
            <span className="rounded-full border border-[#bfe4ed] bg-white px-2 py-1 text-[8px] font-black uppercase tracking-wide text-[#16809d]">
              Global
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-[#234b5d]">Portfólio de obras</p>
          <p className="mt-1 text-[11px] leading-4 text-[#6a8490]">
            Selecione uma obra para acessar o workspace técnico.
          </p>
        </div>

        <NavigationLabel>Gestão</NavigationLabel>
        <nav className="space-y-1.5">
          {globalNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) => navigationClass(isActive)}
              >
                {({ isActive }) => (
                  <>
                    <NavigationIcon active={isActive}>
                      <Icon />
                    </NavigationIcon>
                    <span className="flex-1">{item.label}</span>
                    {isActive && <ActiveDot />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <NavigationLabel className="mt-7">Workspace</NavigationLabel>
        <div className="rounded-2xl border border-dashed border-[#cadbe1] bg-[#f7fafb] p-4 text-center">
          <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl border border-[#d7e5e9] bg-white text-[#79919c]">
            <WorkspaceIcon />
          </span>
          <p className="mt-3 text-xs font-bold text-[#54717e]">Nenhuma obra aberta</p>
          <p className="mt-1 text-[10px] leading-4 text-[#8ba0aa]">
            Abra uma obra para visualizar os módulos técnicos.
          </p>
        </div>
      </div>

      <div className="border-t border-[#e3ebee] p-3">
        <Link
          to="/"
          onClick={onClose}
          className="flex w-full items-center gap-3 rounded-2xl border border-[#b9dfe8] bg-gradient-to-r from-[#e5f4f8] to-[#d9eef4] p-3 text-left shadow-sm transition hover:border-[#8fc8d7] hover:from-[#dff2f6] hover:to-[#cfe9f0]"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#1f6f8b] text-white shadow-sm">
            <PlusIcon />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-[#244d5f]">Cadastrar obra</span>
            <span className="block truncate text-[10px] text-[#6f8994]">Crie um novo workspace</span>
          </span>
          <ArrowIcon />
        </Link>
      </div>
    </>
  );
}

function WorkspaceNavigation({ obraId, currentWork, onClose }) {
  const workspaceBase = `/workspace/${obraId}`;

  return (
    <>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <Link
          to="/"
          onClick={onClose}
          className="mb-4 flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-bold text-[#627d89] transition hover:bg-[#f0f7f9] hover:text-[#1f6f8b]"
        >
          <BackIcon />
          Voltar para obras
        </Link>

        <div className="mb-5 overflow-hidden rounded-2xl border border-[#b9dfe8] bg-[#eef8fa]">
          <div className="border-b border-[#cde6ec] px-3.5 py-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#16718b]">
                Workspace ativo
              </p>
              <span className="rounded-full border border-[#b7dfe8] bg-white px-2 py-1 text-[8px] font-black uppercase tracking-wide text-[#16809d]">
                Obra
              </span>
            </div>
          </div>

          <div className="p-3.5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#bddfe7] bg-white text-[#1d728b] shadow-sm">
                <BuildingIcon />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[9px] font-black uppercase tracking-[0.14em] text-[#78929e]">
                  {currentWork?.code ?? `OBRA ${obraId}`}
                </p>
                <p className="mt-1 text-sm font-extrabold leading-5 text-[#234b5d]">
                  {currentWork?.name ?? "Obra selecionada"}
                </p>
                <p className="mt-1 truncate text-[10px] text-[#728b96]">
                  {currentWork?.location ?? "Local não informado"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <NavigationLabel>Workspace da obra</NavigationLabel>
        <nav className="space-y-1.5">
          {workspaceNavigation.map((item) => {
            const Icon = item.icon;
            const to = `${workspaceBase}/${item.path}`;

            return (
              <NavLink
                key={item.path}
                to={to}
                onClick={onClose}
                className={({ isActive }) => navigationClass(isActive)}
              >
                {({ isActive }) => (
                  <>
                    <NavigationIcon active={isActive}>
                      <Icon />
                    </NavigationIcon>
                    <span className="flex-1 leading-5">{item.label}</span>
                    {isActive && <ActiveDot />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#e3ebee] p-3">
        <Link
          to="/"
          onClick={onClose}
          className="flex w-full items-center gap-3 rounded-2xl border border-[#c9dce2] bg-[#f6fafb] p-3 text-left transition hover:border-[#9fc7d2] hover:bg-[#edf6f8]"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#cbdde2] bg-white text-[#2a7187]">
            <SwitchIcon />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-[#315666]">Trocar de obra</span>
            <span className="block truncate text-[10px] text-[#7d939d]">Retornar ao portfólio</span>
          </span>
          <ArrowIcon />
        </Link>
      </div>
    </>
  );
}

function NavigationLabel({ children, className = "" }) {
  return (
    <p className={`mb-2 px-2.5 text-[9px] font-black uppercase tracking-[0.18em] text-[#8ba1ac] ${className}`}>
      {children}
    </p>
  );
}

function NavigationIcon({ active, children }) {
  return (
    <span
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition ${
        active
          ? "border-[#b7dfe8] bg-white text-[#1f7892]"
          : "border-[#e2eaed] bg-[#f2f6f8] text-[#78909c] group-hover:bg-white group-hover:text-[#2b7188]"
      }`}
    >
      {children}
    </span>
  );
}

function ActiveDot() {
  return <span className="h-2 w-2 rounded-full bg-[#19a3c2] shadow-[0_0_0_4px_rgba(25,163,194,.12)]" />;
}

function navigationClass(isActive) {
  return [
    "group flex items-center gap-3 rounded-xl border px-2.5 py-2 text-sm font-semibold transition",
    isActive
      ? "border-[#b9dfe8] bg-[#e7f5f8] text-[#1d647c] shadow-sm"
      : "border-transparent text-[#6b8390] hover:border-[#dce8ec] hover:bg-[#f5f9fa] hover:text-[#285c70]",
  ].join(" ");
}

const iconClass = "h-[1.05rem] w-[1.05rem]";
function LogoIcon() { return <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true"><path d="M16 4v21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="m11 19 5 6 5-6" stroke="#b7f1ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 9h16" stroke="#b7f1ff" strokeWidth="2.2" strokeLinecap="round"/></svg>; }
function BuildingIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path d="M4 21V7l8-4v18M12 9h8v12M7 8h2m-2 4h2m-2 4h2m8-4h1m-1 4h1M2 21h20"/></svg>; }
function UserIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path strokeLinecap="round" d="M5 20a7 7 0 0 1 14 0"/></svg>; }
function DrillIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path strokeLinecap="round" d="M12 3v14m0 0-4-4m4 4 4-4M6 21h12M8 7h8"/></svg>; }
function MapIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Z"/><path d="M9 4v14m6-12v14"/></svg>; }
function PileIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path d="M8 3h8v15l-4 3-4-3V3Z"/><path d="M8 7h8M8 11h8M8 15h8"/></svg>; }
function CalculatorIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2"/></svg>; }
function ChartIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path strokeLinecap="round" d="M4 20V10m6 10V4m6 16v-7m4 7H2"/></svg>; }
function ReportIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v5h5M10 12h5m-5 4h5"/></svg>; }
function WorkspaceIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 4v16M8 9h13"/></svg>; }
function PlusIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="M12 5v14M5 12h14"/></svg>; }
function SwitchIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="M7 7h11l-3-3m3 3-3 3M17 17H6l3 3m-3-3 3-3"/></svg>; }
function BackIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="M19 12H5m5-5-5 5 5 5"/></svg>; }
function ArrowIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#3b7286]" aria-hidden="true"><path strokeLinecap="round" d="M5 12h14m-5-5 5 5-5 5"/></svg>; }
function CloseIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18"/></svg>; }
