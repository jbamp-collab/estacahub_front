import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { getWorkById, works } from "../data/works";

const globalPageData = {
  "/": { section: "Modo global", title: "Obras" },
  "/sondagens/nova": { section: "Sondagens", title: "Nova sondagem" },
  "/perfil": { section: "Conta", title: "Perfil" },
};

const workspacePageData = {
  "dados-da-obra": "Dados da Obra",
  sondagens: "Sondagens",
  "locacao-mapa": "Locação / Mapa",
  "cadastro-estacas": "Cadastro de Estacas",
  "carga-admissivel": "Carga Admissível",
  resultados: "Resultados",
  relatorios: "Relatórios",
};

export default function Header({ onOpenSidebar }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const toastTimerRef = useRef(null);
  const saveTimerRef = useRef(null);

  const [isWorkMenuOpen, setIsWorkMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState("saved");
  const [saveLabel, setSaveLabel] = useState("Salvo agora");
  const [feedback, setFeedback] = useState("");

  const workspaceMatch = pathname.match(/^\/workspace\/([^/]+)(?:\/([^/]+))?/);
  const obraId = workspaceMatch?.[1];
  const currentModule = workspaceMatch?.[2] ?? "dados-da-obra";
  const currentWork = getWorkById(obraId);
  const isWorkspace = Boolean(workspaceMatch);

  const currentPage = isWorkspace
    ? {
        section: currentWork?.code ?? "Workspace",
        title: workspacePageData[currentModule] ?? "Workspace",
      }
    : globalPageData[pathname] ?? { section: "EstacaHub", title: "Página" };

  useEffect(() => {
    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        setIsWorkMenuOpen(false);
        setIsUserMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsWorkMenuOpen(false);
        setIsUserMenuOpen(false);
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setIsWorkMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimerRef.current);
      window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  function showFeedback(message) {
    window.clearTimeout(toastTimerRef.current);
    setFeedback(message);
    toastTimerRef.current = window.setTimeout(() => setFeedback(""), 3200);
  }

  function handleWorkChange(workId) {
    setIsWorkMenuOpen(false);
    navigate(`/workspace/${workId}/${currentModule}`);
  }

  function simulateSave() {
    window.clearTimeout(saveTimerRef.current);
    setSaveStatus("saving");
    setSaveLabel("Salvando...");

    saveTimerRef.current = window.setTimeout(() => {
      setSaveStatus("saved");
      setSaveLabel("Salvo agora");
      showFeedback("Alterações da obra salvas com sucesso.");
    }, 900);
  }

  function handleNewItem(type, module) {
    if (!obraId) return;

    navigate(`/workspace/${obraId}/${module}`);
    showFeedback(`${type} pronta para cadastro — fluxo demonstrativo.`);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    const term = new FormData(event.currentTarget).get("search")?.trim();

    if (!term) {
      searchInputRef.current?.focus();
      return;
    }

    showFeedback(`Busca fictícia por “${term}”.`);
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-[#dce7eb] bg-[#f8fbfc]/95 shadow-[0_8px_30px_-24px_rgba(43,91,109,0.45)] backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[4.75rem] max-w-[1700px] items-center gap-3 px-4 sm:px-6 xl:gap-4 xl:px-8">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#d3e2e7] bg-white text-[#5d7885] shadow-sm transition hover:border-[#9fc6d2] hover:bg-[#edf7f9] hover:text-[#1f6f8b] lg:hidden"
          aria-label="Abrir navegação"
        >
          <MenuIcon />
        </button>

        <div className="min-w-0 shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.17em] text-[#8aa0ad]">
            <span className="max-w-32 truncate sm:max-w-48">{currentPage.section}</span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#16a3c4]" />
            <span className="hidden text-[#16738c] sm:inline">EstacaHub</span>
          </div>
          <p className="max-w-40 truncate text-base font-bold text-[#1f4051] sm:max-w-64">
            {currentPage.title}
          </p>
        </div>

        {isWorkspace && currentWork ? (
          <div className="relative hidden min-w-0 md:block">
            <button
              type="button"
              onClick={() => {
                setIsWorkMenuOpen((value) => !value);
                setIsUserMenuOpen(false);
              }}
              className="flex h-11 w-[17rem] items-center gap-3 rounded-xl border border-[#d6e4e9] bg-white px-3 text-left shadow-sm transition hover:border-[#9fc7d2] hover:bg-[#fbfdfe] xl:w-[19rem]"
              aria-haspopup="listbox"
              aria-expanded={isWorkMenuOpen}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e3f2f5] text-[#1c718a]">
                <BuildingIcon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.15em] text-[#8da2ac]">
                  Obra selecionada
                </span>
                <span className="block truncate text-xs font-bold text-[#294e60]">
                  {currentWork.name}
                </span>
              </span>
              <ChevronDownIcon className={isWorkMenuOpen ? "rotate-180" : ""} />
            </button>

            {isWorkMenuOpen && (
              <WorkMenu
                currentWorkId={currentWork.id}
                onSelect={handleWorkChange}
              />
            )}
          </div>
        ) : (
          <span className="hidden h-9 items-center gap-2 rounded-xl border border-[#c9e3e9] bg-[#edf8fa] px-3 text-[10px] font-black uppercase tracking-[0.13em] text-[#25758b] md:inline-flex">
            <GlobeIcon />
            Ambiente global
          </span>
        )}

        <div className="ml-auto flex min-w-0 items-center gap-2 xl:gap-2.5">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden h-10 w-[13rem] items-center gap-2.5 rounded-xl border border-[#d8e4e9] bg-white px-3 text-[#89a0ac] shadow-sm transition focus-within:border-[#74b4c5] focus-within:ring-4 focus-within:ring-[#e3f2f5] 2xl:flex 2xl:w-[16rem]"
          >
            <SearchIcon />
            <input
              ref={searchInputRef}
              name="search"
              type="search"
              placeholder={isWorkspace ? "Buscar na obra" : "Buscar obras"}
              className="min-w-0 flex-1 bg-transparent text-xs text-[#35596a] outline-none placeholder:text-[#8da1ac]"
            />
            <kbd className="rounded-md border border-[#dce7eb] bg-[#f6f9fa] px-1.5 py-0.5 text-[9px] font-bold text-[#8ea3ad]">
              ⌘ K
            </kbd>
          </form>

          {isWorkspace && (
            <button
              type="button"
              onClick={simulateSave}
              className="hidden h-10 items-center gap-2 rounded-xl border border-[#cfe4e9] bg-[#f2f9fa] px-3 text-left transition hover:border-[#a9d0d9] hover:bg-[#eaf6f8] xl:inline-flex"
              title="Clique para simular um salvamento"
            >
              <span
                className={`grid h-6 w-6 place-items-center rounded-lg ${
                  saveStatus === "saving"
                    ? "bg-[#fff3de] text-[#b9781e]"
                    : "bg-[#dff4eb] text-[#2a8064]"
                }`}
              >
                {saveStatus === "saving" ? <SavingIcon /> : <CloudCheckIcon />}
              </span>
              <span>
                <span className="block text-[8px] font-black uppercase tracking-[0.12em] text-[#8ca0aa]">
                  Salvamento
                </span>
                <span className="block text-[10px] font-bold text-[#456574]">
                  {saveLabel}
                </span>
              </span>
            </button>
          )}

          {isWorkspace && (
            <>
              <button
                type="button"
                onClick={() => handleNewItem("Nova sondagem", "sondagens")}
                className="hidden h-10 items-center gap-2 rounded-xl border border-[#9fd5df] bg-[#e6f7fa] px-3 text-xs font-bold text-[#176d85] transition hover:border-[#73bdcc] hover:bg-[#d9f1f5] lg:inline-flex"
              >
                <DrillIcon />
                <span className="hidden 2xl:inline">Nova sondagem</span>
                <span className="2xl:hidden">Sondagem</span>
              </button>

              <button
                type="button"
                onClick={() => handleNewItem("Nova estaca", "cadastro-estacas")}
                className="hidden h-10 items-center gap-2 rounded-xl border border-[#2f8da6] bg-[#247d96] px-3 text-xs font-bold text-white shadow-[0_8px_18px_-12px_rgba(36,125,150,0.8)] transition hover:border-[#25778e] hover:bg-[#1f7087] lg:inline-flex"
              >
                <PileIcon />
                <span className="hidden 2xl:inline">Nova estaca</span>
                <span className="2xl:hidden">Estaca</span>
              </button>
            </>
          )}

          {isWorkspace ? (
            <Link
              to="/"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#d5e3e8] bg-white text-[#67828f] shadow-sm transition hover:border-[#a6c9d3] hover:bg-[#f1f8fa] hover:text-[#1f6f8b] xl:inline-flex"
              aria-label="Voltar ao portfólio"
              title="Voltar ao portfólio"
            >
              <GridIcon />
            </Link>
          ) : null}

          <button
            type="button"
            onClick={() => showFeedback("Você possui 3 notificações fictícias.")}
            className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#d8e4e9] bg-white text-[#6d8793] shadow-sm transition hover:border-[#a9ccd7] hover:bg-[#f0f8fa] hover:text-[#1f6f8b]"
            aria-label="Notificações"
          >
            <BellIcon />
            <span className="absolute right-2.5 top-2 h-1.5 w-1.5 rounded-full bg-[#e79731] ring-2 ring-white" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsUserMenuOpen((value) => !value);
                setIsWorkMenuOpen(false);
              }}
              className="flex h-10 items-center gap-2.5 rounded-xl border border-[#d8e4e9] bg-white p-1.5 pr-2 shadow-sm transition hover:border-[#a9ccd7] hover:bg-[#f8fbfc] sm:pr-2.5"
              aria-label="Abrir menu do usuário"
              aria-haspopup="menu"
              aria-expanded={isUserMenuOpen}
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#dceff4] text-[10px] font-black text-[#1c6680]">
                JP
              </span>
              <span className="hidden text-left md:block">
                <span className="block text-[11px] font-bold leading-tight text-[#294b5c]">
                  João Pieri
                </span>
                <span className="block text-[9px] leading-tight text-[#8ba0aa]">
                  Engenheiro
                </span>
              </span>
              <ChevronDownIcon className={isUserMenuOpen ? "rotate-180" : ""} />
            </button>

            {isUserMenuOpen && (
              <UserMenu
                onMockAction={(message) => {
                  setIsUserMenuOpen(false);
                  showFeedback(message);
                }}
              />
            )}
          </div>
        </div>
      </div>

      {isWorkspace && currentWork && (
        <div className="border-t border-[#e4ecef] bg-white/80 px-4 py-2 md:hidden">
          <div className="mx-auto flex max-w-[1700px] items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <button
                type="button"
                onClick={() => {
                  setIsWorkMenuOpen((value) => !value);
                  setIsUserMenuOpen(false);
                }}
                className="flex h-10 w-full items-center gap-2 rounded-xl border border-[#d6e4e9] bg-white px-3 text-left"
                aria-haspopup="listbox"
                aria-expanded={isWorkMenuOpen}
              >
                <BuildingIcon />
                <span className="min-w-0 flex-1 truncate text-xs font-bold text-[#315566]">
                  {currentWork.name}
                </span>
                <ChevronDownIcon className={isWorkMenuOpen ? "rotate-180" : ""} />
              </button>

              {isWorkMenuOpen && (
                <WorkMenu
                  currentWorkId={currentWork.id}
                  onSelect={handleWorkChange}
                  mobile
                />
              )}
            </div>

            <button
              type="button"
              onClick={simulateSave}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#cfe4e9] bg-[#f2f9fa] text-[#2a8064]"
              aria-label={saveLabel}
              title={saveLabel}
            >
              {saveStatus === "saving" ? <SavingIcon /> : <CloudCheckIcon />}
            </button>

            <button
              type="button"
              onClick={() => handleNewItem("Nova sondagem", "sondagens")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#9fd5df] bg-[#e6f7fa] text-[#176d85]"
              aria-label="Nova sondagem"
              title="Nova sondagem"
            >
              <DrillIcon />
            </button>

            <button
              type="button"
              onClick={() => handleNewItem("Nova estaca", "cadastro-estacas")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#2f8da6] bg-[#247d96] text-white"
              aria-label="Nova estaca"
              title="Nova estaca"
            >
              <PileIcon />
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className="absolute right-4 top-[calc(100%+0.75rem)] z-50 flex max-w-sm items-start gap-3 rounded-xl border border-[#cce4e9] bg-white px-4 py-3 text-xs text-[#35596a] shadow-[0_18px_50px_-22px_rgba(38,91,110,0.45)] sm:right-6"
        >
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#dff4eb] text-[#2a8064]">
            <CheckIcon />
          </span>
          <span className="leading-5">{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback("")}
            className="ml-1 text-[#91a5ae] transition hover:text-[#315768]"
            aria-label="Fechar aviso"
          >
            <CloseIcon />
          </button>
        </div>
      )}
    </header>
  );
}

function WorkMenu({ currentWorkId, onSelect, mobile = false }) {
  return (
    <div
      className={`absolute z-50 mt-2 overflow-hidden rounded-2xl border border-[#d6e4e9] bg-white p-2 shadow-[0_24px_60px_-28px_rgba(38,83,101,0.5)] ${
        mobile ? "left-0 right-0 w-[min(25rem,calc(100vw-2rem))]" : "left-0 w-[22rem]"
      }`}
      role="listbox"
      aria-label="Selecionar obra"
    >
      <div className="border-b border-[#e5edef] px-3 py-2.5">
        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#8ba0aa]">
          Trocar workspace
        </p>
        <p className="mt-0.5 text-xs text-[#55727f]">
          Selecione outra obra para continuar.
        </p>
      </div>

      <div className="max-h-72 overflow-y-auto py-1.5">
        {works.map((work) => {
          const isActive = String(work.id) === String(currentWorkId);

          return (
            <button
              key={work.id}
              type="button"
              onClick={() => onSelect(work.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                isActive
                  ? "bg-[#e9f6f8] ring-1 ring-inset ring-[#c5e3e9]"
                  : "hover:bg-[#f4f8fa]"
              }`}
              role="option"
              aria-selected={isActive}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                  isActive
                    ? "bg-[#d4edf2] text-[#176f88]"
                    : "bg-[#edf3f5] text-[#6f8995]"
                }`}
              >
                <BuildingIcon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <strong className="truncate text-xs text-[#284c5d]">{work.name}</strong>
                  <span className="shrink-0 text-[9px] font-bold text-[#8ba0aa]">{work.code}</span>
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-[10px] text-[#748d98]">
                  <MapPinIcon />
                  {work.location}
                </span>
              </span>
              {isActive && (
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2a8aa2] text-white">
                  <CheckIcon />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Link
        to="/"
        className="flex h-10 items-center justify-center gap-2 rounded-xl border border-[#d4e4e9] bg-[#f6fafb] text-xs font-bold text-[#4a6d7c] transition hover:border-[#a9cdd6] hover:bg-[#edf7f9] hover:text-[#1d7188]"
      >
        <GridIcon />
        Ver portfólio completo
      </Link>
    </div>
  );
}

function UserMenu({ onMockAction }) {
  return (
    <div
      className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[#d6e4e9] bg-white p-2 shadow-[0_24px_60px_-28px_rgba(38,83,101,0.5)]"
      role="menu"
    >
      <div className="rounded-xl bg-[#f3f8fa] px-3 py-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dceff4] text-xs font-black text-[#1c6680]">
            JP
          </span>
          <span className="min-w-0">
            <strong className="block truncate text-sm text-[#294b5c]">João Pieri</strong>
            <span className="block truncate text-[10px] text-[#8197a2]">usuario@estacahub.com</span>
          </span>
        </div>
      </div>

      <div className="my-2 h-px bg-[#e6edef]" />

      <Link
        to="/perfil"
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#4c6977] transition hover:bg-[#eef7f9] hover:text-[#1d7088]"
        role="menuitem"
      >
        <UserIcon />
        Perfil profissional
      </Link>

      <button
        type="button"
        onClick={() => onMockAction("Configurações ainda estão em desenvolvimento.")}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#4c6977] transition hover:bg-[#eef7f9] hover:text-[#1d7088]"
        role="menuitem"
      >
        <SettingsIcon />
        Configurações
      </button>

      <button
        type="button"
        onClick={() => onMockAction("Preferências de interface ainda são fictícias.")}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#4c6977] transition hover:bg-[#eef7f9] hover:text-[#1d7088]"
        role="menuitem"
      >
        <SlidersIcon />
        Preferências
      </button>

      <div className="my-2 h-px bg-[#e6edef]" />

      <button
        type="button"
        onClick={() => onMockAction("Saída simulada. Nenhuma sessão foi encerrada.")}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#a15b52] transition hover:bg-[#fff4f1] hover:text-[#8f463d]"
        role="menuitem"
      >
        <LogoutIcon />
        Sair da conta
      </button>
    </div>
  );
}

function MenuIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h10" /></svg>;
}
function SearchIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path strokeLinecap="round" d="m16 16 4 4" /></svg>;
}
function GlobeIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21M12 3C9.5 5.7 8.2 8.7 8.2 12S9.5 18.3 12 21" /></svg>;
}
function GridIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>;
}
function BellIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></svg>;
}
function ChevronDownIcon({ className = "" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-3.5 w-3.5 shrink-0 text-[#93a6af] transition ${className}`} aria-hidden="true"><path strokeLinecap="round" d="m8 10 4 4 4-4" /></svg>;
}
function BuildingIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path d="M5 21V4h10v17M15 9h4v12M3 21h18" /><path strokeLinecap="round" d="M8 8h4M8 12h4M8 16h4" /></svg>;
}
function MapPinIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3 w-3" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}
function DrillIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="M12 3v14m0 0-4-4m4 4 4-4M6 21h12M8 7h8" /></svg>;
}
function PileIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6v15l-3 3-3-3V3ZM7 7h10M7 11h10" /></svg>;
}
function CloudCheckIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M7 18H6a4 4 0 0 1-.8-7.9A7 7 0 0 1 18.6 8 5 5 0 0 1 19 18h-2" /><path strokeLinecap="round" strokeLinejoin="round" d="m9 15 2 2 4-5" /></svg>;
}
function SavingIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 animate-spin" aria-hidden="true"><path strokeLinecap="round" d="M20 12a8 8 0 1 1-2.3-5.7" /></svg>;
}
function CheckIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m6 12 4 4 8-9" /></svg>;
}
function CloseIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /></svg>;
}
function UserIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path strokeLinecap="round" d="M5 21a7 7 0 0 1 14 0" /></svg>;
}
function SettingsIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></svg>;
}
function SlidersIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M6 14v6" /></svg>;
}
function LogoutIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M10 5H5v14h5M14 8l4 4-4 4m4-4H9" /></svg>;
}
