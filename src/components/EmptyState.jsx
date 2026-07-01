export default function EmptyState({ title, description, children, icon }) {
  return (
    <section className="group relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-9">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-100/70 blur-3xl transition duration-700 group-hover:scale-110" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        <div className="absolute right-8 top-8 grid grid-cols-5 gap-2 opacity-30">
          {Array.from({ length: 15 }).map((_, index) => (
            <span key={index} className="h-1 w-1 rounded-full bg-cyan-500" />
          ))}
        </div>
      </div>

      <div className="relative flex min-h-[20rem] flex-col items-center justify-center text-center">
        <div className="relative grid h-20 w-20 place-items-center rounded-[1.4rem] border border-cyan-200/70 bg-gradient-to-br from-white to-cyan-50 text-cyan-700 shadow-xl shadow-cyan-900/10">
          <span className="absolute -inset-2 -z-10 rounded-[1.7rem] border border-cyan-100" />
          {icon ?? <DefaultIcon />}
        </div>

        <span className="mt-6 rounded-full border border-cyan-100 bg-cyan-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-700">
          Módulo em preparação
        </span>

        <h2 className="mt-4 text-2xl font-black tracking-[-0.03em] text-slate-950">
          {title}
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
          {description}
        </p>

        {children && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

function DefaultIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-9 w-9" aria-hidden="true">
      <path strokeLinecap="round" d="M12 3v14m0 0-4-4m4 4 4-4M5 21h14M8 7h8" />
    </svg>
  );
}
