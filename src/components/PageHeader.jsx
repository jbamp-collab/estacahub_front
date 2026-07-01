export default function PageHeader({ eyebrow, title, description, action, meta }) {
  return (
    <header className="mb-6 flex flex-col gap-5 xl:mb-8 xl:flex-row xl:items-end xl:justify-between">
      <div className="max-w-3xl">
        {eyebrow && (
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-cyan-500" />
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-cyan-700">
              {eyebrow}
            </p>
          </div>
        )}

        <h1 className="text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">
          {title}
        </h1>

        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
            {description}
          </p>
        )}

        {meta && <div className="mt-4">{meta}</div>}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
