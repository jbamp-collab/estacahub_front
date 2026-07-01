import { useLocation } from "react-router";

const pageData = {
  "/": {
    section: "Workspace",
    title: "Visão geral",
  },
  "/sondagens/nova": {
    section: "Sondagens",
    title: "Nova sondagem",
  },
  "/perfil": {
    section: "Conta",
    title: "Perfil de usuário",
  },
};

export default function Header({ onOpenSidebar }) {
  const { pathname } = useLocation();
  const currentPage = pageData[pathname] ?? {
    section: "EstacaHub",
    title: "Página",
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-[#f4f7fb]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.75rem] max-w-[1700px] items-center gap-4 px-4 sm:px-6 xl:px-10">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-slate-200/80 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:text-cyan-700 lg:hidden"
          aria-label="Abrir navegação"
        >
          <MenuIcon />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            <span>{currentPage.section}</span>
            <span className="h-1 w-1 rounded-full bg-cyan-500" />
            <span className="text-cyan-700">EstacaHub</span>
          </div>
          <p className="truncate text-base font-semibold text-slate-900 sm:text-lg">
            {currentPage.title}
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <label className="hidden h-11 w-[18rem] items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 text-slate-400 shadow-sm transition focus-within:border-cyan-300 focus-within:ring-4 focus-within:ring-cyan-100/70 xl:flex">
            <SearchIcon />
            <input
              type="search"
              placeholder="Buscar no workspace..."
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
            <kbd className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
              ⌘ K
            </kbd>
          </label>

          <div className="hidden items-center gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 md:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Sistema online
          </div>

          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-2xl border border-slate-200/80 bg-white text-slate-500 shadow-sm transition hover:-translate-y-0.5 hover:text-cyan-700"
            aria-label="Notificações"
          >
            <BellIcon />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-white bg-cyan-500" />
          </button>

          <button
            type="button"
            className="flex h-11 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-1.5 pr-2 shadow-sm transition hover:-translate-y-0.5 sm:pr-3"
            aria-label="Abrir menu do usuário"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 text-xs font-bold text-white shadow-md">
              JP
            </span>
            <span className="hidden text-left md:block">
              <span className="block text-xs font-semibold leading-tight text-slate-800">
                João Pieri
              </span>
              <span className="block text-[11px] leading-tight text-slate-400">
                Engenheiro
              </span>
            </span>
            <ChevronDownIcon />
          </button>
        </div>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="6" />
      <path strokeLinecap="round" d="m16 16 4 4" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="hidden h-4 w-4 text-slate-400 sm:block" aria-hidden="true">
      <path strokeLinecap="round" d="m8 10 4 4 4-4" />
    </svg>
  );
}
