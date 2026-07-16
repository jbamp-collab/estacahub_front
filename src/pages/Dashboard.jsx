import { useMemo, useState } from "react";
import { Link } from "react-router";

import { works } from "../data/works";

const filters = [
  "Todas",
  "Em andamento",
  "Em revisão",
  "Cálculo incompleto",
  "Concluída",
  "Pausada",
];

const statusStyles = {
  "Em andamento": "border-[#bde9f1] bg-[#e6f8fb] text-[#14708a]",
  "Em revisão": "border-[#d6d0f5] bg-[#f1effd] text-[#6652ad]",
  "Cálculo incompleto": "border-[#f4d9a5] bg-[#fff6e5] text-[#a95d12]",
  Concluída: "border-[#bfe8d3] bg-[#eaf8f0] text-[#19704a]",
  Pausada: "border-[#d9e2e7] bg-[#eef3f6] text-[#5f7581]",
};

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todas");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredWorks = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");

    return works.filter((work) => {
      const matchesFilter = filter === "Todas" || work.status === filter;
      const searchableText = [
        work.name,
        work.code,
        work.client,
        work.responsible,
        work.location,
      ]
        .join(" ")
        .toLocaleLowerCase("pt-BR");

      return matchesFilter && searchableText.includes(normalizedSearch);
    });
  }, [filter, search]);

  return (
    <div>
      <section className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-[#16a3c4]" />
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#18718a]">
              Portfólio
            </p>
          </div>
          <h1 className="text-3xl font-black tracking-[-0.045em] text-[#173a4b] sm:text-4xl">
            Obras cadastradas
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#647d89] sm:text-base">
            Pesquise, filtre e abra o workspace de qualquer obra vinculada à sua conta.
          </p>
          <p className="mt-4 text-sm font-semibold text-[#33596a]">
            {filteredWorks.length} de {works.length} obras exibidas
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#1f6f8b] px-5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(31,111,139,.65)] transition hover:-translate-y-0.5 hover:bg-[#185e77] focus:outline-none focus:ring-4 focus:ring-[#cfeaf1]"
        >
          <PlusIcon />
          Nova obra
        </button>
      </section>

      <section className="mb-5 rounded-[1.5rem] border border-[#d7e5ea] bg-white p-3 shadow-[0_18px_45px_-36px_rgba(31,91,115,.45)]">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <label className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#d3e1e7] bg-[#fbfdfe] px-4 text-[#7f98a4] transition focus-within:border-[#65a9bc] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#e2f2f6]">
            <SearchIcon />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por obra, número, cliente, responsável ou município..."
              className="min-w-0 flex-1 bg-transparent text-sm text-[#294c5d] outline-none placeholder:text-[#8aa0ad]"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => {
              const isActive = filter === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`h-10 rounded-xl border px-3.5 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-[#dceff4] ${
                    isActive
                      ? "border-[#1f6f8b] bg-[#1f6f8b] text-white shadow-sm"
                      : "border-[#d5e2e7] bg-white text-[#60798a] hover:border-[#9fc4d0] hover:bg-[#f2f8fa] hover:text-[#245d73]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="hidden h-10 items-center rounded-xl border border-[#d5e2e7] bg-[#f8fbfc] p-1 md:flex">
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-lg bg-[#dff2f7] text-[#1f6f8b]"
              aria-label="Visualização em grade"
            >
              <GridIcon />
            </button>
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-lg text-[#93a6af] hover:bg-white hover:text-[#1f6f8b]"
              aria-label="Visualização em lista"
            >
              <ListIcon />
            </button>
          </div>
        </div>
      </section>

      {filteredWorks.length > 0 ? (
        <section className="grid gap-4 xl:grid-cols-2 2xl:grid-cols-3">
          {filteredWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </section>
      ) : (
        <section className="rounded-[1.5rem] border border-dashed border-[#b9ced7] bg-white px-6 py-16 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#e7f4f7] text-[#2b7891]">
            <SearchIcon />
          </span>
          <h2 className="mt-4 text-lg font-extrabold text-[#254c5e]">
            Nenhuma obra encontrada
          </h2>
          <p className="mt-2 text-sm text-[#748b96]">
            Ajuste a busca ou selecione outro filtro.
          </p>
        </section>
      )}

      {isModalOpen && <NewWorkModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}

function WorkCard({ work }) {
  return (
    <article className="group rounded-[1.5rem] border border-[#d9e5ea] bg-white p-5 shadow-[0_18px_48px_-38px_rgba(30,79,99,.5)] transition hover:-translate-y-0.5 hover:border-[#acd0db] hover:shadow-[0_22px_54px_-36px_rgba(31,111,139,.5)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#c7e4ec] bg-[#e6f5f8] text-[#1a718c] shadow-sm">
          <BuildingIcon />
        </span>
        <span
          className={`rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-wide ${statusStyles[work.status]}`}
        >
          {work.status}
        </span>
      </div>

      <p className="mt-5 text-[10px] font-black uppercase tracking-[0.16em] text-[#829aa6]">
        {work.code}
      </p>
      <h2 className="mt-1.5 truncate text-lg font-black tracking-[-0.025em] text-[#193d4e]">
        {work.name}
      </h2>
      <p className="mt-1 truncate text-sm text-[#69818d]">{work.client}</p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <Info label="Local" value={work.location} />
        <Info label="Responsável" value={work.responsible} />
        <Info label="Sondagens" value={String(work.soundings).padStart(2, "0")} />
        <Info
          label="Pendências"
          value={String(work.pending).padStart(2, "0")}
          warning={work.pending > 0}
        />
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px] text-[#718895]">
          <span>Progresso geral</span>
          <strong className="font-bold text-[#3b5f6f]">{work.progress}%</strong>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#e8eff2]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#19a6c5] to-[#2d7eb0]"
            style={{ width: `${work.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#e6eef1] pt-4">
        <p className="truncate text-[11px] text-[#8aa0aa]">
          Atualizada {work.updatedAt}
        </p>
        <Link
          to={`/workspace/${work.id}/dados-da-obra`}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#1f6f8b] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#195e76] focus:outline-none focus:ring-4 focus:ring-[#d6edf3]"
        >
          Abrir workspace
          <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}

function Info({ label, value, warning = false }) {
  return (
    <div className="rounded-xl border border-[#edf2f4] bg-[#f7fafb] px-3 py-2.5">
      <p className="text-[9px] font-black uppercase tracking-wide text-[#89a0ab]">
        {label}
      </p>
      <p
        className={`mt-1 truncate text-xs font-bold ${
          warning ? "text-[#bb6414]" : "text-[#294c5e]"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function NewWorkModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#315a6a]/25 px-4 backdrop-blur-sm">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        aria-label="Fechar cadastro"
      />
      <section className="relative w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-[#cfe0e6] bg-white shadow-[0_32px_90px_-42px_rgba(29,82,103,.65)]">
        <div className="border-b border-[#dce8ec] bg-[#f3f9fb] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#27758d]">
                Cadastro
              </p>
              <h2 className="mt-1 text-xl font-black text-[#1b4051]">Nova obra</h2>
              <p className="mt-1 text-sm text-[#6d838e]">
                Crie um novo workspace geotécnico.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#d2e1e7] bg-white text-[#66808c] transition hover:border-[#9fc4d0] hover:bg-[#eaf5f8] hover:text-[#1f6f8b]"
              aria-label="Fechar modal"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <form className="space-y-4 p-6" onSubmit={(event) => event.preventDefault()}>
          <Field label="Nome da obra" placeholder="Ex.: Residencial Aurora" />
          <Field label="Cliente" placeholder="Empresa ou contratante" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Município" placeholder="Campinas" />
            <Field label="Estado" placeholder="SP" />
          </div>

          <div className="flex justify-end gap-2 border-t border-[#e5edef] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-[#cfdee4] bg-white px-4 text-sm font-bold text-[#5d7682] transition hover:bg-[#f3f8fa]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="h-11 rounded-xl bg-[#1f6f8b] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#195e76] focus:outline-none focus:ring-4 focus:ring-[#d4ecf2]"
            >
              Cadastrar obra
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({ label, placeholder }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-[#476777]">{label}</span>
      <input
        type="text"
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-[#cfdee4] bg-[#fbfdfe] px-3.5 text-sm text-[#294d5e] outline-none transition placeholder:text-[#9aadb6] focus:border-[#69aabe] focus:bg-white focus:ring-4 focus:ring-[#e0f1f5]"
      />
    </label>
  );
}

function PlusIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path strokeLinecap="round" d="M12 5v14M5 12h14" /></svg>;
}
function SearchIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><circle cx="11" cy="11" r="6" /><path strokeLinecap="round" d="m16 16 4 4" /></svg>;
}
function BuildingIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path d="M4 21V7l8-4v18M12 9h8v12M7 8h2m-2 4h2m-2 4h2m8-4h1m-1 4h1M2 21h20" /></svg>;
}
function GridIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>;
}
function ListIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path strokeLinecap="round" d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>;
}
function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path strokeLinecap="round" d="M5 12h14m-5-5 5 5-5 5" /></svg>;
}
function CloseIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /></svg>;
}
