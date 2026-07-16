import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center py-10">
      <section className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 px-6 py-14 text-center shadow-[0_30px_80px_-45px_rgba(15,23,42,.55)] backdrop-blur-xl sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-100 blur-3xl" />
        <div className="relative">
          <p className="text-[7rem] font-black leading-none tracking-[-0.08em] text-slate-100 sm:text-[10rem]">404</p>
          <div className="-mt-9 sm:-mt-14">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#2f7289]">Rota não localizada</p>
            <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">Esta página saiu do perfil</h1>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">O endereço pode estar incorreto ou o módulo ainda não foi disponibilizado no EstacaHub.</p>
            <Link to="/" className="mt-7 inline-flex h-12 items-center gap-2 rounded-2xl border border-[#27677e] bg-[#2f7289] px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#275f73] focus:outline-none focus:ring-4 focus:ring-[#d7e9ef]">
              Voltar ao dashboard <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path strokeLinecap="round" d="M19 12H5m5-5-5 5 5 5"/></svg>;
}
